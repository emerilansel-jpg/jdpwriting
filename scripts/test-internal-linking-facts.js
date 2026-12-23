const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== TEST SUITE: STRICT INTERNAL LINKING & FACTUAL ACCURACY ===');

const html = fs.readFileSync('admin-ui.html', 'utf8');
const promptsSrc = fs.readFileSync('scripts/pipeline-prompts.js', 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

// 1. Server-side prompts must enforce slug-matched anchors and zero referral language
const PROM = new Function(promptsSrc + '\nreturn PIPELINE_STEPS;')();
const writerPrompt = PROM['write.article'].userPrompt;
const internalPrompt = PROM['link.internal'].userPrompt;
assert(internalPrompt.includes('ANCHOR MUST MATCH URL SLUG/TOPIC'), 'Prompts must enforce slug-matched keyword anchors');
assert(writerPrompt.includes('ANCHOR MUST MATCH URL SLUG/TOPIC'), 'Writer prompt must enforce slug-matched anchors');
assert(writerPrompt.includes('ZERO REFERRAL WORDS'), 'Step 1E must ban referral language');
assert(internalPrompt.includes('ZERO META / REFERRAL FRAMING (STRICTLY FORBIDDEN)'), 'Step 4A must ban referral language');
assert(internalPrompt.includes('check this guide on [X]'), 'Step 4A must include negative examples');
assert(writerPrompt.includes('NEVER use the generic heading "Key Takeaways"'), 'Step 1E must require contextual key takeaway heading');
assert(internalPrompt.includes('MAXIMUM 2 LINKS PER OUTLINE SECTION'), 'Step 4A must cap 2 links per section');
assert(internalPrompt.includes('NO LINKS IN TITLE/META/HEADINGS/ALT'), 'Step 4A must ban links in title/meta/headings/alt');
console.log('1. Prompt Rules & Anti-Pattern Examples: ✅ PASS');

// 2. Factual Accuracy Prompt Rules
assert(writerPrompt.includes('2-7-7'), 'Step 1E prompt must mandate standard 2-7-7 ratio');
assert(writerPrompt.includes('2-4-3'), 'Step 1E prompt must mention/ban fake 2-4-3 ratio');
assert(writerPrompt.includes('visible active new growth') || writerPrompt.includes('visible new growth'), 'Winter feeding must be conditioned on visible new growth');
console.log('2. Factual Accuracy Rules (2-7-7 NPK & Winter Growth): ✅ PASS');

// 3. Test sanitizeArticleContent on an article with bad referral phrasing
const testText = `
Understanding feeding needs during [jade plant propagation](https://knowngarden.com/jade-plant-propagation/) keeps stems healthy:
* **Root Establishment**: Keep the soil damp without adding nutrients. As with [propagating a philodendron](https://knowngarden.com/propagating-a-philodendron/) or other houseplants, baby roots burn easily from chemical salts.
If your jade has severe chemical damage, check this guide on [how to save a dying jade plant](https://knowngarden.com/how-to-save-a-dying-jade-plant/) to trim away dead roots.
Table: | Specialty Succulent Liquid | Low nitrogen (e.g., 2-4-3) |
`;

const scriptContext = {
  document: {
    getElementById: (id) => {
      if (id === 'wv-internal-links' || id === 'ti-links') {
        return { value: 'https://knowngarden.com/how-to-save-a-dying-jade-plant/\nhttps://knowngarden.com/jade-plant-propagation/' };
      }
      if (id === 'wv-brand' || id === 'ti-brand') {
        return { value: 'KnownGarden' };
      }
      return { value: '', classList: { add: () => {}, remove: () => {}, toggle: () => {} }, style: { setProperty: () => {} } };
    },
    querySelector: () => ({ classList: { add: () => {}, remove: () => {} } }),
    querySelectorAll: () => []
  },
  localStorage: {
    getItem: () => null,
    setItem: () => {}
  },
  console: console,
  URL: URL,
  Set: Set
};

vm.createContext(scriptContext);
const testCode = `
${script}

globalThis.cleaned = sanitizeArticleContent(rawText);
`;
scriptContext.rawText = testText;
vm.runInContext(testCode, scriptContext);

const cleaned = scriptContext.cleaned;

// Check 1: "check this guide on" must be completely removed
assert(!cleaned.includes('check this guide on'), 'Must strip "check this guide on"');
assert(cleaned.includes('[saving a dying jade plant](https://knowngarden.com/how-to-save-a-dying-jade-plant/) requires trimming away dead roots'), 'Must rephrase to natural declarative sentence');

// Check 2: "understanding feeding needs during" must be cleaned
assert(!cleaned.includes('Understanding feeding needs during'), 'Must clean meta-intro for jade propagation');
assert(cleaned.includes('Successful [jade plant propagation](https://knowngarden.com/jade-plant-propagation/) requires withholding nutrients'), 'Must rephrase propagation sentence');

// Check 3: "as with [propagating a philodendron] ... baby roots burn easily"
assert(!cleaned.includes('As with [propagating a philodendron]'), 'Must clean comparative filler');

// Check 4: 2-4-3 replaced with 2-7-7
assert(!cleaned.includes('2-4-3'), 'Must replace unverified 2-4-3');
assert(cleaned.includes('2-7-7'), 'Must contain verified 2-7-7');

console.log('3. Sanitizer Referral Stripping & Fact Correction: ✅ PASS');

console.log('\nALL STRICT LINKING & FACT-CHECK TESTS PASSED! 🚀');
