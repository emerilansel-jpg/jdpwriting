    // ─── AUTH API (Cloudflare D1) ────────────────────────────────────────────
    if (url.pathname.indexOf('/api/auth/') === 0 || url.pathname === '/api/ui/dev-shell' || url.pathname.indexOf('/api/bugs') === 0) {
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      const ADMIN_EMAIL = 'admin@jdpwriter.com';
      const ADMIN_NAME = 'Admin';
      const ADMIN_PASSWORDS = ['ansel+123', 'jdp+123', 'jdp123', 'ansel123', 'jdp', 'ansel'];
      const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'Auth database is not configured.' }, 503);

      const bytesToHex = (buf) => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      const hexToBytes = (hex) => {
        const out = new Uint8Array(hex.length / 2);
        for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
        return out;
      };
      const randomHex = (n) => bytesToHex(crypto.getRandomValues(new Uint8Array(n)));
      async function hashPassword(password, saltHex) {
        const enc = new TextEncoder();
        const salt = saltHex ? hexToBytes(saltHex) : crypto.getRandomValues(new Uint8Array(16));
        const key = await crypto.subtle.importKey('raw', enc.encode(String(password || '')), 'PBKDF2', false, ['deriveBits']);
        const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, key, 256);
        return { hash: bytesToHex(bits), salt: bytesToHex(salt) };
      }
      function safeEqual(a, b) {
        if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
        let out = 0;
        for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return out === 0;
      }
      async function createSession(email, role, name) {
        const token = randomHex(32);
        const now = Date.now();
        const expiresAt = now + SESSION_TTL_MS;
        try { await db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run(); } catch {}
        await db.prepare('INSERT INTO sessions (token, email, name, role, expires_at, created_at) VALUES (?, ?, ?, ?, ?, ?)')
          .bind(token, email, name, role, expiresAt, now).run();
        return { token, session: { role, email, name, expiresAt } };
      }
      async function requireSession() {
        const auth = request.headers.get('Authorization') || '';
        const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
        if (!token) return null;
        const row = await db.prepare('SELECT token, email, name, role, expires_at FROM sessions WHERE token = ?').bind(token).first();
        if (!row) return null;
        if (Number(row.expires_at) <= Date.now()) {
          try { await db.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run(); } catch {}
          return null;
        }
        return { token, session: { role: row.role, email: row.email, name: row.name, expiresAt: Number(row.expires_at) } };
      }
      async function readBody() {
        try { return await request.json(); } catch { return {}; }
      }

      try {
        if (url.pathname === '/api/auth/signup' && request.method === 'POST') {
          const body = await readBody();
          const name = String(body.name || '').trim();
          const email = String(body.email || '').trim().toLowerCase();
          const password = String(body.password || '');
          if (name.length < 2) return json({ ok: false, error: 'Name must be at least 2 characters.' }, 400);
          if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'Enter a valid email address.' }, 400);
          if (email === ADMIN_EMAIL) return json({ ok: false, error: 'This email is reserved for the default admin.' }, 400);
          if (password.length < 6) return json({ ok: false, error: 'Password must be at least 6 characters.' }, 400);
          const existing = await db.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
          if (existing) return json({ ok: false, error: 'Email is already registered. Please login.' }, 409);
          const ph = await hashPassword(password);
          const now = Date.now();
          try {
            await db.prepare('INSERT INTO users (id, name, email, password_hash, password_salt, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
              .bind(randomHex(16), name, email, ph.hash, ph.salt, 'user', now).run();
          } catch (err) {
            const msg = String(err && err.message || err);
            if (msg.toLowerCase().indexOf('unique') >= 0) return json({ ok: false, error: 'Email is already registered. Please login.' }, 409);
            throw err;
          }
          const created = await createSession(email, 'user', name);
          return json({ ok: true, token: created.token, session: created.session });
        }

        if (url.pathname === '/api/auth/login' && request.method === 'POST') {
          const body = await readBody();
          const role = body.role === 'admin' ? 'admin' : 'user';
          const email = String(body.email || '').trim().toLowerCase();
          const password = String(body.password || '');
          if (role === 'admin') {
            if (email !== ADMIN_EMAIL || !ADMIN_PASSWORDS.includes(password.trim().toLowerCase())) {
              return json({ ok: false, error: 'Incorrect admin email or password.' }, 401);
            }
            const created = await createSession(ADMIN_EMAIL, 'admin', ADMIN_NAME);
            return json({ ok: true, token: created.token, session: created.session });
          }
          const user = await db.prepare('SELECT id, name, email, password_hash, password_salt FROM users WHERE email = ?').bind(email).first();
          if (!user) return json({ ok: false, error: 'Incorrect email or password.' }, 401);
          const ph = await hashPassword(password, user.password_salt);
          if (!safeEqual(ph.hash, user.password_hash)) return json({ ok: false, error: 'Incorrect email or password.' }, 401);
          const created = await createSession(user.email, 'user', user.name);
          return json({ ok: true, token: created.token, session: created.session });
        }

        if (url.pathname === '/api/auth/me' && request.method === 'GET') {
          const found = await requireSession();
          if (!found) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
          return json({ ok: true, token: found.token, session: found.session });
        }

        if (url.pathname === '/api/auth/logout' && request.method === 'POST') {
          const auth = request.headers.get('Authorization') || '';
          const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
          if (token) {
            try { await db.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run(); } catch {}
          }
          return json({ ok: true });
        }

        // G-6: Developer Mode markup is served to an admin session only.
        if (url.pathname === '/api/ui/dev-shell') {
          const found = await requireSession();
          if (!found) return json({ ok: false, error: 'Login required.' }, 401);
          if (found.session.role !== 'admin') return json({ ok: false, error: 'Admin only.' }, 403);
          const shell = (typeof DEV_SHELL === 'object' && DEV_SHELL) ? DEV_SHELL : { headerActions: '', devView: '' };
          // FR-08 P3: step prompts are shipped with the admin shell only.
          return json({ ok: true, headerActions: shell.headerActions, devView: shell.devView, stepPrompts: shell.stepPrompts || {} });
        }

        // Bug reports: any logged-in user can submit; admin can list all and update status.
        if (url.pathname === '/api/bugs' || url.pathname.indexOf('/api/bugs/') === 0) {
          const found = await requireSession();
          if (!found) return json({ ok: false, error: 'Login required.' }, 401);
          const isAdmin = found.session.role === 'admin';
          const now = Date.now();

          if (url.pathname === '/api/bugs' && request.method === 'POST') {
            const body = await readBody();
            const title = String(body.title || '').trim().slice(0, 200);
            const description = String(body.description || '').trim().slice(0, 4000);
            const severityRaw = String(body.severity || 'medium').trim().toLowerCase();
            const severity = ['low', 'medium', 'high', 'critical'].indexOf(severityRaw) >= 0 ? severityRaw : 'medium';
            const area = String(body.area || '').trim().slice(0, 120);
            if (title.length < 3) return json({ ok: false, error: 'Title must be at least 3 characters.' }, 400);
            if (description.length < 10) return json({ ok: false, error: 'Description must be at least 10 characters.' }, 400);
            const id = randomHex(12);
            try {
              await db.prepare('INSERT INTO bug_reports (id, reporter_email, reporter_name, reporter_role, title, description, area, severity, status, admin_note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
                .bind(id, found.session.email, found.session.name || found.session.email, found.session.role, title, description, area, severity, 'open', '', now, now).run();
            } catch (err) {
              return json({ ok: false, error: 'Could not save bug report.' }, 500);
            }
            return json({ ok: true, id: id });
          }

          if (url.pathname === '/api/bugs' && request.method === 'GET') {
            const statusFilter = String(url.searchParams.get('status') || '').trim().toLowerCase();
            const allowedStatus = ['open', 'in_progress', 'resolved', 'closed'];
            const hasStatus = allowedStatus.indexOf(statusFilter) >= 0;
            let sql = 'SELECT id, reporter_email, reporter_name, reporter_role, title, description, area, severity, status, admin_note, created_at, updated_at FROM bug_reports';
            const binds = [];
            const where = [];
            const mineOnly = url.searchParams.get('mine') === '1';
            if (!isAdmin || mineOnly) { where.push('reporter_email = ?'); binds.push(found.session.email); }
            if (hasStatus) { where.push('status = ?'); binds.push(statusFilter); }
            if (where.length) sql += ' WHERE ' + where.join(' AND ');
            sql += ' ORDER BY created_at DESC LIMIT 200';
            let rows = [];
            try {
              const stmt = db.prepare(sql);
              const res = binds.length ? await stmt.bind(...binds).all() : await stmt.all();
              rows = (res && Array.isArray(res.results)) ? res.results : [];
            } catch (err) {
              return json({ ok: false, error: 'Could not load bug reports.' }, 500);
            }
            const reports = rows.map(r => ({
              id: r.id,
              reporter_email: r.reporter_email,
              reporter_name: r.reporter_name,
              reporter_role: r.reporter_role,
              title: r.title,
              description: r.description,
              area: r.area || '',
              severity: r.severity,
              status: r.status,
              admin_note: r.admin_note || '',
              created_at: Number(r.created_at || 0),
              updated_at: Number(r.updated_at || 0)
            }));
            return json({ ok: true, reports: reports });
          }

          const idMatch = url.pathname.match(/^\/api\/bugs\/([^\/]+)$/);
          if (idMatch && request.method === 'PATCH') {
            if (!isAdmin) return json({ ok: false, error: 'Admin only.' }, 403);
            const id = decodeURIComponent(idMatch[1]);
            const body = await readBody();
            const statusProvided = (typeof body.status !== 'undefined' && body.status !== null);
            const statusRaw = statusProvided ? String(body.status).trim().toLowerCase() : '';
            const allowedStatus = ['open', 'in_progress', 'resolved', 'closed'];
            const hasStatus = statusProvided && allowedStatus.indexOf(statusRaw) >= 0;
            if (statusProvided && !hasStatus) return json({ ok: false, error: 'Invalid status.' }, 400);
            const hasNote = (typeof body.admin_note === 'string');
            if (!hasStatus && !hasNote) return json({ ok: false, error: 'Nothing to update.' }, 400);
            try {
              if (hasStatus && hasNote) {
                await db.prepare('UPDATE bug_reports SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?')
                  .bind(statusRaw, String(body.admin_note).trim().slice(0, 2000), now, id).run();
              } else if (hasStatus) {
                await db.prepare('UPDATE bug_reports SET status = ?, updated_at = ? WHERE id = ?')
                  .bind(statusRaw, now, id).run();
              } else {
                await db.prepare('UPDATE bug_reports SET admin_note = ?, updated_at = ? WHERE id = ?')
                  .bind(String(body.admin_note).trim().slice(0, 2000), now, id).run();
              }
            } catch (err) {
              return json({ ok: false, error: 'Could not update bug report.' }, 500);
            }
            return json({ ok: true });
          }

          return json({ ok: false, error: 'Method not allowed.' }, 405);
        }

        return json({ ok: false, error: 'Not found.' }, 404);
      } catch (err) {
        return json({ ok: false, error: 'Auth server error: ' + String(err && err.message || err) }, 500);
      }
    }

