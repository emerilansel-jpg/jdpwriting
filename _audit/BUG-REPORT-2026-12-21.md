# Bug Report & Feature Requests — jdpwriter.com (2026-12-21)

Audit method: static audit of `admin-ui.html` (8109 lines) + `worker-deploy/worker.js`, local tests only.
**No live LLM, web-search or image call was made in this session** (cost = $0). All checks are local.

Scope of this session: (1) remove vendor footprints from customer-facing (Writer Mode) UI, (2) fix bugs found by static audit, (3) list remaining items as feature requests.

---

## 1. Findings — fixed in this session

| ID | Severity | Finding | Fix |
|---|---|---|---|
| F-01 | High | Writer Mode (customer-facing) showed vendor names: "Hasil Firecrawl", "Web Search: Firecrawl", "mimo-flash default · 2J=mimo-jev", "MiMo Flash + mimo-jev (2J)", "PesatRouter" tags, "PesatRouter Visuals" | Renamed to neutral copy: "Hasil Riset Web", "Web Search", "AI Engine aktif", "24-Step Pipeline", "AI Engine", "AI Visuals" |
| F-02 | High | Deliverable modal (customer download) leaked vendors: tab "Firecrawl Research & Sources", "Raw Firecrawl JSON", "Unmodified Firecrawl API Response", cost table cells "Pesat Flash & Lite", "mimo-jev (Step 2J)", "Firecrawl Search API", "PesatRouter Images API" | Renamed to "Web Research & Sources", "Raw Research JSON", "Web Research API", "Fact-Check Engine", "AI Image Engine" |
| F-03 | High | Downloaded article bundle (Markdown) leaked vendors: metadata `mimo-jev`, "Firecrawl Search", headings "(PesatRouter)", "Detail Panggilan Firecrawl Search", "mimo-jev Fact Check Usage" | Renamed to `fact-check engine`, "Web Research", "AI Image Engine", "Fact Check Usage" |
| F-04 | Medium | Writer Mode toasts leaked vendors: "Token MiMo habis — Isi saldo MiMo atau ganti key di Settings", "Firecrawl menemukan ...", "PesatRouter: Men-generate ..." | Neutral copy: "Kuota AI engine habis — hubungi admin", "Riset web menemukan ...", "AI Engine: Men-generate ..." |
| F-05 | Medium | Internal method name "SOP SF Academy 3.8" shown to customers in Writer Mode hero | Replaced with "Editorial Standard 3.8" |
| F-06 | Low | Duplicate engine status badge in Writer Mode (static "MiMo Flash + mimo-jev (2J)" next to the live-updating 2J badge) | Static badge turned into a "24-Step Pipeline" chip |
| F-07 | Low | Static title/aria copy on cost badge and state badge still named vendors | Neutral titles |
| F-08 | High | Deliverable modal tab "Web Research & Sources" was dead after the FR-02 rename: the button still called `switchBundleTab('firecrawl')` while the tab key is `research`, so nothing happened. Found by live browser check 2026-12-21. | Button now calls `switchBundleTab('research')`. Guard added to `_audit/audit-dom-refs.js`: every `switchBundleTab('x')` / `switchResearchTab('x')` must match a real tab id. |
| F-09 | Medium | Login screen said "Accounts are stored in this browser (localStorage)" while accounts now live in D1 on the Worker | Text now reads "Accounts are stored securely on the server." |

Tests updated (label-only, same assertions): `scripts/test-cost-usd-breakdown.js`, `_audit/test-3abc-incomplete-qa.js`.

## 2. Audit checks that passed (no bug)

- Duplicate DOM `id` check: **0 duplicates**.
- Inline script parse (`node --check`): **OK**.
- Inline `onclick`/`onchange`/`oninput` handler references: **0 missing functions** (`_audit/audit-onclick-refs.js`).
- Double-run guard: `pipelineRunning` flag blocks a second pipeline run (no double spend on double click).
- Non-admin users cannot open Settings or Developer Mode (`applyAuthUI`, `openSettings` guard).

## 3. Feature requests (manual / needs a decision — NOT built)

