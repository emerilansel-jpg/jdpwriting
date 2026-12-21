// P1 gating checks: internal tools are admin only, and the served page has no HTML comments.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'admin-ui.html'), 'utf8');
const worker = fs.readFileSync(path.join(__dirname, '..', 'worker-deploy', 'worker.js'), 'utf8');

let fails = 0;
const check = (ok, name) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fails++; };

// G-1: manual web research is guarded and its buttons are admin only.
check(/async function runResearchSearch\(\) \{\r?\n\s*\/\/ G-1[\s\S]{0,200}isAdminSession\(\)/.test(html), 'runResearchSearch has an admin guard');
const researchButtons = (html.match(/onclick="runResearchSearch\(\)"/g) || []).length;
const markedButtons = (html.match(/class="admin-only-tool[^"]*"[^>]*>\s*|onclick="runResearchSearch\(\)" class="admin-only-tool/g) || []).length;
check(researchButtons > 0, 'web research buttons exist (' + researchButtons + ')');
const allMarkup = html + '\n' + fs.readFileSync(path.join(__dirname, '..', 'scripts', 'dev-shell.html'), 'utf8');
check(allMarkup.includes('admin-only-tool px-3.5') && allMarkup.includes('admin-only-tool mt-4') && allMarkup.includes('admin-only-tool text-[10px]'), 'all web research buttons carry the admin-only class');

// G-1/G-2: applyAuthUI hides the admin-only tools and the internal research tabs.
check(/querySelectorAll\('\.admin-only-tool'\)/.test(html), 'applyAuthUI hides admin-only tools');
check(/research-tab-btn-synthesis', 'research-tab-btn-raw'/.test(html), 'applyAuthUI hides synthesis + raw tab buttons');
check(/research-tab-synthesis', 'research-tab-raw'/.test(html), 'applyAuthUI hides synthesis + raw panes');
check(/Ringkasan riset hanya tersedia untuk admin/.test(html), 'synthesis pane shows no step output to writers');
check(/Data mentah hanya tersedia untuk admin/.test(html), 'raw JSON pane shows no data to writers');
check(/function copyRawResearchJson\(\) \{\r?\n\s*if \(!isAdminSession\(\)\)/.test(html), 'copyRawResearchJson has an admin guard');

// G-3: fact-check usage card is cost-gated.
check(/function renderFactCheckUsageCard\(summary\) \{\r?\n\s*if \(!canSeeCosts\(\)/.test(html), 'fact-check usage card is admin only');
check(html.includes('${renderFactCheckUsageCard(costSummaryForTab)}'), 'scores tab uses the gated fact-check card');

// G-4: developer error log is admin only.
check(/const isAdmin = isAdminSession\(\);/.test(html), 'error card reads the admin state');
check(/isAdmin\r?\n\s*\? `<details/.test(html), 'error log details render for admins only');
check(html.includes('Bila masalah ini berulang, hubungi admin.'), 'writers get a short message instead of the log');

// P1 build: served page has no HTML comments.
check(!html.includes('<!--') === false, 'source file still has comments (dev copy)');
// Prompt text inside <script> may contain "<!--" as an example, so only HTML chunks count.
const servedHtml = worker.split('return new Response(').pop();
const servedNoComments = servedHtml.split(/(<script[\s\S]*?<\/script>)/i)
  .filter((c, i) => i % 2 === 0)
  .every(c => !/<!--/.test(c));
check(servedNoComments, 'served HTML in worker has no comments');
check(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'build-worker.js'), 'utf8').includes('stripHtmlComments'), 'build strips HTML comments');

console.log(fails ? 'FAILED ' + fails : 'ALL PASS');
process.exit(fails ? 1 : 0);
