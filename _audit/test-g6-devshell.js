// G-6: Developer Mode markup must not be in the public page; it comes from the Worker for admins only.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'admin-ui.html'), 'utf8');
const shell = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'dev-shell.html'), 'utf8');
const worker = fs.readFileSync(path.join(__dirname, '..', 'worker-deploy', 'worker.js'), 'utf8');
const authBackend = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'auth-backend.js'), 'utf8');

let fails = 0;
const check = (ok, name) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fails++; };

// Source page has no Developer Mode markup, only mount points.
check(!html.includes('id="dev-view"'), 'admin-ui.html has no #dev-view markup');
check(!html.includes('id="dev-header-actions"'), 'admin-ui.html has no #dev-header-actions markup');
check(!html.includes('id="step-list"') && !html.includes('id="test-panel"'), 'admin-ui.html has no step list or test panel');
check(html.includes('id="dev-view-mount"') && html.includes('id="dev-header-mount"'), 'admin-ui.html has mount points');

// Shell file holds the markup.
check(shell.includes('id="dev-view"') && shell.includes('id="dev-header-actions"'), 'dev-shell.html has both blocks');
check(shell.includes('id="test-panel"') && shell.includes('id="step-list"'), 'dev-shell.html has step list and test panel');

// Served HTML from the worker is clean.
const servedHtml = worker.split('return new Response(').pop();
check(!servedHtml.includes('id="dev-view"'), 'served page has no #dev-view');
check(!servedHtml.includes('id="step-list"') && !servedHtml.includes('id="test-panel"'), 'served page has no dev panel markup');
check(!servedHtml.includes('id="dev-header-actions"'), 'served page has no dev header actions');

// Worker carries the shell server-side and a guarded route.
check(worker.includes('const DEV_SHELL = ') && worker.includes('id=\\"dev-view\\"'), 'worker embeds the dev shell');
check(authBackend.includes("url.pathname === '/api/ui/dev-shell'"), 'worker has the dev-shell route');
check(/found\.session\.role !== 'admin'/.test(authBackend), 'dev-shell route requires the admin role');
check(/if \(!found\) return json\(\{ ok: false, error: 'Login required\.' \}, 401\)/.test(authBackend), 'dev-shell route rejects missing session');

// Client loads the shell only for an admin and removes it otherwise.
check(/if \(isAdmin && session\) \{\s*loadDevShell\(session\);/.test(html), 'applyAuthUI loads the shell for admins');
check(/clearDevShell\(\);/.test(html), 'applyAuthUI removes the shell for non-admins');
check(html.includes("fetch('/api/ui/dev-shell'"), 'client fetches the shell from the worker');
check(/const token = \(session && session\.token\) \|\| stored\.token/.test(html), 'client tolerates a session without an inline token');
check(html.includes("if (!res.ok) return;") && html.includes('if (!data || !data.ok) return;'), 'client ignores a failed shell response');
check(html.includes("if (document.getElementById('dev-view')) loadStep(0);"), 'init only loads a dev step when the shell exists');

console.log(fails ? 'FAILED ' + fails : 'ALL PASS');
process.exit(fails ? 1 : 0);