| ID | Priority | Request | Why |
|---|---|---|---|
| FR-01 | High | ~~Hide per-article USD cost from customers~~ **DONE 2026-12-21** | Cost badge, cost card, cost breakdown (HTML + Markdown bundle + reading view) and the 2J USD are now admin-only via `canSeeCosts()`. Normal users see no USD. |
| FR-02 | High | ~~Rename DOM ids / handlers / storage keys~~ **DONE 2026-12-21 (UI layer)** (`wv-pesat-jev-badge`, `firecrawl-modal`, `bundle-tab-firecrawl`, `key-mimo`, ...) | Copy is neutral now, but a customer who opens DevTools still sees the names. Needs a coordinated rename (HTML + JS + tests). |
| FR-03 | Medium | ~~Neutralize `admin-ui.html` HTML comments~~ **DONE 2026-12-21** | Every vendor/model name inside HTML comments and JS `//` comments is replaced with neutral words (`web search`, `AI engine`, `fact-check`, `AI image engine`, `backup search`). Live view-source check: 0 dirty comments. Guard: `_audit/test-fr03-06-07.js`. |
| FR-04 | Medium | ~~Remove API provider hints from network requests~~ **DONE 2026-12-21** | New Worker routes `POST /api/ai/chat` and `POST /api/ai/image` (`scripts/ai-proxy-backend.js`). The browser sends a neutral alias (`writer` / `fact-check`) plus its session token. Keys, provider host and wire model stay server-side. A direct call is kept only as fallback when the proxy is absent (local file testing). |
| FR-05 | Medium | ~~Per-user run quota / cost cap~~ **DONE 2026-12-21 (basic)** | D1 table `ai_usage` counts AI calls per account per day. Limit = `AI_DAILY_CALL_LIMIT` (default 1200). Over-limit accounts get HTTP 429. Admin is exempt. |
| FR-06 | Low | ~~Writer Mode language consistency~~ **DONE 2026-12-21** | Customer surfaces now use Indonesian only: Writer Mode hero, phase cards, deliverable card, gallery, history card, deliverable modal tabs, research modal, scores tab and customer toasts. Technical acronyms stay (SEO, GEO, SERP, CTA, Markdown, JSON). Developer Mode is unchanged. 105 string replacements. |
| FR-07 | Low | ~~First-run onboarding tip~~ **DONE 2026-12-21** | New card `#wv-onboarding-tip` at the top of Writer Mode: "Mulai dalam 3 langkah" (isi kata kunci → tambah tautan internal & brand → klik Mulai Pipeline). Button "Mengerti" hides it and stores `jdp_onboarding_done=1` in localStorage. Shown again only if that flag is missing. |
| FR-09 | High | ~~Errors were not visible in History~~ **DONE 2026-12-21** | A failed step, a stopped run (quota/402) or a run that ends with no article now writes an `ERROR` entry in History. The entry holds the keyword, step, scope, HTTP status and error code, plus a collapsible `Error log (developer)` block (time, scope, step, keyword, code, status, message, stack). Error entries are capped at 5 so they cannot push articles out. Test: `_audit/test-error-history.js` (11/11). |
| FR-08 | High | **Move pipeline internals off the browser** (still open) | Ids, handlers and storage keys are neutral now, but the inline JS still names models and search functions (`mimo-flash`, `searchFirecrawl`, `generatePesatImage`, `raw_firecrawl` step keys). Anyone can read the JS. Real hiding needs the step logic on the Worker and only neutral JSON between browser and server. |

## 4. Live UI check — 2026-12-21 (after rename + deploy)

Checked on `https://jdpwriter.com` in a real browser, logged in as `admin@jdpwriter.com` (session role `admin`):

