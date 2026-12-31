// FR-08 P2-P4: test the Worker pipeline API (/api/pipeline/step, /api/pipeline/search)
// and the neutral page. No real network call: global fetch is stubbed.
const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');

console.log('=== TEST SUITE: FR-08 PIPELINE API (server-side models, prompts, search) ===\n');

// ── 1. The served page must be vendor-free and prompt-free ────────────────────
const html = fs.readFileSync('admin-ui.html', 'utf8');
const dirty = (html.match(/firecrawl|mimo|pesat|tavily|xiaomimimo|jev/gi) || []);
assert.strictEqual(dirty.length, 0, 'served page must not name providers: ' + dirty.join(','));
assert(!html.includes('You are an expert SEO and search intelligence analyst'), 'step prompt text must not be in the page');
assert(!html.includes('n8n.jetdigitalpro.com'), 'automation host must not be in the page');
assert(!html.includes('const PRICING = {\n  \'mimo'), 'pricing must use aliases');
console.log('PASS served page has no vendor names, no prompts, no automation host');

// ── 2. Prompts module holds every step ───────────────────────────────────────
const promptsSrc = fs.readFileSync('scripts/pipeline-prompts.js', 'utf8');
const PIPELINE_STEPS = new Function(promptsSrc + '\nreturn PIPELINE_STEPS;')();
const keys = Object.keys(PIPELINE_STEPS);
assert(keys.length >= 20, 'expected 20+ steps, got ' + keys.length);
for (const key of ['research.serp', 'check.facts', 'write.article', 'link.external']) {
  assert(PIPELINE_STEPS[key], 'missing step: ' + key);
}
assert.strictEqual(PIPELINE_STEPS['check.facts'].model, 'analyst');
assert.strictEqual(PIPELINE_STEPS['write.article'].model, 'writer');
assert(PIPELINE_STEPS['write.article'].userPrompt.includes('{{keyword}}'), 'template keeps placeholders');
console.log('PASS prompts module holds', keys.length, 'neutral step keys');

// ── 3. Worker harness ───────────────────────────────────────────────────────
const src = fs.readFileSync('worker-deploy/worker.js', 'utf8');
const tmp = path.join(os.tmpdir(), 'jdp-worker-fr08-' + Date.now() + '.mjs');
fs.writeFileSync(tmp, src);

function makeDb(state) {
  return {
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...a) { stmt.args = a; return stmt; },
        async first() {
          if (sql.includes('FROM sessions')) return state.sessions[stmt.args[0]] || null;
          if (sql.includes('SELECT calls FROM ai_usage')) {
            const k = stmt.args[0] + '|' + stmt.args[1];
            return state.usage[k] === undefined ? null : { calls: state.usage[k] };
          }
          return null;
        },
        async run() {
          if (sql.includes('INSERT INTO ai_usage')) {
            const k = stmt.args[0] + '|' + stmt.args[1];
            if (state.usage[k] === undefined) state.usage[k] = 0;
            return { success: true };
          }
          if (sql.includes('INSERT INTO llm_usage_log')) {
            state.llmLog = state.llmLog || [];
            state.llmLog.push(stmt.args);
            return { success: true };
          }
          if (sql.includes('UPDATE ai_usage')) {
            const k = stmt.args[0] + '|' + stmt.args[1];
            state.usage[k] = (state.usage[k] || 0) + 1;
            return { success: true };
          }
          return { success: true };
        }
      };
      return stmt;
    }
  };
}
const future = Date.now() + 86400000;
function makeEnv() {
  const state = {
    sessions: {
      'user-token': { token: 'user-token', email: 'user@test.com', role: 'user', expires_at: future },
      'admin-token': { token: 'admin-token', email: 'admin@jdpwriter.com', role: 'admin', expires_at: future }
    },
    usage: {},
    llmLog: []
  };
  return { state, env: { AUTH_DB: makeDb(state), AI_DAILY_CALL_LIMIT: '1200' } };
}

