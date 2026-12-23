const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== TEST SUITE: INTERNAL LINK RULES, KEY TAKEAWAY RENAME & ADDITIONAL INSTRUCTION ===\n');

const html = fs.readFileSync('admin-ui.html', 'utf8');
const devShell = fs.readFileSync('scripts/dev-shell.html', 'utf8');
const backend = fs.readFileSync('scripts/pipeline-backend.js', 'utf8');
const promptsSrc = fs.readFileSync('scripts/pipeline-prompts.js', 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

assert.doesNotThrow(() => new vm.Script(script, { filename: 'admin-ui-rules-test.js' }), 'admin-ui embedded script must compile');
console.log('1. Syntax compilation: PASS');

const elements = {};
function getEl(id) {
  if (!elements[id]) {
    elements[id] = { value: '', textContent: '', innerHTML: '', className: '', dataset: {}, style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {} }, addEventListener() {} };
  }
  return elements[id];
}

const rawLinks = [
  'https://testgarden.com/how-to-save-a-dying-jade-plant/',
  'https://testgarden.com/jade-plant-propagation/',
  'https://testgarden.com/watering-jade-plants/',
  'https://testgarden.com/how-to-fertilize-jade-plants/'
].join('\n');

elements['wv-internal-links'] = { value: rawLinks, dataset: {}, classList: { add() {}, remove() {} } };
elements['ti-links'] = { value: '', dataset: {}, classList: { add() {}, remove() {} } };
elements['wv-brand'] = { value: 'TestGarden', dataset: {}, classList: { add() {}, remove() {} } };
elements['ti-brand'] = { value: '', dataset: {}, classList: { add() {}, remove() {} } };
elements['wv-keyword'] = { value: 'how to fertilize jade plants', dataset: {}, classList: { add() {}, remove() {} } };
elements['ti-keyword'] = { value: '', dataset: {}, classList: { add() {}, remove() {} } };
elements['wv-additional-instruction'] = { value: 'Add a short local case study and keep the tone practical.', dataset: {}, classList: { add() {}, remove() {} } };
elements['ti-additional-instruction'] = { value: '', dataset: {}, classList: { add() {}, remove() {} } };