| Surface | Result |
|---|---|
| Login screen (Admin tab, Login as Admin) | OK — `/api/auth/login` 200, badge shows `Admin / ADMIN` |
| Research modal sub-tabs (`sources`, `synthesis`, `raw`) | OK — each click shows its pane and moves the active underline |
| Settings (`openSettings`) | OK — admin-only, keys load (`key-llm-primary`, `key-llm-secondary` filled) |
| Deliverable modal tabs (`reading`, `visuals`, `raw`, `scores`) | OK |
| Deliverable modal tab `research` | **Broken (F-08) → fixed and re-checked: pane opens and shows sources** |
| History error entry | OK — `ERROR` card + developer log render; test entry removed after the check |

Console during the check: no page errors. Only the Tailwind CDN production warning.

## 5. P1 gating — 2026-12-21 (SELESAI)

| ID | Fix | Bukti |
|---|---|---|
| G-1 | `runResearchSearch()` sekarang menolak non-admin (toast "Riset web manual hanya untuk admin"). Ketiga tombolnya diberi class `admin-only-tool` dan disembunyikan `applyAuthUI` | Cek sebagai user biasa: 0 tombol riset terlihat, 0 request riset terkirim |
| G-2 | Tombol dan panel tab **Sintesis SERP & Info Gain** dan **JSON Riset Mentah** disembunyikan untuk non-admin. Isinya juga tidak dirender: "Ringkasan riset hanya tersedia untuk admin." / "Data mentah hanya tersedia untuk admin." `copyRawResearchJson()` dijaga | Cek sebagai user biasa: hanya tab **Sumber Web Terverifikasi** yang tampil |
| G-3 | Kartu token + USD fact-check dipindah ke `renderFactCheckUsageCard()` yang dijaga `canSeeCosts()` | Cek sebagai user biasa: tab skor tanpa kartu fact-check dan tanpa USD |
| G-4 | Log error developer hanya untuk admin. Writer melihat pesan singkat "Bila masalah ini berulang, hubungi admin." dan tanpa id step internal | Cek sebagai user biasa: kartu error tanpa step dan tanpa log |
| — | Komentar HTML dihapus saat build (`stripHtmlComments` di `scripts/build-worker.js`), hanya di luar blok `<script>` | HTML yang disajikan: **0 komentar**. 5 sisa `<!--` hanya teks prompt di dalam JS |

Test: `_audit/test-p1-gating.js` 17/17 PASS; `_audit/test-error-history.js` 13/13 PASS (diperbarui: writer vs admin).

## 6. G-6 — markup Developer Mode dari Worker (SELESAI 2026-12-21)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Markup `#dev-view`, `#test-panel`, `#step-list`, `#dev-header-actions` | Ada di HTML publik | Dipindah ke `scripts/dev-shell.html`; halaman publik hanya punya `#dev-view-mount` dan `#dev-header-mount` |
| Cara browser dapat markup | Langsung dari HTML | `GET /api/ui/dev-shell` dengan token session. Tanpa token → 401, token user → 403, token admin → 200 + markup |
| Pemuatan di client | — | `applyAuthUI()` memanggil `loadDevShell()` hanya untuk admin; non-admin memanggil `clearDevShell()` untuk membuang markup yang tersisa |
| `init()` | Selalu `loadStep(0)` | `loadStep(0)` hanya bila `#dev-view` ada; `loadStep()` juga dijaga |

Bukti cek live sebagai user biasa: DOM tidak punya `#dev-view` / `#dev-header-actions`, `/api/ui/dev-shell` → 403 `Admin only.`, `switchUIMode('developer')` tetap balik ke writer, HTML yang disajikan tanpa markup dev. Sebagai admin: 24 item step tampil, Developer Mode bisa dibuka, Test Panel ada.

Test: `_audit/test-g6-devshell.js` 19/19 PASS (baru); `_audit/test-auth-d1.js` 23/23 PASS (tambah 3 cek route dev-shell). `_audit/audit-dom-refs.js` sekarang membaca id dari `dev-shell.html` juga.

**Masih terbuka:** FR-08 P2–P6 (logika step, prompt, dan nama model masih di JS).

## 7. Money notes

- This session spent **$0**: no live pipeline run, no Firecrawl search, no image generation.
- Remaining spend risk is at runtime, not from this change: the browser calls the LLM + search + image APIs directly. See FR-04 and FR-05.
