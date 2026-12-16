// Patch live n8n Step 2H parse_result to apply the same verbatim quote guard.
const fs = require('fs');
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MmM0YmMyYS03YmUxLTQwYzktODRjMi1lOGNmYzEyMTliNWUiLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwianRpIjoiODViYzFiODQtMThmZC00MDM2LWE5ODQtMDNhNGYyYTE0NTA5IiwiaWF0IjoxNzg4OTQ0OTgyfQ.AfeoBd9QiZ6xI6XPL_prAjc9X4mktwqbzEqJuOOqjJY';
const WF_ID = 'woEiRPyFMUZtGIXw';
const URL = 'https://n8n.jetdigitalpro.com/api/v1/workflows/' + WF_ID;
const headers = { 'X-N8N-API-KEY': KEY, 'Content-Type': 'application/json' };

// Extract guard function source from admin-ui.html so both stay identical.
const html = fs.readFileSync('admin-ui.html', 'utf8');
const start = html.indexOf('function enforceVerbatimQuotes');
const end = html.indexOf('function sanitizeArticleContent', start);
const guardFn = html.slice(start, end).trim();

const parseCode = `const resp = $input.first().json;
let content = resp.choices?.[0]?.message?.content || resp.content || '';
const outputFormat = resp.output_format || 'json';
const outputVariable = resp.output_variable || 'output_json';

${guardFn}

try {
  const ctx = $('prepare_vars').first().json || {};
  const sourceText = [ctx.info_gain, ctx.serp_data]
    .filter(v => typeof v === 'string' && v.trim())
    .join('\\n\\n');
  if (sourceText) content = enforceVerbatimQuotes(content, sourceText);
} catch (e) {}

let parsed = { raw_output: content };
try {
  parsed = JSON.parse(content);
} catch (e) {
  const m = content.match(/\`\`\`json\\n?([\\s\\S]*?)\\n?\`\`\`/);
  if (m) {
    try { parsed = JSON.parse(m[1]); } catch (e2) {}
  }
}
const outputValue = (outputFormat === 'json' || outputFormat === 'json_schema') ? JSON.stringify(parsed) : content;
return [{
  json: {
    output_json: JSON.stringify(parsed),
    output_raw: content,
    [outputVariable]: outputValue,
    keyword: resp.keyword,
    step_id: resp.step_id,
    input_tokens: resp.usage?.prompt_tokens || resp.input_tokens || 0,
    output_tokens: resp.usage?.completion_tokens || resp.output_tokens || 0,
    model: resp.model || resp.model_name
  }
}];`;

(async () => {
  const wf = await fetch(URL, { headers }).then(r => r.json());
  fs.writeFileSync('/tmp/n8n-2h-backup.json', JSON.stringify(wf, null, 2));
  const node = wf.nodes.find(n => n.name === 'parse_result');
  if (!node) throw new Error('parse_result node not found');
  node.parameters.jsCode = parseCode;
  const res = await fetch(URL, {
    method: 'PUT',
    headers,
    body: JSON.stringify({ name: wf.name, nodes: wf.nodes, connections: wf.connections, settings: wf.settings })
  });
  if (!res.ok) throw new Error('PUT failed ' + res.status + ' ' + await res.text());
  await fetch(URL + '/activate', { method: 'POST', headers });
  const check = await fetch(URL, { headers }).then(r => r.json());
  const code = check.nodes.find(n => n.name === 'parse_result').parameters.jsCode;
  console.log('Patched live n8n workflow:', check.name, '| active:', check.active, '| guard present:', code.includes('enforceVerbatimQuotes'));
})().catch(e => { console.error(e.message); process.exit(1); });