const sandbox = {
  document: {
    getElementById(id) { return getEl(id); },
    querySelector: () => ({ classList: { add() {}, remove() {} } }),
    querySelectorAll: () => [],
    addEventListener: () => {},
    createElement: () => ({ style: {}, classList: { add() {}, remove() {} } }),
    body: { appendChild() {}, removeChild() {} }
  },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  window: {},
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  setTimeout, clearTimeout,
  console,
  URL, URLSearchParams,
  Set, Map, JSON,
  fetch: async () => ({ ok: true, json: async () => ({}) })
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

const fixture = `# How to [Fertilize Jade Plants](https://testgarden.com/how-to-fertilize-jade-plants/)

*By TestGarden Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*

Meta description: Best [jade plant care](https://testgarden.com/jade-plant-care/) tips.

## [Key Takeaways](https://testgarden.com/jade-plant-propagation/)

- Keep soil lightly moist.
- Feed only during active growth.

## [Jade Plant Propagation](https://testgarden.com/jade-plant-propagation/)

This section has too many links: [jade plant propagation](https://testgarden.com/jade-plant-propagation/) and [this entire sentence tells you everything about how to save a dying jade plant today](https://testgarden.com/how-to-save-a-dying-jade-plant/) and [watering jade plants](https://testgarden.com/watering-jade-plants/) plus duplicate [save dying jade](https://testgarden.com/how-to-save-a-dying-jade-plant/).

## Fertilizing Schedule

Feed monthly with a balanced formula. Another repeated [jade plant propagation](https://testgarden.com/jade-plant-propagation/) link should not survive.

## Common Mistakes

Avoid overwatering and salt buildup. Existing [how to fertilize jade plants](https://testgarden.com/how-to-fertilize-jade-plants/) link is valid.

## References

1. [Example Source](https://example.com/source)
`;

sandbox.fixture = fixture;
sandbox.rawLinks = rawLinks;
const out = vm.runInContext(`sanitizeArticleContent(fixture)`, sandbox);

// --- Rule 1/2/6: count, max 2 per section, unique URL ---
const allLinks = [...out.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map(m => ({ anchor: m[1], url: m[2] }));
const internal = allLinks.filter(l => l.url.includes('testgarden.com'));
assert.strictEqual(internal.length, 4, 'All 4 provided internal links should appear exactly once, got ' + internal.length + ': ' + JSON.stringify(internal));
for (const l of internal) {
  const c = internal.filter(x => x.url.replace(/\/+$/, '') === l.url.replace(/\/+$/, '')).length;
  assert.strictEqual(c, 1, 'Rule 6: URL must not be reused: ' + l.url);
}
const sectionChunks = out.split(/^(?=#{2}\s+)/m);
for (const chunk of sectionChunks) {
  const heading = (chunk.match(/^#{2}\s+[^\n]+/) || [''])[0];
  const count = [...chunk.matchAll(/\[([^\]]+)\]\((https?:\/\/testgarden\.com[^)]+)\)/g)].length;
  assert(count <= 2, 'Rule 2: max 2 internal links per section, found ' + count + ' in ' + heading);
}
assert(internal.length >= 3, 'Rule 1: at least 3 internal links when 3+ provided');
console.log('2. Internal link min/max/unique enforcement: PASS');

// --- Rule 3/7: anchors match slug/topic, no full-sentence anchors ---
function norm(w) {
  let t = String(w || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (t.length > 3) {
    if (/ies$/.test(t)) t = t.slice(0, -3) + 'y';
    else if (/ing$/.test(t) && t.length > 5) t = t.slice(0, -3);
    else if (/ed$/.test(t) && t.length > 4) t = t.slice(0, -2);
    else if (/es$/.test(t) && t.length > 4) t = t.slice(0, -2);
    else if (/s$/.test(t) && t.length > 3) t = t.slice(0, -1);
  }
  if (t.endsWith('e') && t.length > 3) t = t.slice(0, -1);
  return t;
}
const stop = new Set(['a','an','the','and','or','but','for','to','of','in','on','at','by','with','from','how','what','why','when','where','which','who','is','are','was','were','be','been','being','do','does','did','can','could','should','would','will','your','you','our','we','it','its','this','that','these','those','vs','versus']);
for (const l of internal) {
  const words = l.anchor.trim().split(/\s+/).filter(Boolean);
  assert(words.length <= 5, 'Rule 7: anchor must be a short keyword, got "' + l.anchor + '"');
  assert(!/[.!?;:,]/.test(l.anchor), 'Rule 7: anchor must not contain sentence punctuation: "' + l.anchor + '"');
  const slug = l.url.replace(/\/+$/, '').split('/').pop();
  const slugTokens = slug.split(/[-_]+/).map(norm).filter(Boolean);
  const anchorTokens = l.anchor.toLowerCase().split(/[^a-z0-9]+/).filter(w => w && !stop.has(w)).map(norm).filter(Boolean);
  assert(anchorTokens.length > 0, 'Anchor has no meaningful token: ' + l.anchor);
  for (const at of anchorTokens) {
    assert(slugTokens.some(st => st === at || (at.length >= 4 && st.length >= 4 && at.slice(0, 4) === st.slice(0, 4))), 'Rule 3: anchor "' + l.anchor + '" does not match slug ' + slug);
  }
}
console.log('3. Slug-matched anchors & no full-sentence anchors: PASS');

// --- Rule 4/5: no links in headings/title/meta/alt ---
for (const line of out.split('\n')) {
  if (/^\s{0,3}#{1,6}\s/.test(line)) {
    assert(!/\]\(|<a\b/i.test(line), 'Rule 5: heading must not contain a link: ' + line);
  }
  if (/^\s*(?:\*\*)?(?:Meta[\s_-]*Description|Title|URL Slug|Primary Keyword)/i.test(line)) {
    assert(!/\]\(|<a\b|https?:\/\//i.test(line), 'Rule 4: metadata line must not contain a link: ' + line);
  }
}
const metaOut = vm.runInContext(`sanitizeMetadataOutput(JSON.stringify({title:'How to [Grow Jade](https://x.com/a) Plants', meta_description:'Read <a href="https://x.com/b">this guide</a> now', slug:'how-to-grow-jade', keyword:'grow jade'}), false)`, sandbox);
const metaParsed = JSON.parse(metaOut);
assert(!/\]\(|<a\b|https?:\/\//i.test(metaParsed.title), 'Metadata title must have links removed');
assert(!/\]\(|<a\b|https?:\/\//i.test(metaParsed.meta_description), 'Meta description must have links removed');
const altOut = vm.runInContext(`sanitizeMetadataOutput(JSON.stringify({featured_image_alt:'Jade plant in [pot](https://x.com/c) - care guide', infographic_alt:'See https://x.com/d'}), true)`, sandbox);
const altParsed = JSON.parse(altOut);
assert(!/\]\(|<a\b|https?:\/\//i.test(altParsed.featured_image_alt), 'Alt text must have links removed');
assert(!/https?:\/\//i.test(altParsed.infographic_alt), 'Alt bare URL must be removed');
console.log('4. No links in headings/title/meta/alt: PASS');

// --- Key takeaway contextual heading rename ---
const takeawayHeading = (out.match(/^##\s+.*(?:Takeaways?|Takeaway).*$/im) || [''])[0];
assert(takeawayHeading, 'Expected a contextual key takeaway heading');
assert(!/^##\s+key\s+takeaways?\s*$/i.test(takeawayHeading), 'Generic "Key Takeaways" heading must be renamed');
assert(/Fertilizing Jade Plants/i.test(takeawayHeading), 'Key takeaway heading should use article topic context, got: ' + takeawayHeading);
const espresso = vm.runInContext(`sanitizeArticleContent('# How to Calibrate an Espresso Machine\\n\\nBody text.\\n\\n## Conclusion\\n\\nWrap up.')`, sandbox);
assert(/Calibrating an Espresso Machine/i.test(espresso), 'Conclusion heading should be contextual to topic, got: ' + (espresso.match(/^##.*$/m) || [''])[0]);
assert(!/Key Takeaways & Long-Term Care Plan/i.test(espresso), 'Plant-specific heading must not leak into non-plant article');
console.log('5. Contextual key takeaway / conclusion heading rename: PASS');

// --- Minimum 3 fallback when article has no trackable H2 sections ---
const tinyOut = vm.runInContext(`enforceInternalLinkRules('# Topic\\n\\nShort body without headings.', rawLinks, 'TestGarden')`, sandbox);
const tinyLinks = [...tinyOut.matchAll(/\[([^\]]+)\]\((https?:\/\/testgarden\.com[^)]+)\)/g)];
assert(tinyLinks.length >= 3, 'Fallback must still yield at least 3 internal links, got ' + tinyLinks.length);
const tinySections = tinyOut.split(/^(?=#{2}\s+)/m);
for (const chunk of tinySections) {
  assert([...chunk.matchAll(/\[([^\]]+)\]\((https?:\/\/testgarden\.com[^)]+)\)/g)].length <= 2, 'Fallback sections must also respect max 2 links per section');
}
console.log('6. Minimum-3 fallback with max-2 per section: PASS');

// --- Additional instruction: UI, sync, prompt application, backend + prompts ---
assert(html.includes('id="wv-additional-instruction"'), 'Writer Mode must have additional instruction field');
assert(devShell.includes('id="ti-additional-instruction"'), 'Dev Mode shell must have additional instruction field');
assert(html.includes("additional_instruction: 'ti-additional-instruction'"), 'inputFieldMap must map additional_instruction');
assert(html.includes('additional_instruction: (typeof getAdditionalInstructionValue'), 'vars must include additional_instruction');
const appended = vm.runInContext(`applyAdditionalInstructionToPrompt('Original prompt', 'Add a local case study')`, sandbox);
assert(appended.includes('Original prompt') && appended.includes('ADDITIONAL INSTRUCTION (USER-SPECIFIED') && appended.includes('Add a local case study'), 'Instruction must append to prompt with safety marker');
const placeholder = vm.runInContext(`applyAdditionalInstructionToPrompt('Prompt with {{additional_instruction}} slot', 'Use metric units')`, sandbox);
assert(placeholder.includes('Use metric units') && !placeholder.includes('{{additional_instruction}}') && !placeholder.includes('ADDITIONAL INSTRUCTION (USER-SPECIFIED'), 'Placeholder instruction must substitute cleanly without duplicate block');
const emptyInstr = vm.runInContext(`applyAdditionalInstructionToPrompt('Original prompt', '')`, sandbox);
assert.strictEqual(emptyInstr, 'Original prompt', 'Empty instruction must leave prompt unchanged');
const shortInstr = vm.runInContext(`applyAdditionalInstructionToPrompt('Prompt mentions a table naturally.', 'table')`, sandbox);
assert(shortInstr.includes('ADDITIONAL INSTRUCTION (USER-SPECIFIED') && shortInstr.endsWith('table'), 'Short instruction text already present in prompt must still be applied');
const emptyPlaceholder = vm.runInContext(`applyAdditionalInstructionToPrompt('Prompt {{additional_instruction}} slot', '')`, sandbox);
assert(!emptyPlaceholder.includes('{{additional_instruction}}'), 'Empty instruction must clear placeholder');
assert(backend.includes('additional_instruction') && backend.includes('applyAdditionalInstruction') && backend.includes('ADDITIONAL INSTRUCTION (USER-SPECIFIED'), 'Worker backend must apply additional_instruction server-side');
assert(backend.includes('additional_applied') && !backend.includes('out.includes(additionalInstruction)'), 'Worker backend must not skip short instructions that naturally appear in prompt text');
assert(html.includes('additional_applied') && html.includes('payload.additional_applied = true'), 'Client must mark locally-applied prompts to prevent server double-application');
assert(html.includes('applyAdditionalInstructionToPrompt(userPrompt, vars.additional_instruction)'), 'Client local prompt path must apply additional_instruction');
const PROM = new Function(promptsSrc + '\nreturn PIPELINE_STEPS;')();
const mustPrompt = (key, re, label) => assert(re.test(PROM[key].userPrompt), 'Prompt ' + key + ' missing rule: ' + label);
mustPrompt('outline.create', /NEVER plain "Key Takeaways"/, 'contextual key takeaway rename');
mustPrompt('outline.create', /MAXIMUM 2|NEVER more than 2/, 'max 2 links per section');
mustPrompt('write.article', /NEVER use the generic heading "Key Takeaways"/, '1E key takeaway rename');
mustPrompt('write.article', /MINIMUM 3 internal links/, '1E min 3 internal links');
mustPrompt('write.article', /NO LINKS IN TITLE\/META\/HEADINGS\/ALT/, '1E no heading/title/meta/alt links');
mustPrompt('meta.seo', /NO LINKS/, '2A no links in metadata');
mustPrompt('image.alt', /NEVER include markdown links/, '3C no links in alt text');
mustPrompt('link.internal', /MINIMUM 3 INTERNAL LINKS/, '4A min 3');
mustPrompt('link.internal', /MAXIMUM 2 LINKS PER OUTLINE SECTION/, '4A max 2 per section');
mustPrompt('link.internal', /ANCHOR MUST MATCH URL SLUG\/TOPIC/, '4A slug anchor');
mustPrompt('link.internal', /NO LINKS IN TITLE\/META\/HEADINGS\/ALT/, '4A no heading/title/meta/alt links');
mustPrompt('link.internal', /ONE URL = ONE KEYWORD/, '4A one keyword per link');
mustPrompt('link.internal', /NEVER LINK A WHOLE SENTENCE/, '4A no full sentence anchor');
mustPrompt('link.external', /Preserve internal links exactly/, '4B preserve internal link rules');
console.log('7. Additional instruction + prompt/server enforcement: PASS');

console.log('\nALL 7 INTERNAL-LINKING / TAKEAWAY / INSTRUCTION TESTS PASSED!');
