// FR-02: rename DOM ids, inline handlers and localStorage keys that exposed
// provider names in view-source / DevTools. Internal model keys and worker
// payload fields are unchanged (they are data, not UI surface).
const fs = require('fs');

const RENAMES = [
  // longest first
  ['triggerFirecrawlSearchManual', 'runResearchSearch'],
  ['buildFirecrawlSourcesHTML', 'buildResearchSourcesHTML'],
  ['bundle-tab-btn-firecrawl', 'bundle-tab-btn-research'],
  ['bundle-firecrawl-content', 'bundle-research-content'],
  ['getFirecrawlSourcesList', 'getResearchSourcesList'],
  ['copyRawFirecrawlJson', 'copyRawResearchJson'],
  ['renderFirecrawlModal', 'renderResearchModal'],
  ['currentFirecrawlTab', 'currentResearchTab'],
  ['bundle-tab-firecrawl', 'bundle-tab-research'],
  ['fc-modal-count-badge', 'research-count-badge'],
  ['fc-synthesis-content', 'research-synthesis-content'],
  ['openFirecrawlModal', 'openResearchModal'],
  ['closeFirecrawlModal', 'closeResearchModal'],
  ['switchFirecrawlTab', 'switchResearchTab'],
  ['fc-tab-btn-sources', 'research-tab-btn-sources'],
  ['fc-tab-btn-synthesis', 'research-tab-btn-synthesis'],
  ['fc-tab-btn-raw', 'research-tab-btn-raw'],
  ['fc-tab-synthesis', 'research-tab-synthesis'],
  ['fc-tab-sources', 'research-tab-sources'],
  ['fc-sources-list', 'research-sources-list'],
  ['firecrawl-modal', 'research-modal'],
  ['price-firecrawl-search', 'price-research-search'],
  ['limit-pesat-x-jev', 'limit-factcheck'],
  ['price-pesat-image', 'price-image-unit'],
  ['search-key-status', 'research-key-status'],
  ['wv-pesat-jev-badge', 'wv-factcheck-badge'],
  ['fc-tab-raw', 'research-tab-raw'],
  ['fc-raw-json', 'research-raw-json'],
  ['wv-fc-badge', 'wv-research-badge'],
  ['key-firecrawl', 'key-research-pool'],
  ['key-tavily', 'key-research-backup'],
  ['key-mimo', 'key-llm-primary'],
  ['key-pesat', 'key-llm-secondary'],
  // localStorage keys (pool before base key)
  ['jdp_key_firecrawl_pool', 'jdp_key_research_pool_extra'],
  ['jdp_key_firecrawl', 'jdp_key_research_pool'],
  ['jdp_price_firecrawl_search', 'jdp_price_research_search'],
  ['jdp_pesat_x_jev_limit', 'jdp_limit_factcheck'],
  ['jdp_price_pesat_image', 'jdp_price_image_unit'],
  ['jdp_key_tavily', 'jdp_key_research_backup'],
  ['jdp_key_mimo', 'jdp_key_llm_primary'],
  ['jdp_key_pesat', 'jdp_key_llm_secondary'],
  ['jdp_firecrawl_dead', 'jdp_research_dead'],
  ["'firecrawl']", "'research']"]
];

const FILES = [
  'admin-ui.html',
  'scripts/qa-pipeline-tool.js',
  'scripts/test-cost-usd-breakdown.js',
  'scripts/test-pesat-x-jev-history.js',
  'scripts/test-speed-quality-qa.js',
  'scripts/test-ui-fixes.js',
  '_audit/verify-worker-embedded.js'
];

let total = 0;
for (const file of FILES) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { console.log('skip (missing):', file); continue; }
  const before = text;
  for (const [from, to] of RENAMES) {
    text = text.split(from).join(to);
  }
  if (text !== before) {
    fs.writeFileSync(file, text, 'utf8');
    const changed = RENAMES.filter(([f]) => before.includes(f)).map(([f]) => f);
    console.log('patched', file, '->', changed.length, 'tokens');
    total++;
  }
}
console.log('files patched:', total);
