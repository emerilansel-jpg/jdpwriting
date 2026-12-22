#!/usr/bin/env node
// Build worker.js from admin-ui.html
// FR-08: model map, prompts and search keys stay inside the Worker, never in the page.
const fs = require('fs');

// P1: strip HTML comments from the served page so writers cannot read internal notes.
// Only outside <script> blocks: prompt text may contain HTML-like strings.
function stripHtmlComments(src) {
  return src.split(/(<script[\s\S]*?<\/script>)/i)
    .map((chunk, i) => (i % 2 === 1 ? chunk : chunk.replace(/<!--[\s\S]*?-->/g, '')))
    .join('');
}

const rawHtml = fs.readFileSync('admin-ui.html', 'utf8');
const html = stripHtmlComments(rawHtml);
const htmlComments = (rawHtml.match(/<!--/g) || []).length;
const commentsLeft = (html.match(/<!--/g) || []).length;
console.log('HTML comments stripped:', htmlComments - commentsLeft, 'of', htmlComments);

function loadEnv() {
  const out = {};
  try {
    for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
      if (m) out[m[1]] = m[2];
    }
  } catch {}
  return out;
}
const env = loadEnv();

const BT = String.fromCharCode(96);
const BS = String.fromCharCode(92);
const DOLLAR_OPEN = '$' + '{';
function escTpl(s) {
  return String(s)
    .split(BS).join(BS + BS)
    .split(BT).join(BS + BT)
    .split(DOLLAR_OPEN).join(BS + '$' + '{');
}

const escaped = escTpl(html);
const authBackend = fs.readFileSync('scripts/auth-backend.js', 'utf8');

// AI proxy keys stay server-side: injected into the worker, never served to the browser.
const AI_KEYS_MARKER = 'const AI_PROXY_KEYS = null; // BUILD_INJECT_AI_KEYS';
// FR-08 P2-P4: pipeline keys (models, image, search) stay server-side too.
const PIPELINE_KEYS_MARKER = 'const PIPELINE_KEYS = null; // BUILD_INJECT_PIPELINE_KEYS';
const AUTOMATION_KEYS_MARKER = 'const AUTOMATION_KEYS = null; // BUILD_INJECT_AUTOMATION_KEYS';

// G-6: Developer Mode markup lives in scripts/dev-shell.html and is served only to an admin session.
const shellSrc = fs.readFileSync('scripts/dev-shell.html', 'utf8');
function shellBlock(startMark, endMark) {
  const i = shellSrc.indexOf(startMark);
  const j = shellSrc.indexOf(endMark);
  if (i < 0 || j < 0 || j < i) {
    console.error('ERROR: marker not found in scripts/dev-shell.html: ' + startMark);
    process.exit(1);
  }
  return shellSrc.slice(i + startMark.length, j).trim();
}
const devShell = {
  headerActions: shellBlock('<!--HEADER_ACTIONS_START-->', '<!--HEADER_ACTIONS_END-->'),
  devView: shellBlock('<!--DEV_VIEW_START-->', '<!--DEV_VIEW_END-->')
};
if (!devShell.devView.includes('id="dev-view"') || !devShell.headerActions.includes('id="dev-header-actions"')) {
  console.error('ERROR: dev shell blocks look wrong');
  process.exit(1);
}

// FR-08 P3: step prompts are a server-side module. Admin gets a copy for the editor.
const promptsSrc = fs.readFileSync('scripts/pipeline-prompts.js', 'utf8');
if (!promptsSrc.includes('const PIPELINE_STEPS = ')) {
  console.error('ERROR: scripts/pipeline-prompts.js is missing PIPELINE_STEPS');
  process.exit(1);
}
const PIPELINE_STEPS = new Function(promptsSrc + '\nreturn PIPELINE_STEPS;')();
const stepPrompts = {};
for (const key of Object.keys(PIPELINE_STEPS)) {
  const s = PIPELINE_STEPS[key];
  stepPrompts[s.id] = { key, system: s.systemPrompt || '', user: s.userPrompt || '' };
}
devShell.stepPrompts = stepPrompts;
console.log('Dev shell injected (view:', devShell.devView.length + ' bytes, header:', devShell.headerActions.length + ' bytes, prompts:', Object.keys(stepPrompts).length + ')');

