#!/usr/bin/env node
// Patch: inject Query Fan-Out (QFO) readiness into the JDP pipeline.
// - Deterministic QFO scorer (Breadth 30% + Intent 25% + Extractability 25% + Entity 20%)
// - Prompt rules in 1A / 1D / 1D2 / 1E / 2K
// - QFO pre-check passed to 2K, stored in stepOutputs.qfo_readiness
// - QFO card in Deliverable modal Scores tab + QFO lines in bundle export
const fs = require('fs');
const PATH = 'admin-ui.html';
let html = fs.readFileSync(PATH, 'utf8');
const applied = [];

function crlf(s) {
  return String(s).replace(/\r\n/g, '\n').replace(/\n/g, '\r\n');
}
function replaceOnce(marker, oldStr, newStr) {
  const normHtml = html;
  const oldNorm = oldStr;
  const count = normHtml.split(oldNorm).length - 1;
  if (count !== 1) {
    console.error('FAIL [' + marker + ']: expected 1 match, got ' + count);
    process.exit(1);
  }
  html = html.replace(oldNorm, () => newStr);
  applied.push(marker);
}

// ─── 1. Insert deterministic QFO functions before sanitizeArticleContent ─────
const qfoCode = crlf(String.raw`// ─── QFO (QUERY FAN-OUT) READINESS — deterministic on-page signal ────────────
// Mirrors the GCR D1.8 signal: 0.30*Breadth + 0.25*Intent + 0.25*Extractability + 0.20*Entity.
// On-page heuristic only: NOT the real AI engine fan-out log.
const QFO_STOPWORDS = new Set(['the','and','for','with','that','this','from','your','you','are','was','were','will','can','how','what','why','when','where','which','who','into','onto','about','after','before','over','under','between','than','then','also','not','but','its','our','their','they','them','have','has','had','been','being','does','did','doing','use','using','used','more','most','less','least','some','any','all','each','every','other','another','such','only','just','very','too','out','off','per','via','vs','versus','best','top','guide','complete','ultimate','step','steps','easy','simple']);

function qfoTokenize(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !QFO_STOPWORDS.has(w));
}

const QFO_INTENT_PATTERNS = [
  { key: 'what', label: 'what/which', re: /\b(?:what|which)\b/i, template: 'What is {kw}?' },
  { key: 'how', label: 'how', re: /\bhow\b/i, template: 'How does {kw} work?' },
  { key: 'why', label: 'why', re: /\bwhy\b/i, template: 'Why is {kw} important?' },
  { key: 'when', label: 'when', re: /\bwhen\b/i, template: 'When should you use {kw}?' },
  { key: 'where', label: 'where', re: /\bwhere\b/i, template: 'Where can you find {kw}?' },
  { key: 'best', label: 'best', re: /\bbest\b/i, template: 'Best practices for {kw}' },
  { key: 'vs', label: 'vs', re: /\b(?:vs\.?|versus|alternatives?|compared?|comparison)\b/i, template: '{kw} vs alternatives' },
  { key: 'official', label: 'official', re: /\b(?:official|officially|documentation|docs?)\b/i, template: 'Official {kw} documentation and standards' },
  { key: 'pricing', label: 'pricing', re: /\b(?:pricing|price|prices|cost|costs|fee|fees|budget)\b/i, template: 'How much does {kw} cost?' },
  { key: 'specs', label: 'specs', re: /\b(?:specs?|specifications?|requirements?|parameters?|dimensions?)\b/i, template: '{kw} specifications and examples checklist' }
];

function qfoExtractHeadings(article) {
  const heads = [];
  String(article || '').split(/\r?\n/).forEach(line => {
    const m = line.match(/^\s{0,3}#{2,3}\s+(.+?)\s*#*\s*$/);
    if (m) heads.push(m[1].replace(/[*_\x60]/g, '').trim());
  });
  return heads;
}

function qfoHasFactSignal(block) {
  const b = String(block || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_\x60#>]/g, ' ').trim();
  if (!b) return false;
  if (/\d/.test(b)) return true;
  if (/[$\u20ac\u00a3\u00a5%]|\b(?:usd|eur|idr|gbp|jpy)\b/i.test(b)) return true;
  const words = b.split(/\s+/).filter(Boolean);
  for (let i = 1; i < words.length; i++) {
    if (/^[A-Z][A-Za-z0-9'-]{1,}/.test(words[i].replace(/^[("'\u201c]/, ''))) return true;
  }
  if (/\b[A-Z]{2,}\b/.test(b)) return true;
  return false;
}

function qfoExtractBlocks(article) {
  const blocks = [];
  const lines = String(article || '').split(/\r?\n/);
  let para = [];
  const flush = () => {
    const t = para.join(' ').trim();
    if (t) blocks.push(t);
    para = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (/^#{1,6}\s+/.test(line)) { flush(); continue; }
    if (/^\x60\x60\x60/.test(line)) { flush(); continue; }
    if (/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line)) { flush(); continue; }
    if (/^\|.*\|$/.test(line)) { flush(); blocks.push(line); continue; }
    if (/^(?:[-*+]|\d+\.)\s+/.test(line)) { flush(); blocks.push(line.replace(/^(?:[-*+]|\d+\.)\s+/, '')); continue; }
    if (/^>\s?/.test(line)) { flush(); blocks.push(line.replace(/^>\s?/, '')); continue; }
    para.push(line);
  }
  flush();
  return blocks.filter(b => b.replace(/[^A-Za-z0-9]/g, '').length > 0);
}

function qfoCapitalizedEntities(text) {
  const stop = new Set(['The','This','That','These','Those','A','An','And','But','For','From','How','What','Why','When','Where','Which','Who','You','Your','Our','Their','It','Its','In','On','At','To','Of','With','By','As','If','Or','So','We','They','He','She','I','Is','Are','Was','Were','Be','Been','Have','Has','Had','Do','Does','Did','Can','Could','Should','Would','Will','May','Might','Must','Not','No','Yes','However','While','Although','Because','After','Before','During','Between','Under','Over','Each','Every','Most','Many','Some','All','Any','More','Less','Also','Then','Than','There','Here','Now','First','Second','Third','Step','Table','Figure','Source','Note','References','Frequently','Asked','Questions']);
  const found = new Set();
  const matches = String(text || '').match(/\b[A-Z][A-Za-z0-9]*(?:[.'-][A-Za-z0-9]+)*\b/g) || [];
  matches.forEach(w => {
    const clean = w.replace(/[.'-]+$/, '');
    if (clean.length > 1 && !stop.has(clean)) found.add(clean);
  });
  return Array.from(found);
}

function computeQfoReadiness(article, keyword, researchQueries) {
  const text = String(article || '');
  const kw = String(keyword || '').trim();
  const headings = qfoExtractHeadings(text);
  const headingText = headings.join(' ');

  // 1. Breadth (30%): unique unigrams + bigrams from H2/H3 headings, stopwords removed. 17+ terms = 100.
  const tokens = qfoTokenize(headingText);
  const terms = new Set(tokens);
  for (let i = 0; i < tokens.length - 1; i++) terms.add(tokens[i] + ' ' + tokens[i + 1]);
  const breadthTerms = terms.size;
  const breadth = Math.min(100, breadthTerms * 6);

  // 2. Intent (25%): 10 query-intent patterns in headings + first 2000 chars. 10 matches = 100.
  const intentScope = headingText + ' ' + text.slice(0, 2000);
  const matchedIntents = [];
  const missingIntents = [];
  QFO_INTENT_PATTERNS.forEach(p => {
    if (p.re.test(intentScope)) matchedIntents.push(p.key);
    else missingIntents.push(p.key);
  });
  const intent = Math.min(100, matchedIntents.length * 10);

  // 3. Extractability (25%): share of first 20 blocks that carry a plain fact signal (number, currency, name).
  const blocks = qfoExtractBlocks(text).slice(0, 20);
  const factBlocks = blocks.filter(qfoHasFactSignal).length;
  const extractability = blocks.length ? Math.round((factBlocks / blocks.length) * 100) : 0;

  // 4. Entity (20%): unique entities in body (x5) + in headings (x10); 20 points = 100.
  const bodyNoHeadings = text.split(/\r?\n/).filter(l => !/^\s{0,3}#{1,6}\s+/.test(l)).join('\n');
  const bodyEntities = qfoCapitalizedEntities(bodyNoHeadings);
  const headingEntities = qfoCapitalizedEntities(headingText);
  const entity = Math.min(100, bodyEntities.length * 5 + headingEntities.length * 10);

  const total = Math.round(0.30 * breadth + 0.25 * intent + 0.25 * extractability + 0.20 * entity);
  const grade = total >= 80 ? 'QFO Ready' : total >= 60 ? 'Needs Work' : 'Weak';

  // Recommended fan-out queries: real research data first (max 4, label "research"),
  // then fill remaining intent gaps with templates (total max 6, label "template").
  const recs = [];
  const seen = new Set();
  const pushRec = (query, source, intentKey) => {
    const q = String(query || '').trim();
    if (!q || recs.length >= 6) return;
    const key = q.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    recs.push({ query: q, source: source, intent: intentKey || 'research' });
  };
  (Array.isArray(researchQueries) ? researchQueries : []).forEach(item => {
    if (recs.length >= 4) return;
    const q = typeof item === 'string' ? item : (item && (item.query || item.question || item.q));
    pushRec(q, 'research', (item && item.intent) || 'research');
  });
  QFO_INTENT_PATTERNS.forEach(p => {
    if (missingIntents.includes(p.key) && kw) pushRec(p.template.replace(/\{kw\}/g, kw), 'template', p.key);
  });
  QFO_INTENT_PATTERNS.forEach(p => {
    if (recs.length < 6 && kw) pushRec(p.template.replace(/\{kw\}/g, kw), 'template', p.key);
  });

  return {
    total: total, grade: grade,
    breadth: breadth, breadth_terms: breadthTerms,
    intent: intent, matched_intents: matchedIntents, missing_intents: missingIntents,
    extractability: extractability, fact_blocks: factBlocks, checked_blocks: blocks.length,
    entity: entity, body_entities: bodyEntities.slice(0, 12), heading_entities: headingEntities.slice(0, 12),
    heading_count: headings.length,
    recommended_queries: recs,
    weights: { breadth: 0.30, intent: 0.25, extractability: 0.25, entity: 0.20 },
    note: 'Deterministic on-page QFO readiness signal; not the actual AI engine fan-out log.'
  };
}

function collectQfoResearchQueries() {
  const out = [];
  try {
    const serp = safeParseJSON(stepOutputs['1A']);
    if (serp && Array.isArray(serp.paa_questions)) serp.paa_questions.forEach(q => out.push({ query: q, intent: 'paa' }));
    if (serp && Array.isArray(serp.fanout_queries)) serp.fanout_queries.forEach(q => out.push({ query: typeof q === 'string' ? q : (q && q.query), intent: 'fanout' }));
  } catch (e) {}
  try {
    const lsi = safeParseJSON(stepOutputs['1C']);
    if (lsi) {
      const qk = lsi.question_keywords || lsi.question_based_keywords || lsi.questionBasedKeywords || lsi.questions || [];
      if (Array.isArray(qk)) qk.forEach(q => out.push({ query: typeof q === 'string' ? q : (q && (q.query || q.question)), intent: 'question' }));
    }
  } catch (e) {}
  return out;
}

function refreshQfoReadiness(articleOverride) {
  const article = articleOverride || (typeof getBestArticle === 'function' ? getBestArticle() : '');
  if (!article || String(article).trim().length < 200) return null;
  const kw = ((document.getElementById('ti-keyword') && document.getElementById('ti-keyword').value) || (document.getElementById('wv-keyword') && document.getElementById('wv-keyword').value) || '').trim();
  const result = computeQfoReadiness(article, kw, collectQfoResearchQueries());
  stepOutputs['qfo_readiness'] = JSON.stringify(result);
  return result;
}

function renderQfoReadinessHTML(qfo) {
  if (!qfo) return '';
  const bar = (label, value, color) => '<div><div class="flex justify-between text-[11px] text-slate-300"><span>' + label + '</span><span class="font-mono">' + value + '/100</span></div><div class="h-1.5 bg-slate-800 rounded mt-1 overflow-hidden"><div class="h-full ' + color + '" style="width:' + Math.max(0, Math.min(100, value)) + '%"></div></div></div>';
  const recs = (qfo.recommended_queries || []).map(r => '<li class="flex items-start gap-1.5"><span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ' + (r.source === 'research' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-300 border border-slate-700') + '">' + escapeHtml(r.source) + '</span><span>' + escapeHtml(r.query) + '</span></li>').join('');
  let out = '<div class="bg-slate-900 border border-cyan-800/50 rounded-xl p-5 space-y-3">';
  out += '<div class="flex items-center justify-between"><div><h4 class="font-bold text-white text-sm">QFO Readiness (Query Fan-Out)</h4><p class="text-[11px] text-slate-400 mt-0.5">Sinyal on-page deterministik: 0.30 Breadth + 0.25 Intent + 0.25 Extractability + 0.20 Entity</p></div>';
  out += '<div class="text-right"><p class="text-2xl font-extrabold text-cyan-300">' + qfo.total + ' <span class="text-xs text-slate-400 font-normal">/ 100</span></p><p class="text-[11px] font-bold text-cyan-400">' + escapeHtml(qfo.grade || '') + '</p></div></div>';
  out += '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + bar('Breadth (30%)', qfo.breadth, 'bg-cyan-400') + bar('Intent (25%)', qfo.intent, 'bg-blue-400') + bar('Extractability (25%)', qfo.extractability, 'bg-emerald-400') + bar('Entity (20%)', qfo.entity, 'bg-purple-400') + '</div>';
  if (qfo.missing_intents && qfo.missing_intents.length) out += '<p class="text-[11px] text-amber-300">Missing intent signals: ' + escapeHtml(qfo.missing_intents.join(', ')) + '</p>';
  if (recs) out += '<div><span class="text-xs font-semibold text-slate-400">Recommended fan-out queries</span><ul class="mt-1.5 space-y-1 text-xs text-slate-300">' + recs + '</ul></div>';
  out += '</div>';
  return out;
}

`);
replaceOnce('insert-qfo-functions', 'function sanitizeArticleContent(text) {', qfoCode + 'function sanitizeArticleContent(text) {');

