// Verify Step 2E renders FAQ questions as H3 headings and removes Q:/A: prefixes.
const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

const htmlFile = process.env.HTML_FILE || 'admin-ui.html';
const html = fs.readFileSync(htmlFile, 'utf8');
// FR-08: step prompts live in the Worker module now.
const PIPELINE_STEPS = new Function(fs.readFileSync('scripts/pipeline-prompts.js', 'utf8') + String.fromCharCode(10) + 'return PIPELINE_STEPS;')();
function serverPrompt(id) { const found = Object.values(PIPELINE_STEPS).find(s => s.id === id); return found || { systemPrompt: '', userPrompt: '', temp: 0, maxTokens: 0 }; }

const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

const mockElements = {};
const sandbox = {
  document: {
    getElementById(id) {
      if (!mockElements[id]) mockElements[id] = { textContent: '', innerHTML: '', value: '', style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {}, contains: () => false } };
      return mockElements[id];
    },
    querySelector() { return { classList: { add() {}, remove() {}, contains: () => false } }; },
    querySelectorAll() { return []; },
    body: { appendChild() {}, removeChild() {} },
    createElement() { return { href: '', download: '', click() {} }; }
  },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  confirm: () => true,
  setTimeout, clearTimeout, console,
  URL: class extends URL { static createObjectURL() { return 'blob:mock'; } static revokeObjectURL() {} },
  Blob: class {}, Set, showToast: () => {}
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

const base = `# How to Fertilize Jade Plants\n\n*By Brand Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*\n\nBody paragraph.\n\n## Frequently Asked Questions\n### Q: Old question?\nA: Old answer.\n\n## Wrapping Up: Keep It Growing\nEnd.`;

// 1) Live output shape: FAQPage schema with mainEntity only
const schemaOnly = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is the best fertilizer for a jade plant?', acceptedAnswer: { '@type': 'Answer', text: 'A balanced liquid fertilizer works best.' } },
    { '@type': 'Question', name: 'Can I use coffee grounds?', acceptedAnswer: { '@type': 'Answer', text: 'Coffee grounds are too acidic for succulents.' } }
  ]
});
const out1 = sandbox.mergeFaqIntoArticle(base, schemaOnly);
assert(out1.includes('### What is the best fertilizer for a jade plant?'), 'mainEntity question must become H3 heading');
assert(out1.includes('### Can I use coffee grounds?'), 'second mainEntity question must become H3 heading');
assert(!out1.includes('Q:'), 'Q: prefix must not remain');
assert(!out1.includes('A:'), 'A: prefix must not remain');
assert(!out1.includes('Old question'), 'old FAQ section must be replaced');
assert(out1.includes('## Wrapping Up: Keep It Growing'), 'conclusion must be preserved');
console.log('1. FAQPage mainEntity -> H3 headings, no Q:/A:: PASS');

// 2) JSON faqs with Q:/A: prefixes
const faqsWithPrefix = JSON.stringify({ faqs: [
  { question: 'Q: How often should I feed?', answer: 'A: Feed every four weeks in spring.' },
  { question: 'Q2) Is winter feeding safe?', answer: 'A2: No, the plant is dormant.' }
]});
const out2 = sandbox.mergeFaqIntoArticle(base, faqsWithPrefix);
assert(out2.includes('### How often should I feed?'), 'Q: prefix must be stripped from heading');
assert(out2.includes('### Is winter feeding safe?'), 'Q2) prefix must be stripped from heading');
assert(out2.includes('Feed every four weeks in spring.'), 'A: prefix must be stripped from answer');
assert(!out2.includes('### Q'), 'heading must not start with Q');
assert(!/\n\s*(?:\*\*)?A\s*[:.)]/.test(out2), 'answer line must not start with A:');
console.log('2. JSON faqs with Q:/A: prefixes stripped: PASS');

// 3) Raw markdown string with Q:/A: lines
const mdOut = `## Frequently Asked Questions\n\n**Q:** Does jade need cactus fertilizer?\n**A:** No, a balanced houseplant fertilizer is fine.\n\nQ: When is the growing season?\nA: Spring and summer.`;
const out3 = sandbox.mergeFaqIntoArticle(base, mdOut);
assert(out3.includes('### Does jade need cactus fertilizer?'), 'markdown Q: line must become H3');
assert(out3.includes('### When is the growing season?'), 'plain Q: line must become H3');
assert(out3.includes('No, a balanced houseplant fertilizer is fine.'), 'markdown answer kept');
assert(!out3.includes('**Q:**'), 'bold Q: prefix must be removed');
assert(!/(?:^|\n)\s*(?:\*\*)?A\s*:/.test(out3), 'markdown A: prefix must be removed');
console.log('3. Markdown Q:/A: lines -> H3 headings: PASS');

// 4) Sanitizer normalizes leftover FAQ from 1E
const out4 = sandbox.sanitizeArticleContent(`## Frequently Asked Questions\n**Q:** Is my plant overwatered?\n**A:** Yellow leaves can mean too much water.\nQ: Should I mist leaves?\nA: No, avoid wetting succulents.`);
assert(out4.includes('### Is my plant overwatered?'), 'sanitizer must convert **Q:** line to H3');
assert(out4.includes('### Should I mist leaves?'), 'sanitizer must convert Q: line to H3');
assert(!/\bQ\s*:/.test(out4), 'sanitizer must remove Q: labels');
assert(!/(?:^|\n)\s*(?:\*\*)?A\s*:/.test(out4), 'sanitizer must remove A: labels');
console.log('4. Sanitizer normalizes leftover FAQ Q:/A:: PASS');

// 5) Step 2E prompt requires H3-style question/answer and forbids Q:/A: prefixes
const step2E = vm.runInContext("stepData.find(s => s.id === '2E')", sandbox);
assert(serverPrompt('2E').userPrompt.includes('FORMAT RULE (CRITICAL)'), '2E prompt must contain format rule');
assert(serverPrompt('2E').userPrompt.includes('H3 heading (###)'), '2E prompt must require H3 question rendering');
assert(serverPrompt('2E').userPrompt.includes('WITHOUT any "Q:"'), '2E prompt must forbid Q: prefix');
assert(serverPrompt('2E').userPrompt.includes('WITHOUT any "A:"'), '2E prompt must forbid A: prefix');
assert(serverPrompt('2E').userPrompt.includes('"faqs"'), '2E prompt must require faqs array in JSON');
assert(serverPrompt('2E').systemPrompt.includes('no "Q:" prefix'), '2E system prompt must forbid Q: prefix');
console.log('5. Step 2E prompt rules: PASS');

console.log('\nALL STEP 2E FAQ H3 TESTS PASSED');
