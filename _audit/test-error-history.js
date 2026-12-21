// Verify pipeline errors are recorded in History with a developer error log, and error entries are capped.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'admin-ui.html'), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

const store = {};
const localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
function el() {
  return {
    textContent: '', innerHTML: '', value: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    style: { setProperty() {}, removeProperty() {} },
    addEventListener() {}, setAttribute() {}
  };
}
const sandbox = {
  console, localStorage, setTimeout, clearTimeout, AbortController, URL, fetch,
  document: { getElementById: id => (id === 'wv-keyword' ? Object.assign(el(), { value: 'test keyword' }) : el()), querySelector: () => null, querySelectorAll: () => [], body: { appendChild() {} }, createElement: () => el() },
  showToast: () => {}, navigator: {}, marked: { parse: s => s }, DOMPurify: { sanitize: s => s }, location: { hash: '' }, window: {}
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

let fails = 0;
const check = (ok, name) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fails++; };

// 1. Error entry is saved with type=error and a developer error log.
const err = new Error('HTTP 402 insufficient balance');
err.code = 'quota';
err.status = 402;
const saved = sandbox.recordStepError('runAllSteps', '1E', err);
check(saved === true, 'recordStepError saves to history');
let hist = sandbox.loadArticleHistory();
check(hist.length === 1 && hist[0].type === 'error', 'history entry marked as error');
check(hist[0].status === 'Error' && hist[0].step === '1E', 'entry keeps error status and step');
check(/scope: runAllSteps/.test(hist[0].error_log) && /step: 1E/.test(hist[0].error_log) && /message: HTTP 402/.test(hist[0].error_log), 'error_log contains scope, step, message');
check(/code: quota/.test(hist[0].error_log) && /status: 402/.test(hist[0].error_log), 'error_log contains code and http status');
check(/keyword: test keyword/.test(hist[0].error_log), 'error_log contains keyword');

// 2. Error entries are capped so they do not push out articles.
for (let i = 0; i < 8; i++) sandbox.recordStepError('runAllSteps', '2J', new Error('boom ' + i));
sandbox.saveArticleToHistory({ id: 'art_1', keyword: 'kw', title: 'T', article: 'x'.repeat(200) });
hist = sandbox.loadArticleHistory();
const errCount = hist.filter(h => h.type === 'error').length;
check(errCount <= 5, 'error entries capped at 5 (got ' + errCount + ')');
check(hist.some(h => h.id === 'art_1'), 'article entry is kept alongside error entries');

// 3. UI renders error cards: writer sees a short message, admin sees the developer log.
const card = sandbox.renderErrorHistoryCard({ id: 'err_1', dateStr: 'now', step: '1E', keyword: 'k', error_message: '<b>bad</b>', error_log: 'line1\nline2' });
check(card.includes('ERROR') && !card.includes('Error log (developer)') && card.includes('hubungi admin'), 'writer error card hides the developer log');
check(!card.includes('Step 1E'), 'writer error card hides the internal step id');
check(card.includes('&lt;b&gt;bad&lt;/b&gt;') && !card.includes('<b>bad</b>'), 'error card escapes HTML');
store['jdp_auth_session_v1'] = JSON.stringify({ role: 'admin', email: 'admin@jdpwriter.com', name: 'Admin', token: 't', expiresAt: Date.now() + 3600000 });
const adminCard = sandbox.renderErrorHistoryCard({ id: 'err_1', dateStr: 'now', step: '1E', keyword: 'k', error_message: 'bad', error_log: 'line1\nline2' });
check(adminCard.includes('Error log (developer)') && adminCard.includes('line1') && adminCard.includes('Step 1E'), 'admin error card shows step and developer log');
delete store['jdp_auth_session_v1'];

// 4. Deliverable modal research tab handler matches the tab key.
check(html.includes("id=\"bundle-tab-btn-research\" onclick=\"switchBundleTab('research')\""), 'bundle research tab uses switchBundleTab(research)');

console.log(fails ? 'FAILED ' + fails : 'ALL PASS');
process.exit(fails ? 1 : 0);
