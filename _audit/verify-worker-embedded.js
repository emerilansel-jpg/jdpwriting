// Verify the HTML embedded in worker-deploy/worker.js parses and carries the MiMo policy.
const fs = require('fs');
const vm = require('vm');

const src = fs.readFileSync('worker-deploy/worker.js', 'utf8');
const BT = String.fromCharCode(96);
const BS = String.fromCharCode(92);

const marker = 'return new Response(';
const htmlHeader = src.indexOf("content-type': 'text/html");
if (htmlHeader < 0) { console.log('html header not found'); process.exit(1); }
const last = src.lastIndexOf(marker, htmlHeader);
if (last < 0) { console.log('HTML response not found'); process.exit(1); }

const after = src.slice(last + marker.length);
if (after[0] !== BT) { console.log('not a template literal:', JSON.stringify(after.slice(0, 60))); process.exit(1); }

let i = 1;
while (i < after.length) {
  const c = after[i];
  if (c === BS) { i += 2; continue; }
  if (c === BT) break;
  i++;
}
const tpl = after.slice(1, i);

// Undo build-worker escaping: \` -> `, \${ -> ${, \\ -> \
const html = tpl
  .split(BS + BT).join(BT)
  .split(BS + '$' + '{').join('$' + '{')
  .split(BS + BS).join(BS);

console.log('html len:', html.length);
console.log('mimo-flash:', html.includes('mimo-flash'),
  '| mimo-jev:', html.includes('mimo-jev'),
  '| xiaomimimo endpoint:', html.includes('api.xiaomimimo.com/v1/chat/completions'),
  '| key-llm-primary input:', html.includes('id="key-llm-primary"'));

const scripts = [...html.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/g)];
console.log('script blocks:', scripts.length);
try {
  new vm.Script(scripts[scripts.length - 1][1]);
  console.log('EMBEDDED MAIN SCRIPT: OK');
} catch (e) {
  console.log('EMBEDDED MAIN SCRIPT: ERROR —', e.message);
  process.exit(1);
}
