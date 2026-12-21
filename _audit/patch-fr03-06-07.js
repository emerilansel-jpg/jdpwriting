// FR-03 + FR-06 + FR-07 patch:
//  - FR-03: neutralize vendor/model names inside HTML comments and JS comments (view-source).
//  - FR-06: one language (Indonesian) for customer-facing labels in Writer Mode + deliverable modal.
//  - FR-07: first-run onboarding tip in Writer Mode (dismissible, localStorage flag).
const fs = require('fs');

const file = 'admin-ui.html';
let src = fs.readFileSync(file, 'utf8');
const before = src;

// ─── FR-03: vendor names inside comments ─────────────────────────────────────
const commentMap = [
  [/FIRECRAWL/g, 'WEB SEARCH'],
  [/Firecrawl/g, 'Web search'],
  [/firecrawl/g, 'web search'],
  [/PESAT-X-JEV/g, 'FACT-CHECK'],
  [/Pesat-x-jev/g, 'Fact-check'],
  [/pesat-x-jev/g, 'fact-check'],
  [/PESATROUTER/g, 'AI IMAGE ENGINE'],
  [/PesatRouter/g, 'AI image engine'],
  [/pesatrouter/g, 'ai image engine'],
  [/pesat-flash/g, 'legacy model'],
  [/pesat-lite/g, 'legacy model'],
  [/Tavily/g, 'Backup search'],
  [/tavily/g, 'backup search'],
  [/MiMo/g, 'AI engine'],
  [/mimo/g, 'ai engine']
];
function neutralComment(text) {
  return commentMap.reduce((acc, [re, rep]) => acc.replace(re, rep), text);
}

// Replace inside HTML comments.
src = src.replace(/<!--[\s\S]*?-->/g, c => neutralComment(c));

// Replace inside JS comments (line comments only, quote-aware).
function lineCommentIndex(line) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '/' && line[i + 1] === '/') return i;
  }
  return -1;
}
src = src.split('\n').map(line => {
  const idx = lineCommentIndex(line);
  if (idx < 0) return line;
  return line.slice(0, idx) + neutralComment(line.slice(idx));
}).join('\n');