let upstream = [];
function stubFetch(handler) {
  globalThis.fetch = async (url, opts) => {
    upstream.push({ url: String(url), body: opts && opts.body ? JSON.parse(opts.body) : null, headers: (opts && opts.headers) || {} });
    return handler(String(url), opts);
  };
}
function jsonResponse(obj, status) {
  return {
    ok: (status || 200) < 400,
    status: status || 200,
    text: async () => JSON.stringify(obj),
    json: async () => obj
  };
}
function makeRequest(pathname, body, token) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  return {
    method: 'POST',
    url: 'https://jdpwriter.com' + pathname,
    headers: { get: (k) => headers[k] || headers[k.toLowerCase()] || null },
    json: async () => body
  };
}

(async () => {
  const mod = await import('file://' + tmp.replace(/\\/g, '/'));
  const call = (req, env) => mod.default.fetch(req, env, {});

  // 3a. Auth gates
  let r = await call(makeRequest('/api/pipeline/step', { step: 'research.serp' }), makeEnv().env);
  assert.strictEqual(r.status, 401, 'step route must require a session');
  r = await call(makeRequest('/api/pipeline/search', { query: 'x' }, 'user-token'), makeEnv().env);
  assert.strictEqual(r.status, 200, 'search route works for a normal user');
  console.log('PASS auth gates on the pipeline API');

  // 3b. Unknown step
  upstream = [];
  r = await call(makeRequest('/api/pipeline/step', { step: 'nope.nope' }, 'user-token'), makeEnv().env);
  assert.strictEqual(r.status, 400, 'unknown step must be rejected');
  assert.strictEqual(upstream.length, 0);
  console.log('PASS unknown step is rejected before any upstream call');

  // 3c. Writer step: server prompt + server model, vars substituted
  upstream = [];
  stubFetch(() => jsonResponse({ choices: [{ message: { content: '{"ok":true}' }, finish_reason: 'stop' }], usage: { prompt_tokens: 120, completion_tokens: 30, total_tokens: 150 } }));
  r = await call(makeRequest('/api/pipeline/step', { step: 'research.serp', vars: { keyword: 'jade plant', live_search_data: 'SRC' } }, 'user-token'), makeEnv().env);
  const body = await r.json();
  assert.strictEqual(body.ok, true, JSON.stringify(body));
  assert.strictEqual(body.model, 'writer');
  assert.strictEqual(body.usage.input_tokens, 120);
  assert.strictEqual(upstream.length, 1);
  assert.strictEqual(upstream[0].body.model, 'mimo-v2.6-flash', 'server maps the alias to the wire model');
  const stepAuth = upstream[0].headers.Authorization || upstream[0].headers.authorization || '';
  assert(/^Bearer\s+\S+/.test(stepAuth), 'LLM request must carry the server-side API key');
  const sent = upstream[0].body.messages.map(m => m.content).join('\n');
  assert(sent.includes('jade plant'), 'keyword must be substituted server-side');
  assert(!sent.includes('{{keyword}}'), 'no unresolved placeholder may reach the model');
  assert(sent.includes('live web search'), 'prompt text comes from the server module');
  console.log('PASS step route renders the server prompt and hides the wire model');

  // 3d. Fact-check step runs on the flash model only (no pro model)
  upstream = [];
  stubFetch(() => jsonResponse({ choices: [{ message: { content: 'ok' }, finish_reason: 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 } }));
  r = await call(makeRequest('/api/pipeline/step', { step: 'check.facts', vars: { keyword: 'jade plant', article: 'A', info_gain: 'B', eeat_hcu_eav_analysis: 'C' } }, 'user-token'), makeEnv().env);
  const fc = await r.json();
  assert.strictEqual(fc.ok, true, JSON.stringify(fc));
  assert.strictEqual(fc.model, 'analyst');
  assert.strictEqual(upstream.length, 1);
  assert.strictEqual(upstream[0].body.model, 'mimo-v2.6-flash', 'fact-check must use the flash model');
  assert(upstream.every(u => /^Bearer\s+\S+/.test(u.headers.Authorization || u.headers.authorization || '')), 'attempt must carry the server-side API key');
  console.log('PASS fact-check step uses the flash model only');

  // 3d2. Each LLM call appends one usage log row (email, day, step, tokens)
  const logEnv = makeEnv();
  upstream = [];
  stubFetch(() => jsonResponse({ choices: [{ message: { content: 'ok' }, finish_reason: 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 } }));
  r = await call(makeRequest('/api/pipeline/step', { step: 'check.facts', vars: { keyword: 'jade plant', article: 'A', info_gain: 'B', eeat_hcu_eav_analysis: 'C' } }, 'user-token'), logEnv.env);
  assert.strictEqual((await r.json()).ok, true);
  assert.strictEqual(logEnv.state.llmLog.length, 1, 'one usage log row per LLM call');
  const row = logEnv.state.llmLog[0];
  assert.strictEqual(row[0], 'user@test.com');
  assert.strictEqual(row[3], 'check.facts');
  assert.strictEqual(row[4], 'analyst');
  assert.strictEqual(row[5], 10);
  assert.strictEqual(row[6], 5);
  assert.strictEqual(row[7], 15);
  console.log('PASS every LLM call logs usage (step, model, tokens)');

  // 3e. Quota error is passed through with a neutral message
  stubFetch(() => jsonResponse({ error: 'no balance' }, 402));
  r = await call(makeRequest('/api/pipeline/step', { step: 'write.article', vars: { keyword: 'x' } }, 'user-token'), makeEnv().env);
  assert.strictEqual(r.status, 402);
  const quota = await r.json();
  assert.strictEqual(quota.code, 'quota');
  assert(!/mimo|pesat/i.test(quota.error), 'quota error must not name a provider');
  console.log('PASS quota error is neutral');

  // 3f. Search failover: both search keys dead -> backup -> duckduckgo
  upstream = [];
  stubFetch((url) => {
    if (url.includes('firecrawl')) return jsonResponse({ error: 'quota' }, 402);
    if (url.includes('tavily')) return jsonResponse({ results: [{ title: 'T', url: 'https://example.com/t', content: 'snippet' }] });
    return jsonResponse({});
  });
  r = await call(makeRequest('/api/pipeline/search', { query: 'jade plant', limit: 3 }, 'user-token'), makeEnv().env);
  const search = await r.json();
  assert.strictEqual(search.ok, true);
  assert.strictEqual(search.results.length, 1);
  assert.strictEqual(search.results[0].url, 'https://example.com/t');
  assert(upstream.some(u => u.url.includes('firecrawl')), 'search must try the primary engine first');
  assert(upstream.some(u => u.url.includes('tavily')), 'search must fall back to the backup engine');
  const fcCalls = upstream.filter(u => u.url.includes('firecrawl'));
  assert.strictEqual(fcCalls.length, 2, 'both search keys are tried');
  assert(fcCalls.every(u => /^Bearer\s+\S+/.test(u.headers.Authorization || u.headers.authorization || '')), 'search requests must carry the server-side API key');
  const tvCall = upstream.find(u => u.url.includes('tavily'));
  assert(tvCall && tvCall.body && typeof tvCall.body.api_key === 'string' && tvCall.body.api_key.length > 0, 'backup search request must carry the server-side API key');
  console.log('PASS search failover stays on the server');

  // 3g. Stop-run route is admin only
  r = await call(makeRequest('/api/ui/stop-runs', {}, 'user-token'), makeEnv().env);
  assert.strictEqual(r.status, 403, 'stop-run must reject a normal user');
  r = await call(makeRequest('/api/ui/stop-runs', {}, 'admin-token'), makeEnv().env);
  assert.strictEqual(r.status, 200, 'stop-run works for an admin');
  console.log('PASS stop-run route is admin only');

  // 3h. Browser bundle calls the neutral routes
  assert(html.includes("fetch('/api/pipeline/step'"), 'browser must call /api/pipeline/step');
  assert(html.includes("fetch('/api/pipeline/search'"), 'browser must call /api/pipeline/search');
  assert(html.includes("fetch('/api/ui/stop-runs'"), 'browser must call /api/ui/stop-runs');
  assert(!html.includes('x-ai-key') && !html.includes('Bearer \' + (keys'), 'no provider key in the page');
  console.log('PASS browser uses the neutral routes only');

  console.log('\nALL PASS');
})().catch(err => {
  console.error('FAIL:', err && err.message);
  process.exit(1);
});
