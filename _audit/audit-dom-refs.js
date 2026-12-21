// Static audit: JS must not look up a DOM id that the HTML does not define.
// Catches renames that only touched one side (HTML vs JS).
const fs = require('fs');

const html = fs.readFileSync('admin-ui.html', 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

const ids = new Set();
for (const m of html.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
// G-6: Developer Mode markup is served from scripts/dev-shell.html (admin only).
const devShellPath = require('path').join(__dirname, '..', 'scripts', 'dev-shell.html');
if (fs.existsSync(devShellPath)) {
  const devShell = fs.readFileSync(devShellPath, 'utf8');
  for (const m of devShell.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
}

const missing = new Map();
function check(id, via) {
  if (!id || /[${}]/.test(id)) return;
  if (ids.has(id)) return;
  if (/-(?:count|status|badge|dot|title|list|grid|content|text|value|row|chip)$/.test(id) && !ids.has(id)) {
    // still report: generated ids must at least exist statically for the ones we use here
  }
  if (!missing.has(id)) missing.set(id, via);
}

for (const m of script.matchAll(/getElementById\((['"])([^'"]+)\1\)/g)) check(m[2], 'getElementById');
for (const m of script.matchAll(/querySelector\((['"])#([^'"]+)\1\)/g)) check(m[2], 'querySelector');

// Template lookups: `prefix-${x}` -> HTML must contain id="prefix-
const prefixes = new Set();
for (const m of script.matchAll(/getElementById\(`([A-Za-z0-9_-]+)-\$\{/g)) prefixes.add(m[1]);
const missingPrefixes = [...prefixes].filter(p => !html.includes('id="' + p + '-'));

// Tab switch handlers: switchBundleTab('x') / switchResearchTab('x') must point at a tab that exists.
const missingTabs = [];
const prefixesByFn = { Bundle: 'bundle', Research: 'research' };
for (const m of html.matchAll(/switch(Bundle|Research)Tab\((['"])([^'"]+)\2\)/g)) {
  const p = prefixesByFn[m[1]];
  const t = m[3];
  if (!ids.has(p + '-tab-' + t) || !ids.has(p + '-tab-btn-' + t)) missingTabs.push(`switch${m[1]}Tab('${t}')`);
}

console.log('html ids:', ids.size);
console.log('missing literal ids:', missing.size);
for (const [id, via] of missing) console.log('  MISSING', via, '->', id);
console.log('template prefixes:', [...prefixes].join(', ') || 'none');
console.log('missing template prefixes:', missingPrefixes.length ? missingPrefixes.join(', ') : 'none');
console.log('missing tab targets:', missingTabs.length ? [...new Set(missingTabs)].join(', ') : 'none');

if (missing.size || missingPrefixes.length || missingTabs.length) {
  process.exit(1);
}
console.log('DOM REFS: OK');
