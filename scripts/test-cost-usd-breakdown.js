const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== TEST SUITE: DETAILED USD COST BREAKDOWN PER ARTICLE & MARKDOWN EXPORT ===\n');

const html = fs.readFileSync('admin-ui.html', 'utf8');
// G-6: the Developer Mode sidebar (incl. live run cost stat) is served from scripts/dev-shell.html.
const beforeScript = html.slice(0, html.lastIndexOf('<script>')) + '\n' + fs.readFileSync('scripts/dev-shell.html', 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

// 1. Audit checks (Syntax + No duplicate id= on same tag + Raw tab container fix)
assert.doesNotThrow(() => {
  new vm.Script(script, { filename: 'admin-ui-cost-test.js' });
}, 'admin-ui.html script must compile cleanly');
assert(!beforeScript.includes('id="bundle-tab-raw" class="hidden p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-200 bg-slate-950/80 whitespace-pre-wrap leading-relaxed select-all" id="bundle-content"'), 'Duplicate id on bundle-tab-raw must be fixed');
assert(beforeScript.includes('id="bundle-tab-raw"') && beforeScript.includes('id="bundle-content"'), 'Both bundle-tab-raw and bundle-content must exist as distinct elements');
assert(beforeScript.includes('id="wv-article-cost-badge"'), 'Writer mode header must include USD cost badge');
assert(beforeScript.includes('id="wv-total-cost-usd"'), 'Deliverable card must include USD cost stat');
assert(beforeScript.includes('id="stat-run-cost"'), 'Sidebar must include live run cost stat');
assert(beforeScript.includes('id="price-research-search"') && beforeScript.includes('id="price-image-unit"'), 'Settings modal must include web search & Image USD unit rate inputs');
console.log('1. DOM Audit & UI Elements Verification: ✅ PASS');

// 2. Setup mock sandbox
const mockLocalStorage = {
  store: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; }
};
// Cost UI is admin-only (FR-01): this suite runs as an admin session.
mockLocalStorage.store['jdp_auth_session_v1'] = JSON.stringify({ role: 'admin', email: 'admin@jdpwriter.com', name: 'Admin', token: 'test-admin-token' });

let lastDownloadedBlobText = '';
let lastDownloadedFilename = '';
let clipboardText = '';

class MockBlob {
  constructor(parts) {
    this.parts = parts;
    lastDownloadedBlobText = parts.join('');
  }
}

const mockElements = {
  'wv-keyword': { value: 'how to calibrate espresso machine' },
  'ti-keyword': { value: 'how to calibrate espresso machine' },
  'wv-brand': { value: 'CoffeeCrafters' },
  'ti-brand': { value: 'CoffeeCrafters' },
  'wv-internal-links': { value: '' },
  'ti-links': { value: '' },
  'ti-title': { value: '' },
  'ti-meta-description': { value: '' },
  'ti-slug': { value: '' },
  'ti-article': { value: '' },
  'wv-factcheck-badge': { innerHTML: '', className: '', title: '' },
  'wv-article-cost-badge': { innerHTML: '', title: '' },
  'wv-total-cost-usd': { textContent: '' },
  'wv-total-cost-sub': { textContent: '' },
  'stat-run-cost': { textContent: '' },
  'stat-input-tokens': { textContent: '' },
  'stat-output-tokens': { textContent: '' },
  'stat-time': { textContent: '' },
  'stat-model-chip': { textContent: '' },
  'stat-status': { textContent: '', className: '' },
  'stat-cost': { textContent: '' },
  'test-output': { textContent: '' },
  'stat-words': { textContent: '' },
  'stat-chars': { textContent: '' },
  'bundle-content': { textContent: '' },
  'bundle-rendered-content': { innerHTML: '' },
  'bundle-visuals-content': { innerHTML: '' },
  'bundle-scores-content': { innerHTML: '' },
  'bundle-research-content': { innerHTML: '' },
  'bundle-modal': { style: { setProperty() {} }, classList: { add() {}, remove() {} } },
  'history-modal': { style: { setProperty() {} }, classList: { add() {}, remove() {} } }
};

const sandbox = {
  document: {
    getElementById(id) {
      if (!mockElements[id]) {
        mockElements[id] = { textContent: '', innerHTML: '', value: '', classList: { add() {}, remove() {}, toggle() {} }, style: { setProperty() {} } };
      }
      return mockElements[id];
    },
    querySelector() { return { classList: { add() {}, remove() {} } }; },
    querySelectorAll() { return []; },
    body: { appendChild() {}, removeChild() {} },
    createElement() {
      return {
        href: '',
        set download(v) { lastDownloadedFilename = v; },
        get download() { return lastDownloadedFilename; },
        click() {}
      };
    }
  },
  navigator: {
    clipboard: {
      writeText(t) { clipboardText = t; return Promise.resolve(); }
    }
  },
  localStorage: mockLocalStorage,
  confirm: () => true,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  console: console,
  URL: class extends URL {
    static createObjectURL() { return 'blob:mock'; }
    static revokeObjectURL() {}
  },
  Blob: MockBlob,
  Set: Set,
  showToast: () => {}
};

