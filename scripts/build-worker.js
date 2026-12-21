#!/usr/bin/env node
// Build worker.js from admin-ui.html
// Internal search keys (Firecrawl/Tavily) di-inject dari .env sebagai JSON ke placeholder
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
const internalKeys = {
  firecrawl: [env.FIRECRAWL_INTERNAL_KEY_1, env.FIRECRAWL_INTERNAL_KEY_2]
    .map(s => (s || '').trim()).filter(Boolean),
  tavily: (env.TAVILY_INTERNAL_KEY || '').trim()
};

const DEFAULT_OBJ = "const INTERNAL_SEARCH_KEYS = { firecrawl: [], tavily: '' };";
if (!html.includes(DEFAULT_OBJ)) {
  console.error('ERROR: default object marker not found in admin-ui.html');
  process.exit(1);
}
const inject = "const INTERNAL_SEARCH_KEYS = " + JSON.stringify(internalKeys) + ";";
const BT = String.fromCharCode(96);
const BS = String.fromCharCode(92);
const DOLLAR_OPEN = '$' + '{';
function escTpl(s) {
  return String(s)
    .split(BS).join(BS + BS)
    .split(BT).join(BS + BT)
    .split(DOLLAR_OPEN).join(BS + '$' + '{');
}
const injected = html.replace(DEFAULT_OBJ, escTpl(inject));
console.log('Internal keys injected (firecrawl:', internalKeys.firecrawl.length + ', tavily:', (internalKeys.tavily ? 1 : 0) + ')');

const escaped = escTpl(injected);
const authBackend = fs.readFileSync('scripts/auth-backend.js', 'utf8');

// AI proxy keys stay server-side: injected into the worker, never served to the browser.
const AI_KEYS_MARKER = 'const AI_PROXY_KEYS = null; // BUILD_INJECT_AI_KEYS';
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
console.log('Dev shell injected (view:', devShell.devView.length + ' bytes, header:', devShell.headerActions.length + ' bytes)');

const aiKeys = {
  chat: {
    writer: { url: 'https://api.xiaomimimo.com/v1/chat/completions', model: 'mimo-v2.6-flash', key: (env.MIMO_API_KEY || '').trim() },
    'fact-check': { url: 'https://api.xiaomimimo.com/v1/chat/completions', model: 'mimo-v2.6-pro', key: (env.MIMO_API_KEY || '').trim() }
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

const worker = [
  "const DEV_SHELL = " + JSON.stringify(devShell) + ";",
  "export default {",
  "  async fetch(request, env, ctx) {",
  "    const url = new URL(request.url);",
  "    const cors = { 'content-type': 'application/json; charset=UTF-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store' };",
  authBackend,
  aiProxy,
  "    if (url.pathname === '/api/ddg-search') {",
  "      if (request.method === 'OPTIONS') { return new Response(null, { headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,OPTIONS', 'access-control-allow-headers': 'content-type' } }); }",
  "      const q = (url.searchParams.get('q') || '').trim();",
  "      const limit = Math.max(1, Math.min(parseInt(url.searchParams.get('limit') || '5', 10) || 5, 10));",
  "      if (!q) return new Response(JSON.stringify({ results: [] }), { headers: cors });",
  "      try {",
  "        const ddgUrl = 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(q);",
  "        const resp = await fetch(ddgUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' } });",
  "        const htmlText = await resp.text();",
  "        const results = [];",
  "        const linkRe = /<a[^>]*class=\\\"[^\\\"]*result__a[^\\\"]*\\\"[^>]*href=\\\"([^\\\"]+)\\\"[^>]*>([\\s\\S]*?)<\\/a>/gi;",
  "        const snippetRe = /<a[^>]*class=\\\"[^\\\"]*result__snippet[^\\\"]*\\\"[^>]*>([\\s\\S]*?)<\\/a>|<div[^>]*class=\\\"[^\\\"]*result__snippet[^\\\"]*\\\"[^>]*>([\\s\\S]*?)<\\/div>/gi;",
  "        const links = [];",
  "        let m;",
  "        while ((m = linkRe.exec(htmlText)) !== null) {",
  "          let href = m[1] || '';",
  "          const uddg = href.match(/[?&]uddg=([^&]+)/);",
  "          if (uddg) { try { href = decodeURIComponent(uddg[1]); } catch {} }",
  "          if (href.startsWith('//')) href = 'https:' + href;",
  "          const title = m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&quot;/g,'\\\"').replace(/&#39;/g,\"'\").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim();",
  "          if (href.startsWith('http') && title) links.push({ url: href, title });",
  "        }",
  "        const snippets = [];",
  "        while ((m = snippetRe.exec(htmlText)) !== null) {",
  "          const raw = (m[1] || m[2] || '').replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&quot;/g,'\\\"').replace(/&#39;/g,\"'\").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\\s+/g,' ').trim();",
  "          snippets.push(raw);",
  "        }",
  "        for (let i = 0; i < links.length && results.length < limit; i++) { results.push({ url: links[i].url, title: links[i].title, snippet: snippets[i] || '', source: 'duckduckgo' }); }",
  "        return new Response(JSON.stringify({ results, query: q, source: 'duckduckgo' }), { headers: cors });",
  "      } catch (err) { return new Response(JSON.stringify({ results: [], error: String(err && err.message || err) }), { status: 200, headers: cors }); }",
  "    }",
  "    return new Response(" + BT + escaped + BT + ", { headers: { 'content-type': 'text/html;charset=UTF-8', 'cache-control': 'no-cache' } });",
  "  }",
  "};",
  ""
].join("\n");

fs.writeFileSync('worker-deploy/worker.js', worker, 'utf8');
console.log('Worker built. Size:', fs.statSync('worker-deploy/worker.js').size);
