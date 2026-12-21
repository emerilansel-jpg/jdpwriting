// Static audit: every onclick/onchange/oninput handler must reference a defined function
const fs = require('fs');
const html = fs.readFileSync('admin-ui.html', 'utf8');
const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
const defined = new Set();
for (const m of scripts.matchAll(/function\s+([A-Za-z_$][\w$]*)/g)) defined.add(m[1]);
for (const m of scripts.matchAll(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:function|\()/g)) defined.add(m[1]);
const used = new Map();
for (const m of html.matchAll(/on(?:click|change|input|submit|keydown)="([^"]+)"/g)) {
  for (const c of m[1].matchAll(/([A-Za-z_$][\w$]*)\s*\(/g)) {
    const name = c[1];
    if (['if','for','while','switch','return','typeof'].includes(name)) continue;
    used.set(name, (used.get(name) || 0) + 1);
  }
}
const builtin = new Set(['confirm','alert','prompt','encodeURIComponent','parseInt','parseFloat','String','Number','Boolean','setTimeout','URL','Object','Array','JSON']);
const missing = [...used.keys()].filter(n => !defined.has(n) && !builtin.has(n));
console.log('handlers scanned:', used.size, '| defined functions:', defined.size);
console.log('MISSING:', missing.length ? missing.join(', ') : 'none');
