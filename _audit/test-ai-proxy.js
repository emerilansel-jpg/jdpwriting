// Functional test for the Worker AI proxy (/api/ai/chat, /api/ai/image).
// No real network call: global fetch is stubbed.
const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');

console.log('=== TEST SUITE: AI PROXY (/api/ai/*) ===\n');

const src = fs.readFileSync('worker-deploy/worker.js', 'utf8');
const tmp = path.join(os.tmpdir(), 'jdp-worker-proxy-test-' + Date.now() + '.mjs');
fs.writeFileSync(tmp, src);

// ── Mock D1 ───────────────────────────────────────────────────────────────────
function makeDb(state) {
  return {
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...a) { stmt.args = a; return stmt; },
        async first() {
          if (sql.includes('FROM sessions')) {
            const token = stmt.args[0];
            return state.sessions[token] || null;
          }
          if (sql.includes('SELECT calls FROM ai_usage')) {
            const [email, day] = stmt.args;
            return state.usage[email + '|' + day] === undefined ? null : { calls: state.usage[email + '|' + day] };
          }
          return null;
        },
        async run() {
          if (sql.includes('INSERT INTO ai_usage')) {
            const [email, day] = stmt.args;
            const k = email + '|' + day;
            if (state.usage[k] === undefined) state.usage[k] = 0;
            return { success: true };
          }
          if (sql.includes('UPDATE ai_usage')) {
            const [email, day] = stmt.args;
            const k = email + '|' + day;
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
function makeEnv(limit) {
  const state = {
    sessions: {
      'user-token': { token: 'user-token', email: 'user@test.com', role: 'user', expires_at: future },
      'admin-token': { token: 'admin-token', email: 'admin@jdpwriter.com', role: 'admin', expires_at: future }
    },
    usage: {}
  };
  return {
    state,
    env: { AUTH_DB: makeDb(state), AI_DAILY_CALL_LIMIT: String(limit || 1200) }
  };
}

let upstreamCalls = [];
function stubFetch(handler) {
  globalThis.fetch = async (url, opts) => {
    upstreamCalls.push({ url, opts });
    return handler(url, opts);
  };
}
function jsonResponse(obj, status) {
  return {
    ok: (status || 200) < 400,
    status: status || 200,
    text: async () => JSON.stringify(obj)
  };
}

function makeRequest(pathname, body, token, extraHeaders) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  Object.assign(headers, extraHeaders || {});
  return {
    method: 'POST',
    url: 'https://jdpwriter.com' + pathname,
    headers: { get: (k) => headers[k] || headers[k.toLowerCase()] || null },
    json: async () => body
  };
}

(async () => {
  const mod = await import('file://' + tmp.replace(/\\/g, '/'));
  const handler = mod.default;
  const call = (req, env) => handler.fetch(req, env, {});

  // 1. No session token -> 401
  {
    const { env } = makeEnv();
    stubFetch(() => jsonResponse({ choices: [] }));
    const res = await call(makeRequest('/api/ai/chat', { model: 'writer', messages: [{ role: 'user', content: 'hi' }] }), env);
    assert.strictEqual(res.status, 401, 'Proxy must reject requests without a session token');
    console.log('1. No token -> 401: PASS');
  }

  // 2. Unknown token -> 401
  {
    const { env } = makeEnv();
    const res = await call(makeRequest('/api/ai/chat', { model: 'writer', messages: [{ role: 'user', content: 'hi' }] }, 'nope'), env);
    assert.strictEqual(res.status, 401, 'Proxy must reject an unknown token');
    console.log('2. Unknown token -> 401: PASS');
  }

  // 3. Happy path: browser sends neutral alias, upstream gets the real model + key
  {
    const { env } = makeEnv();
    upstreamCalls = [];
    stubFetch(() => jsonResponse({ choices: [{ message: { content: 'hello' }, finish_reason: 'stop' }], usage: { prompt_tokens: 5, completion_tokens: 2, total_tokens: 7 } }));
    const res = await call(makeRequest('/api/ai/chat', { model: 'fact-check', temperature: 0.2, max_tokens: 300, messages: [{ role: 'user', content: 'hi' }] }, 'user-token'), env);
    assert.strictEqual(res.status, 200, 'Proxy must return 200 for a valid session');
    const payload = JSON.parse(await res.text());
    assert.strictEqual(payload.choices[0].message.content, 'hello', 'Proxy must pass the upstream payload through');
    assert.strictEqual(upstreamCalls.length, 1, 'Proxy must call upstream once');
    const sent = JSON.parse(upstreamCalls[0].opts.body);
    assert.strictEqual(sent.model, 'mimo-v2.6-flash', 'Alias "fact-check" must map to the real model server-side');
    assert.strictEqual(sent.thinking.type, 'disabled', 'Proxy must force thinking=disabled regardless of client input');
    assert.strictEqual(upstreamCalls[0].opts.headers.Authorization.indexOf('Bearer sk-'), 0, 'Upstream call must carry the server key');
    console.log('3. Alias mapping + server key + pass-through: PASS');
  }

  // 4. Browser never receives the key or the provider host in the response
  {
    const { env } = makeEnv();
    stubFetch(() => jsonResponse({ choices: [{ message: { content: 'ok' }, finish_reason: 'stop' }] }));
    const res = await call(makeRequest('/api/ai/chat', { model: 'writer', messages: [{ role: 'user', content: 'hi' }] }, 'user-token'), env);
    const text = await res.text();
    assert(!/sk-[a-z0-9]/i.test(text), 'Response must not contain an API key');
    assert(!/xiaomimimo|pesatrouter|mimo-v2/i.test(text), 'Response must not contain provider host or wire model');
    console.log('4. No key/host leak in response: PASS');
  }

  // 5. Daily quota -> 429 for a normal user
  {
    const { env, state } = makeEnv(2);
    const day = new Date().toISOString().slice(0, 10);
    state.usage['user@test.com|' + day] = 2;
    stubFetch(() => jsonResponse({ choices: [] }));
    const res = await call(makeRequest('/api/ai/chat', { model: 'writer', messages: [{ role: 'user', content: 'hi' }] }, 'user-token'), env);
    assert.strictEqual(res.status, 429, 'Over-quota user must get 429');
    console.log('5. Daily quota -> 429: PASS');
  }

  // 6. Admin is exempt from the quota
  {
    const { env, state } = makeEnv(1);
    const day = new Date().toISOString().slice(0, 10);
    state.usage['admin@jdpwriter.com|' + day] = 999;
    stubFetch(() => jsonResponse({ choices: [{ message: { content: 'ok' } }] }));
    const res = await call(makeRequest('/api/ai/chat', { model: 'writer', messages: [{ role: 'user', content: 'hi' }] }, 'admin-token'), env);
    assert.strictEqual(res.status, 200, 'Admin must always be allowed');
    console.log('6. Admin quota exemption: PASS');
  }

  // 7. Upstream 402 -> clean quota error
  {
    const { env } = makeEnv();
    stubFetch(() => jsonResponse({ error: { message: 'Insufficient balance' } }, 402));
    const res = await call(makeRequest('/api/ai/chat', { model: 'writer', messages: [{ role: 'user', content: 'hi' }] }, 'user-token'), env);
    assert.strictEqual(res.status, 402, 'Upstream 402 must map to 402');
    const payload = JSON.parse(await res.text());
    assert.strictEqual(payload.code, 'quota', 'Quota error must carry code=quota');
    assert(!/balance|xiao|mimo/i.test(payload.error), 'Quota message must not name the provider');
    console.log('7. Upstream 402 -> neutral quota error: PASS');
  }

  // 8. Image route
  {
    const { env } = makeEnv();
    upstreamCalls = [];
    stubFetch(() => jsonResponse({ data: [{ b64_json: 'AAA' }], usage: { cost: 0.03 } }));
    const res = await call(makeRequest('/api/ai/image', { prompt: 'a cat', negative_prompt: 'blur', size: '1024x1024' }, 'user-token'), env);
    assert.strictEqual(res.status, 200, 'Image proxy must return 200');
    const payload = JSON.parse(await res.text());
    assert.strictEqual(payload.data[0].b64_json, 'AAA', 'Image proxy must pass the image through');
    assert(upstreamCalls[0].url.indexOf('api.pesatrouter.com') >= 0, 'Image proxy must call the upstream endpoint');
    console.log('8. Image route pass-through: PASS');
  }

  // 9. Empty prompt -> 400
  {
    const { env } = makeEnv();
    const res = await call(makeRequest('/api/ai/image', { prompt: '   ' }, 'user-token'), env);
    assert.strictEqual(res.status, 400, 'Empty image prompt must be rejected');
    console.log('9. Empty image prompt -> 400: PASS');
  }

  try { fs.unlinkSync(tmp); } catch {}
  console.log('\n=== ALL AI PROXY TESTS PASSED ===');
})().catch((err) => {
  console.error('FAIL:', err && err.message);
  console.error(err && err.stack);
  process.exit(1);
});