// ─── FR-06: Indonesian labels for customer surfaces ──────────────────────────
const labelMap = [
  // Writer Mode header + inputs
  ['<span>Reset Form</span>', '<span>Reset Formulir</span>'],
  ['Target Focus Keyword <span', 'Kata Kunci Utama <span'],
  ['Internal Links <span', 'Tautan Internal <span'],
  ['Brand / Site Name <span', 'Nama Brand / Situs <span'],
  ['Call to Action (CTA) <span', 'Ajakan Aksi (CTA) <span'],
  ['placeholder="e.g. KnownGarden"', 'placeholder="mis. KnownGarden"'],
  ['placeholder="Download our complete seasonal feeding schedule"', 'placeholder="Unduh jadwal pemupukan lengkap kami"'],
  ['<span>Web Search</span>', '<span>Riset Web</span>'],
  ['<span>History</span>', '<span>Riwayat</span>'],
  ['24-Step Pipeline', 'Pipeline 24 Langkah'],
  ['AI Image Generation', 'Pembuatan Gambar AI'],
  ['>Generate:</label>', '>Jumlah:</label>'],
  ['1 Gambar (Hero Banner)', '1 Gambar (Banner Utama)'],
  ['2 Gambar (Hero + 1 Supporting)', '2 Gambar (Utama + 1 Pendukung)'],
  ['3 Gambar (Hero + 2 Supporting)', '3 Gambar (Utama + 2 Pendukung)'],
  ['4 Gambar (Hero + 3 Supporting)', '4 Gambar (Utama + 3 Pendukung)'],
  ['16:9 Landscape (1792×1024)', '16:9 Lanskap (1792×1024)'],
  ['1:1 Square (1024×1024)', '1:1 Persegi (1024×1024)'],
  ['9:16 Portrait (1024×1792)', '9:16 Potret (1024×1792)'],
  ['<span>Generate Images</span>', '<span>Buat Gambar</span>'],
  ['5 Prompts Visual', '5 Prompt Visual'],
  // Phase cards
  ['>Phase 1<', '>Fase 1<'],
  ['>Phase 2<', '>Fase 2<'],
  ['>Phase 3<', '>Fase 3<'],
  ['>Phase 4<', '>Fase 4<'],
  ['>Phase 5<', '>Fase 5<'],
  ['Research & Outline', 'Riset & Outline'],
  ['Enrichment & Audit', 'Pengayaan & Audit'],
  ['Tables, Quotes, Gate', 'Tabel, Kutipan, Gerbang'],
  ['5 Prompts + Alt Text', '5 Prompt + Teks Alt'],
  ['Link Injection', 'Penyisipan Tautan'],
  ['Internal + Citations', 'Internal + Sitasi'],
  ['Storage & HISTORY', 'Penyimpanan & RIWAYAT'],
  ['Sheets HISTORY Sync', 'Sinkron Riwayat'],
  // Deliverable card
  ['>Latest Output<', '>Output Terbaru<'],
  ['Total Word Count', 'Total Kata'],
  ['SEO Score', 'Skor SEO'],
  ['GEO Score (AI Citation)', 'Skor GEO (Kutipan AI)'],
  ['>Visual Assets<', '>Aset Visual<'],
  ['>5 Prompts<', '>5 Prompt<'],
  ['Article Cost (USD)', 'Biaya Artikel (USD)'],
  ['<span>Copy</span>', '<span>Salin</span>'],
  ['Download .MD', 'Unduh .MD'],
  ['Download Images (.zip)', 'Unduh Gambar (.zip)'],
  // Gallery + history cards
  ['>AI Visuals<', '>Visual AI<'],
  ['Galeri & Preview Gambar AI', 'Galeri & Pratinjau Gambar AI'],
  ['Download All (.zip)', 'Unduh Semua (.zip)'],
  ['Regenerate All', 'Buat Ulang Semua'],
  ['>Local Archive<', '>Arsip Lokal<'],
  ['Buka Arsip Lengkap', 'Buka Riwayat Lengkap'],
  ['<span>Download JPG</span>', '<span>Unduh JPG</span>'],
  // Status badges (HTML + JS)
  ['NOT STARTED', 'BELUM MULAI'],
  ['PASSED GATE (>=70)', 'LOLOS GATE (>=70)'],
  ['REVISION NEEDED (<70)', 'PERLU REVISI (<70)'],
  ['DRAFT READY', 'DRAF SIAP'],
  // Deliverable modal
  ['Complete Deliverable Article Bundle', 'Paket Artikel Lengkap'],
  ['SEO & GEO Optimized Content Deliverable (Editorial Standard 3.8)', 'Artikel siap terbit, dioptimalkan untuk SEO & GEO (Standar Editorial 3.8)'],
  ['<span>Copy Article Only</span>', '<span>Salin Artikel Saja</span>'],
  ['<span>Copy Markdown</span>', '<span>Salin Markdown</span>'],
  ['<span>Download .md</span>', '<span>Unduh .md</span>'],
  ['Formatted Reading View', 'Tampilan Baca'],
  ['Visual Deck & Images (', 'Visual & Gambar ('],
  ['<span>Raw Markdown</span>', '<span>Markdown Mentah</span>'],
  ['Scores & Cost (USD)', 'Skor & Biaya (USD)'],
  ['Web Research & Sources', 'Riset Web & Sumber'],
  // Research modal
  ['Live Web Research & SERP Intelligence', 'Riset Web Live & Intelijen SERP'],
  ['Data live web murni dari web research API — diolah menjadi SERP analysis & information gain faktual tanpa data diubah.', 'Data web live dari API riset web, diolah menjadi analisis SERP dan info gain faktual tanpa mengubah data.'],
  ['<span>Re-Search Web</span>', '<span>Cari Ulang Web</span>'],
  ['Verified Web Sources', 'Sumber Web Terverifikasi'],
  ['SERP & Info Gain Synthesis', 'Sintesis SERP & Info Gain'],
  ['Raw Research JSON (Verbatim)', 'JSON Riset Mentah (Verbatim)'],
  ['Unmodified Research API Response', 'Respons API Riset Tanpa Perubahan'],
  ['`${sources.length} Sources Found`', '`${sources.length} sumber ditemukan`'],
  ["fcBadge.textContent = '0 live'", "fcBadge.textContent = '0 sumber'"],
  ['`${sources.length} live`', '`${sources.length} sumber`'],
  // Scores tab (deliverable modal)
  ['>Overall Score<', '>Skor Keseluruhan<'],
  ['>Fact-Check Usage<', '>Pemakaian Fact-Check<'],
  ['Evaluator Gate Verdict', 'Putusan Gerbang Evaluator'],
  ['PASSED QUALITY GATE (Threshold: 70)', 'LOLOS GERBANG KUALITAS (Ambang: 70)'],
  ['REVIEW NEEDED (<70)', 'PERLU REVIEW (<70)'],
  ['GEO Citation Phrases:', 'Frasa Sitasi GEO:'],
  ['Top SEO Recommendations:', 'Rekomendasi SEO Utama:'],
  ['Top GEO Recommendations:', 'Rekomendasi GEO Utama:'],
  ['Critical Blockers:', 'Blocker Kritis:'],
  // Toasts (customer surfaces)
  ["'✓ Pipeline complete! Artikel & prompt siap direview.'", "'✓ Pipeline selesai! Artikel & prompt siap direview.'"],
  ["'✓ Pipeline run complete up to '", "'✓ Pipeline selesai sampai step '"]
];

