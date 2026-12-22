// FR-01: per-article USD cost must be admin-only in the customer UI.
// The math itself is covered by scripts/test-cost-usd-breakdown.js (runs as admin).
const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('admin-ui.html', 'utf8');
// FR-08: step prompts live in the Worker module now.
const PIPELINE_STEPS = new Function(fs.readFileSync('scripts/pipeline-prompts.js', 'utf8') + String.fromCharCode(10) + 'return PIPELINE_STEPS;')();
function serverPrompt(id) { const found = Object.values(PIPELINE_STEPS).find(s => s.id === id); return found || { systemPrompt: '', userPrompt: '', temp: 0, maxTokens: 0 }; }

const htmlPart = html.slice(0, html.lastIndexOf('<script>'));
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));

console.log('=== TEST SUITE: COST VISIBILITY (FR-01) ===\n');

// 1. Gate helper exists and depends on the admin role
assert(/function canSeeCosts\(\)\s*\{\s*return isAdminSession\(\);/.test(script), 'canSeeCosts() must be admin-gated');
console.log('1. canSeeCosts() is admin-gated: PASS');

// 2. Cost builders return nothing for a normal user
assert(/function buildCostMarkdownSection\(summary\) \{\s*if \(!canSeeCosts\(\)\) return '';/.test(script), 'buildCostMarkdownSection must be gated');
assert(/function buildCostBreakdownHTML\(summary\) \{\s*if \(!canSeeCosts\(\)\) return '';/.test(script), 'buildCostBreakdownHTML must be gated');
console.log('2. Cost builders gated: PASS');

// 3. Bundle + reading view cost blockquotes are gated
assert(script.includes("if (canSeeCosts()) bundle += '> **Fact-Check (Step 2J):**"), 'bundle fact-check cost line must be gated');
assert(script.includes("if (canSeeCosts()) bundle += '> **Total Cost / Article:**"), 'bundle total cost line must be gated');
assert(script.includes("if (canSeeCosts()) readingContent += '> **Total Cost / Article:**"), 'reading view total cost line must be gated');
console.log('3. Bundle + reading view cost blockquotes gated: PASS');

// 4. Header badge and cost card are hidden for a normal user
assert(htmlPart.includes('id="wv-cost-card"'), 'cost card must have an id so it can be hidden');
assert(script.includes("costBadgeEl.style.display = showCosts ? '' : 'none'"), 'cost badge must hide for non-admin');
assert(script.includes("costCardEl.style.display = showCosts ? '' : 'none'"), 'cost card must hide for non-admin');
console.log('4. Cost badge + card hidden for non-admin: PASS');

// 5. Token badge shows USD only to admin
assert(script.includes("${canSeeCosts() ? ' (' + formatUSD(analystUsd) + ')' : ''}"), '2J token badge must hide USD for non-admin');
console.log('5. Token badge USD admin-only: PASS');

// 6. Every AI call goes through the proxy helper (no direct browser call by default)
assert(script.includes("fetch('/api/pipeline/step'"), 'callLLM must use the server step route');
assert(script.includes("fetch('/api/pipeline/search'"), 'web search must use the server search route');
assert(script.includes("const AI_PROXY_BASE = '/api/ai/';"), 'proxy base must be the app domain');
assert(script.includes("proxyPath: 'image'"), 'image generation must use the proxy');
console.log('6. AI calls routed through proxy: PASS');

console.log('\n=== ALL COST VISIBILITY CHECKS PASSED ===');
