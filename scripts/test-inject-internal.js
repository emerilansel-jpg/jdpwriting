// Regression test for the browser-side internal link injector (admin-ui.html).
// Ensures anchors are derived from the linked URL slug and the 7 internal-link rules hold.
const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== TEST SUITE: INJECT MISSING INTERNAL LINKS (SLUG ANCHORS + RULES) ===');

const html = fs.readFileSync('admin-ui.html', 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

const links = `https://knowngarden.com/how-to-save-a-dying-jade-plant/
https://knowngarden.com/jade-plant-propagation/
https://knowngarden.com/propagating-a-philodendron/`;

const article = `# Jade Care

## Saving a Dying Jade Plant

Saving a dying jade plant requires checking roots and watering.

## Jade Plant Propagation

Jade plant propagation works from healthy cuttings.

## Propagating a Philodendron

Propagating a philodendron in water is reliable.
`;

function makeElement(value) {
  return { value: value || '', dataset: {}, style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {} }, addEventListener() {} };
}
const elements = {
  'wv-internal-links': makeElement(links),
  'ti-links': makeElement(''),
  'wv-brand': makeElement('KnownGarden'),
  'ti-brand': makeElement(''),
  'wv-keyword': makeElement('jade plant care'),
  'ti-keyword': makeElement('')
};

const sandbox = {
  document: {
    getElementById: (id) => elements[id] || (elements[id] = makeElement('')),
    querySelector: () => ({ classList: { add() {}, remove() {} } }),
    querySelectorAll: () => [],
    addEventListener: () => {},
    body: { appendChild() {}, removeChild() {} },
    createElement: () => ({ style: {}, classList: { add() {}, remove() {} } })
  },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  window: {},
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  console,
  URL,
  Set,
  Map,
  fetch: async () => ({ ok: true, json: async () => ({}) })
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);
sandbox.article = article;
sandbox.links = links;
const injected = vm.runInContext(`injectMissingInternalLinks(article, links, 'KnownGarden')`, sandbox);

const found = [...injected.matchAll(/\[([^\]]+)\]\((https?:\/\/knowngarden\.com[^\)]+)\)/g)].map(m => ({ anchor: m[1], url: m[2] }));
console.log('Injected links count:', found.length);
found.forEach(l => console.log(' - Anchor:', l.anchor, '-> URL:', l.url));

assert.strictEqual(found.length, 3, 'All 3 provided internal links must be injected');
const expected = [
  ['saving a dying jade plant', 'https://knowngarden.com/how-to-save-a-dying-jade-plant/'],
  ['jade plant propagation', 'https://knowngarden.com/jade-plant-propagation/'],
  ['propagating a philodendron', 'https://knowngarden.com/propagating-a-philodendron/']
];
for (const [anchor, url] of expected) {
  const hit = found.find(l => l.url === url);
  assert(hit, 'Missing injected link for ' + url);
  assert.strictEqual(hit.anchor.toLowerCase(), anchor.toLowerCase(), 'Anchor must be slug-derived for ' + url);
}
for (const line of injected.split('\n')) {
  if (/^\s{0,3}#{1,6}\s/.test(line)) assert(!/\]\(|<a\b/i.test(line), 'No links allowed in headings: ' + line);
}
console.log('ALL INJECT-IN-MISSING INTERNAL LINK TESTS PASSED! ✅');