vm.createContext(sandbox);
vm.runInContext(script, sandbox);

// 3. Test USD rate configuration & formatting
const defaultSP = sandbox.getServicePricing();
assert.strictEqual(defaultSP.searchPerCall, 0.005, 'Default web search search unit price must be $0.005');
assert.strictEqual(defaultSP.imagePerUnit, 0.03, 'Default PesatRouter image unit price must be $0.03');
assert.strictEqual(sandbox.formatUSD(0), '$0.0000');
assert.strictEqual(sandbox.formatUSD(0.000045), '$0.000045', 'Small USD values (<0.0001) must preserve 6-decimal precision');
assert.strictEqual(sandbox.formatUSD(0.1542), '$0.1542');

sandbox.setServicePricing({ searchPerCall: 0.004, imagePerUnit: 0.025 });
const updatedSP = sandbox.getServicePricing();
assert.strictEqual(updatedSP.searchPerCall, 0.004);
assert.strictEqual(updatedSP.imagePerUnit, 0.025);
sandbox.setServicePricing({ searchPerCall: 0.005, imagePerUnit: 0.03 }); // restore defaults
console.log('2. Service Pricing & USD Precision Formatting: ✅ PASS');

// 4. Setup mock article outputs DULU (guard hasActiveArticleOutput() harus aktif sebelum
//    getArticleCostSummary() / updateArticleCostUI dipanggil — ghost-cost guard mengembalikan $0
//    tanpa output artikel aktif).
const sampleArticle = `# How to Calibrate an Espresso Machine

*By CoffeeCrafters Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*

Calibrating an espresso machine ensures balanced extraction at 9 bar pressure and 93°C brew water temperature. ` + 'Detailed barista steps follow for grind size, dose weight, and shot yield. '.repeat(25);

vm.runInContext(`
  stepOutputs['1E'] = ${JSON.stringify(sampleArticle)};
  stepOutputs['2A'] = ${JSON.stringify(JSON.stringify({ title: 'How to Calibrate an Espresso Machine', meta_description: 'Step-by-step espresso calibration.', slug: 'how-to-calibrate-espresso-machine' }))};
  stepOutputs['2K'] = ${JSON.stringify(JSON.stringify({ seo_score: 91, geo_score: 92, overall_score: 92, pass: true }))};
`, sandbox);

// 5. Simulate complete article pipeline cost recording (LLM + analyst Step 2J + web search + Images + System)
sandbox.resetCostTracker('how to calibrate espresso machine');

// web search calls (2 queries)
sandbox.recordSearchCost({ query: 'how to calibrate espresso machine', limit: 5, resultsCount: 5, creditsUsed: 1 });
sandbox.recordSearchCost({ query: 'how to calibrate espresso machine research study', limit: 5, resultsCount: 4, creditsUsed: 1 });

// LLM steps
sandbox.recordLLMCost({ stepId: '1A', configuredModel: 'writer', actualModel: 'writer', inputTokens: 1800, outputTokens: 600 });
sandbox.recordLLMCost({ stepId: '1B', configuredModel: 'writer', actualModel: 'writer', inputTokens: 2500, outputTokens: 900 });
sandbox.recordLLMCost({ stepId: '1E', configuredModel: 'writer', actualModel: 'writer', inputTokens: 3200, outputTokens: 2800 });
// Step 2J: analyst (policy: fact-check/fix model) — validates jev tracking
sandbox.recordLLMCost({ stepId: '2J', configuredModel: 'analyst', actualModel: 'analyst', inputTokens: 2400, outputTokens: 800 });
// Also verify fallback billing when configuredModel='analyst' falls back to 'writer'
sandbox.recordLLMCost({ stepId: '2K', configuredModel: 'analyst', actualModel: 'writer', inputTokens: 3000, outputTokens: 700 });
sandbox.recordLLMCost({ stepId: '3A', configuredModel: 'writer', actualModel: 'writer', inputTokens: 2000, outputTokens: 500 });
sandbox.recordSystemStepCost('4A', 'Skipped (0 internal links)');
sandbox.recordLLMCost({ stepId: '4B', configuredModel: 'writer', actualModel: 'writer', inputTokens: 3500, outputTokens: 2600 });
sandbox.recordSystemStepCost('5A', 'System API ($0.0000)');

