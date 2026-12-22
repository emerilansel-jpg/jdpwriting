const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== QFO (QUERY FAN-OUT) READINESS TEST ===\n');

const html = fs.readFileSync('admin-ui.html', 'utf8');
// FR-08: step prompts live in the Worker module now.
const PIPELINE_STEPS = new Function(fs.readFileSync('scripts/pipeline-prompts.js', 'utf8') + String.fromCharCode(10) + 'return PIPELINE_STEPS;')();
function serverPrompt(id) { const found = Object.values(PIPELINE_STEPS).find(s => s.id === id); return found || { systemPrompt: '', userPrompt: '', temp: 0, maxTokens: 0 }; }

const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

// 1. Script compiles
assert.doesNotThrow(() => { new vm.Script(script, { filename: 'admin-ui-qfo.js' }); }, 'admin-ui.html script must compile');
console.log('1. Script syntax: PASS');

// Minimal sandbox (same pattern as test-speed-quality-qa.js)
const mockLocalStorage = { store: {}, getItem(k) { return this.store[k] || null; }, setItem(k, v) { this.store[k] = String(v); }, removeItem(k) { delete this.store[k]; } };
const mockElements = {};
const sandbox = {
  document: {
    getElementById(id) {
      if (!mockElements[id]) mockElements[id] = { textContent: '', innerHTML: '', value: '', classList: { add() {}, remove() {}, toggle() {} }, style: { setProperty() {} } };
      return mockElements[id];
    },
    querySelector() { return { classList: { add() {}, remove() {} } }; },
    querySelectorAll() { return []; },
    body: { appendChild() {}, removeChild() {} },
    createElement() { return { href: '', download: '', click() {} }; }
  },
  localStorage: mockLocalStorage,
  confirm: () => true,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  console,
  URL: class extends URL { static createObjectURL() { return 'blob:mock-url'; } static revokeObjectURL() {} },
  Blob: class {},
  Set: Set,
  showToast: () => {}
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

assert.strictEqual(typeof sandbox.computeQfoReadiness, 'function', 'computeQfoReadiness must exist');
assert.strictEqual(typeof sandbox.renderQfoReadinessHTML, 'function', 'renderQfoReadinessHTML must exist');
assert.strictEqual(typeof sandbox.collectQfoResearchQueries, 'function', 'collectQfoResearchQueries must exist');
console.log('2. QFO helpers exported: PASS');

// 3. Strong article — covers all 10 intents, 17+ heading terms, fact-leading blocks, named entities
const strongArticle = [
  '# Best Standing Desk Guide for 2026',
  '## What Is a Standing Desk and How Does It Work?',
  'FlexiSpot E7 and Uplift V2 use dual motors with 120 kg lift capacity and 28 dB noise.',
  '## Why Is Ergonomics Important for Back Pain?',
  'A 2023 Harvard University study found 42% lower back pain risk among standing desk users.',
  '## When Should You Use a Standing Desk?',
  'Start with 30 minutes of standing for every 2 hours of sitting, per OSHA guidance.',
  '## Where Can You Buy a Standing Desk Officially?',
  'Official FlexiSpot documentation lists 14 showrooms across the United States.',
  '## How Much Does a Standing Desk Cost? Pricing Breakdown',
  'Prices range from $299 for the FlexiSpot E1 to $1,499 for the Uplift V2 Commercial.',
  '## Standing Desk vs Alternatives: Manual Desks Compared',
  'Electric desks cost $0.45 per day in power, versus $0.10 for manual crank models.',
  '## Best Practices for Cable Management',
  'Use a 60 cm cable tray from IKEA to hide 8 power cords safely.',
  '## Standing Desk Specifications and Dimensions',
  'The Uplift V2 frame measures 130 cm wide, 75 cm deep, and supports 160 kg.',
  '## Which Motor System Fits Small Rooms?',
  'The FlexiSpot E3 single motor fits 100 cm spaces and weighs 32 kg.',
  '## Safety Checklist and Troubleshooting Example',
  'Check 4 bolts every 90 days and keep the desk at 95 cm height.',
  '## Standing Desk Buying Checklist for Beginners',
  'Compare 3 warranty years, 120 kg capacity, and 2 motor types before purchase.'
].join('\n');

const strong = sandbox.computeQfoReadiness(strongArticle, 'standing desk', []);
const expectedTotal = Math.round(0.30 * strong.breadth + 0.25 * strong.intent + 0.25 * strong.extractability + 0.20 * strong.entity);
assert.strictEqual(strong.total, expectedTotal, 'total must use 0.30/0.25/0.25/0.20 weights');
assert(strong.breadth >= 84, 'strong article should have high breadth, got ' + strong.breadth);
assert.strictEqual(strong.intent, 100, 'strong article should match all 10 intent patterns, got ' + strong.intent + ' missing=' + strong.missing_intents.join(','));
assert(strong.extractability >= 90, 'strong article should have high extractability, got ' + strong.extractability);
assert(strong.entity >= 80, 'strong article should have high entity score, got ' + strong.entity);
assert(strong.total >= 80, 'strong article should be QFO Ready (>=80), got ' + strong.total);
assert.strictEqual(strong.grade, 'QFO Ready');
console.log('3. Strong article scoring: PASS (total=' + strong.total + ', breadth=' + strong.breadth + ', intent=' + strong.intent + ', extractability=' + strong.extractability + ', entity=' + strong.entity + ')');

// 4. Weak article — generic headings, filler blocks, no numbers/entities
const weakArticle = [
  '# Guide',
  '## Introduction',
  'This is very important for everyone who wants to learn more about the topic.',
  '## More Information',
  'It can help you in many ways and you should consider it carefully.',
  '## Final Thoughts',
  'You should think about it and decide what works best for you.'
].join('\n');
const weak = sandbox.computeQfoReadiness(weakArticle, 'general topic', []);
assert(weak.total < 60, 'weak article must score <60, got ' + weak.total);
assert(weak.extractability <= 34, 'filler blocks must not count as extractable facts, got ' + weak.extractability);
assert(weak.missing_intents.length >= 8, 'weak article should miss most intent patterns');
assert.strictEqual(weak.grade, 'Weak');
console.log('4. Weak article scoring: PASS (total=' + weak.total + ', extractability=' + weak.extractability + ', missing=' + weak.missing_intents.length + ')');

// 5. Extractability unit check: fact block vs filler block
assert(strong.fact_blocks >= 10, 'strong article fact blocks >=10, got ' + strong.fact_blocks);
assert(weak.fact_blocks <= 1, 'weak article fact blocks <=1, got ' + weak.fact_blocks);
console.log('5. Extractability fact detection: PASS (strong=' + strong.fact_blocks + '/' + strong.checked_blocks + ', weak=' + weak.fact_blocks + '/' + weak.checked_blocks + ')');

// 6. Recommended fan-out queries: research first (max 4), total max 6, templates fill gaps
const researchInput = ['How much does a standing desk cost?', 'Is a standing desk good for your back?', 'Best standing desk 2026', 'Standing desk vs treadmill desk', 'Where to buy standing desk'];
const recResult = sandbox.computeQfoReadiness(weakArticle, 'standing desk', researchInput);
const recs = recResult.recommended_queries;
assert(recs.length > 0 && recs.length <= 6, 'total recommended queries must be 1..6, got ' + recs.length);
const researchRecs = recs.filter(r => r.source === 'research');
const templateRecs = recs.filter(r => r.source === 'template');
assert(researchRecs.length === 4, 'research queries capped at 4, got ' + researchRecs.length);
assert(recs.slice(0, 4).every(r => r.source === 'research'), 'research queries must come first');
assert(templateRecs.length <= 2, 'template fills the remaining slots up to 6, got ' + templateRecs.length);
assert(recs.every(r => r.query && r.query.length > 3), 'every recommendation needs a query string');
assert(recs.every(r => !r.query.includes('{kw}')), 'template placeholder must be substituted');
console.log('6. Recommended fan-out queries: PASS (' + researchRecs.length + ' research + ' + templateRecs.length + ' template = ' + recs.length + ')');

// 7. collectQfoResearchQueries reads 1A paa_questions + fanout_queries, 1C question keywords
vm.runInContext("stepOutputs['1A'] = JSON.stringify({ paa_questions: ['How does a standing desk motor work?'], fanout_queries: ['standing desk vs sitting desk'] }); stepOutputs['1C'] = JSON.stringify({ question_keywords: ['When should I use a standing desk?'] });", sandbox);
const collected = sandbox.collectQfoResearchQueries();
assert.strictEqual(collected.length, 3, 'must collect 3 research queries, got ' + collected.length);
const recWithResearch = sandbox.computeQfoReadiness(weakArticle, 'standing desk', collected);
assert.strictEqual(recWithResearch.recommended_queries[0].source, 'research', 'first recommendation must use research data');
console.log('7. Research data collection (1A/1C): PASS');

// 7b. refreshQfoReadiness persists stepOutputs.qfo_readiness and render card returns HTML
vm.runInContext("stepOutputs['1E'] = " + JSON.stringify(strongArticle) + ";", sandbox);
mockElements['wv-keyword'] = { value: 'standing desk', textContent: '', innerHTML: '', classList: { add() {}, remove() {}, toggle() {} }, style: { setProperty() {} } };
const refreshed = sandbox.refreshQfoReadiness();
assert(refreshed && refreshed.total === strong.total, 'refreshQfoReadiness must compute from best article + keyword');
const storedQfo = vm.runInContext("JSON.parse(stepOutputs['qfo_readiness'])", sandbox);
assert.strictEqual(storedQfo.total, strong.total, 'stepOutputs.qfo_readiness must store the computed JSON');
const qfoHtml = sandbox.renderQfoReadinessHTML(storedQfo);
assert(qfoHtml.includes('QFO Readiness') && qfoHtml.includes(String(strong.total)) && qfoHtml.includes('Breadth (30%)'), 'QFO card HTML must show score and factor bars');
console.log('7b. refresh + render QFO card: PASS (stored total=' + storedQfo.total + ')');

// 8. Prompt rules injected
const stepData = vm.runInContext('stepData', sandbox);
const byId = (id) => serverPrompt(id);
assert(byId('1A').userPrompt.includes('fanout_queries'), '1A prompt must ask for fanout_queries');
assert(byId('1D').userPrompt.includes('QFO (QUERY FAN-OUT) COVERAGE'), '1D prompt must include QFO coverage rule');
assert(byId('1D2').userPrompt.includes('QFO INTENT GAP CHECK'), '1D2 prompt must include QFO intent gap check');
assert(byId('1E').userPrompt.includes('QFO (QUERY FAN-OUT) RULES'), '1E prompt must include QFO extractability rules');
assert(byId('2K').userPrompt.includes('{{qfo_readiness}}'), '2K prompt must include {{qfo_readiness}} placeholder');
assert(byId('2K').userPrompt.includes('QFO READINESS (Query Fan-Out'), '2K prompt must include QFO scoring rules');
assert(byId('2K').userPrompt.includes('"qfo_readiness": {"score"'), '2K JSON schema must include qfo_readiness field');
console.log('8. Prompt injection (1A/1D/1D2/1E/2K): PASS');

// 9. UI + bundle wiring present
assert(html.includes('renderQfoReadinessHTML(qfoData)'), 'Scores tab must render QFO card');
assert(html.includes('**QFO Readiness:**'), 'Bundle export must include QFO readiness lines');
assert(html.includes('refreshQfoReadiness()'), 'showResults must refresh QFO readiness after article steps');
console.log('9. UI + bundle wiring: PASS');

// 10. Worker build contains the same QFO logic (only when worker has been rebuilt)
const worker = fs.readFileSync('worker-deploy/worker.js', 'utf8');
assert(worker.includes('function computeQfoReadiness(article, keyword, researchQueries)'), 'worker-deploy/worker.js must include computeQfoReadiness after rebuild');
assert(worker.includes('QFO (QUERY FAN-OUT) COVERAGE'), 'worker-deploy/worker.js must include QFO prompt rules after rebuild');
console.log('10. Worker build sync: PASS');

console.log('\n=== ALL 10 QFO READINESS TESTS PASSED ===');
