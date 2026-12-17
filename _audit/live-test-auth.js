// Live smoke test for D1 auth endpoints on https://jdpwriter.com, then remove the test user.
const fs = require('fs');
const BASE = process.env.AUTH_BASE || 'https://jdpwriter.com';
const TEST_EMAIL = 'auth-smoke-' + Date.now() + '@example.com';
const TEST_PASS = 'smoke-pass-123';

function getToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN.trim();
  const envContent = fs.readFileSync('.env', 'utf8');
  const m = envContent.match(/CLOUDFLARE_API_TOKEN=([^\s\r\n]+)/);
  return m ? m[1].trim() : '';
}
function getDbId() {
  const toml = fs.readFileSync('worker-deploy/wrangler.toml', 'utf8');
  const m = toml.match(/database_id\s*=\s*"([^"]+)"/);
  return m ? m[1] : '';
}

async function call(path, opts) {
  const o = opts || {};
  const res = await fetch(BASE + path, {
    method: o.method || 'POST',
    headers: Object.assign({ 'content-type': 'application/json' }, o.headers || {}),
    body: o.body ? JSON.stringify(o.body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch {}
  return { status: res.status, data };
}
const auth = (t) => ({ Authorization: 'Bearer ' + t });

(async () => {
  let pass = 0, fail = 0;
  const check = (name, cond, extra) => {
    if (cond) { pass++; console.log('PASS', name); }
    else { fail++; console.log('FAIL', name, extra || ''); }
  };

  let r = await call('/api/auth/me', { method: 'GET' });
  check('live: /api/auth/me no token -> 401 JSON', r.status === 401 && r.data && r.data.ok === false, JSON.stringify(r));

  r = await call('/api/auth/signup', { body: { name: 'Smoke Test', email: TEST_EMAIL, password: TEST_PASS } });
  check('live: signup user', r.status === 200 && r.data && r.data.ok && r.data.token && r.data.session.role === 'user', JSON.stringify(r));
  const userToken = r.data && r.data.token;

  r = await call('/api/auth/signup', { body: { name: 'Smoke Test', email: TEST_EMAIL, password: TEST_PASS } });
  check('live: duplicate signup -> 409', r.status === 409, JSON.stringify(r));

  r = await call('/api/auth/login', { body: { role: 'user', email: TEST_EMAIL, password: 'wrong-password' } });
  check('live: wrong user password -> 401', r.status === 401, JSON.stringify(r));

  r = await call('/api/auth/login', { body: { role: 'user', email: TEST_EMAIL, password: TEST_PASS } });
  check('live: user login', r.status === 200 && r.data && r.data.ok && r.data.token, JSON.stringify(r));
  const loginToken = r.data && r.data.token;

  r = await call('/api/auth/me', { method: 'GET', headers: auth(loginToken) });
  check('live: /api/auth/me valid token', r.status === 200 && r.data && r.data.session && r.data.session.email === TEST_EMAIL, JSON.stringify(r));

  r = await call('/api/auth/login', { body: { role: 'admin', email: 'admin@jdpwriter.com', password: 'jdp+123' } });
  check('live: admin login', r.status === 200 && r.data && r.data.session && r.data.session.role === 'admin', JSON.stringify(r));
  const adminToken = r.data && r.data.token;

  r = await call('/api/auth/logout', { method: 'POST', headers: auth(loginToken) });
  check('live: logout', r.status === 200 && r.data && r.data.ok, JSON.stringify(r));

  r = await call('/api/auth/me', { method: 'GET', headers: auth(loginToken) });
  check('live: me after logout -> 401', r.status === 401, JSON.stringify(r));

  if (adminToken) await call('/api/auth/logout', { method: 'POST', headers: auth(adminToken) });
  // cleanup: delete test user + its sessions from D1
  const token = getToken();
  const dbId = getDbId();
  const cleanupSql = "DELETE FROM sessions WHERE email = '" + TEST_EMAIL.replace(/'/g, "''") + "'; DELETE FROM users WHERE email = '" + TEST_EMAIL.replace(/'/g, "''") + "';";
  const cleanRes = await fetch('https://api.cloudflare.com/client/v4/accounts/d5cb3e4213b6aa69dbc2feb1499af77a/d1/database/' + dbId + '/query', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ sql: cleanupSql })
  });
  const cleanData = await cleanRes.json().catch(() => ({}));
  console.log('cleanup:', cleanRes.status, cleanData.success ? 'OK' : JSON.stringify(cleanData.errors || cleanData));

  console.log('\nRESULT:', pass, 'PASS /', fail, 'FAIL');
  process.exit(fail ? 1 : 0);
})().catch(err => { console.error(err); process.exit(1); });
