const fs = require('fs');
const newSection = [
"## 📌 TL;DR — Sesi 2026-12-17 (Auth Backend Cloudflare D1)",
"",
"**Tugas:** Pindahkan signup/login user ke endpoint Worker dan simpan user + session di Cloudflare D1 (gratis).",
"",
"**Backend (`scripts/auth-backend.js` → di-inject ke `worker-deploy/worker.js` oleh `scripts/build-worker.js`):**",
"- Endpoint: `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` (CORS + OPTIONS 204).",
"- Tabel D1 `users` (id, name, email UNIQUE, password_hash, password_salt, role, created_at) dan `sessions` (token PK, email, name, role, expires_at, created_at). Schema: `worker-deploy/d1-schema.sql`.",
"- Password user di-hash PBKDF2-SHA256 (100.000 iterasi, salt acak 16 byte) di Worker. Token session acak 64 hex, berlaku 7 hari, disimpan di D1.",
"- Admin tetap login saja (`admin@jdpwriter.com` + password default lama, dicek di Worker). Email admin ditolak saat signup user.",
"- D1 database: `jdp-auth-db` (id `9a6c618d-6b2e-4a26-aaca-44ad8bd46925`), binding `AUTH_DB` di `worker-deploy/wrangler.toml` dan di metadata upload `scripts/deploy-worker.js`.",
"- Script baru: `scripts/init-d1-auth-db.js` (buat DB, apply schema, tulis database_id ke wrangler.toml), `scripts/auth-backend.js`, `worker-deploy/d1-schema.sql`.",
"",
"**Frontend (`admin-ui.html`):**",
"- `doSignup`, `doLogin`, `doLogout`, `checkAuth` memakai `/api/auth/*` lewat helper `authApi()`. Tidak ada lagi akun/hash di localStorage (`jdp_users_v1` dihapus).",
"- Session disimpan di `jdp_auth_session_v1` (termasuk token) dan diverifikasi ulang ke `/api/auth/me` saat halaman dimuat; 401 → kembali ke layar login.",
"- Flag lama `jdp_admin_auth=1` tidak lagi memberi akses otomatis (dihapus saat login/logout).",
"- Patch script: `_audit/patch-auth-d1-client.js`.",
"",
"**Verifikasi:** `node scripts/build-worker.js` OK (498073 bytes), `_audit/verify-worker-embedded.js` EMBEDDED MAIN SCRIPT OK, `_audit/test-auth-d1.js` 20/20 PASS (mock D1), `scripts/test-speed-quality-qa.js` 12/12 PASS, smoke test live `_audit/live-test-auth.js` 9/9 PASS (signup, duplikat 409, login user/admin, me, logout, 401), akun tes sudah dihapus dari D1.",
"",
"**Deploy:** DONE 2026-12-17 10:44Z — Worker `jdp-pipeline-admin` deployed dengan binding D1 `AUTH_DB` (494470 bytes). Token Cloudflare perlu izin D1:Edit (sudah ditambahkan).",
"",
"---",
"",
""
].join('\n');

for (const file of ['coldstart.md', 'coldstart/coldstart.md']) {
  let s = fs.readFileSync(file, 'utf8');
  const eol = s.includes('\r\n') ? '\r\n' : '\n';
  const startMarker = '## 📌 TL;DR — Sesi 2026-12-17';
  const endMarker = '## 📌 TL;DR — Sesi 2026-12-16';
  const start = s.indexOf(startMarker);
  const end = s.indexOf(endMarker, start);
  if (start < 0 || end < 0) { console.error('markers not found in', file, start, end); process.exit(1); }
  const replacement = newSection.split('\n').join(eol);
  s = s.slice(0, start) + replacement + s.slice(end);
  fs.writeFileSync(file, s, 'utf8');
  console.log('updated', file);
}