// Images (4 images @ $0.03 = $0.12)
sandbox.recordImageCost({ id: 'featured', title: 'Featured Hero Image', size: '1792x1024' });
sandbox.recordImageCost({ id: 'supporting_1', title: 'Supporting Image 1', size: '1792x1024' });
sandbox.recordImageCost({ id: 'supporting_2', title: 'Supporting Image 2', size: '1792x1024' });
sandbox.recordImageCost({ id: 'supporting_3', title: 'Supporting Image 3', size: '1792x1024' });

const summary = sandbox.getArticleCostSummary();
// Manual verification of exact math (current PRICING: writer in=0.00014/out=0.00028, analyst in=0.000435/out=0.00087):
// 1A: 1.8*0.00014 + 0.6*0.00028 = 0.000252 + 0.000168 = 0.000420
// 1B: 2.5*0.00014 + 0.9*0.00028 = 0.000350 + 0.000252 = 0.000602
// 1E: 3.2*0.00014 + 2.8*0.00028 = 0.000448 + 0.000784 = 0.001232
// 2J: 2.4*0.000435 + 0.8*0.00087 = 0.001044 + 0.000696 = 0.001740  (analyst)
// 2K: 3.0*0.00014 + 0.7*0.00028 = 0.000420 + 0.000196 = 0.000616
// 3A: 2.0*0.00014 + 0.5*0.00028 = 0.000280 + 0.000140 = 0.000420
// 4B: 3.5*0.00014 + 2.6*0.00028 = 0.000490 + 0.000728 = 0.001218
// LLM Total = 0.006248
// web search = 2 * 0.005 = 0.01000
// Images = 4 * 0.03 = 0.12000
// Grand Total = 0.136248
assert(Math.abs(summary.llmCostUsd - 0.006248) < 1e-9, `Expected LLM cost 0.006248, got ${summary.llmCostUsd}`);
assert(Math.abs(summary.analystCostUsd - 0.00174) < 1e-9, `Expected jev cost 0.00174, got ${summary.analystCostUsd}`);
assert.strictEqual(summary.analystInputTokens, 2400);
assert.strictEqual(summary.analystOutputTokens, 800);
assert.strictEqual(summary.analystTotalTokens, 3200);
assert(Math.abs(summary.searchCostUsd - 0.01000) < 1e-9);
assert(Math.abs(summary.imageCostUsd - 0.12000) < 1e-9);
assert(Math.abs(summary.totalCostUsd - 0.136248) < 1e-9, `Expected Grand Total 0.136248, got ${summary.totalCostUsd}`);
assert.strictEqual(summary.byModel.length, 2, 'Should aggregate across writer and analyst');
assert(summary.byStep.some(s => s.stepId === '4A' && s.costUsd === 0), 'Skipped 4A must appear as $0.0000 in step breakdown');
console.log('3. Cost Calculation & Multi-Service Aggregation Math: ✅ PASS ($' + summary.totalCostUsd.toFixed(4) + ' USD)');

// 5. Verify UI updates (badges, deliverable card, sidebar)
assert(mockElements['wv-factcheck-badge'].innerHTML.includes('3,200 / 4,000 tok ($0.0017)'), 'analyst badge must display tokens + USD');
assert(mockElements['wv-article-cost-badge'].innerHTML.includes('$0.1362 USD'), 'Header cost badge must display total USD');
assert.strictEqual(mockElements['wv-total-cost-usd'].textContent, '$0.1362', 'Deliverable card must show total USD');
assert.strictEqual(mockElements['stat-run-cost'].textContent, '$0.1362', 'Sidebar must show live run USD');
console.log('4. Live UI Badges, Deliverable Card & Sidebar Cost Sync: ✅ PASS');

// 6. (Relocated setup — see #4) sampleArticle + stepOutputs sekarang di-set SEBELUM cost recording
// agar hasActiveArticleOutput() guard aktif saat getArticleCostSummary() dipanggil.

const bundleMd = sandbox.buildFullArticleBundle();
assert(bundleMd.includes('> **Fact-Check (Step 2J):** `fact-check engine` (In: 2,400 + Out: 800 = 3,200 / 4,000 tokens — $0.0017 USD - budget cap/fallback)'), 'Markdown metadata box must include detailed fact-check input/output/USD');
assert(bundleMd.includes('> **Total Cost / Article:** **$0.1362 USD** (LLM: $0.0062 | Web Research: $0.0100 | AI Images: $0.1200)'), 'Markdown metadata box must include Total Cost / Article');
assert(bundleMd.includes('## 💵 Cost Breakdown (USD per Article)'), 'Markdown output must include dedicated Cost Breakdown section');
assert(bundleMd.includes('### Ringkasan Komposisi Biaya'), 'Markdown output must include component summary table');
assert(bundleMd.includes('### Detail Panggilan Web Research'), 'Markdown output must include web research query breakdown table');
assert(bundleMd.includes('### Detail Generasi Gambar AI (AI Image Engine)'), 'Markdown output must include AI Image generation breakdown table');
assert(bundleMd.includes('| **GRAND TOTAL** | **1 Artikel Lengkap Siap Publish** | **$0.1362 USD** |'), 'Markdown summary table must show GRAND TOTAL USD');