// ─── 2. Prompt rules ──────────────────────────────────────────────────────────
replaceOnce('prompt-1A',
  String.raw`Return JSON with:\n- heading_patterns: array of common H2/H3 structures from top ranking competitors\n`,
  String.raw`Return JSON with:\n- heading_patterns: array of common H2/H3 structures from top ranking competitors\n- fanout_queries: array of 8-12 sub-queries an AI search engine would fan out from the keyword (cover related topics, implicit questions like cost/time/risk, comparisons, recency, how-to steps, alternatives, next-step questions)\n`
);

replaceOnce('prompt-1D',
  'Requirements: match dominant search intent. Cover all identified gaps.',
  'Requirements: match dominant search intent. Cover all identified gaps. QFO (QUERY FAN-OUT) COVERAGE: AI search engines split one query into many sub-queries, so the outline must answer the full fan-out: (1) BREADTH — at least 10 distinct H2/H3 topics with varied subtopic terms, not one flat section; (2) INTENT — cover at least 8 of these signals with dedicated headings: what/which, how, why, when, where, best, vs/alternatives, official/documentation, pricing/cost, specs/examples; (3) EXTRACTABILITY — every section gets a direct-answer line that opens with a concrete fact (number, named entity, or claim); (4) ENTITY — put concrete brand/product/model/entity names from the research into headings where grounded.'
);

