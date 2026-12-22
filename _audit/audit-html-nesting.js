// Static audit: div nesting must be balanced and top-level modals must be direct children of body.
// Catches an unclosed <div> that silently traps later modals inside a hidden modal.
const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync(path.join(__dirname, '..', 'admin-ui.html'), 'utf8');
const blank = (s) => s.replace(/[^\r\n]/g, ' ');
const html = raw
  .replace(/<script[\s\S]*?<\/script>/gi, blank)
  .replace(/<!--[\s\S]*?-->/g, blank);

const modals = ['login-modal', 'settings-modal', 'history-modal', 'bug-report-modal', 'bug-reports-modal', 'bundle-modal', 'research-modal', 'image-lightbox-modal'];
const stack = [];
const parents = {};
const errors = [];
const lineOf = (idx) => raw.slice(0, idx).split(/\r?\n/).length;
const tokRe = /<div\b([^>]*)>|<\/div\s*>/gi;
let m;
while ((m = tokRe.exec(html))) {
  if (m[0].slice(0, 2) === '</') {
    if (!stack.length) {
      errors.push('Unmatched </div> at line ' + lineOf(m.index));
      continue;
    }
    stack.pop();
    continue;
  }
  const attrs = m[1] || '';
  const idm = attrs.match(/\bid="([^"]+)"/);
  const id = idm ? idm[1] : '';
  if (id) parents[id] = stack.length ? (stack[stack.length - 1].id || '(div without id @line ' + stack[stack.length - 1].line + ')') : 'BODY';
  stack.push({ id, line: lineOf(m.index) });
}
if (stack.length) {
  errors.push('Unclosed <div> tags: ' + stack.map(s => (s.id || '(no id)') + '@line ' + s.line).join(', '));
}
for (const id of modals) {
  if (!(id in parents)) {
    errors.push('Modal not found: #' + id);
    continue;
  }
  if (parents[id] !== 'BODY') {
    errors.push('Modal #' + id + ' is nested inside <div id="' + parents[id] + '"> instead of being a direct child of body');
  }
}

console.log('div balance:', stack.length ? 'BROKEN' : 'OK');
console.log('modal parents:', modals.map(id => '#' + id + '=' + (parents[id] || 'missing')).join(', '));
if (errors.length) {
  errors.forEach(e => console.log('ERROR', e));
  process.exit(1);
}
console.log('HTML NESTING: OK');