// Verify viewFullArticleBundle populates Tab 1, Tab 3 (#bundle-content), Tab 4 (#bundle-scores-content)
sandbox.viewFullArticleBundle();
assert(mockElements['bundle-content'].textContent.includes('## 💵 Cost Breakdown (USD per Article)'), 'Raw Markdown tab (#bundle-content) must be populated with cost breakdown');
assert(mockElements['bundle-rendered-content'].innerHTML.includes('Total Cost (USD):'), 'Formatted Reading View must render Total Cost row in metadata card');
assert(mockElements['bundle-scores-content'].innerHTML.includes('Rincian Biaya Produksi Artikel (USD per Article)'), 'Tab 4 must render itemized USD breakdown HTML');

// Verify copyCleanArticleOnly keeps CMS article pure (no cost breakdown / metadata leak)
sandbox.copyCleanArticleOnly();
assert(!clipboardText.includes('Total Cost / Article'), 'copyCleanArticleOnly must NOT leak cost metadata');
assert(!clipboardText.includes('Cost Breakdown (USD per Article)'), 'copyCleanArticleOnly must NOT leak cost tables');
console.log('5. Markdown Deliverable Bundle, Modal Tabs & Clean CMS Copy Isolation: ✅ PASS');

// 7. Test History Save, Restore, and .md Download with USD Cost Breakdown
sandbox.saveCurrentArticleToHistory();
const hist = sandbox.loadArticleHistory();
assert.strictEqual(hist.length, 1);
assert(Math.abs(hist[0].total_cost_usd - 0.136248) < 1e-9, 'History entry must persist total_cost_usd');
assert(hist[0].cost_tracker && hist[0].cost_tracker.imageCalls.length === 4, 'History entry must persist cost_tracker snapshot');

sandbox.downloadHistoryArticleMd(hist[0].id);
assert(lastDownloadedFilename.endsWith('-bundle.md'), 'History download must output .md bundle');
assert(lastDownloadedBlobText.includes('## 💵 Cost Breakdown (USD per Article)'), 'Downloaded .md from history MUST include Cost Breakdown (USD per Article)');
assert(lastDownloadedBlobText.includes('$0.1362'), 'Downloaded .md from history MUST include exact USD total');

// Reset and restore from history
sandbox.clearStepOutputs();
assert.strictEqual(sandbox.getArticleCostSummary().totalCostUsd, 0, 'clearStepOutputs must reset cost to 0');
sandbox.restoreArticleFromHistory(hist[0].id);
assert(Math.abs(sandbox.getArticleCostSummary().totalCostUsd - 0.136248) < 1e-9, 'restoreArticleFromHistory must restore full USD cost breakdown');
console.log('6. History Persistence, Restore & .md Export with Cost Breakdown: ✅ PASS');

// 8. Test showResults actual fallback model billing & Step 4A skipped payload fix
sandbox.resetCostTracker('fallback test');
sandbox.showResults({ output: 'Audited OK', inputTokens: 1000, outputTokens: 500, model: 'writer', configuredModel: 'analyst', costUsd: 0.0004 }, 'analyst', 1200, 'json', '2J');
assert.strictEqual(mockElements['stat-model-chip'].textContent, 'writer', 'showResults must display actual routed/fallback model');
assert.strictEqual(mockElements['stat-cost'].textContent, '$0.0004', 'showResults must display actual billed USD');
const fbSum = sandbox.getArticleCostSummary();
assert.strictEqual(fbSum.llmCallCount, 1, 'showResults must record the LLM call into the cost tracker');
assert(Math.abs(fbSum.llmCostUsd - 0.0004) < 1e-9, 'showResults must add billed USD to llmCostUsd, got ' + fbSum.llmCostUsd);
assert.doesNotThrow(() => {
  sandbox.showResults({ output: 'Article text', inputTokens: 0, outputTokens: 0, totalTokens: 0, model: 'system:skipped', configuredModel: 'writer', costUsd: 0 }, 'writer', 0, 'markdown', '4A');
}, 'Step 4A skipped payload must pass showResults cleanly without TypeError');
console.log('7. Fallback Model Billing & Step 4A Skip Safety: ✅ PASS');

console.log('\n=== ALL 7 USD COST BREAKDOWN & AUDIT TESTS PASSED! 🚀 ===');