replaceOnce('prompt-1D2',
  'YOUR JOB — make the outline feel NOT generic at all while retaining every question mark that already exists:',
  String.raw`YOUR JOB — make the outline feel NOT generic at all while retaining every question mark that already exists:\n\nQFO INTENT GAP CHECK (after sharpening): confirm the outline covers at least 8 of these query intents — what/which, how, why, when, where, best, vs/alternatives, official/documentation, pricing/cost, specs/examples. Fill missing high-value intents using the 2-3 NEW UNIQUE INFORMATION-GAIN sections you are allowed to add (never exceed that addition budget and never invent facts). Keep concrete, grounded entities in headings.`
);

replaceOnce('prompt-1E',
  '5. Main Body: Follow the H2/H3 outline thoroughly. First paragraph under each H2 must provide a concise direct answer (<=40 words) for featured snippet and AI citation capture.',
  '5. Main Body: Follow the H2/H3 outline thoroughly. First paragraph under each H2 must provide a concise direct answer (<=40 words) for featured snippet and AI citation capture. QFO (QUERY FAN-OUT) RULES: AI search engines split one query into many sub-queries and pull standalone facts. (a) EXTRACTABILITY: open every H2/H3 block with a self-contained fact sentence (number, named entity, or direct claim); never open with filler like "This is important because...", "As mentioned above", or a reference to an image or table; each section must be quotable on its own. (b) ENTITY: name concrete brands, models, tools, specs, and examples in headings and body where grounded in the research. (c) COVERAGE: answer each sub-intent the fan-out would ask — what/how/why/when/where/best/vs alternatives/official/pricing/specs/examples.'
);

