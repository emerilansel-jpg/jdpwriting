// Verify live n8n Step 2H parse_result applies the verbatim quote guard.
const vm = require('vm');
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MmM0YmMyYS03YmUxLTQwYzktODRjMi1lOGNmYzEyMTliNWUiLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwianRpIjoiODViYzFiODQtMThmZC00MDM2LWE5ODQtMDNhNGYyYTE0NTA5IiwiaWF0IjoxNzg4OTQ0OTgyfQ.AfeoBd9QiZ6xI6XPL_prAjc9X4mktwqbzEqJuOOqjJY';
const WF_ID = 'woEiRPyFMUZtGIXw';

(async () => {
  const wf = await fetch('https://n8n.jetdigitalpro.com/api/v1/workflows/' + WF_ID, {
    headers: { 'X-N8N-API-KEY': KEY }
  }).then(r => r.json());
  const code = wf.nodes.find(n => n.name === 'parse_result').parameters.jsCode;
  if (!code.includes('enforceVerbatimQuotes')) throw new Error('Live n8n parse_result has no verbatim guard');

  const quote = '> "Optimization methods can raise a source\'s visibility in generative engine responses by up to 40%; adding citations, quotations from relevant sources, and statistics helped most." — **Aggarwal et al.**, [*GEO (arXiv:2311.09735)*](https://arxiv.org/abs/2311.09735), 2023';
  const source = 'Source: arXiv (https://arxiv.org/abs/2311.09735)\n"Through rigorous evaluation, we demonstrate that GEO can boost visibility by up to 40% in generative engine responses."';
  const ctx = {
    console,
    $input: { first: () => ({ json: { choices: [{ message: { content: quote } }], output_format: 'markdown', output_variable: 'article' } }) },
    $: (name) => ({ first: () => ({ json: name === 'prepare_vars' ? { info_gain: source, serp_data: '' } : {} }) })
  };
  vm.createContext(ctx);
  const out = vm.runInContext('(function(){\n' + code + '\n})()', ctx)[0].json.output_raw;
  console.log(out);
  const expected = '> "Through rigorous evaluation, we demonstrate that GEO can boost visibility by up to 40% in generative engine responses."';
  if (!out.includes(expected)) throw new Error('Live n8n guard did not replace paraphrase with verbatim source sentence');
  console.log('N8N 2H VERBATIM GUARD: PASS');
})().catch(e => { console.error(e && e.stack ? e.stack : e); process.exit(1); });