let totalHits = 0;
const missing = [];
for (const [find, rep] of labelMap) {
  if (!src.includes(find)) { missing.push(find); continue; }
  const count = src.split(find).length - 1;
  totalHits += count;
  src = src.split(find).join(rep);
}

// ─── FR-07: onboarding tip ───────────────────────────────────────────────────
const tipHtml = `\r
<div id="wv-onboarding-tip" class="hidden bg-blue-950/40 border border-blue-700/50 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-start gap-4">\r
  <div class="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-300 text-base flex-shrink-0">💡</div>\r
  <div class="flex-1 min-w-0">\r
    <h3 class="text-sm font-bold text-white">Mulai dalam 3 langkah</h3>\r
    <ol class="mt-2 space-y-1 text-xs text-slate-300 list-decimal ml-4">\r
      <li>Isi <strong>Kata Kunci Utama</strong>. Kolom ini wajib.</li>\r
      <li>Tambahkan <strong>Tautan Internal</strong> dan nama brand. Keduanya opsional, satu tautan per baris.</li>\r
      <li>Klik <strong>Mulai Pipeline Sekarang</strong>. Artikel, prompt gambar, dan skor muncul otomatis.</li>\r
    </ol>\r
    <p class="text-[11px] text-slate-400 mt-2">Butuh pengaturan API? Buka menu pengaturan di kanan atas.</p>\r
  </div>\r
  <button onclick="dismissOnboardingTip()" class="px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold self-start cursor-pointer">Mengerti</button>\r
</div>\r
`;
const writerAnchor = '<div id="writer-view" class="flex-1 overflow-y-auto p-6 md:p-8 bg-surface space-y-6 max-w-5xl mx-auto w-full">';
if (src.includes(writerAnchor) && !src.includes('id="wv-onboarding-tip"')) {
  src = src.replace(writerAnchor, writerAnchor + tipHtml);
}

const onboardingJs = `// ─── FIRST-RUN ONBOARDING TIP (FR-07) ───\r
const ONBOARDING_KEY = 'jdp_onboarding_done';\r
\r
function initOnboardingTip() {\r
  const el = document.getElementById('wv-onboarding-tip');\r
  if (!el) return;\r
  let done = false;\r
  try { done = localStorage.getItem(ONBOARDING_KEY) === '1'; } catch (e) { done = false; }\r
  el.classList.toggle('hidden', done);\r
}\r
\r
function dismissOnboardingTip() {\r
  const el = document.getElementById('wv-onboarding-tip');\r
  if (el) el.classList.add('hidden');\r
  try { localStorage.setItem(ONBOARDING_KEY, '1'); } catch (e) {}\r
}\r
\r
`;
const jsAnchor = 'function renderArticleHistoryUI(filterQuery = \'\') {';
if (src.includes(jsAnchor) && !src.includes('function initOnboardingTip')) {
  src = src.replace(jsAnchor, onboardingJs + jsAnchor);
}

const initAnchor = '  switchUIMode(currentUIMode);';
if (src.includes(initAnchor) && !src.includes('initOnboardingTip();')) {
  src = src.replace(initAnchor, initAnchor + '\r\n  initOnboardingTip();');
}

fs.writeFileSync(file, src);
console.log('label replacements applied:', totalHits);
console.log('labels not found:', missing.length ? missing : 'none');
console.log('onboarding tip added:', src.includes('id="wv-onboarding-tip"'), src.includes('function initOnboardingTip'));
console.log('changed bytes:', before.length, '->', src.length);
process.exit(missing.length ? 1 : 0);