replaceOnce('prompt-2K-context',
  String.raw`Previous Analysis Context:\nEEAT: {{eeat_hcu_eav_analysis}}\nQuality+FactCheck: {{quality_fact_check}}\n\nEVALUATION CALIBRATION & SCOPE RULES:`,
  String.raw`Previous Analysis Context:\nEEAT: {{eeat_hcu_eav_analysis}}\nQuality+FactCheck: {{quality_fact_check}}\n\nDeterministic QFO Readiness Pre-Check (on-page signal, not the real AI fan-out log):\n{{qfo_readiness}}\n\nEVALUATION CALIBRATION & SCOPE RULES:`
);

replaceOnce('prompt-2K-qfo-rule',
  String.raw`Copilot (15%) — actionable guidance, technical precision.\n\nRETURN VALID RAW JSON ONLY.`,
  String.raw`Copilot (15%) — actionable guidance, technical precision.\n\nQFO READINESS (Query Fan-Out — diagnostic layer inside Citation-Worthiness): AI engines split one query into many sub-queries and cite pages whose sections answer them with extractable facts. Judge the draft on four factors: Breadth (unique H2/H3 subtopic terms; 17+ = 100), Intent (what/how/why/when/where/best/vs/official/pricing/specs signals present in headings and first 2000 chars; 10 = 100), Extractability (share of early blocks that open with or contain a concrete fact: number, currency, named entity), Entity (named brands/models/entities in body and headings). Use the deterministic pre-check above as a baseline, verify it against the actual article, and list missing intents plus 3-6 recommended fan-out queries in top_3_geo_fixes when gaps exist.\n\nRETURN VALID RAW JSON ONLY.`
);

