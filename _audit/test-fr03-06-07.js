// FR-03 + FR-06 + FR-07 checks: clean comments, one language (Indonesian), onboarding tip present.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'admin-ui.html'), 'utf8');

let fails = 0;
const check = (ok, name) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fails++; };

// FR-03: no vendor names left inside HTML comments or full-line JS comments.
const vendorRe = /pesat|mimo|jev|firecrawl|tavily|n8n|jetdigital/i;
const htmlComments = html.match(/<!--[\s\S]*?-->/g) || [];
const dirtyHtmlComments = htmlComments.filter(c => vendorRe.test(c));
check(dirtyHtmlComments.length === 0, 'HTML comments are vendor-free (' + dirtyHtmlComments.length + ' dirty)');

const fullLineComments = html.split('\n').filter(l => /^\s*(\/\/|\/\*|\*)/.test(l));
const dirtyJsComments = fullLineComments.filter(l => vendorRe.test(l));
check(dirtyJsComments.length === 0, 'JS comments are vendor-free (' + dirtyJsComments.length + ' dirty)');
dirtyJsComments.slice(0, 5).forEach(l => console.log('   ->', l.trim().slice(0, 120)));

// FR-06: English labels are gone from the customer surfaces.
const englishLeft = [
  'Scores & Cost (USD)', 'Copy Article Only', 'Formatted Reading View', 'Raw Markdown',
  'Web Research & Sources', 'Complete Deliverable Article Bundle', 'Sources Found',
  'NOT STARTED', 'Total Word Count', 'Download All (.zip)', 'Regenerate All',
  'Local Archive', 'Download JPG', 'Buka Arsip Lengkap', 'Web Search</span>',
  'Re-Search Web', 'Verified Web Sources', 'SERP & Info Gain Synthesis', 'Unmodified Research API Response',
  'Target Focus Keyword', 'Internal Links <span', 'Brand / Site Name', 'Call to Action (CTA) <span',
  'Generate Images</span>', 'Reset Form</span>', '24-Step Pipeline', '>Visual Assets<'
];
const stillEnglish = englishLeft.filter(s => html.includes(s));
check(stillEnglish.length === 0, 'no English labels left on customer surfaces (' + stillEnglish.length + ')');
stillEnglish.forEach(s => console.log('   ->', s));

// Indonesian labels are in place.
const indonesian = ['Kata Kunci Utama', 'Tautan Internal', 'Nama Brand / Situs', 'Ajakan Aksi (CTA)', 'Paket Artikel Lengkap', 'Skor & Biaya (USD)', 'Riset Web & Sumber', 'Tampilan Baca', 'Markdown Mentah', 'Pipeline 24 Langkah', 'Fase 1', 'BELUM MULAI'];
const missingId = indonesian.filter(s => !html.includes(s));
check(missingId.length === 0, 'Indonesian labels present (' + missingId.length + ' missing)');

// FR-07: onboarding tip + dismiss logic + init hook.
check(html.includes('id="wv-onboarding-tip"'), 'onboarding tip block exists');
check(/Mulai dalam 3 langkah/.test(html), 'tip explains the 3 steps');
check(/function dismissOnboardingTip\(\)/.test(html) && /function initOnboardingTip\(\)/.test(html), 'tip show/dismiss functions exist');
check(/jdp_onboarding_done/.test(html), 'tip state uses a neutral storage key');
check(/initOnboardingTip\(\);/.test(html), 'tip is initialised on load');
check(/onclick="dismissOnboardingTip\(\)"/.test(html), 'tip has a dismiss button');

console.log(fails ? 'FAILED ' + fails : 'ALL PASS');
process.exit(fails ? 1 : 0);
