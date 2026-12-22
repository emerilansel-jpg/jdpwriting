// Unit test: Firecrawl multi-key failover + Tavily fallback + result normalization
// FR-08 P4: search now runs on the Worker, so this check delegates to the
// Worker pipeline API test, which exercises /api/pipeline/search failover.
const { execFileSync } = require('child_process');
const path = require('path');

execFileSync(process.execPath, [path.join(__dirname, '..', '_audit', 'test-fr08-pipeline-api.js')], { stdio: 'inherit' });
console.log('\nSEARCH FAILOVER: delegated to FR-08 pipeline API test (PASS)');