replaceOnce('prompt-2K-json',
  String.raw`"retry_prompt": "", "critical_blockers": []}`,
  String.raw`"retry_prompt": "", "qfo_readiness": {"score": 85, "breadth": 85, "intent": 90, "extractability": 80, "entity": 85, "missing_intents": [], "recommended_queries": []}, "critical_blockers": []}`
);

// ─── 3. Vars + 2K pre-check ──────────────────────────────────────────────────
replaceOnce('vars-qfo-default',
  "quality_fact_check: stepOutputs['2J'] || (document.getElementById('ti-quality')?.value || ''),",
  "quality_fact_check: stepOutputs['2J'] || (document.getElementById('ti-quality')?.value || ''),\r\n    qfo_readiness: stepOutputs['qfo_readiness'] || '',"
);

const precheckCode = crlf(String.raw`    try {
      if (typeof computeQfoReadiness === 'function') {
        vars.qfo_readiness = JSON.stringify(computeQfoReadiness(vars.article, vars.keyword, collectQfoResearchQueries()));
        stepOutputs['qfo_readiness'] = vars.qfo_readiness;
      }
    } catch (e) { console.warn('QFO pre-check failed:', e); }
`);
replaceOnce('2K-precheck',
  "    if (!vars.eeat_hcu_eav_analysis || vars.eeat_hcu_eav_analysis.trim() === '' || vars.eeat_hcu_eav_analysis.includes('Article text not provided')) {",
  precheckCode + "    if (!vars.eeat_hcu_eav_analysis || vars.eeat_hcu_eav_analysis.trim() === '' || vars.eeat_hcu_eav_analysis.includes('Article text not provided')) {"
);

