// Bug report feature checks: user/admin submission UI, admin monitor, backend and schema.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'admin-ui.html'), 'utf8');
const authBackend = fs.readFileSync(path.join(root, 'scripts', 'auth-backend.js'), 'utf8');
const schema = fs.readFileSync(path.join(root, 'worker-deploy', 'd1-schema.sql'), 'utf8');
const workerPath = path.join(root, 'worker-deploy', 'worker.js');
const worker = fs.existsSync(workerPath) ? fs.readFileSync(workerPath, 'utf8') : '';

let pass = 0, fail = 0;
const check = (ok, name, extra) => {
  if (ok) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra || ''); }
};

// Header buttons
check(html.includes('onclick="openBugReportModal()"'), 'user bug report button exists');
check(/onclick="openBugReportsModal\(\)" class="admin-only-tool/.test(html), 'admin monitor button is admin-only');
check(!/onclick="openBugReportModal\(\)" class="[^"]*admin-only-tool/.test(html), 'user report button is visible to all users');

// Modal markup
check(html.includes('id="bug-report-modal"') && html.includes('id="bug-reports-modal"'), 'both bug modals exist');
check(html.includes('id="bug-title"') && html.includes('id="bug-description"') && html.includes('id="bug-area"') && html.includes('id="bug-severity"'), 'bug report form fields exist');
check(html.includes('id="bug-my-reports"') && html.includes('Laporan Saya'), 'users can see their own submitted reports');
check(html.includes('id="bug-admin-list"') && html.includes('id="bug-filter-status"') && html.includes('id="bug-admin-search"'), 'admin monitor has list, status filter, and search');
check(html.includes('id="bug-stat-total"') && html.includes('id="bug-stat-open"') && html.includes('id="bug-stat-progress"') && html.includes('id="bug-stat-resolved"') && html.includes('id="bug-stat-closed"'), 'admin monitor shows status counters');

// Client handlers and guards
check(html.includes('async function submitBugReport()'), 'submitBugReport handler exists');
check(html.includes('async function loadMyBugReports()'), 'loadMyBugReports handler exists');
check(html.includes('async function loadAdminBugReports()'), 'loadAdminBugReports handler exists');
check(html.includes('async function saveBugReportUpdate('), 'saveBugReportUpdate handler exists');
check(/function openBugReportsModal\(\) \{\s*if \(!isAdminSession\(\)\)/.test(html), 'admin monitor is guarded for admins only');
check(/async function saveBugReportUpdate\(id\) \{\s*if \(!isAdminSession\(\)\)/.test(html), 'admin update is guarded for admins only');
check(html.includes("fetch('/api/bugs' + (path || '')"), 'client calls the /api/bugs endpoint');
check(html.includes("method: o.method || 'GET'") && html.includes("method: 'POST'") && html.includes("method: 'PATCH'"), 'client uses GET, POST, and PATCH');
check(html.includes('?mine=1'), 'own reports use mine filter');
check(html.includes('function escapeBugHtml(') && html.includes('escapeBugHtml(r.description)') && html.includes('escapeBugHtml(r.title)'), 'report content is HTML-escaped before rendering');

// Backend
check(authBackend.includes("url.pathname.indexOf('/api/bugs') === 0"), 'worker routes /api/bugs');
check(authBackend.includes("if (!found) return json({ ok: false, error: 'Login required.' }, 401);"), 'bug API requires a session');
check(authBackend.includes("if (!isAdmin) return json({ ok: false, error: 'Admin only.' }, 403);"), 'bug update requires admin');
check(authBackend.includes("INSERT INTO bug_reports"), 'backend inserts bug reports');
check(authBackend.includes("UPDATE bug_reports SET status = ?"), 'backend updates bug status');
check(authBackend.includes("admin_note"), 'backend stores admin notes');
check(authBackend.includes("url.searchParams.get('mine') === '1'"), 'backend supports mine filter');
check(authBackend.includes("if (statusProvided && !hasStatus) return json({ ok: false, error: 'Invalid status.' }, 400);"), 'backend rejects invalid status');
check(authBackend.includes("'GET,POST,PATCH,OPTIONS'"), 'preflight allows PATCH');

// Schema
check(/CREATE TABLE IF NOT EXISTS bug_reports/.test(schema), 'schema creates bug_reports table');
['id TEXT PRIMARY KEY', 'reporter_email TEXT NOT NULL', 'reporter_role TEXT NOT NULL', 'title TEXT NOT NULL', 'description TEXT NOT NULL', 'severity TEXT NOT NULL', 'status TEXT NOT NULL', 'admin_note TEXT', 'created_at INTEGER NOT NULL', 'updated_at INTEGER NOT NULL'].forEach(col => {
  check(schema.includes(col), 'schema column: ' + col);
});
check(schema.includes('idx_bug_reports_status') && schema.includes('idx_bug_reports_reporter'), 'schema adds status and reporter indexes');

// Built worker (checked after `node scripts/build-worker.js`)
if (worker) {
  check(worker.includes('/api/bugs'), 'built worker includes bug API');
  check(worker.includes('id="bug-report-modal"') && worker.includes('id="bug-reports-modal"'), 'built worker serves both bug modals');
  check(worker.includes('openBugReportsModal') && worker.includes('saveBugReportUpdate'), 'built worker serves bug report handlers');
}

console.log('\nRESULT:', pass, 'PASS /', fail, 'FAIL');
process.exit(fail ? 1 : 0);
