const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== 2H VERBATIM QUOTE GUARD TEST ===');

const html = fs.readFileSync('admin-ui.html', 'utf8');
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
assert(step2H, 'Step 2H must exist');
assert(step2H.userPrompt.includes('VERBATIM COPY RULE'), '2H user prompt must include verbatim copy rule');
assert(step2H.userPrompt.includes('WORD-FOR-WORD'), '2H user prompt must require word-for-word copy');
assert(step2H.systemPrompt.includes('word-for-word'), '2H system prompt must require word-for-word copy');
assert(!step2H.userPrompt.includes('[Authentic quote, key finding, or direct statement from research context or expert consensus]'), 'Old vague quote placeholder must be removed');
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

console.log('2H VERBATIM QUOTE TEST: PASS');
