// Live smoke test for bug report endpoints on https://jdpwriter.com, then remove test data.
const fs = require('fs');
const BASE = process.env.AUTH_BASE || 'https://jdpwriter.com';
const TEST_EMAIL = 'bug-smoke-' + Date.now() + '@example.com';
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
  const createdIds = [];
  let userToken = '', adminToken = '', userEmail = TEST_EMAIL;

  try {
    let r = await call('/api/bugs', { method: 'GET' });
    check('live: /api/bugs no token -> 401', r.status === 401, JSON.stringify(r));

    r = await call('/api/auth/signup', { body: { name: 'Bug Smoke', email: TEST_EMAIL, password: TEST_PASS } });
    check('live: signup test user', r.status === 200 && r.data && r.data.ok && r.data.token, JSON.stringify(r));
    userToken = r.data && r.data.token;

    r = await call('/api/auth/login', { body: { role: 'admin', email: 'admin@jdpwriter.com', password: 'jdp+123' } });
    check('live: admin login', r.status === 200 && r.data && r.data.ok && r.data.token, JSON.stringify(r));
    adminToken = r.data && r.data.token;

    r = await call('/api/bugs', { method: 'POST', headers: auth(userToken), body: { title: 'Smoke test user bug', description: 'Laporan bug uji coba dari akun user untuk smoke test live.', area: 'Pipeline / Artikel', severity: 'high' } });
    check('live: user submits bug', r.status === 200 && r.data && r.data.ok && !!r.data.id, JSON.stringify(r));
    const userBugId = r.data && r.data.id;
    if (userBugId) createdIds.push(userBugId);

    r = await call('/api/bugs', { method: 'POST', headers: auth(adminToken), body: { title: 'Smoke test admin bug', description: 'Laporan bug uji coba dari akun admin untuk smoke test live.', area: 'Tampilan', severity: 'low' } });
    check('live: admin submits bug', r.status === 200 && r.data && r.data.ok && !!r.data.id, JSON.stringify(r));
    const adminBugId = r.data && r.data.id;
    if (adminBugId) createdIds.push(adminBugId);

    r = await call('/api/bugs', { method: 'GET', headers: auth(userToken) });
    const userList = (r.data && r.data.reports) || [];
    check('live: user sees own bug only', r.status === 200 && userList.length === 1 && userList[0].id === userBugId, JSON.stringify(r.data));

    r = await call('/api/bugs', { method: 'GET', headers: auth(adminToken) });
    const adminList = (r.data && r.data.reports) || [];
    check('live: admin sees both bug reports', r.status === 200 && adminList.some(x => x.id === userBugId) && adminList.some(x => x.id === adminBugId), 'count=' + adminList.length);

    r = await call('/api/bugs/' + encodeURIComponent(userBugId || ''), { method: 'PATCH', headers: auth(userToken), body: { status: 'resolved' } });
    check('live: user cannot update bug -> 403', r.status === 403, JSON.stringify(r));

    r = await call('/api/bugs/' + encodeURIComponent(userBugId || ''), { method: 'PATCH', headers: auth(adminToken), body: { status: 'in_progress', admin_note: 'Sedang diperiksa (smoke test).' } });
    check('live: admin updates status and note', r.status === 200 && r.data && r.data.ok, JSON.stringify(r));

    r = await call('/api/bugs', { method: 'GET', headers: auth(userToken) });
    const updated = ((r.data && r.data.reports) || [])[0] || {};
    check('live: user sees status and admin note', updated.status === 'in_progress' && updated.admin_note === 'Sedang diperiksa (smoke test).', JSON.stringify(updated));
  } finally {
    if (userToken) await call('/api/auth/logout', { method: 'POST', headers: auth(userToken) }).catch(() => {});
    if (adminToken) await call('/api/auth/logout', { method: 'POST', headers: auth(adminToken) }).catch(() => {});
    const token = getToken();
    const dbId = getDbId();
    if (token && dbId) {
      const ids = createdIds.map(id => "'" + String(id).replace(/'/g, "''") + "'").join(',');
      const sql = (ids ? 'DELETE FROM bug_reports WHERE id IN (' + ids + '); ' : '')
        + "DELETE FROM sessions WHERE email = '" + userEmail.replace(/'/g, "''") + "'; "
        + "DELETE FROM users WHERE email = '" + userEmail.replace(/'/g, "''") + "';";
      const cleanRes = await fetch('https://api.cloudflare.com/client/v4/accounts/d5cb3e4213b6aa69dbc2feb1499af77a/d1/database/' + dbId + '/query', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'content-type': 'application/json' },
        body: JSON.stringify({ sql })
      });
      const cleanData = await cleanRes.json().catch(() => ({}));
      console.log('cleanup:', cleanRes.status, cleanData.success ? 'OK' : JSON.stringify(cleanData.errors || cleanData));
    }
  }

  console.log('\nRESULT:', pass, 'PASS /', fail, 'FAIL');
  process.exit(fail ? 1 : 0);
})().catch(err => { console.error(err); process.exit(1); });
