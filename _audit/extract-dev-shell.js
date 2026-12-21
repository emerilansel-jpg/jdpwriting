// G-6: move the Developer Mode markup out of the public page into scripts/dev-shell.html.
// The Worker serves that markup only to an admin session.
const fs = require('fs');

const file = 'admin-ui.html';
let src = fs.readFileSync(file, 'utf8');
const original = src;

// 1. Header actions block (Test / Save / Stop).
const hStart = src.indexOf('<div id="dev-header-actions"');
const hEnd = src.indexOf('<!-- Settings & Lock -->');
if (hStart < 0 || hEnd < 0 || hEnd < hStart) throw new Error('header block anchors not found');
const headerBlock = src.slice(hStart, hEnd).replace(/\s+$/, '');

// 2. Developer Mode view block.
const toastIdx = src.indexOf('<!-- TOAST -->');
const devViewStart = src.lastIndexOf('<div id="dev-view"', toastIdx);
if (toastIdx < 0 || devViewStart < 0) throw new Error('dev view anchors not found');
const bannerStart = src.lastIndexOf('<!--', devViewStart);
const devBlock = src.slice(devViewStart, toastIdx).replace(/\s+$/, '');
const bannerLine = src.slice(bannerStart, devViewStart);

if (!headerBlock.includes('id="test-toggle-btn"')) throw new Error('header block looks wrong');
if (!devBlock.includes('id="step-list"') || !devBlock.includes('id="test-panel"')) throw new Error('dev block looks wrong');

const shell = [
  '<!-- Served by the Worker only to an admin session (G-6). Do not inline into admin-ui.html. -->',
  '<!--HEADER_ACTIONS_START-->',
  headerBlock,
  '<!--HEADER_ACTIONS_END-->',
  '<!--DEV_VIEW_START-->',
  devBlock,
  '<!--DEV_VIEW_END-->',
  ''
].join('\n');
fs.writeFileSync('scripts/dev-shell.html', shell);

// 3. Replace both blocks with mount points (markup injected after admin login).
src = src.replace(headerBlock, '<div id="dev-header-mount" class="hidden items-center gap-2"></div>');
src = src.replace(bannerLine + devBlock, '<!-- Developer tools are injected by the server for admins only -->\r\n<div id="dev-view-mount"></div>');
// The banner line sat before the block, so drop it if it is still there.
src = src.replace(bannerLine, '');

if (src.includes('id="dev-view"')) throw new Error('dev-view markup still in admin-ui.html');
if (src.includes('id="dev-header-actions"')) throw new Error('dev-header-actions markup still in admin-ui.html');
if (!src.includes('id="dev-view-mount"') || !src.includes('id="dev-header-mount"')) throw new Error('mounts missing');

fs.writeFileSync(file, src);
console.log('dev-shell.html bytes:', shell.length);
console.log('admin-ui.html:', original.length, '->', src.length);