const aiKeys = {
  chat: {
    writer: { url: 'https://api.xiaomimimo.com/v1/chat/completions', model: 'mimo-v2.6-flash', key: (env.MIMO_API_KEY || '').trim() },
    'fact-check': { url: 'https://api.xiaomimimo.com/v1/chat/completions', model: 'mimo-v2.6-flash', key: (env.MIMO_API_KEY || '').trim() }
  },
  image: { url: 'https://api.pesatrouter.com/v1/images/generations', key: (env.PESAT_API_KEY || '').trim() }
};
let aiProxy = fs.readFileSync('scripts/ai-proxy-backend.js', 'utf8');
if (!aiProxy.includes(AI_KEYS_MARKER)) {
  console.error('ERROR: AI proxy key marker not found in scripts/ai-proxy-backend.js');
  process.exit(1);
}
aiProxy = aiProxy.replace(AI_KEYS_MARKER, 'const AI_PROXY_KEYS = ' + JSON.stringify(aiKeys) + ';');
console.log('AI proxy keys injected (chat:', (aiKeys.chat.writer.key ? 'yes' : 'no') + ', image:', (aiKeys.image.key ? 'yes' : 'no') + ')');

const pipelineKeys = {
  writer: { url: 'https://api.xiaomimimo.com/v1/chat/completions', model: 'mimo-v2.6-flash', key: (env.MIMO_API_KEY || '').trim() },
  analyst: { url: 'https://api.xiaomimimo.com/v1/chat/completions', model: 'mimo-v2.6-flash', key: (env.MIMO_API_KEY || '').trim() },
  image: aiKeys.image,
  firecrawl: [env.FIRECRAWL_INTERNAL_KEY_1, env.FIRECRAWL_INTERNAL_KEY_2].map(s => (s || '').trim()).filter(Boolean),
  tavily: (env.TAVILY_INTERNAL_KEY || '').trim()
};
let pipelineBackend = fs.readFileSync('scripts/pipeline-backend.js', 'utf8');
if (!pipelineBackend.includes(PIPELINE_KEYS_MARKER)) {
  console.error('ERROR: pipeline key marker not found in scripts/pipeline-backend.js');
  process.exit(1);
}
pipelineBackend = pipelineBackend.replace(PIPELINE_KEYS_MARKER, 'const PIPELINE_KEYS = ' + JSON.stringify(pipelineKeys) + ';');
// Admin stop-run action: automation host and key stay in the Worker.
const automationKeys = {
  host: (env.AUTOMATION_HOST || 'https://n8n.jetdigitalpro.com').trim(),
  key: (env.AUTOMATION_API_KEY || '').trim()
};
if (!pipelineBackend.includes(AUTOMATION_KEYS_MARKER)) {
  console.error('ERROR: automation key marker not found in scripts/pipeline-backend.js');
  process.exit(1);
}
pipelineBackend = pipelineBackend.replace(AUTOMATION_KEYS_MARKER, 'const AUTOMATION_KEYS = ' + JSON.stringify(automationKeys) + ';');
console.log('Pipeline keys injected (models:', (pipelineKeys.writer.key ? 'yes' : 'no') + ', search:', pipelineKeys.firecrawl.length, 'keys, tavily:', (pipelineKeys.tavily ? 1 : 0) + ')');

const worker = [
  "const DEV_SHELL = " + JSON.stringify(devShell) + ";",
  promptsSrc,
  "export default {",
  "  async fetch(request, env, ctx) {",
  "    const url = new URL(request.url);",
  "    const cors = { 'content-type': 'application/json; charset=UTF-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store' };",
  authBackend,
  aiProxy,
  pipelineBackend,
  "    return new Response(" + BT + escaped + BT + ", { headers: { 'content-type': 'text/html;charset=UTF-8', 'cache-control': 'no-cache' } });",
  "  }",
  "};",
  ""
].join("\n");

fs.writeFileSync('worker-deploy/worker.js', worker, 'utf8');
console.log('Worker built. Size:', fs.statSync('worker-deploy/worker.js').size);
