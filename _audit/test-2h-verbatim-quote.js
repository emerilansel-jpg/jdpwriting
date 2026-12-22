const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== 2H VERBATIM QUOTE GUARD TEST ===');

const html = fs.readFileSync(process.env.HTML_FILE || 'admin-ui.html', 'utf8');
// FR-08: step prompts live in the Worker module now.
const PIPELINE_STEPS = new Function(fs.readFileSync('scripts/pipeline-prompts.js', 'utf8') + String.fromCharCode(10) + 'return PIPELINE_STEPS;')();
function serverPrompt(id) { const found = Object.values(PIPELINE_STEPS).find(s => s.id === id); return found || { systemPrompt: '', userPrompt: '', temp: 0, maxTokens: 0 }; }

const scripts = [...html.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/g)];
const mainScript = scripts[scripts.length - 1][1];

const context = {
  console,
  setTimeout: () => {},
  clearTimeout: () => {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  document: {
    getElementById: () => ({ value: '', textContent: '', innerHTML: '', classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, style: { setProperty() {} }, dataset: {}, checked: false, options: [], addEventListener() {}, appendChild() {}, focus() {}, click() {}, remove() {}, setAttribute() {}, getAttribute() { return null; } }),
    querySelectorAll: () => [],
    querySelector: () => null,
    createElement: () => ({ value: '', textContent: '', classList: { add() {}, remove() {} }, style: { setProperty() {} }, appendChild() {}, setAttribute() {}, click() {} }),
    addEventListener() {},
    body: { appendChild() {}, classList: { add() {}, remove() {} } }
  }
};
vm.createContext(context);
vm.runInContext(mainScript + '\n;globalThis.__STEPS = STEPS;', context);

// 1. Prompt 2H must enforce verbatim copying
const steps = context.__STEPS;
const step2H = steps.find(s => s.id === '2H');
assert(serverPrompt('2H').userPrompt, 'Step 2H must exist');
assert(serverPrompt('2H').userPrompt.includes('VERBATIM COPY RULE'), '2H user prompt must include verbatim copy rule');
assert(serverPrompt('2H').userPrompt.includes('WORD-FOR-WORD'), '2H user prompt must require word-for-word copy');
assert(serverPrompt('2H').systemPrompt.includes('word-for-word'), '2H system prompt must require word-for-word copy');
assert(!serverPrompt('2H').userPrompt.includes('[Authentic quote, key finding, or direct statement from research context or expert consensus]'), 'Old vague quote placeholder must be removed');
console.log('1. 2H prompt verbatim rule: PASS');

// 2. Paraphrased quote must be replaced with exact source sentence
const source = 'Research notes:\nAccording to a 2023 review in the Journal of Sleep Research, slow breathing before bed reduced sleep onset latency by about 15 minutes in healthy adults.\nUnrelated note about hydration and room temperature that is long enough to be a sentence.';
const paraphraseArticle = '## Sleep\n> "Slow breathing before bed reduces sleep onset latency in healthy adults."\n> — **Dr. Jane Doe**, *Journal of Sleep Research*, 2023';
const fixed = context.enforceVerbatimQuotes(paraphraseArticle, source);
assert(fixed.includes('> "According to a 2023 review in the Journal of Sleep Research, slow breathing before bed reduced sleep onset latency by about 15 minutes in healthy adults."'), 'Paraphrased quote must be replaced with exact source sentence, got: ' + fixed);
assert(fixed.includes('> — **Dr. Jane Doe**'), 'Attribution line must be preserved');
console.log('2. Paraphrase replaced with verbatim source sentence: PASS');

// 3. Verbatim quote must stay unchanged
const verbatimArticle = '## Sleep\n> "According to a 2023 review in the Journal of Sleep Research, slow breathing before bed reduced sleep onset latency by about 15 minutes in healthy adults."\n> — **Dr. Jane Doe**, *Journal of Sleep Research*, 2023';
const kept = context.enforceVerbatimQuotes(verbatimArticle, source);
assert.strictEqual(kept, verbatimArticle, 'Verbatim quote must not change');
console.log('3. Verbatim quote unchanged: PASS');

// 4. Quote with no source match must lose quotation marks (treated as paraphrase)
const unmatchedArticle = '## Sleep\n> "Completely invented sentence about bananas and moonlight dancing."\n> — **Dr. Jane Doe**, *Journal of Sleep Research*, 2023';
const downgraded = context.enforceVerbatimQuotes(unmatchedArticle, source);
assert(!downgraded.includes('"Completely invented sentence'), 'Unmatched quote must not stay inside quotation marks');
assert(downgraded.includes('> Completely invented sentence about bananas and moonlight dancing.'), 'Paraphrase text must be kept without quotes');
console.log('4. Unmatched quote downgraded to paraphrase: PASS');

// 5. Integration through sanitizeArticleContent with stepOutputs 1B/1A
vm.runInContext("stepOutputs['1B'] = " + JSON.stringify(source) + "; stepOutputs['1A'] = '';", context);
const integrated = context.sanitizeArticleContent(paraphraseArticle);
assert(integrated.includes('> "According to a 2023 review in the Journal of Sleep Research, slow breathing before bed reduced sleep onset latency by about 15 minutes in healthy adults."'), 'sanitizeArticleContent must enforce verbatim quote from stepOutputs 1B');
console.log('5. sanitizeArticleContent integration: PASS');

// 6. Long paraphrase with 40% claim must be replaced by the exact source sentence (user report)
const geoSource = 'Source: arXiv (https://arxiv.org/abs/2311.09735)\n"Through rigorous evaluation, we demonstrate that GEO can boost visibility by up to 40% in generative engine responses."';
const geoArticle = '## GEO\n> "Optimization methods can raise a source\'s visibility in generative engine responses by up to 40%; adding citations, quotations from relevant sources, and statistics helped most." — **Aggarwal et al.**, [*GEO: Generative Engine Optimization (arXiv:2311.09735)*](https://arxiv.org/abs/2311.09735), 2023';
const geoFixed = context.enforceVerbatimQuotes(geoArticle, geoSource);
assert(geoFixed.includes('> "Through rigorous evaluation, we demonstrate that GEO can boost visibility by up to 40% in generative engine responses."'), 'Long paraphrase must be replaced with exact 40% source sentence, got: ' + geoFixed);
assert(geoFixed.includes('— **Aggarwal et al.**, [*GEO: Generative Engine Optimization (arXiv:2311.09735)*](https://arxiv.org/abs/2311.09735), 2023'), 'Inline attribution and source link must be preserved');
console.log('6. Long paraphrase replaced with exact source sentence: PASS');

console.log('2H VERBATIM QUOTE TEST: PASS');
