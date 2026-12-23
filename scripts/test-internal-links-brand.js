const fs = require('fs');
const assert = require('assert');

console.log('=== TEST SUITE: INTERNAL LINKS INJECTION & BRAND INFERENCE ===');

const html = fs.readFileSync('admin-ui.html', 'utf8');
const devShell = fs.readFileSync('scripts/dev-shell.html', 'utf8');
const promptsSrc = fs.readFileSync('scripts/pipeline-prompts.js', 'utf8');

// 1. Script compilation
const vm = require('vm');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
assert.doesNotThrow(() => {
  new vm.Script(script, { filename: 'admin-ui-test.js' });
}, 'Embedded script in admin-ui.html must compile with 0 syntax errors');
console.log('1. Script Syntax Compilation: ✅ PASS');

// 2. Check DOM Elements exist (Writer Mode lives in admin-ui.html, Dev Mode controls in dev-shell.html)
assert(html.includes('id="wv-brand"'), 'wv-brand element must exist in Writer Mode');
assert(devShell.includes('id="ti-brand"'), 'ti-brand element must exist in Dev Mode');
assert(html.includes('onInternalLinksInput()'), 'onInternalLinksInput handler must be hooked');
console.log('2. DOM Elements & Handlers: ✅ PASS');

// 3. Test Brand Inference Logic
const scriptContext = {
  document: {
    querySelector: () => ({ classList: { add: () => {}, remove: () => {} } }),
    querySelectorAll: () => [],
    addEventListener: () => {},
    getElementById: (id) => {
      if (id === 'wv-internal-links' || id === 'ti-links') {
        return { value: 'https://knowngarden.com/how-to-save-a-dying-jade-plant/\nhttps://knowngarden.com/jade-plant-propagation/\nhttps://knowngarden.com/propagating-a-philodendron/' };
      }
      if (id === 'wv-brand' || id === 'ti-brand') {
        return { value: '' };
      }
      return {
        value: '',
        textContent: '',
        classList: { add: () => {}, remove: () => {}, toggle: () => {} },
        style: { setProperty: () => {} },
        addEventListener: () => {}
      };
    }
  },
  localStorage: {
    getItem: () => null,
    setItem: () => {}
  },
  window: {},
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  console: console,
  URL: URL,
  Set: Set,
  fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
};

vm.createContext(scriptContext);
const testCode = `
${script}

globalThis.brandFromLinks = inferBrandName('https://knowngarden.com/how-to-save-a-dying-jade-plant/');
globalThis.domainFromLinks = inferBrandDomain('https://knowngarden.com/how-to-save-a-dying-jade-plant/');
globalThis.activeBrand = getActiveBrand();
`;

vm.runInContext(testCode, scriptContext);

assert.strictEqual(scriptContext.brandFromLinks, 'KnownGarden');
assert.strictEqual(scriptContext.domainFromLinks, 'knowngarden.com');
assert.strictEqual(scriptContext.activeBrand, 'KnownGarden');
console.log('3. Brand Inference (knowngarden.com -> KnownGarden): ✅ PASS');

// 4. Test injectMissingInternalLinks on a self-contained article (all anchors slug-derived)
const fixtureArticle = `# Jade Plant Care Guide

## Saving a Dying Jade Plant

Saving a dying jade plant starts with checking the roots and adjusting watering.

## Jade Plant Propagation

Jade plant propagation works best from healthy stem cuttings.

## Propagating a Philodendron

Propagating a philodendron in water is simple and reliable.

## Fertilizing Schedule

Feed monthly with a balanced formula.
`;

const userLinks = `https://knowngarden.com/how-to-save-a-dying-jade-plant/
https://knowngarden.com/jade-plant-propagation/
https://knowngarden.com/propagating-a-philodendron/`;

const injectionTestCode = `
globalThis.processed = injectMissingInternalLinks(rawArticle, rawLinks, "KnownGarden");
`;
scriptContext.rawArticle = fixtureArticle;
scriptContext.rawLinks = userLinks;
vm.runInContext(injectionTestCode, scriptContext);

