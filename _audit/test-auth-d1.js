// Local test: worker /api/auth/* endpoints with an in-memory D1 mock.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

class MockD1 {
  constructor() { this.users = []; this.sessions = []; this.bugs = []; }
  prepare(sql) {
    const db = this;
    let args = [];
    return {
      bind(...a) { args = a; return this; },
      async first() {
        if (/FROM users WHERE email = \?/.test(sql)) {
          const u = db.users.find(x => x.email === args[0]);
          if (!u) return null;
          if (/SELECT id FROM users/.test(sql)) return { id: u.id };
          return u;
        }
        if (/FROM sessions WHERE token = \?/.test(sql)) {
          return db.sessions.find(x => x.token === args[0]) || null;
        }
        throw new Error('Unhandled first SQL: ' + sql);
      },
      async all() {
        if (/FROM bug_reports/.test(sql)) {
          let rows = db.bugs.slice();
          let idx = 0;
          if (/reporter_email = \?/.test(sql)) {
            const email = args[idx++];
            rows = rows.filter(r => r.reporter_email === email);
          }
          if (/status = \?/.test(sql)) {
            const st = args[idx++];
            rows = rows.filter(r => r.status === st);
          }
          rows.sort((a, b) => b.created_at - a.created_at);
          return { results: rows };
        }
        throw new Error('Unhandled all SQL: ' + sql);
      },
      async run() {
        if (/DELETE FROM sessions WHERE expires_at < \?/.test(sql)) {
          db.sessions = db.sessions.filter(s => s.expires_at >= args[0]);
          return { success: true };
        }
        if (/DELETE FROM sessions WHERE token = \?/.test(sql)) {
          db.sessions = db.sessions.filter(s => s.token !== args[0]);
          return { success: true };
        }
        if (/INSERT INTO sessions/.test(sql)) {
          const [token, email, name, role, expires_at, created_at] = args;
          db.sessions.push({ token, email, name, role, expires_at, created_at });
          return { success: true };
        }
        if (/INSERT INTO users/.test(sql)) {
          const [id, name, email, password_hash, password_salt, role, created_at] = args;
          if (db.users.some(u => u.email === email)) throw new Error('UNIQUE constraint failed: users.email');
          db.users.push({ id, name, email, password_hash, password_salt, role, created_at });
          return { success: true };
        }
        if (/INSERT INTO bug_reports/.test(sql)) {
          const [id, reporter_email, reporter_name, reporter_role, title, description, area, severity, status, admin_note, created_at, updated_at] = args;
          db.bugs.push({ id, reporter_email, reporter_name, reporter_role, title, description, area, severity, status, admin_note, created_at, updated_at });
          return { success: true };
        }
        if (/UPDATE bug_reports SET status = \?, admin_note = \?, updated_at = \? WHERE id = \?/.test(sql)) {
          const [status, admin_note, updated_at, id] = args;
          const row = db.bugs.find(b => b.id === id);
          if (row) { row.status = status; row.admin_note = admin_note; row.updated_at = updated_at; }
          return { success: true };
        }
        if (/UPDATE bug_reports SET status = \?, updated_at = \? WHERE id = \?/.test(sql)) {
          const [status, updated_at, id] = args;
          const row = db.bugs.find(b => b.id === id);
          if (row) { row.status = status; row.updated_at = updated_at; }
          return { success: true };
        }
        if (/UPDATE bug_reports SET admin_note = \?, updated_at = \? WHERE id = \?/.test(sql)) {
          const [admin_note, updated_at, id] = args;
          const row = db.bugs.find(b => b.id === id);
          if (row) { row.admin_note = admin_note; row.updated_at = updated_at; }
          return { success: true };
        }
        throw new Error('Unhandled run SQL: ' + sql);
      }
    };
  }
}

