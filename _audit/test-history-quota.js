// Verify saveArticleToHistory prunes old entries on QuotaExceededError instead of failing silently.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'admin-ui.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

const LIMIT = 5000;
const store = {};
const localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => {
    const next = { ...store, [k]: String(v) };
    const total = Object.values(next).reduce((n, x) => n + x.length, 0);
    if (total > LIMIT) { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; }
    store[k] = String(v);
  },
  removeItem: k => { delete store[k]; }
};
const sandbox = {
  console, localStorage, setTimeout, clearTimeout, AbortController, URL, fetch,
  document: { getElementById: () => ({ textContent: '', innerHTML: '', value: '', classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, style: { setProperty() {}, removeProperty() {} }, addEventListener() {}, setAttribute() {} }), querySelector: () => null, querySelectorAll: () => [], body: { appendChild() {} }, createElement: () => ({ style: {}, click() {}, setAttribute() {} }) },
  showToast: () => {}, navigator: {}, marked: { parse: s => s }, DOMPurify: { sanitize: s => s }, localStorageSetNoop: true, location: { hash: '' }, window: {}
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

const entry = (i) => ({ id: 'art_' + i, keyword: 'kw' + i, title: 'T' + i, article: 'x'.repeat(1500), step_outputs: { '1E': 'x'.repeat(900) } });
store['jdp_article_history'] = JSON.stringify([entry(1), entry(2), entry(3), entry(4)]);
const ok = sandbox.saveArticleToHistory(entry(99));
const hist = JSON.parse(store['jdp_article_history']);
console.log('saved:', ok, 'count:', hist.length, 'newest:', hist[0].id, 'limitOk:', store['jdp_article_history'].length <= LIMIT);
if (!ok || hist[0].id !== 'art_99' || hist.length >= 5) { console.error('FAIL'); process.exit(1); }
console.log('PASS');