const processedArticle = scriptContext.processed;
assert(/\[saving a dying jade plant\]\(https:\/\/knowngarden\.com\/how-to-save-a-dying-jade-plant\/\)/i.test(processedArticle), 'Must inject link using slug-derived anchor for saving a dying jade plant');
assert(/\[jade plant propagation\]\(https:\/\/knowngarden\.com\/jade-plant-propagation\/\)/i.test(processedArticle), 'Must inject link using slug-derived anchor for jade plant propagation');
assert(/\[propagating a philodendron\]\(https:\/\/knowngarden\.com\/propagating-a-philodendron\/\)/i.test(processedArticle), 'Must inject link using slug-derived anchor for propagating a philodendron');
for (const line of processedArticle.split('\n')) {
  if (/^\s{0,3}#{1,6}\s/.test(line)) assert(!/\]\(/.test(line), 'No markdown link may appear in a heading: ' + line);
}
console.log('4. injectMissingInternalLinks on article (slug-derived anchors): ✅ PASS');

// 5. Test sanitizeArticleContent preserves internal links and caps body external links <= 5
const articleWithExternals = fixtureArticle + `
Six external citations:
[source one](https://example.org/source-one)
[source two](https://example.org/source-two)
[source three](https://example.org/source-three)
[source four](https://example.org/source-four)
[source five](https://example.org/source-five)
[source six](https://example.org/source-six)
`;

scriptContext.rawArticle = articleWithExternals;
vm.runInContext(injectionTestCode, scriptContext);
const processedWithExternals = scriptContext.processed;

const sanitizeTestCode = `
globalThis.sanitized = sanitizeArticleContent(processed);
`;
scriptContext.processed = processedWithExternals;
vm.runInContext(sanitizeTestCode, scriptContext);
const sanitizedArticle = scriptContext.sanitized;

assert(sanitizedArticle.includes('https://knowngarden.com/how-to-save-a-dying-jade-plant/'), 'Sanitizer must preserve internal link 1');
assert(sanitizedArticle.includes('https://knowngarden.com/jade-plant-propagation/'), 'Sanitizer must preserve internal link 2');
assert(sanitizedArticle.includes('https://knowngarden.com/propagating-a-philodendron/'), 'Sanitizer must preserve internal link 3');

// Count external links in the article body only (before the generated References list).
const bodyOnly = sanitizedArticle.split(/^##\s+References\b/m)[0];
const extMatches = [...bodyOnly.matchAll(/\[([^\]]+)\]\((https?:\/\/(?!knowngarden\.com)[^\)]+)\)/g)];
console.log('Sanitized external links count (body):', extMatches.length);
assert(extMatches.length <= 5, 'External links must be capped at <= 5 in article body');
console.log('5. sanitizeArticleContent External & Internal links separation: ✅ PASS');

// 6. Test server-side prompts still carry dynamic brand and internal-link preservation rules
const PROM = new Function(promptsSrc + '\nreturn PIPELINE_STEPS;')();
assert(PROM['write.article'].userPrompt.includes('Publishing Brand: {{brand_name}} (Domain: {{brand_domain}})'), 'Writer prompt must include dynamic brand');
assert(PROM['link.external'].userPrompt.includes('PRESERVE ALL INTERNAL LINKS (MANDATORY)'), 'Step 4B prompt must strictly mandate preserving internal links');
console.log('6. Prompts dynamic brand & 4B internal links preservation rule: ✅ PASS');

// 7. Check deliverable byline uses dynamic brand
assert(html.includes('`*By ${activeBrandName} Editorial Team'), 'Deliverable byline must dynamically use active brand name');
console.log('7. Deliverable byline dynamic brand: ✅ PASS');

console.log('\nALL 7 TESTS PASSED SUCCESSFULLY! 🚀');