// ─── 4. showResults: refresh QFO readiness after article steps ───────────────
const refreshCode = crlf(String.raw`  // QFO readiness: recompute whenever a usable article exists (deterministic, on-page).
  try {
    if (typeof refreshQfoReadiness === 'function' && ['1E','2B','2C','2D','2G','2H','2J','2K','4A','4B'].includes(activeStepId)) {
      refreshQfoReadiness();
    }
  } catch (e) { console.warn('QFO readiness computation failed:', e); }
`);
replaceOnce('showResults-refresh',
  "  saveStepOutputs();\r\n  updateDeliverableCards();\r\n\r\n  document.getElementById('stat-input-tokens').textContent =",
  refreshCode + "  saveStepOutputs();\r\n  updateDeliverableCards();\r\n\r\n  document.getElementById('stat-input-tokens').textContent ="
);

// ─── 5. Deliverable modal: QFO card in Scores tab ────────────────────────────
const qfoDataCode = crlf(String.raw`  let qfoData = null;
  if (stepOutputs['qfo_readiness']) {
    const qp = safeParseJSON(stepOutputs['qfo_readiness']);
    if (qp && typeof qp === 'object') qfoData = qp;
  }
  if (!qfoData && typeof computeQfoReadiness === 'function') {
    try { qfoData = computeQfoReadiness(getBestArticle(), keyword, collectQfoResearchQueries()); } catch (e) {}
  }
`);
replaceOnce('modal-qfo-data',
  "  const scoresEl = document.getElementById('bundle-scores-content');\r\n  if (scoresEl) {\r\n    const costBreakdownHtml = buildCostBreakdownHTML(costSummaryForTab);",
  qfoDataCode + "  const scoresEl = document.getElementById('bundle-scores-content');\r\n  if (scoresEl) {\r\n    const costBreakdownHtml = buildCostBreakdownHTML(costSummaryForTab);"
);

replaceOnce('modal-qfo-card-eval',
  "        <div class=\"bg-slate-900 border border-surface-border rounded-xl p-5 space-y-3\">\r\n          <h4 class=\"font-bold text-white text-sm\">Evaluator Gate Verdict</h4>",
  "        ${qfoData ? renderQfoReadinessHTML(qfoData) : ''}\r\n        <div class=\"bg-slate-900 border border-surface-border rounded-xl p-5 space-y-3\">\r\n          <h4 class=\"font-bold text-white text-sm\">Evaluator Gate Verdict</h4>"
);

replaceOnce('modal-qfo-card-empty',
  "      scoresEl.innerHTML = `\r\n        <div class=\"text-center py-6 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 italic\">\r\n          <p class=\"text-sm font-semibold\">Belum ada evaluasi Gate 2K.</p>",
  "      scoresEl.innerHTML = `\r\n        ${qfoData ? renderQfoReadinessHTML(qfoData) : ''}\r\n        <div class=\"text-center py-6 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 italic\">\r\n          <p class=\"text-sm font-semibold\">Belum ada evaluasi Gate 2K.</p>"
);

// ─── 6. Bundle markdown: QFO lines in scores section ─────────────────────────
const bundleCode = crlf(String.raw`      let qfo = null;
      try {
        if (outputs['qfo_readiness']) qfo = safeParseJSON(outputs['qfo_readiness']);
        if (!qfo && typeof computeQfoReadiness === 'function') qfo = computeQfoReadiness(bestArticle || cleanBestArticle, keyword, []);
      } catch (e) {}
      if (qfo) {
        bundle += '- **QFO Readiness:** ' + qfo.total + '/100 (' + qfo.grade + ') — Breadth ' + qfo.breadth + ' / Intent ' + qfo.intent + ' / Extractability ' + qfo.extractability + ' / Entity ' + qfo.entity + '\n';
        if (qfo.missing_intents && qfo.missing_intents.length) bundle += '- **QFO Missing Intents:** ' + qfo.missing_intents.join(', ') + '\n';
        if (qfo.recommended_queries && qfo.recommended_queries.length) {
          bundle += '- **QFO Recommended Fan-Out Queries:**\n';
          qfo.recommended_queries.forEach(r => { bundle += '  - [' + r.source + '] ' + r.query + '\n'; });
        }
      }
`);
replaceOnce('bundle-qfo',
  String.raw`      bundle += '- **GEO Score:** ' + (evalData.geo_score || 'N/A') + '/100\n';`,
  String.raw`      bundle += '- **GEO Score:** ' + (evalData.geo_score || 'N/A') + '/100\n';` + '\r\n' + bundleCode.trimEnd()
);

fs.writeFileSync(PATH, html, 'utf8');
console.log('QFO patch applied OK:', applied.join(', '));
