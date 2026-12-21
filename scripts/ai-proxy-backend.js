    // ─── AI PROXY (server-side keys, neutral route names) ───────────────────
    // The browser never sees a provider host, model name or API key.
    // Requires a valid session (D1). Admin sessions can override a key.
    if (url.pathname.indexOf('/api/ai/') === 0) {
      const AI_PROXY_KEYS = null; // BUILD_INJECT_AI_KEYS
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405);
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'AI service is not configured.' }, 503);

      const auth = request.headers.get('Authorization') || '';
      const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
      if (!token) return json({ ok: false, error: 'Please login again.' }, 401);
      let sess = null;
      try {
        sess = await db.prepare('SELECT token, email, role, expires_at FROM sessions WHERE token = ?').bind(token).first();
      } catch { return json({ ok: false, error: 'AI service is not configured.' }, 503); }
      if (!sess || Number(sess.expires_at) <= Date.now()) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
      const isAdmin = sess.role === 'admin';

      // Daily call quota per account (admin is exempt). Fail-open if the table is missing.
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

      const keyOverride = isAdmin ? String(request.headers.get('x-ai-key') || '').trim() : '';

      if (url.pathname === '/api/ai/chat') {
        const kind = body.model === 'fact-check' ? 'fact-check' : 'writer';
        const target = AI_PROXY_KEYS.chat[kind];
        const apiKey = keyOverride || target.key;
        if (!apiKey) return json({ ok: false, error: 'AI service is not configured.' }, 503);
        const messages = Array.isArray(body.messages) ? body.messages : [];
        if (!messages.length) return json({ ok: false, error: 'No message sent.' }, 400);
        const upstreamBody = {
          model: target.model,
          temperature: typeof body.temperature === 'number' ? body.temperature : 0.4,
          max_tokens: Math.max(16, Math.min(parseInt(body.max_tokens, 10) || 1200, 16000)),
          messages: messages
        };
        upstreamBody.thinking = { type: 'disabled' };
        try {
          const upstream = await fetch(target.url, {
            method: 'POST',
            headers: { 'Authorization': 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
            body: JSON.stringify(upstreamBody)
          });
          const text = await upstream.text();
          if (!upstream.ok) {
            if (upstream.status === 402) return json({ ok: false, error: 'Quota is empty. Contact the administrator.', code: 'quota' }, 402);
            if (upstream.status === 429) return json({ ok: false, error: 'AI service is busy. Please retry in a moment.' }, 429);
            return json({ ok: false, error: 'AI request failed (' + upstream.status + ').' }, 502);
          }
          let data = null;
          try { data = JSON.parse(text); } catch { return json({ ok: false, error: 'AI response was not valid JSON.' }, 502); }
          return new Response(text, { headers: cors });
        } catch (err) {
          return json({ ok: false, error: 'AI service is unreachable.' }, 502);
        }
      }

      if (url.pathname === '/api/ai/image') {
        const apiKey = keyOverride || AI_PROXY_KEYS.image.key;
        if (!apiKey) return json({ ok: false, error: 'Image service is not configured.' }, 503);
        const prompt = String(body.prompt || '').trim();
        if (!prompt) return json({ ok: false, error: 'Prompt is empty.' }, 400);
        const upstreamBody = {
          prompt: prompt,
          negative_prompt: String(body.negative_prompt || ''),
          n: 1,
          size: String(body.size || '1792x1024')
        };
        try {
          const upstream = await fetch(AI_PROXY_KEYS.image.url, {
            method: 'POST',
            headers: {
              'Authorization': 'Bearer ' + apiKey,
              'Content-Type': 'application/json',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            body: JSON.stringify(upstreamBody)
          });
          const text = await upstream.text();
          if (!upstream.ok) {
            if (upstream.status === 402) return json({ ok: false, error: 'Quota is empty. Contact the administrator.', code: 'quota' }, 402);
            return json({ ok: false, error: 'Image request failed (' + upstream.status + ').' }, 502);
          }
          return new Response(text, { headers: cors });
        } catch (err) {
          return json({ ok: false, error: 'Image service is unreachable.' }, 502);
        }
      }

      return json({ ok: false, error: 'Not found.' }, 404);
    }
