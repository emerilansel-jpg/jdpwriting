// Live functional test for Step 2H verbatim quotes (MiMo + enforceVerbatimQuotes guard).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const htmlFile = process.env.LIVE_HTML || path.join(ROOT, 'admin-ui.html');
const html = fs.readFileSync(htmlFile, 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

const mockElements = {};
const sandbox = {
  console, fetch, AbortController, setTimeout, clearTimeout, DOMException,
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  document: {
    getElementById(id) {
      if (!mockElements[id]) mockElements[id] = { textContent: '', innerHTML: '', value: '', classList: { add() {}, remove() {}, toggle() {} }, style: { setProperty() {} } };
      return mockElements[id];
    },
    querySelector: () => ({ classList: { add() {}, remove() {} } }),
    querySelectorAll: () => [],
    body: { appendChild() {}, removeChild() {} },
    createElement: () => ({ href: '', click() {} })
  },
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  confirm: () => true,
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} },
  Blob: class { constructor(p) { this.parts = p; } },
  Set,
  showToast: () => {}
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

const keyword = 'how to fertilize jade plant';
const article = `# How to Fertilize Jade Plants: Complete Feeding Guide

*By JetDigitalPro Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*

Jade plants (Crassula ovata) are slow-growing succulents that need light feeding during active growth.

## Key Takeaways
- Feed jade plants only in spring and summer.
- Use a balanced fertilizer diluted to half strength.
- Stop feeding during winter dormancy.

## When to Fertilize Jade Plants
Start feeding in early spring when new growth appears. Fertilize once a month through summer, then stop in fall.

## Signs of Over-Fertilization
Crisp leaf edges, white salt crust on the soil surface, and sudden leaf drop point to too much fertilizer. Flush the soil with plain water and pause feeding for several weeks.

## Frequently Asked Questions
### Can I use regular houseplant fertilizer?
Yes, but dilute it to half strength before applying.

## Final Thoughts
Feeding jade plants lightly during the growing season keeps leaves firm and glossy.`;

const infoGain = `## Research Notes (Firecrawl verified sources)

Source: University of Minnesota Extension (https://extension.umn.edu/houseplants/jade-plant)
"Fertilize jade plants with a balanced 10-10-10 fertilizer diluted to half strength once a month during spring and summer."

Source: Missouri Botanical Garden (https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?kempercode=b603)
"Jade plants should not be fertilized during the winter dormant period."

Source: Royal Horticultural Society (https://www.rhs.org.uk/plants/succulents/growing-guide)
"Over-fertilizing succulents causes salt buildup in the soil and can burn the roots."`;

const serpData = JSON.stringify({
  keyword,
  dominant_intent: 'informational',
  paa_questions: ['how often to fertilize jade plant', 'what fertilizer is best for jade plants', 'should I fertilize jade plant in winter']
});

const norm = (s) => String(s || '').replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'").replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`#>]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const sourceNorm = norm(infoGain + '\n' + serpData);

function analyzeQuotes(text) {
  const lines = String(text || '').split('\n');
  const quotes = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\s*>\s*["\u201C](.+?)["\u201D]\s*(?:—.*)?$/);
    if (!m) continue;
    const quote = m[1].trim();
    const hasAttr = /—/.test(lines[i]) || (i + 1 < lines.length && /^\s*>\s*[—–-]/.test(lines[i + 1]));
    quotes.push({ quote, verbatim: sourceNorm.includes(norm(quote)), hasAttr });
  }
  return quotes;
}

(async () => {
  const stepData = vm.runInContext('stepData', sandbox);
  const callLLM = vm.runInContext('callLLM', sandbox);
  const step = stepData.find(s => s.id === '2H');
  console.log('2H model:', step.model, '| prompt has VERBATIM COPY RULE:', step.userPrompt.includes('VERBATIM COPY RULE'));

  const userPrompt = step.userPrompt
    .split('{{keyword}}').join(keyword)
    .split('{{article}}').join(article)
    .split('{{info_gain}}').join(infoGain)
    .split('{{serp_data}}').join(serpData);

  console.log('Calling live MiMo for Step 2H...');
  const t0 = Date.now();
  const r = await callLLM(step.model, step.systemPrompt, userPrompt, step.temp, step.maxTokens, '2H');
  const raw = String(r.output || '');
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`Live 2H: model=${r.model} finish=${r.finishReason} truncated=${r.truncated} tokens=${r.outputTokens} time=${elapsed}s chars=${raw.length}`);

  const rawQuotes = analyzeQuotes(raw);
  const rawVerbatim = rawQuotes.filter(q => q.verbatim).length;
  console.log(`RAW quotes: ${rawQuotes.length} (verbatim=${rawVerbatim}, paraphrased=${rawQuotes.length - rawVerbatim})`);
  for (const q of rawQuotes) {
    console.log(`  [${q.verbatim ? 'VERBATIM' : 'PARAPHRASE'}] ${q.quote.slice(0, 140)}`);
  }

  vm.runInContext("stepOutputs['1B'] = " + JSON.stringify(infoGain) + "; stepOutputs['1A'] = " + JSON.stringify(serpData) + ";", sandbox);
  const finalText = sandbox.sanitizeArticleContent(raw);
  const finalQuotes = analyzeQuotes(finalText);
  const finalVerbatim = finalQuotes.filter(q => q.verbatim).length;
  const downgraded = finalQuotes.filter(q => !q.verbatim).length;
  const rawUnquoted = (raw.match(/^\s*>\s*(?!["\u201C]|[—–-]).{45,}$/gm) || []).length;
  const finalUnquoted = (finalText.match(/^\s*>\s*(?!["\u201C]|[—–-]).{45,}$/gm) || []).length;

  console.log(`AFTER GUARD: quoted=${finalQuotes.length} verbatim=${finalVerbatim} unquoted-paraphrase=${finalUnquoted} (raw unquoted=${rawUnquoted})`);
  console.log(`Length: raw=${raw.length} final=${finalText.length} | H1 kept=${/^#\s+How to Fertilize Jade Plants/m.test(finalText)} | attr lines=${(finalText.match(/^\s*>\s*[—–-]/gm) || []).length}`);

  const checks = {
    outputNotEmpty: raw.length > 500 && !r.truncated,
    atLeastOneCitation: finalQuotes.length + finalUnquoted >= 1,
    noNonVerbatimQuoted: downgraded === 0,
    h1Preserved: /^#\s+How to Fertilize Jade Plants/m.test(finalText),
    lengthKept: finalText.length >= Math.floor(raw.length * 0.8),
    attributionPreserved: (finalText.match(/^\s*>\s*[—–-]/gm) || []).length >= 1
  };
  console.log('CHECKS:', JSON.stringify(checks));
  const pass = Object.values(checks).every(Boolean);
  console.log(pass ? '\n2H LIVE FUNCTIONAL TEST: PASS' : '\n2H LIVE FUNCTIONAL TEST: FAIL');
  process.exit(pass ? 0 : 1);
})().catch(e => { console.error('ERROR', e && e.stack ? e.stack : e); process.exit(1); });