(async () => {
  const tmp = path.join(os.tmpdir(), 'jdp-worker-auth-test-' + Date.now() + '.mjs');
  fs.copyFileSync('worker-deploy/worker.js', tmp);
  const worker = (await import(pathToFileURL(tmp).href)).default;
  fs.unlinkSync(tmp);

  const db = new MockD1();
  const env = { AUTH_DB: db };
  let pass = 0, fail = 0;
  function check(name, cond, extra) {
    if (cond) { pass++; console.log('PASS', name); }
    else { fail++; console.log('FAIL', name, extra || ''); }
  }
  async function call(p, opts) {
    const o = opts || {};
    const res = await worker.fetch(new Request('https://jdpwriter.com' + p, {
      method: o.method || 'POST',
      headers: Object.assign({ 'content-type': 'application/json' }, o.headers || {}),
      body: o.body ? JSON.stringify(o.body) : undefined
    }), env);
    let data = null;
    try { data = await res.json(); } catch {}
    return { status: res.status, data, headers: res.headers };
  }
  function auth(token) { return { Authorization: 'Bearer ' + token }; }

  // signup validations
  let r = await call('/api/auth/signup', { body: { name: 'A', email: 'a@b.com', password: 'secret1' } });
  check('signup short name rejected', r.status === 400);
  r = await call('/api/auth/signup', { body: { name: 'Siti', email: 'admin@jdpwriter.com', password: 'secret1' } });
  check('signup admin email rejected', r.status === 400);
  r = await call('/api/auth/signup', { body: { name: 'Siti', email: 'bad-email', password: 'secret1' } });
  check('signup bad email rejected', r.status === 400);
  r = await call('/api/auth/signup', { body: { name: 'Siti', email: 'siti@example.com', password: '123' } });
  check('signup short password rejected', r.status === 400);

  // signup success
  r = await call('/api/auth/signup', { body: { name: 'Siti', email: 'Siti@Example.com', password: 'secret1' } });
  check('signup success', r.status === 200 && r.data.ok && r.data.token && r.data.session.role === 'user' && r.data.session.email === 'siti@example.com', JSON.stringify(r));
  const userToken = r.data && r.data.token;
  check('user stored with hash+salt', db.users.length === 1 && db.users[0].password_hash.length === 64 && db.users[0].password_salt.length === 32 && db.users[0].password_hash !== 'secret1');

  // duplicate
  r = await call('/api/auth/signup', { body: { name: 'Siti 2', email: 'siti@example.com', password: 'secret2' } });
  check('duplicate email rejected', r.status === 409);

  // user login
  r = await call('/api/auth/login', { body: { role: 'user', email: 'siti@example.com', password: 'wrongpass' } });
  check('user login wrong password rejected', r.status === 401);
  r = await call('/api/auth/login', { body: { role: 'user', email: 'siti@example.com', password: 'secret1' } });
  check('user login success', r.status === 200 && r.data.ok && r.data.token && r.data.session.name === 'Siti');
  const loginToken = r.data && r.data.token;

  // me
  r = await call('/api/auth/me', { method: 'GET', headers: auth(loginToken) });
  check('me valid token', r.status === 200 && r.data.session.email === 'siti@example.com' && r.data.session.role === 'user');
  r = await call('/api/auth/me', { method: 'GET', headers: auth('deadbeef') });
  check('me invalid token 401', r.status === 401);
  r = await call('/api/auth/me', { method: 'GET' });
  check('me no token 401', r.status === 401);

  // admin login
  r = await call('/api/auth/login', { body: { role: 'admin', email: 'admin@jdpwriter.com', password: 'wrongpw' } });
  check('admin login wrong password rejected', r.status === 401);
  r = await call('/api/auth/login', { body: { role: 'admin', email: 'admin@jdpwriter.com', password: 'Ansel+123' } });
  check('admin login success (case-insensitive legacy password)', r.status === 200 && r.data.ok && r.data.session.role === 'admin');
  const adminToken = r.data && r.data.token;
  r = await call('/api/auth/me', { method: 'GET', headers: auth(adminToken) });
  check('admin me', r.status === 200 && r.data.session.role === 'admin');

  // logout
  r = await call('/api/auth/logout', { method: 'POST', headers: auth(loginToken) });
  check('logout ok', r.status === 200);
  r = await call('/api/auth/me', { method: 'GET', headers: auth(loginToken) });
  check('me after logout 401', r.status === 401);
  check('admin session still valid', (await call('/api/auth/me', { method: 'GET', headers: auth(adminToken) })).status === 200);

  // G-6: Developer Mode markup is served to admins only.
  r = await call('/api/ui/dev-shell', { method: 'GET' });
  check('dev-shell without token -> 401', r.status === 401);
  r = await call('/api/ui/dev-shell', { method: 'GET', headers: auth(userToken) });
  check('dev-shell with user token -> 403', r.status === 403, JSON.stringify(r));
  r = await call('/api/ui/dev-shell', { method: 'GET', headers: auth(adminToken) });
  check('dev-shell with admin token -> 200 and markup', r.status === 200 && r.data.ok && typeof r.data.devView === 'string' && r.data.devView.includes('id="dev-view"') && r.data.headerActions.includes('id="dev-header-actions"'), JSON.stringify({ status: r.status, ok: r.data && r.data.ok }));

  // Bug reports: any signed-in user can report; users see their own, admins monitor all.
  r = await call('/api/bugs', { method: 'POST', body: { title: 'No auth', description: 'Should be rejected because no token.' } });
  check('bug report without token -> 401', r.status === 401);
  r = await call('/api/bugs', { method: 'POST', headers: auth(userToken), body: { title: 'Ab', description: 'short' } });
  check('bug report short title -> 400', r.status === 400);
  r = await call('/api/bugs', { method: 'POST', headers: auth(userToken), body: { title: 'Tombol macet', description: 'Tombol unduh tidak merespons saat diklik.', area: 'Gambar AI', severity: 'high' } });
  check('user can submit bug report', r.status === 200 && r.data.ok && !!r.data.id, JSON.stringify(r));
  const userBugId = r.data && r.data.id;
  r = await call('/api/bugs', { method: 'POST', headers: auth(adminToken), body: { title: 'Laporan admin', description: 'Admin juga bisa melaporkan bug dari panel.', area: 'Panel', severity: 'high' } });
  check('admin can submit bug report', r.status === 200 && r.data.ok && !!r.data.id);
  const adminBugId = r.data && r.data.id;
  check('bug report row stores reporter role', db.bugs.length === 2 && db.bugs.some(b => b.id === adminBugId && b.reporter_role === 'admin'));
  r = await call('/api/bugs', { method: 'GET', headers: auth(userToken) });
  check('user sees only own bug reports', r.status === 200 && Array.isArray(r.data.reports) && r.data.reports.length === 1 && r.data.reports[0].id === userBugId, JSON.stringify(r.data));
  r = await call('/api/bugs', { method: 'GET', headers: auth(adminToken) });
  check('admin sees all bug reports', r.status === 200 && r.data.reports.length === 2 && r.data.reports.some(x => x.reporter_role === 'admin'), JSON.stringify(r.data));
  r = await call('/api/bugs?mine=1', { method: 'GET', headers: auth(adminToken) });
  check('admin mine filter returns own reports only', r.status === 200 && r.data.reports.length === 1 && r.data.reports[0].id === adminBugId);
  r = await call('/api/bugs?status=open', { method: 'GET', headers: auth(adminToken) });
  check('admin can filter bug reports by status', r.status === 200 && r.data.reports.length === 2);
  r = await call('/api/bugs/' + userBugId, { method: 'PATCH', headers: auth(userToken), body: { status: 'resolved' } });
  check('user cannot update bug report -> 403', r.status === 403);
  r = await call('/api/bugs/' + userBugId, { method: 'PATCH', headers: auth(adminToken), body: { status: 'bogus' } });
  check('admin invalid bug status -> 400', r.status === 400);
  r = await call('/api/bugs/' + userBugId, { method: 'PATCH', headers: auth(adminToken), body: { status: 'in_progress', admin_note: 'Sedang dicek oleh tim.' } });
  check('admin can update bug status and note', r.status === 200 && r.data.ok);
  r = await call('/api/bugs', { method: 'GET', headers: auth(userToken) });
  check('user sees admin status and note', r.status === 200 && r.data.reports[0].status === 'in_progress' && r.data.reports[0].admin_note === 'Sedang dicek oleh tim.');
  r = await call('/api/bugs', { method: 'OPTIONS' });
  check('bug API preflight allows PATCH', r.status === 204 && String(r.headers.get('access-control-allow-methods') || '').includes('PATCH'));

  // missing DB binding
  const resNoDb = await worker.fetch(new Request('https://jdpwriter.com/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }), {});
  check('missing D1 binding -> 503', resNoDb.status === 503);

  // CORS preflight
  const pre = await worker.fetch(new Request('https://jdpwriter.com/api/auth/login', { method: 'OPTIONS' }), env);
  check('OPTIONS preflight 204', pre.status === 204);

  console.log('\nRESULT:', pass, 'PASS /', fail, 'FAIL');
  process.exit(fail ? 1 : 0);
})().catch(err => { console.error(err); process.exit(1); });
