// QA regression tests for incomplete article output (3A/3B/3C placeholders + leaked reasoning + 3B/2J fallback).
const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== INCOMPLETE OUTPUT QA (3A/3B/3C/2J FALLBACK) ===\n');

const html = fs.readFileSync('admin-ui.html', 'utf8');
// FR-08: step prompts live in the Worker module now.
const PIPELINE_STEPS = new Function(fs.readFileSync('scripts/pipeline-prompts.js', 'utf8') + String.fromCharCode(10) + 'return PIPELINE_STEPS;')();
function serverPrompt(id) { const found = Object.values(PIPELINE_STEPS).find(s => s.id === id); return found || { systemPrompt: '', userPrompt: '', temp: 0, maxTokens: 0 }; }

const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

assert.doesNotThrow(() => { new vm.Script(script, { filename: 'admin-ui-qa.js' }); }, 'admin-ui.html script must compile');
console.log('1. Script syntax: PASS');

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
  setTimeout, clearTimeout, console,
  URL: class extends URL { static createObjectURL() { return 'blob:mock-url'; } static revokeObjectURL() {} },
  Blob: class {}, Set,
  showToast: () => {}
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

// 2. JSON repair: fallback model omits final closing brace (observed on 3A output)
const incomplete3A = '{"featured_image":{"prompt":"candid bedroom snapshot"},"supporting_image_1":{"prompt":"candid kitchen snapshot"},"supporting_image_2":{"prompt":"candid living room snapshot"},"supporting_image_3":{"prompt":"candid nightstand snapshot"}';
const parsed3A = sandbox.safeParseJSON(incomplete3A);
assert(parsed3A && parsed3A.featured_image && parsed3A.supporting_image_3, 'safeParseJSON must repair missing closing brace');
assert(sandbox.safeParseJSON('{"score": 95, "verdict": "pass",}').score === 95, 'safeParseJSON must still tolerate trailing commas');
console.log('2. safeParseJSON closing-brace repair: PASS');

// 3. Leaked chain-of-thought strip (pesat-flash fallback returns "Here's a thinking process:")
const leaked = "Here's a thinking process:\n\n1. **Analyze User Input:** user wants infographic\n2. **Plan:** vertical 9:16\n\nCONTEXT READ:\n- Topic: how to sleep fast\n\nFINAL IMAGE PROMPT:\nA single vertical 9:16 poster about sleep.\n\nNEGATIVE PROMPT:\n16:9, split screen\n\nNEGATIVE-SPACE NOTE:\nGenerous margins.";
const cleaned = sandbox.stripLeakedReasoning(leaked);
assert(cleaned.startsWith('CONTEXT READ:'), 'stripLeakedReasoning must drop the reasoning preamble');
assert(cleaned.includes('FINAL IMAGE PROMPT:'), 'stripLeakedReasoning must keep the deliverable sections');
assert.strictEqual(sandbox.stripLeakedReasoning('normal output'), 'normal output', 'clean output must pass through unchanged');
console.log('3. Leaked reasoning strip: PASS');

// 4. 3B fallback prompt guard
const fb = sandbox.buildFallbackInfographicPrompt('how to sleep fast', '# Title\n## 4-7-8 Breathing\n## Military Method\n## Room Temperature\n## Sleep Schedule');
assert(fb.includes('FINAL IMAGE PROMPT:') && fb.includes('how to sleep fast'), 'fallback infographic prompt must be complete and keyword-grounded');
assert(fb.includes('4-7-8 Breathing'), 'fallback infographic prompt must use article headings');
console.log('4. 3B deterministic fallback prompt: PASS');

// 5. MiMo-only fallback chain + 402 balance stop (no pesat-lite/pesat-flash writing fallback)
assert(fs.readFileSync('scripts/pipeline-backend.js', 'utf8').includes("alias === 'analyst' ? ['analyst', 'writer'] : ['writer']"), 'fallback chain must stay analyst -> writer');
assert(!/modelsToTry[^\n]*pesat/.test(script), 'modelsToTry must not include pesat models');
assert(script.includes("isBalanceExhausted = true") && script.includes("if (err && err.isBalanceExhausted) throw err;"), 'HTTP 402 must stop callLLM without provider fallback');
assert(script.includes('isBalanceExhausted = true'), 'HTTP 402 must stop the pipeline with a balance error');
console.log('5. MiMo-only fallback chain + 402 balance warning/stop: PASS');

// 6. Phase 3 token budgets and 3B output-only rule
const step3A = vm.runInContext("STEPS.find(s => s.id === '3A')", sandbox);
const step3B = vm.runInContext("STEPS.find(s => s.id === '3B')", sandbox);
const step3C = vm.runInContext("STEPS.find(s => s.id === '3C')", sandbox);
assert(step3A.maxTokens >= 2600, '3A maxTokens must fit 4 JSON prompts, got ' + step3A.maxTokens);
assert(serverPrompt('3B').maxTokens >= 1200, '3B maxTokens must exceed failed 800 budget, got ' + serverPrompt('3B').maxTokens);
assert(serverPrompt('3B').userPrompt.includes('OUTPUT RULE (CRITICAL)') && serverPrompt('3B').userPrompt.includes('Start directly with CONTEXT READ:'), '3B prompt must forbid analysis/reasoning preamble');
assert(step3C.maxTokens >= 1200, '3C maxTokens must be >= 1200, got ' + step3C.maxTokens);
console.log('6. Phase 3 token budgets + 3B output rule: PASS');

// 7. 3B guard and leaked-reasoning stripper wired into showResults
assert(script.includes("output = stripLeakedReasoning(output);"), 'showResults must strip leaked reasoning from outputs');
assert(script.includes("activeStepId === '3B' && typeof output === 'string' && !/FINAL IMAGE PROMPT/i.test(output)"), 'showResults must guard invalid 3B output');
assert(script.includes("buildFallbackInfographicPrompt(kw3b, art3b)"), '3B guard must use deterministic fallback prompt');
console.log('7. showResults guards wired: PASS');

// 8. 2J fallback label reports missing mimo-jev clearly
assert(script.includes("fallback (fact-check model not used)"), 'bundle must explain 0/4000 fact-check fallback instead of hiding it');
console.log('8. 2J fallback label: PASS');

// 9. Balance warning must survive final pipeline toast (not overwritten by generic "cek step gagal")
assert(script.includes("pipelineStopReason === 'balance'"), 'final toast must show MiMo balance warning when stopped on 402');
assert(script.includes("if (retryErr && retryErr.isBalanceExhausted) throw retryErr;"), 'truncation retry must propagate 402 balance stop');
console.log('9. Balance warning survives final toast: PASS');

console.log('\nALL INCOMPLETE OUTPUT QA CHECKS PASSED');
