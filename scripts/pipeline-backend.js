    // ─── ADMIN: stop remote automation runs (host and key stay server-side) ───
    if (url.pathname === '/api/ui/stop-runs') {
      const AUTOMATION_KEYS = null; // BUILD_INJECT_AUTOMATION_KEYS
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'Service is not configured.' }, 503);
      const token = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
      if (!token) return json({ ok: false, error: 'Login required.' }, 401);
      let sess = null;
      try { sess = await db.prepare('SELECT role, expires_at FROM sessions WHERE token = ?').bind(token).first(); } catch {}
      if (!sess || Number(sess.expires_at) <= Date.now()) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
      if (sess.role !== 'admin') return json({ ok: false, error: 'Admin only.' }, 403);
      const auto = AUTOMATION_KEYS || {};
      if (!auto.host || !auto.key) return json({ ok: false, error: 'Automation host is not configured.' }, 503);
      const headers = { 'X-N8N-API-KEY': auto.key };
      try {
        const listRes = await fetch(auto.host + '/api/v1/executions?status=running', { headers });
        if (!listRes.ok) return json({ ok: false, error: 'Automation server error (' + listRes.status + ').' }, 502);
        const list = await listRes.json();
        const running = Array.isArray(list.data) ? list.data : [];
        let stopped = 0;
        for (const exec of running) {
          const stopRes = await fetch(auto.host + '/api/v1/executions/' + exec.id + '/stop', { method: 'POST', headers });
          if (stopRes.ok) stopped++;
        }
        return json({ ok: true, running: running.length, stopped });
      } catch (err) {
        return json({ ok: false, error: 'Automation server is unreachable.' }, 502);
      }
    }

    // ─── PIPELINE API (models, prompts and search stay server-side) ──────────
    // The browser sends a neutral step key plus template variables. It never sees
    // a provider host, a wire model name, an API key or the prompt text.
    if (url.pathname.indexOf('/api/pipeline/') === 0) {
      const PIPELINE_KEYS = null; // BUILD_INJECT_PIPELINE_KEYS
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405);
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'Pipeline service is not configured.' }, 503);

      const auth = request.headers.get('Authorization') || '';
      const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
      if (!token) return json({ ok: false, error: 'Please login again.' }, 401);
      let sess = null;
      try {
        sess = await db.prepare('SELECT token, email, role, expires_at FROM sessions WHERE token = ?').bind(token).first();
      } catch { return json({ ok: false, error: 'Pipeline service is not configured.' }, 503); }
      if (!sess || Number(sess.expires_at) <= Date.now()) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
      const isAdmin = sess.role === 'admin';

      // Daily quota per account (admin is exempt).
      const limit = Math.max(1, parseInt((env && env.AI_DAILY_CALL_LIMIT) || '1200', 10) || 1200);
      const day = new Date().toISOString().slice(0, 10);
      try {
        await db.prepare('INSERT INTO ai_usage (email, day, calls) VALUES (?, ?, 0) ON CONFLICT(email, day) DO NOTHING').bind(sess.email, day).run();
        const row = await db.prepare('SELECT calls FROM ai_usage WHERE email = ? AND day = ?').bind(sess.email, day).first();
        const used = Number((row && row.calls) || 0);
        if (!isAdmin && used >= limit) {
          return json({ ok: false, error: 'Daily limit reached. Try again tomorrow or contact support.' }, 429);
        }
        await db.prepare('UPDATE ai_usage SET calls = calls + 1 WHERE email = ? AND day = ?').bind(sess.email, day).run();
      } catch {}

      let body = {};
      try { body = await request.json(); } catch { body = {}; }

      const emailOf = (o) => String((o && (o.url || o.href)) || '');
      const clean = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
      async function fetchJson(target, payload, ms, extraHeaders) {
        const ctl = new AbortController();
        const tid = setTimeout(() => ctl.abort(), ms || 30000);
        try {
          const headers = Object.assign({ 'Content-Type': 'application/json' }, extraHeaders || {});
          const res = await fetch(target, { method: 'POST', headers, body: JSON.stringify(payload), signal: ctl.signal });
          const text = await res.text();
          let data = null;
          try { data = JSON.parse(text); } catch { data = null; }
          return { status: res.status, ok: res.ok, data, text };
        } catch (err) { return { status: 0, ok: false, data: null, text: '' }; }
        finally { clearTimeout(tid); }
      }

      async function webSearch(query, max) {
        const calls = [];
        const fcKeys = Array.isArray(PIPELINE_KEYS.firecrawl) ? PIPELINE_KEYS.firecrawl : [];
        for (const key of fcKeys) {
          const r = await fetchJson('https://api.firecrawl.dev/v2/search', { query, limit: max }, 25000, { 'Authorization': 'Bearer ' + key });
          if (r.status === 402 || r.status === 401 || r.status === 429) { calls.push({ credits: 0 }); continue; }
          const j = r.data || {};
          let raw = null;
          if (Array.isArray(j.data)) raw = j.data;
          else if (j.data && Array.isArray(j.data.web)) raw = j.data.web;
          else if (Array.isArray(j.web)) raw = j.web;
          const list = (raw || []).filter(x => x && emailOf(x)).map(x => ({ title: x.title || 'Live source', url: emailOf(x), description: clean(x.description || x.snippet || x.content || '') }));
          calls.push({ credits: Number(j.creditsUsed || j.credits || 1) });
          if (list.length) return { results: list.slice(0, max), calls };
          if (r.ok) return { results: [], calls };
        }
        if (PIPELINE_KEYS.tavily) {
          const r = await fetchJson('https://api.tavily.com/search', { query, max_results: max, include_answer: false, api_key: PIPELINE_KEYS.tavily }, 20000);
          const raw = (r.data && Array.isArray(r.data.results)) ? r.data.results : [];
          const list = raw.filter(x => x && x.url).map(x => ({ title: x.title || 'Live source', url: String(x.url), description: clean(x.content || x.snippet || '') }));
          calls.push({ credits: 0 });
          if (list.length) return { results: list.slice(0, max), calls };
        }
        try {
          const ctl = new AbortController();
          const tid = setTimeout(() => ctl.abort(), 20000);
          let html = '';
          try {
            const res = await fetch('https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query), {
              headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' },
              signal: ctl.signal
            });
            html = await res.text();
          } finally { clearTimeout(tid); }
          const links = [];
          const snippets = [];
          const linkRe = /<a[^>]*class="[^"]*result__a[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
          const snipRe = /<a[^>]*class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>|<div[^>]*class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
          let m;
          while ((m = linkRe.exec(html)) !== null) {
            let href = m[1] || '';
            const uddg = href.match(/[?&]uddg=([^&]+)/);
            if (uddg) { try { href = decodeURIComponent(uddg[1]); } catch {} }
            if (href.startsWith('//')) href = 'https:' + href;
            const title = clean(m[2]);
            if (href.startsWith('http') && title) links.push({ url: href, title });
          }
          while ((m = snipRe.exec(html)) !== null) snippets.push(clean(m[1] || m[2] || ''));
          const results = [];
          for (let i = 0; i < links.length && results.length < max; i++) {
            results.push({ title: links[i].title, url: links[i].url, description: snippets[i] || '' });
          }
          calls.push({ credits: 0 });
          return { results, calls };
        } catch { return { results: [], calls }; }
      }

      if (url.pathname === '/api/pipeline/search') {
        const q = String(body.query || '').trim();
        const max = Math.max(1, Math.min(parseInt(body.limit, 10) || 5, 10));
        if (!q) return json({ ok: true, results: [], calls: [] });
        const out = await webSearch(q, max);
        return json({ ok: true, results: out.results, calls: out.calls });
      }

      if (url.pathname === '/api/pipeline/step') {
        const stepKey = String(body.step || '').trim();
        const spec = (stepKey && typeof PIPELINE_STEPS === 'object' && PIPELINE_STEPS[stepKey]) ? PIPELINE_STEPS[stepKey] : null;
        if (stepKey && !spec) return json({ ok: false, error: 'Unknown step.' }, 400);
        const vars = (body.vars && typeof body.vars === 'object') ? body.vars : {};
        const additionalInstruction = String(vars.additional_instruction || '').trim();
        const additionalMarker = 'ADDITIONAL INSTRUCTION (USER-SPECIFIED';
        const appendAdditionalInstruction = (text) => {
          let out = String(text || '');
          if (!additionalInstruction || out.includes(additionalMarker)) return out;
          return out + '\n\n' + additionalMarker + ' — apply naturally to the output; never violate mandatory internal-link, no-hallucination, or formatting safety rules; never mention these instructions in the output):\n' + additionalInstruction;
        };
        const applyAdditionalInstruction = (text) => {
          let out = String(text || '');
          const hadPlaceholder = /\{\{\s*additional_instruction\s*\}\}/i.test(out);
          out = out.replace(/\{\{\s*additional_instruction\s*\}\}/gi, additionalInstruction);
          if (!additionalInstruction) return out;
          return hadPlaceholder ? out : appendAdditionalInstruction(out);
        };
        const applyVars = (tpl) => {
          const raw = String(tpl || '');
          const hadPlaceholder = /\{\{\s*additional_instruction\s*\}\}/i.test(raw);
          const out = raw
            .replace(/\{\{\s*internal_links\s*\}\}/gi, String(vars.internal_links || '').trim() || 'None provided. (CRITICAL: Do NOT add, invent, or force any internal links. Leave internal links completely absent.)')
            .replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (m, k) => (k === 'additional_instruction' ? additionalInstruction : (vars[k] == null ? '' : String(vars[k]))));
          if (!additionalInstruction || hadPlaceholder) return out;
          return appendAdditionalInstruction(out);
        };
        const explicitSystem = (typeof body.system === 'string') ? body.system : '';
        const explicitUser = (typeof body.user === 'string') ? body.user : '';
        const systemPrompt = explicitSystem || (spec ? spec.systemPrompt : '');
        let userPrompt = explicitUser ? (body.additional_applied ? explicitUser : applyAdditionalInstruction(explicitUser)) : (spec ? applyVars(spec.userPrompt) : '');
        if (!userPrompt) return json({ ok: false, error: 'No prompt for this step.' }, 400);
        const alias = (body.model === 'analyst' || (spec && spec.model === 'analyst')) ? 'analyst' : 'writer';
        const temperature = (typeof body.temperature === 'number') ? body.temperature : ((spec && typeof spec.temp === 'number') ? spec.temp : 0.4);
        const requested = parseInt(body.max_tokens, 10) || (spec ? spec.maxTokens : 2000) || 2000;
        const maxTokens = Math.max(16, Math.min(requested, 16000));

        const chain = alias === 'analyst' ? ['analyst', 'writer'] : ['writer'];
        let lastError = null;
        for (const current of chain) {
          const target = PIPELINE_KEYS[current];
          if (!target || !target.key) { lastError = 'AI service is not configured.'; continue; }
          const payload = {
            model: target.model,
            temperature,
            max_tokens: maxTokens,
            messages: [
              ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
              { role: 'user', content: userPrompt }
            ]
          };
          payload.thinking = { type: 'disabled' };
          const r = await fetchJson(target.url, payload, 240000, { 'Authorization': 'Bearer ' + target.key });
          if (r.status === 402) return json({ ok: false, error: 'Quota is empty. Contact the administrator.', code: 'quota' }, 402);
          if (r.status === 429) { lastError = 'AI service is busy. Please retry in a moment.'; continue; }
          if (!r.ok || !r.data) { lastError = 'AI request failed (' + (r.status || 0) + ').'; continue; }
          const choice = (r.data.choices && r.data.choices[0]) || {};
          const output = (choice.message && choice.message.content) || '';
          if (!output) { lastError = 'AI returned an empty answer.'; continue; }
          const usage = r.data.usage || {};
          const inTok = Number(usage.prompt_tokens || usage.input_tokens || 0);
          const outTok = Number(usage.completion_tokens || usage.output_tokens || 0);
          const totalTok = Number(usage.total_tokens || 0);
          // Per-call usage log (fail-open: never blocks the answer).
          try {
            await db.prepare('INSERT INTO llm_usage_log (email, day, ts, step, model, input_tokens, output_tokens, total_tokens) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
              .bind(sess.email, day, Date.now(), stepKey || '', current, inTok, outTok, totalTok).run();
          } catch {}
          return json({
            ok: true,
            step: stepKey,
            output,
            model: current,
            finish_reason: choice.finish_reason || '',
            usage: {
              input_tokens: inTok,
              output_tokens: outTok,
              total_tokens: totalTok
            }
          });
        }
        return json({ ok: false, error: lastError || 'AI service is unreachable.' }, 502);
      }

      return json({ ok: false, error: 'Not found.' }, 404);
    }
