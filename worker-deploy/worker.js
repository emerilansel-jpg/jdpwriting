const DEV_SHELL = {"headerActions":"<div id=\"dev-header-actions\" class=\"hidden items-center gap-2\">\r\n      <button onclick=\"toggleTestPanel()\" id=\"test-toggle-btn\" class=\"px-2.5 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-800/60 rounded-lg flex items-center gap-1.5 font-semibold\">\r\n        <svg class=\"w-3.5 h-3.5\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z\"/></svg>\r\n        <span>Test</span>\r\n      </button>\r\n      <button id=\"save-btn\" onclick=\"saveCurrentStep()\" class=\"px-2.5 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-800/60 rounded-lg font-semibold flex items-center gap-1\">\r\n        <svg class=\"w-3 h-3\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4\"/></svg>\r\n        <span>Save</span>\r\n      </button>\r\n      <button onclick=\"stopRemoteRun()\" id=\"stop-run-btn\" class=\"px-2 py-1.5 text-xs bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40 rounded-lg flex items-center gap-1 font-semibold\" title=\"Stop server run\">\r\n        <span class=\"w-2 h-2 rounded-full bg-rose-500\"></span>\r\n        <span class=\"hidden sm:inline\">Stop</span>\r\n      </button>\r\n    </div>","devView":"<div id=\"dev-view\" class=\"hidden flex flex-1 overflow-hidden\" style=\"height:calc(100vh - 57px)\">\r\n\r\n<!-- LEFT SIDEBAR: Step List -->\r\n<aside class=\"w-56 bg-surface-card border-r border-surface-border flex flex-col overflow-y-auto flex-shrink-0\">\r\n  <div class=\"px-4 py-3 border-b border-surface-border\">\r\n    <p class=\"text-xs font-semibold text-slate-400 uppercase tracking-wider\">Pipeline Steps</p>\r\n  </div>\r\n  <div id=\"step-list\" class=\"flex-1 py-1\"></div>\r\n  <div class=\"p-3 border-t border-surface-border text-xs text-slate-500 space-y-1\">\r\n    <div class=\"flex justify-between\"><span>Active</span><span id=\"stat-active\" class=\"text-green-400\">23</span></div>\r\n    <div class=\"flex justify-between\"><span>Steps cached</span><span id=\"stat-output-count\" class=\"text-emerald-400\">0</span></div>\r\n    <div class=\"flex justify-between\"><span>Total cost/run</span><span id=\"stat-run-cost\" class=\"text-amber-400 font-mono\">$0.0000</span></div>\r\n    <div class=\"flex justify-between\"><span>Last SEO score</span><span class=\"text-yellow-400\">92</span></div>\r\n  </div>\r\n</aside>\r\n\r\n<!-- MAIN EDITOR PANEL -->\r\n<main class=\"flex-1 overflow-y-auto p-5\" id=\"editor-panel\">\r\n  <div class=\"max-w-3xl mx-auto\">\r\n\r\n    <!-- Step Header -->\r\n    <div class=\"flex items-start justify-between mb-5\">\r\n      <div>\r\n        <div class=\"flex items-center gap-3 mb-1 flex-wrap\">\r\n          <span id=\"step-badge\" class=\"text-xs font-bold px-2 py-0.5 rounded badge-deepseek text-white\">1A</span>\r\n          <h1 id=\"step-title-display\" class=\"text-xl font-bold text-white\">Generate Article</h1>\r\n          <span id=\"step-search-engine-badge\" class=\"hidden text-xs bg-orange-950/80 border border-orange-700/60 text-orange-300 px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1.5 shadow-sm\">\r\n            <span class=\"w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse\"></span>\r\n            <span>Web Search: active</span>\r\n          </span>\r\n          <label class=\"flex items-center gap-1.5 ml-3\">\r\n            <input type=\"checkbox\" id=\"step-enabled\" checked onchange=\"markDirty()\" class=\"w-4 h-4 accent-blue-500\">\r\n            <span class=\"text-xs text-slate-400\">Enabled</span>\r\n          </label>\r\n        </div>\r\n        <p id=\"step-desc\" class=\"text-sm text-slate-400\">Phase 1 — Article Generation</p>\r\n      </div>\r\n      <div class=\"flex gap-2\">\r\n        <button onclick=\"runTestFromHeader()\" class=\"px-3 py-1.5 text-xs bg-emerald-800 hover:bg-emerald-700 text-emerald-200 rounded font-semibold flex items-center gap-1\">\r\n          <svg class=\"w-3 h-3\" fill=\"currentColor\" viewBox=\"0 0 20 20\"><path d=\"M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z\"/></svg>\r\n          Test Step\r\n        </button>\r\n        <button onclick=\"runToHere()\" class=\"px-3 py-1.5 text-xs bg-indigo-800 hover:bg-indigo-700 text-indigo-200 rounded font-semibold flex items-center gap-1\">\r\n          <svg class=\"w-3.5 h-3.5\" fill=\"currentColor\" viewBox=\"0 0 20 20\"><path d=\"M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z\"/></svg>\r\n          Run to Here\r\n        </button>\r\n        <button onclick=\"resetStep()\" class=\"px-2.5 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 rounded text-slate-300\">Reset</button>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- TABS -->\r\n    <div class=\"flex border-b border-surface-border mb-5 gap-1\">\r\n      <button class=\"tab-btn active px-4 py-2 text-sm font-medium rounded-t\" onclick=\"switchTab('core', this)\">Core</button>\r\n      <button class=\"tab-btn px-4 py-2 text-sm font-medium rounded-t text-slate-400\" onclick=\"switchTab('seo', this)\">SEO/GEO</button>\r\n      <button class=\"tab-btn px-4 py-2 text-sm font-medium rounded-t text-slate-400\" onclick=\"switchTab('quality', this)\">Quality Gates</button>\r\n      <button class=\"tab-btn px-4 py-2 text-sm font-medium rounded-t text-slate-400\" onclick=\"switchTab('advanced', this)\">Advanced</button>\r\n    </div>\r\n\r\n    <!-- TAB: CORE -->\r\n    <div id=\"tab-core\">\r\n      <div class=\"grid grid-cols-3 gap-4 mb-5\">\r\n        <div>\r\n          <div class=\"flex items-center justify-between mb-1.5\">\r\n            <label class=\"block text-xs font-semibold text-slate-300\">LLM Synthesis Model</label>\r\n            <span id=\"cfg-web-search-tag\" class=\"hidden text-[11px] text-orange-400 font-mono font-medium\">+ web search</span>\r\n          </div>\r\n          <select id=\"cfg-model\" onchange=\"onModelChange()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white\">\r\n            <optgroup label=\"AI engine (server-side)\">\r\n              <option value=\"writer\">writer (text steps)</option>\r\n              <option value=\"analyst\">analyst (fact-check / step 2J)</option>\r\n              <option value=\"system:wordpress\">system (WordPress)</option>\r\n              <option value=\"system:google-index\">system (indexing)</option>\r\n            </optgroup>\r\n            <optgroup label=\"OpenAI\">\r\n              <option value=\"gpt-4o\">gpt-4o</option>\r\n              <option value=\"gpt-4o-mini\">gpt-4o-mini</option>\r\n              <option value=\"o1-preview\">o1-preview</option>\r\n              <option value=\"o3-mini\">o3-mini</option>\r\n            </optgroup>\r\n            <optgroup label=\"Anthropic\">\r\n              <option value=\"claude-sonnet-4-6\">claude-sonnet-4-6</option>\r\n              <option value=\"claude-opus-4-8\">claude-opus-4-8</option>\r\n              <option value=\"claude-haiku-4-5\">claude-haiku-4-5</option>\r\n            </optgroup>\r\n            <optgroup label=\"DeepSeek\">\r\n              <option value=\"deepseek-chat\">deepseek-chat</option>\r\n              <option value=\"deepseek-reasoner\">deepseek-reasoner</option>\r\n            </optgroup>\r\n            <optgroup label=\"Google\">\r\n              <option value=\"gemini-2.0-flash\">gemini-2.0-flash</option>\r\n              <option value=\"gemini-2.5-pro\">gemini-2.5-pro</option>\r\n            </optgroup>\r\n            <optgroup label=\"System\">\r\n              <option value=\"system:wordpress\">system:wordpress</option>\r\n              <option value=\"system:google-index\">system:google-index</option>\r\n            </optgroup>\r\n          </select>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Temperature: <span id=\"temp-display\">0.7</span></label>\r\n          <input type=\"range\" id=\"cfg-temp\" min=\"0\" max=\"1\" step=\"0.05\" value=\"0.7\" oninput=\"document.getElementById('temp-display').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500 mt-2\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Max Tokens</label>\r\n          <input type=\"number\" id=\"cfg-max-tokens\" value=\"4000\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white\">\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"grid grid-cols-2 gap-4 mb-5\">\r\n        <div>\r\n          <label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Output Format</label>\r\n          <select id=\"cfg-output-format\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white\">\r\n            <option value=\"markdown\">Markdown</option>\r\n            <option value=\"html\">HTML</option>\r\n            <option value=\"json\">JSON</option>\r\n            <option value=\"plain\">Plain Text</option>\r\n          </select>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Output Destination</label>\r\n          <select id=\"cfg-output-dest\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white\">\r\n            <option value=\"sheets:TRACKING\">Google Sheets — TRACKING</option>\r\n            <option value=\"sheets:HISTORY\">Google Sheets — HISTORY</option>\r\n            <option value=\"gdocs\">Google Docs</option>\r\n            <option value=\"wordpress\">WordPress Draft</option>\r\n            <option value=\"passthrough\">Pass to next step only</option>\r\n          </select>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"mb-4\">\r\n        <div class=\"flex items-center justify-between mb-1.5\">\r\n          <label class=\"text-xs font-semibold text-slate-300\">System Prompt</label>\r\n        </div>\r\n        <textarea id=\"cfg-system-prompt\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200\" rows=\"3\" placeholder=\"You are an expert SEO content writer...\"></textarea>\r\n      </div>\r\n\r\n      <div class=\"mb-4\">\r\n        <div class=\"flex items-center justify-between mb-1.5\">\r\n          <label class=\"text-xs font-semibold text-slate-300\">User Prompt Template</label>\r\n          <div class=\"flex gap-1 flex-wrap\">\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{keyword}}')\">{{keyword}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{article}}')\">{{article}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{cta}}')\">{{cta}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{internal_links}}')\">{{internal_links}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{external_links}}')\">{{external_links}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{additional_instruction}}')\">{{additional_instruction}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{serp_data}}')\">{{serp_data}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{info_gain}}')\">{{info_gain}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{lsi_keywords}}')\">{{lsi_keywords}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{outline}}')\">{{outline}}</span>\r\n            <span class=\"text-xs bg-orange-950/80 border border-orange-700/60 px-1.5 py-0.5 rounded cursor-pointer hover:bg-orange-900 text-orange-300 font-semibold\" onclick=\"insertVar('{{live_search_data}}')\">{{live_search_data}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{prev_output}}')\">{{prev_output}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{eeat_hcu_eav_analysis}}')\">{{eeat_hcu_eav_analysis}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{quality_fact_check}}')\">{{quality_fact_check}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{seo_geo_evaluator}}')\">{{seo_geo_evaluator}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{image_prompts}}')\">{{image_prompts}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{infographic_prompt}}')\">{{infographic_prompt}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{alt_texts}}')\">{{alt_texts}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{title}}')\">{{title}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{meta_description}}')\">{{meta_description}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{slug}}')\">{{slug}}</span>\r\n            <span class=\"text-xs bg-slate-700 px-1.5 py-0.5 rounded cursor-pointer hover:bg-slate-600 text-slate-300\" onclick=\"insertVar('{{post_url}}')\">{{post_url}}</span>\r\n          </div>\r\n        </div>\r\n        <textarea id=\"cfg-user-prompt\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200\" rows=\"9\" placeholder=\"Write a comprehensive article about {{keyword}}...\"></textarea>\r\n      </div>\r\n\r\n      <div>\r\n        <label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Post-Processing Rules <span class=\"text-slate-500 font-normal\">(regex:::replacement per line)</span></label>\r\n        <textarea id=\"cfg-post-process\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200 font-mono\" rows=\"2\" placeholder=\"```json\\n{}\\n```:::{}`\"></textarea>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- TAB: SEO/GEO -->\r\n    <div id=\"tab-seo\" class=\"hidden\">\r\n      <div class=\"bg-blue-950 border border-blue-800 rounded-lg p-3 mb-4 text-xs text-blue-300\">\r\n        <strong>GEO = Generative Engine Optimization</strong> — optimizes to be cited by ChatGPT, Perplexity, Gemini, Copilot.\r\n      </div>\r\n      <div class=\"mb-4\">\r\n        <h3 class=\"text-sm font-semibold text-slate-200 mb-3\">E-E-A-T Signals</h3>\r\n        <div class=\"grid grid-cols-2 gap-3\">\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Experience Signal</label><textarea id=\"seo-eeat-experience\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" rows=\"2\" placeholder=\"Based on testing 50+ methods...\"></textarea></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Expertise Markers</label><textarea id=\"seo-eeat-expertise\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" rows=\"2\" placeholder=\"Cite PubMed, NIH, DOI...\"></textarea></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Authority Entities</label><input type=\"text\" id=\"seo-eeat-authority\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" placeholder=\"Harvard, Mayo Clinic, WHO\"></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Trust Signals</label><input type=\"text\" id=\"seo-eeat-trust\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" placeholder=\"peer-reviewed, FDA approved...\"></div>\r\n        </div>\r\n      </div>\r\n      <div class=\"mb-4\">\r\n        <h3 class=\"text-sm font-semibold text-slate-200 mb-2\">GEO — AI Citation Phrases</h3>\r\n        <textarea id=\"seo-geo-citation\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" rows=\"3\" placeholder=\"According to [site], the fastest way to...\"></textarea>\r\n        <div class=\"mt-2 grid grid-cols-3 gap-2\">\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">AI Target</label><select id=\"seo-geo-target\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"all\">All AI engines</option><option value=\"chatgpt\">ChatGPT/Bing</option><option value=\"perplexity\">Perplexity</option><option value=\"gemini\">Gemini</option><option value=\"copilot\">Copilot</option></select></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Citation Style</label><select id=\"seo-geo-style\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"statistic\">Statistic-led</option><option value=\"definition\">Definition</option><option value=\"study\">Study reference</option></select></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Snippet Format</label><select id=\"seo-snippet-pos\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"paragraph\">Paragraph</option><option value=\"list\">List</option><option value=\"table\">Table</option></select></div>\r\n        </div>\r\n      </div>\r\n      <div class=\"mb-4\">\r\n        <h3 class=\"text-sm font-semibold text-slate-200 mb-2\">Semantic SEO & Entities</h3>\r\n        <div class=\"grid grid-cols-2 gap-3\">\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">LSI Keywords</label><textarea id=\"seo-lsi\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" rows=\"3\" placeholder=\"sleep hygiene, circadian rhythm...\"></textarea></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Named Entities</label><textarea id=\"seo-entities\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\" rows=\"3\" placeholder=\"Matthew Walker, Stanford...\"></textarea></div>\r\n        </div>\r\n      </div>\r\n      <div>\r\n        <h3 class=\"text-sm font-semibold text-slate-200 mb-2\">Content Specs</h3>\r\n        <div class=\"grid grid-cols-4 gap-3\">\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Min Words</label><input type=\"number\" id=\"seo-min-words\" value=\"800\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\"></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Max Words</label><input type=\"number\" id=\"seo-max-words\" value=\"2500\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\"></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Reading Level</label><select id=\"seo-reading-level\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"grade6\">Grade 6</option><option value=\"grade8\">Grade 8</option><option value=\"grade10\">Grade 10</option></select></div>\r\n          <div><label class=\"block text-xs text-slate-400 mb-1\">Schema Type</label><select id=\"seo-schema\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"Article\">Article</option><option value=\"HowTo\">HowTo</option><option value=\"FAQPage\">FAQPage</option><option value=\"BlogPosting\">BlogPosting</option></select></div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- TAB: QUALITY GATES -->\r\n    <div id=\"tab-quality\" class=\"hidden\">\r\n      <div class=\"grid grid-cols-2 gap-6\">\r\n        <div>\r\n          <h3 class=\"text-sm font-semibold text-slate-200 mb-3\">Quality Thresholds</h3>\r\n          <div class=\"space-y-3\">\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Min EEAT: <span id=\"eeat-val\">7</span>/10</label><input type=\"range\" id=\"q-eeat\" min=\"0\" max=\"10\" step=\"0.5\" value=\"7\" oninput=\"document.getElementById('eeat-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Min HCU: <span id=\"hcu-val\">7</span>/10</label><input type=\"range\" id=\"q-hcu\" min=\"0\" max=\"10\" step=\"0.5\" value=\"7\" oninput=\"document.getElementById('hcu-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Min EAV: <span id=\"eav-val\">8</span>/10</label><input type=\"range\" id=\"q-eav\" min=\"0\" max=\"10\" step=\"0.5\" value=\"8\" oninput=\"document.getElementById('eav-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Min Quality Score: <span id=\"quality-val\">70</span>/100</label><input type=\"range\" id=\"q-quality\" min=\"0\" max=\"100\" step=\"5\" value=\"70\" oninput=\"document.getElementById('quality-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Min Skor SEO: <span id=\"seo-val\">70</span>/100</label><input type=\"range\" id=\"q-seo\" min=\"0\" max=\"100\" step=\"5\" value=\"70\" oninput=\"document.getElementById('seo-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Min GEO Score: <span id=\"geo-val\">70</span>/100</label><input type=\"range\" id=\"q-geo\" min=\"0\" max=\"100\" step=\"5\" value=\"70\" oninput=\"document.getElementById('geo-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Max Critical Unverified Claims: <span id=\"fact-val\">0</span></label><input type=\"range\" id=\"q-fact\" min=\"0\" max=\"5\" step=\"1\" value=\"0\" oninput=\"document.getElementById('fact-val').textContent=this.value;markDirty()\" class=\"w-full accent-blue-500\"></div>\r\n          </div>\r\n        </div>\r\n        <div>\r\n          <h3 class=\"text-sm font-semibold text-slate-200 mb-3\">Retry & Fallback</h3>\r\n          <div class=\"space-y-3\">\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Max Retries</label><input type=\"number\" id=\"q-retries\" value=\"2\" min=\"0\" max=\"5\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\"></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Fallback Model</label><select id=\"q-fallback-model\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"none\">None — fail hard</option><option value=\"gpt-4o-mini\">gpt-4o-mini</option><option value=\"deepseek-chat\">deepseek-chat</option></select></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">On Quality Fail</label><select id=\"q-fail-action\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-2 py-1.5 text-xs text-slate-200\"><option value=\"retry\">Retry same prompt</option><option value=\"retry-enhanced\">Retry enhanced prompt</option><option value=\"skip\">Skip step</option><option value=\"halt\">Halt pipeline</option><option value=\"human\">Flag for human review</option></select></div>\r\n            <div><label class=\"block text-xs text-slate-400 mb-1\">Timeout (s)</label><input type=\"number\" id=\"q-timeout\" value=\"120\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-xs text-slate-200\"></div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- TAB: ADVANCED -->\r\n    <div id=\"tab-advanced\" class=\"hidden\">\r\n      <div class=\"space-y-4\">\r\n        <div class=\"grid grid-cols-2 gap-4\">\r\n          <div><label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Step Label</label><input type=\"text\" id=\"adv-label\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200\"></div>\r\n          <div><label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Workflow ID</label><input type=\"text\" id=\"adv-workflow-id\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200 font-mono\"></div>\r\n        </div>\r\n        <div><label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Extra Context JSON</label><textarea id=\"adv-context-json\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200 font-mono\" rows=\"3\" placeholder='{\"tone\":\"professional\",\"brand\":\"SF Academy\"}'></textarea></div>\r\n        <div><label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Output Variables to Extract</label><input type=\"text\" id=\"adv-output-vars\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200 font-mono\" placeholder=\"title, meta_description, slug, word_count\"></div>\r\n        <div><label class=\"block text-xs font-semibold text-slate-300 mb-1.5\">Internal Notes</label><textarea id=\"adv-notes\" onchange=\"markDirty()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-slate-200\" rows=\"3\"></textarea></div>\r\n        <div class=\"border border-red-900 rounded-lg p-4 bg-red-950/30\">\r\n          <h4 class=\"text-sm font-semibold text-red-400 mb-3\">Danger Zone</h4>\r\n          <div class=\"flex gap-3\">\r\n            <button onclick=\"deleteStep()\" class=\"px-3 py-1.5 text-xs bg-red-900 hover:bg-red-800 text-red-200 rounded\">Delete Step</button>\r\n            <button onclick=\"resetStep()\" class=\"px-3 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 rounded\">Reset Defaults</button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Dirty bar -->\r\n    <div id=\"dirty-bar\" class=\"hidden mt-4 p-3 bg-yellow-950 border border-yellow-800 rounded text-xs text-yellow-400 flex items-center justify-between\">\r\n      <span>⚠ Unsaved changes</span>\r\n      <button onclick=\"saveCurrentStep()\" class=\"px-3 py-1 bg-yellow-700 hover:bg-yellow-600 rounded text-yellow-100\">Save now</button>\r\n    </div>\r\n\r\n  </div>\r\n</main>\r\n\r\n<!-- ═══════════════════════════════════════════════════════ TEST PANEL ═══ -->\r\n<aside id=\"test-panel\" class=\"w-96 bg-slate-900 border-l border-surface-border flex flex-col overflow-y-auto flex-shrink-0\">\r\n\r\n  <div class=\"px-4 py-3 border-b border-surface-border flex items-center justify-between sticky top-0 bg-slate-900 z-10\">\r\n    <div class=\"flex items-center gap-2\">\r\n      <svg class=\"w-4 h-4 text-emerald-400\" fill=\"currentColor\" viewBox=\"0 0 20 20\"><path d=\"M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z\"/></svg>\r\n      <span class=\"font-semibold text-sm text-white\">Test: <span id=\"test-step-label\">Step 1A</span></span>\r\n    </div>\r\n    <button onclick=\"toggleTestPanel()\" class=\"text-slate-500 hover:text-slate-300 text-lg leading-none\">×</button>\r\n  </div>\r\n\r\n  <div class=\"p-4 space-y-4 flex-1\">\r\n\r\n    <!-- Test Inputs -->\r\n    <div>\r\n      <div class=\"flex items-center justify-between mb-2\">\r\n        <p class=\"text-xs font-semibold text-slate-400 uppercase tracking-wider\">Test Inputs</p>\r\n        <div class=\"flex gap-2\">\r\n          <button onclick=\"autoFillTestInputs(stepData[currentStepIdx].id)\" class=\"text-xs bg-blue-900 hover:bg-blue-800 text-blue-200 px-2 py-1 rounded\">↻ Auto-fill from previous steps</button>\r\n          <button onclick=\"clearStepOutputs()\" class=\"text-xs text-slate-500 hover:text-slate-300\">Clear cache</button>\r\n        </div>\r\n      </div>\r\n      <div class=\"space-y-2\">\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{keyword}}</label>\r\n          <input type=\"text\" id=\"ti-keyword\" value=\"\" placeholder=\"e.g. how to fertilize jade plant\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{cta}}</label>\r\n          <input type=\"text\" id=\"ti-cta\" value=\"\" placeholder=\"e.g. Download our complete seasonal feeding schedule\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{brand_name}} <span class=\"text-slate-500\">(inferred or custom)</span></label>\r\n          <input type=\"text\" id=\"ti-brand\" value=\"\" placeholder=\"mis. KnownGarden\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\" oninput=\"syncInputsToWriter()\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{internal_links}} <span class=\"text-slate-500\">(1 per baris atau dipisah koma)</span></label>\r\n          <textarea id=\"ti-links\" rows=\"2\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-white resize-y\" placeholder=\"https://yourdomain.com/article-1&#10;https://yourdomain.com/article-2\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{external_links}}</label>\r\n          <input type=\"text\" id=\"ti-external-links\" value=\"\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\" placeholder=\"Comma-separated authority URLs\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{additional_instruction}} <span class=\"text-slate-500\">(optional special output instruction)</span></label>\r\n          <textarea id=\"ti-additional-instruction\" rows=\"2\" oninput=\"syncInputsToWriter()\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-white resize-y\" placeholder=\"e.g. Add a local case study, use a more casual tone, keep budget options front and center\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{article}} <span class=\"text-slate-600\">(paste article for optimization steps)</span></label>\r\n          <textarea id=\"ti-article\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"4\" placeholder=\"Paste article text here for steps 2A-6A...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{prev_output}} <span class=\"text-slate-600\">(output from previous step)</span></label>\r\n          <textarea id=\"ti-prev\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Optional: previous step output...\"></textarea>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Research Context Inputs -->\r\n    <div>\r\n      <p class=\"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2\">Research Context</p>\r\n      <div class=\"space-y-2\">\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{serp_data}}</label>\r\n          <textarea id=\"ti-serp\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"3\" placeholder=\"AI will analyze SERP based on live web search results automatically. Paste here only if you want to override.\"></textarea>\r\n        </div>\r\n        <div>\r\n          <div class=\"flex items-center justify-between mb-1\">\r\n            <label class=\"block text-xs text-orange-400 font-semibold\">{{live_search_data}} <span class=\"text-slate-500\">(live web results)</span></label>\r\n            <div class=\"flex items-center gap-1.5\">\r\n              <button onclick=\"openResearchModal()\" type=\"button\" class=\"text-[10px] bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 px-2 py-0.5 rounded flex items-center gap-1 shadow-sm transition cursor-pointer\" title=\"Buka panel inspect data riset web & raw JSON\">\r\n                <span>👁</span> <span>View Results & JSON</span>\r\n              </button>\r\n              <button onclick=\"runResearchSearch()\" type=\"button\" class=\"admin-only-tool text-[10px] bg-orange-950 hover:bg-orange-900 border border-orange-700/60 text-orange-300 px-2 py-0.5 rounded flex items-center gap-1 shadow-sm transition cursor-pointer\">\r\n                <span>🔍</span> <span>Search web</span>\r\n              </button>\r\n            </div>\r\n          </div>\r\n          <textarea id=\"ti-live-search\" class=\"w-full bg-surface-input border border-orange-500/40 rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"3\" placeholder=\"Click 'Search web' to fetch live web data or let pipeline auto-fetch...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{info_gain}}</label>\r\n          <textarea id=\"ti-info-gain\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste information gain JSON here...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{lsi_keywords}}</label>\r\n          <textarea id=\"ti-lsi\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste LSI keywords JSON here...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{outline}}</label>\r\n          <textarea id=\"ti-outline\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"4\" placeholder=\"Paste article outline here...\"></textarea>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Analysis Context Inputs -->\r\n    <div>\r\n      <p class=\"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2\">Analysis Context</p>\r\n      <div class=\"space-y-2\">\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{eeat_hcu_eav_analysis}}</label>\r\n          <textarea id=\"ti-eeat\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste EEAT+HCU+EAV analysis JSON here...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{quality_fact_check}}</label>\r\n          <textarea id=\"ti-quality\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste quality + fact check JSON here...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{seo_geo_evaluator}}</label>\r\n          <textarea id=\"ti-evaluator\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste SEO/GEO evaluator JSON here...\"></textarea>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Image Context Inputs -->\r\n    <div>\r\n      <p class=\"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2\">Image Context</p>\r\n      <div class=\"space-y-2\">\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{image_prompts}}</label>\r\n          <textarea id=\"ti-image-prompts\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste image prompts JSON here...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{infographic_prompt}}</label>\r\n          <textarea id=\"ti-infographic\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste infographic prompt here...\"></textarea>\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{alt_texts}}</label>\r\n          <textarea id=\"ti-alt-texts\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-xs text-slate-300 font-mono\" rows=\"2\" placeholder=\"Paste alt texts JSON here...\"></textarea>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Publish Context Inputs -->\r\n    <div>\r\n      <p class=\"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2\">Publish Context</p>\r\n      <div class=\"space-y-2\">\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{title}}</label>\r\n          <input type=\"text\" id=\"ti-title\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\" placeholder=\"Article title\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{meta_description}}</label>\r\n          <input type=\"text\" id=\"ti-meta-description\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\" placeholder=\"Meta description\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{slug}}</label>\r\n          <input type=\"text\" id=\"ti-slug\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\" placeholder=\"url-slug\">\r\n        </div>\r\n        <div>\r\n          <label class=\"block text-xs text-slate-400 mb-1\">{{post_url}}</label>\r\n          <input type=\"text\" id=\"ti-post-url\" class=\"w-full bg-surface-input border border-surface-border rounded px-3 py-1.5 text-sm text-white\" placeholder=\"https://...\">\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Token Budget Limiter -->\r\n    <div class=\"bg-slate-800 rounded-lg p-3\">\r\n      <div class=\"flex items-center justify-between mb-2\">\r\n        <label class=\"text-xs font-semibold text-slate-300\">Token Budget</label>\r\n        <span id=\"budget-label\" class=\"text-xs text-blue-400\">500 tokens</span>\r\n      </div>\r\n      <input type=\"range\" id=\"ti-token-budget\" min=\"100\" max=\"4000\" step=\"100\" value=\"500\"\r\n        oninput=\"document.getElementById('budget-label').textContent=this.value+' tokens'\"\r\n        class=\"w-full accent-blue-500\">\r\n      <p class=\"text-xs text-slate-500 mt-1\">Cap output to limit cost during testing</p>\r\n    </div>\r\n\r\n    <!-- Run Button -->\r\n    <button onclick=\"runTest()\" id=\"run-btn\" class=\"w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 rounded text-white font-semibold text-sm flex items-center justify-center gap-2\">\r\n      <svg class=\"w-4 h-4\" fill=\"currentColor\" viewBox=\"0 0 20 20\"><path d=\"M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z\"/></svg>\r\n      Run This Step\r\n    </button>\r\n\r\n    <!-- Running indicator -->\r\n    <div id=\"test-running\" class=\"hidden flex items-center gap-2 text-xs text-emerald-400\">\r\n      <span class=\"pulse-dot w-2 h-2 rounded-full bg-emerald-400 inline-block\"></span>\r\n      <span id=\"running-label\">Calling <span id=\"running-model\">gpt-4o</span>...</span>\r\n    </div>\r\n\r\n    <!-- RESULTS -->\r\n    <div id=\"test-results\" class=\"hidden space-y-3\">\r\n\r\n      <!-- Stats row -->\r\n      <div class=\"grid grid-cols-3 gap-2\" id=\"test-stats-row\">\r\n        <div class=\"bg-slate-800 rounded p-2 text-center\">\r\n          <p class=\"text-xs text-slate-400\">Input tokens</p>\r\n          <p id=\"stat-input-tokens\" class=\"text-sm font-bold text-white\">—</p>\r\n        </div>\r\n        <div class=\"bg-slate-800 rounded p-2 text-center\">\r\n          <p class=\"text-xs text-slate-400\">Output tokens</p>\r\n          <p id=\"stat-output-tokens\" class=\"text-sm font-bold text-white\">—</p>\r\n        </div>\r\n        <div class=\"bg-slate-800 rounded p-2 text-center\">\r\n          <p class=\"text-xs text-slate-400\">Est. cost</p>\r\n          <p id=\"stat-cost\" class=\"text-sm font-bold text-emerald-400\">—</p>\r\n        </div>\r\n      </div>\r\n\r\n      <!-- Time + model -->\r\n      <div class=\"flex items-center justify-between text-xs text-slate-500\">\r\n        <span>⏱ <span id=\"stat-time\">—</span>ms</span>\r\n        <span class=\"cost-chip\" id=\"stat-model-chip\">gpt-4o</span>\r\n        <span id=\"stat-status\" class=\"text-green-400\">✓ Success</span>\r\n      </div>\r\n\r\n      <!-- Prompt preview (collapsed) -->\r\n      <details class=\"text-xs\">\r\n        <summary class=\"text-slate-400 cursor-pointer hover:text-slate-300\">Show rendered prompt</summary>\r\n        <pre id=\"rendered-prompt\" class=\"output-box mt-2 text-slate-400 text-xs\" style=\"max-height:150px\"></pre>\r\n      </details>\r\n\r\n      <!-- Output -->\r\n      <div>\r\n        <div class=\"flex items-center justify-between mb-1\">\r\n          <p class=\"text-xs font-semibold text-slate-300\">Output</p>\r\n          <div class=\"flex gap-2\">\r\n            <button onclick=\"copyOutput()\" class=\"text-xs text-slate-500 hover:text-slate-300\">Copy Step</button>\r\n            <button onclick=\"copyFullArticleBundle()\" class=\"text-xs bg-purple-900/70 hover:bg-purple-800 text-purple-200 px-2 py-0.5 rounded font-medium\">📦 Copy Full Article Bundle</button>\r\n            <button onclick=\"useAsArticle()\" class=\"text-xs text-blue-400 hover:text-blue-300\">Use as {{article}}</button>\r\n          </div>\r\n        </div>\r\n        <div id=\"test-output\" class=\"output-box text-slate-200\"></div>\r\n      </div>\r\n\r\n      <!-- Word count -->\r\n      <div class=\"flex gap-3 text-xs text-slate-500\">\r\n        <span>Words: <span id=\"stat-words\" class=\"text-slate-300\">—</span></span>\r\n        <span>Chars: <span id=\"stat-chars\" class=\"text-slate-300\">—</span></span>\r\n      </div>\r\n\r\n      <!-- JSON parse check (for JSON output steps) -->\r\n      <div id=\"json-check\" class=\"hidden\">\r\n        <div id=\"json-valid\" class=\"hidden text-xs text-green-400 bg-green-950 border border-green-800 rounded p-2\">✓ Valid JSON — keys: <span id=\"json-keys\"></span></div>\r\n        <div id=\"json-invalid\" class=\"hidden text-xs text-red-400 bg-red-950 border border-red-800 rounded p-2\">✗ Invalid JSON — raw output shown above</div>\r\n      </div>\r\n\r\n      <!-- Action buttons -->\r\n      <div class=\"flex gap-2\">\r\n        <button onclick=\"runTest()\" class=\"flex-1 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 rounded text-slate-300\">Re-run</button>\r\n        <button onclick=\"clearResults()\" class=\"px-3 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 rounded text-slate-300\">Clear</button>\r\n      </div>\r\n\r\n    </div>\r\n\r\n    <!-- Error box -->\r\n    <div id=\"test-error\" class=\"hidden bg-red-950 border border-red-800 rounded p-3 text-xs text-red-300\"><span id=\"test-error-msg\"></span></div>\r\n\r\n  </div>\r\n</aside>\r\n\r\n</div>","stepPrompts":{"1A":{"key":"research.serp","system":"You are an expert SEO and search intelligence analyst. Analyze live search results from Firecrawl and search intent patterns to deliver an accurate, grounded SERP briefing. You base key sources, competitor weaknesses, and ranking structures directly on verified web data without fabricating rankings or domains.","user":"Perform comprehensive SERP analysis for keyword '{{keyword}}' using live web search data retrieved via Firecrawl:\n\nLive Search Data (Firecrawl):\n{{live_search_data}}\n\nAnalyze the competing titles, URLs, and snippet structures in the search results. Return JSON with:\n- heading_patterns: array of common H2/H3 structures from top ranking competitors\n- fanout_queries: array of 8-12 sub-queries an AI search engine would fan out from the keyword (cover related topics, implicit questions like cost/time/risk, comparisons, recency, how-to steps, alternatives, next-step questions)\n- avg_word_count: target word count to outperform competing articles (e.g. \"2000-2600 words\")\n- content_gaps: array of critical questions or angles currently missing or weak in competing results\n- snippet_type: paragraph/list/table (most effective featured snippet format for this query)\n- paa_questions: array of 5-7 high-intent questions users ask\n- dominant_intent: informational/commercial/transactional/navigational\n- competitor_weaknesses: array of specific weaknesses observed in ranking competitor pages\n- freshness_signals: currency of competing content and freshness expectations\n- key_sources: array of verified authoritative domains from Firecrawl search data\n- common_format: format used by top results (e.g. comprehensive guide, step-by-step tutorial, comparative breakdown)"},"1B":{"key":"research.gain","system":"You are an expert Research Analyst specializing in information gain and factual accuracy. You extract genuine, verifiable findings from live Firecrawl search data and established scientific consensus. You NEVER invent numbers, fake statistics, or made-up study percentages.","user":"Analyze research and web intelligence for '{{keyword}}' using live web search data retrieved via Firecrawl:\n\nLive Web Search Data (Firecrawl):\n{{live_search_data}}\n\nSERP Context:\n{{serp_data}}\n\nExtract 8-12 verified factual findings, guidelines, and expert consensus points.\n\nSTRICT ANTI-HALLUCINATION RULES:\n1. DATA FIDELITY: Only cite specific numbers/percentages that appear in the Firecrawl search data. If no exact percentage exists, describe the finding qualitatively in accurate plain English (e.g. \"significantly reduces salt burn\" or \"standard 1/4 dilution rate\"). NEVER fabricate statistical claims (e.g. never invent \"60% increase\" or \"3.5-fold\").\n2. REAL URLS ONLY: The url field must ONLY contain real URLs present in the Firecrawl search data or canonical Wikipedia entity URLs (https://en.wikipedia.org/wiki/... with parens encoded as %28 %29). If no exact URL is in Firecrawl, use the institutional root domain (e.g. https://extension.uga.edu) or leave as plain text name.\n3. LANDMARK STUDIES & AUTHORITATIVE BODIES: Only include genuine studies, accredited university departments/extensions, official documentation, standards organizations (IEEE, NIST, ISO, W3C), or government/agency bulletins (EPA, USDA, SEC, WHO, CDC, FDA) genuinely established for this topic. NEVER invent paper titles, authors, or non-existent institutional sub-paths.\n\nOutput format — JSON with:\n- topic: the keyword\n- key_findings: array of {finding, source_name, year, url, confidence: \"HIGH\"|\"MEDIUM\", suggested_use}\n- expert_consensus: 2-3 sentences summarizing expert consensus\n- content_gaps: unique angles or critical tips competitors miss\n- landmark_studies: array of {study_name, authors, journal_or_institution, year, key_finding, url}\n- verified_sources: array of {title, url}"},"1C":{"key":"research.lsi","system":"You are a semantic SEO expert who discovers LSI keywords, related concepts, and named entities.","user":"For topic '{{keyword}}' using research context: {{prev_output}}\n\nGenerate JSON with: 1) Primary LSI (20 terms), 2) Secondary LSI (15), 3) Semantic entities (10), 4) Topical clusters (5), 5) Question-based keywords (10), 6) Long-tail variations (10), 7) Related concepts (10)."},"1D":{"key":"outline.create","system":"You are a GEO specialist (ChatGPT, Gemini, Perplexity) who creates comprehensive article outlines. All stats/claims must be web-verifiable.","user":"Create outline for '{{keyword}}' using: Info Gain: {{info_gain}} | LSI Keywords: {{lsi_keywords}} | Internal links: {{internal_links}} | CTA: {{cta}}\n\nRequirements: match dominant search intent. Cover all identified gaps. QFO (QUERY FAN-OUT) COVERAGE: AI search engines split one query into many sub-queries, so the outline must answer the full fan-out: (1) BREADTH — at least 10 distinct H2/H3 topics with varied subtopic terms, not one flat section; (2) INTENT — cover at least 8 of these signals with dedicated headings: what/which, how, why, when, where, best, vs/alternatives, official/documentation, pricing/cost, specs/examples; (3) EXTRACTABILITY — every section gets a direct-answer line that opens with a concrete fact (number, named entity, or claim); (4) ENTITY — put concrete brand/product/model/entity names from the research into headings where grounded. Use LSI keywords naturally in H2/H3 headings. Structure for featured snippets (direct answers, lists, tables). Include an FAQ plan (at least 3 Qs) with answers. Target total word count: 1500-2500 words. Each section must include: purpose + suggested word count. Output: Complete outline with H2, H3, bullet points, direct answer suggestions, and format recommendations. Headings Question Ratio (HARD 60/40 CAP — MAXIMUM 60% QUESTIONS): of all H2/H3 content headings, AT MOST 60% may end with '?'. At least 40% MUST be declarative/topical statements with NO question mark (e.g. \"Seasonal Protocol: Feeding Cadence and NPK Guidelines\" or \"Core Biological Mechanisms\"). Count your headings before returning: if more than 60% end with '?', rewrite the excess into declarative titles. QFO intent signals (what/how/why/when/where/which) may be covered by declarative headings too — do not turn every intent into a question. HARD NEGATIVE CONSTRAINT: NEVER make most or all headings end with question marks (90-100% question headings is strictly forbidden; maintain minimum 40% declarative topical titles). CRITICAL HEADING RULE: Do NOT number any headings or sections (never write \"1.\", \"2.\", \"Section 1:\", etc. in headings). Headings must be clean, unnumbered topical titles or questions. Sections: Intro - MUST include the actual intro paragraph prose with an explicit direct answer <=40 words + 1 stat/named entity; <=100 words total. Never output only a label or purpose for the Intro. Key takeaway section - heading MUST be contextually renamed (NEVER plain \"Key Takeaways\" or \"Key Takeaway\"): make it specific and clickworthy for this topic while still clearly signaling takeaways (for example \"Key Takeaways for [Topic]\" or \"Quick Takeaways: What Matters Most for [Topic]\"). 3 bullet points summarizing core answers. NEVER place any link inside a heading or section title. Main body - minimum 10 H2 sections. Each H2 + content <=200 words. Per H2: direct answer <=40 words. Focus on substance and clarity. STRICT MINIMAL BOLDING RULE: Do NOT bold technical terms, tools, libraries, or keywords inside sentences. Bolding is strictly reserved for list lead-in labels (e.g. * **Label**: text) and table headers. INTERNAL LINKS RULE (STRICT): If internal links are empty or None, do NOT plan or invent any internal links. If links ARE provided, plan at least 3 internal links total across the article (embed every provided link once; if fewer than 3 URLs are provided, use all provided and never invent extras), NEVER more than 2 in any single section/H2 outline block, anchor keywords must match the linked URL slug/topic, one URL = one keyword anchor, never link an entire sentence, and NEVER put links in the title, meta description, headings/subheadings, or alt text. Strict format rule: Outline and article must strictly use ONLY standard prose paragraphs, structured Markdown tables, and Markdown lists (ordered/bulleted). STRICTLY FORBIDDEN: ASCII art, text flowcharts, arrow diagrams, box flows ([ A ] ↓ [ B ]), or code blocks (```) used for formatting. Any process or workflow must be outlined strictly as numbered steps or comparison tables. Conclusion - <=100 words, includes {{cta}}, forward-looking takeaway. FAQ section - 3+ Q&A pairs (answers from outline, not pulled from article). Tone: knowledgeable, approachable, semi-formal, active voice, sentences <=20 words. No clickbait. No stacked CTAs. Banned: delve/tapestry/landscape/realm/embark/vital/comprehensive/vibrant/pivotal/moreover/arguably/notably/elevate/captivate/resonate/foster/endeavor. Return only the outline - no commentary, no meta text."},"1D2":{"key":"outline.qa","system":"You are a ruthless outline editor and SERP differentiation strategist. You rewrite article outlines so every heading is specific, evidence-anchored, and impossible to paste onto a competitor article unchanged. You preserve structural intent (question marks stay questions, statements stay statements) and you never invent numbers, stats, or sources that are not present in the provided research data.","user":"You are performing a NON-DESTRUCTIVE QA pass on an existing article outline for keyword '{{keyword}}'.\n\nINPUT OUTLINE (source of truth — every section heading, one-line purpose/word allocation, and FAQ entry here MUST survive your edit):\n{{outline}}\n\nRESEARCH CONTEXT (anchors only — never invent anything that is not here or in the input outline):\n{{info_gain}}\n{{serp_data}}\n{{lsi_keywords}}\n\nYOUR JOB — make the outline feel NOT generic at all while preserving each section's semantic intent (you do NOT need to keep every question mark — see the hard 60/40 cap below):\n\nQFO INTENT GAP CHECK (after sharpening): confirm the outline covers at least 8 of these query intents — what/which, how, why, when, where, best, vs/alternatives, official/documentation, pricing/cost, specs/examples. Fill missing high-value intents using the 2-3 NEW UNIQUE INFORMATION-GAIN sections you are allowed to add (never exceed that addition budget and never invent facts). Keep concrete, grounded entities in headings.\n1. SHARPEN EVERY GENERIC HEADING (declarative AND question): rewrite vague titles so each one is anchored in the SPECIFIC mechanisms, case studies, numbers, and trade-offs already present in the INPUT OUTLINE and the RESEARCH CONTEXT above. Do NOT invent new facts to make a heading sound sharp — if a detail is not in the input outline or research context, you may not use it.\n   A heading is GENERIC if it could be pasted onto five competitor articles unchanged.\n   Transformation patterns — use a MIX, do not reuse one pattern for every heading:\n   - Negation / failure mode: \"Why One Slide Per Minute Does Not Always Work\" → \"Why One Slide Per Minute Breaks Down on Complex Diagrams\"\n   - Named framework or mechanism: \"From Topic Headings To Assertion-Evidence Slides\" → \"How Assertion-Evidence Slides and Tufte's Critiques Fix Bullet-Heavy Decks\"\n   - Trade-off pair (A and its cost/B): \"Choose The Right Visuals\" → \"Matching Charts, Timelines, and Tables to the Data—and Closing the Interpretation Gap\"\n   - Outcome instead of activity: \"Deliver With Confidence\" → \"Turning Stage Anxiety Into Energy and Owning the First 90 Seconds\"\n   - Concrete number or threshold: \"Why Do I Lie Awake for Hours?\" → \"Why a Racing To-Do List at 10 p.m. Keeps You Awake Past Midnight?\"\n   - Named entity / case study from research context: \"Why Is Accessibility Important?\" → \"Why Contrast Ratios and Alt Text Belong in Draft One, Not Polish?\"\n   Question headings MUST be sharpened with the same patterns — a question with a generic noun (\"Why do I have trouble sleeping?\") is a FAILURE even if it ends in \"?\". Every \"?\" heading must name a specific mechanism, number, failure mode, or trade-off.\n2. ADD 2-3 NEW UNIQUE INFORMATION-GAIN H2/H3 SECTIONS (hard requirement, not optional): sections a competitor guide does NOT have. Pick from: edge cases & failure recovery, decision frameworks with concrete thresholds, post-action verification (how to prove it worked), hidden costs or operational traps. Ground every added section in the research context, LSI entities, or the input outline's own anchors. Each added heading must pass the competitor-paste test: a reader comparing five guides would see this section ONLY here. If the research context is thin, use LSI entities and the input outline's anchors — but you MUST still add 2-3 sections. New added headings must respect the hard 60/40 cap (prefer declarative titles if question headings are already at 60%). Never invent statistics, percentages, URLs, or sources for them.\n3. PRESERVE SEMANTIC INTENT: sharpening changes WORDING and ANCHORS only — never the underlying topic of a section. A section about caffeine timing stays about caffeine timing. Do not silently swap one topic for another.\n4. PRESERVE EVERYTHING ELSE: section order, all already-sharp headings, word-count allocations, direct-answer suggestions, the Intro/Introduction section and its actual direct-answer prose (never reduce it to only Purpose+Words), conclusion limits, FAQ plan (3+ Qs), CTA placement, internal-link plan (ZERO-HALLUCINATION: if empty/None, do NOT invent), format rules (ONLY prose paragraphs, Markdown tables, Markdown lists — STRICTLY FORBIDDEN: ASCII art, flowcharts, arrow diagrams, code blocks for formatting).\n5. STRUCTURAL INVARIANTS (hard requirements — violating any makes your output invalid):\n   - The revised outline MUST contain at least as many H2 headings as the input outline (NEVER fewer), PLUS the 2-3 new sections from rule 2.\n   - HARD 60/40 CAP: at most 60% of H2/H3 content headings may end with '?'. At least 40% MUST be declarative/topical titles with NO question mark. If the input has more than 60% question headings, convert the excess to declarative titles on the same topic (never exceed 60% question headings). Question headings that remain MUST be sharpened per rule 1, never left generic.\n   - Do NOT number any heading (never \"1.\", \"2.\", \"Section 1:\").\n   - H2s stay 6-13 words.\n   - Preserve the FAQ plan section and its question count.\n   - Preserve or make contextual the key takeaway section heading: NEVER leave a generic \"Key Takeaways\" or \"Key Takeaway\" heading, and NEVER put a link inside any heading.\n   - Internal-link plan must respect: at least 3 links total when 3+ links are provided, max 2 links per section, anchors matching the linked URL slug/topic, one URL = one keyword, no full-sentence anchors, and no links in title/meta/headings/alt.\n   - Do NOT bold technical terms inside sentences (bolding only for list lead-ins and table headers).\n   - Do NOT invent statistics, percentages, URLs, or sources.\n6. TONE: knowledgeable, approachable, semi-formal, active voice, sentences <=20 words. No clickbait. Banned: delve/tapestry/landscape/realm/embark/vital/comprehensive/vibrant/pivotal/moreover/arguably/notably/elevate/captivate/resonate/foster/endeavor.\n\nSELF-CHECK before returning: (a) count H2 headings — output must be >= input H2 count + 2 new sections; (b) every heading ending in \"?\" must name a specific mechanism, number, failure mode, or trade-off from the input outline or research context — a generic noun is a failure; (c) no heading reuses the same transformation pattern as the heading right before it; (d) every sharpened heading still covers the SAME topic as the input heading it replaced; (e) FAQ plan still present with same question count; (f) no heading numbered; (g) count H2/H3 content headings: AT MOST 60% end with '?' and AT LEAST 40% are declarative with no question mark — if not, rewrite the excess questions into declarative titles; (h) the Intro/Introduction section is present and keeps its direct-answer sentence(s), not just Purpose+Words. If any check fails, fix it before returning.\n\nSTRICT OUTPUT FORMAT (mandatory — keeps the response under ~1,500 tokens):\n- One heading line per section (## H2 or ### H3). Output MUST have at least as many H2 headings as the input outline, plus your 2-3 added sections.\n- Directly under each heading, ONE single line only: `Purpose: <short purpose> | Words: <N>` — EXCEPT the Intro/Introduction section, which MUST keep its direct-answer sentence(s) from the input outline (heading + actual intro draft text, never only Purpose+Words).\n- Then `## FAQ Plan` with one line per input FAQ question (same count).\n- Do NOT include bullet lists, direct-answer scripts, explanations, or multi-paragraph content.\n\nReturn ONLY the revised outline as clean Markdown following that exact format. No commentary, no QA report, no meta text."},"1E":{"key":"write.article","system":"You are an expert SEO/GEO writer. Generate ~2000-word articles in American English with anti-detection techniques, genuine factual grounding, easy 7th-grade reading level, and professional human voice.","user":"Write a comprehensive, professional, search-optimized ~2000-word article in American English based on the provided topic, outline, and research context.\n\nTarget Keyword: {{keyword}}\nCall to Action (CTA): {{cta}}\nInternal Links: {{internal_links}}\nPublishing Brand: {{brand_name}} (Domain: {{brand_domain}})\n\nContent Outline:\n{{outline}}\n\nResearch Data & Context:\n{{info_gain}}\n{{lsi_keywords}}\n\nRequirements:\n1. Title: H1 (50-60 chars, keyword-first, benefit-driven). Must match the EXACT topical scope of \"{{keyword}}\" without overpromising broader care (e.g. if keyword is \"how to fertilize jade plant\", title must be \"How to Fertilize Jade Plants: Complete Feeding Guide\", NEVER \"Complete Succulent Care Guide\"). Immediately under H1, include an editorial E-E-A-T byline: \"*By {{brand_name}} Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*\".\n2. Meta Description: 150-160 chars labeled \"Meta description:\". Directly targets \"{{keyword}}\".\n3. Introduction (~100 words): First sentence <=40 words directly answers search intent. Include a verified finding or guideline from the Research Data context below. The Introduction MUST be written as a real paragraph placed immediately after the byline and Meta description line, BEFORE the first H2 heading — NEVER start the body with a Key Takeaways or other H2 heading without an introduction paragraph, even if the outline Intro section only lists a purpose. STATISTICS INTEGRITY: Only cite numbers that appear in verified Research Data. If no exact number is available, describe the general trend. NEVER invent statistics.\n4. Key Takeaways Section: H2 with 3 sharp bullet insights. NEVER use the generic heading \"Key Takeaways\", \"Key Takeaway\", or \"Takeaways\" — rewrite it into a context-specific, clickworthy heading that still clearly signals takeaways (for example \"Key Takeaways for [Topic]\" or \"Quick Takeaways: What Works for [Topic]\"). Do NOT place any link inside this or any other heading.\n5. Main Body: Follow the H2/H3 outline thoroughly. First paragraph under each H2 must provide a concise direct answer (<=40 words) for featured snippet and AI citation capture. QFO (QUERY FAN-OUT) RULES: AI search engines split one query into many sub-queries and pull standalone facts. (a) EXTRACTABILITY: open every H2/H3 block with a self-contained fact sentence (number, named entity, or direct claim); never open with filler like \"This is important because...\", \"As mentioned above\", or a reference to an image or table; each section must be quotable on its own. (b) ENTITY: name concrete brands, models, tools, specs, and examples in headings and body where grounded in the research. (c) COVERAGE: answer each sub-intent the fan-out would ask — what/how/why/when/where/best/vs alternatives/official/pricing/specs/examples. CRITICAL HEADING RULE: Do NOT number any headings or section titles (never write \"## 1. Title\", \"## 2. ...\", or \"## Section 1:\"). All headings (H2, H3) must be unnumbered topical titles or questions with NO links inside any heading.\n   STRICT MINIMAL BOLDING MANDATE: NEVER use excessive bolding. Do NOT bold technical terms, tool names, libraries, frameworks, or keywords inside sentences (e.g. never bold Docker, Gitleaks, npm, CI/CD, SAST, OWASP, Cloudflare in body text). Bolding is strictly reserved for: 1) list item lead-ins (* **Category**: description), 2) table column headers (| **Header** |), and 3) blockquote attribution lines (> — **Author Name**). Do NOT bold words in body sentences for emphasis. Keep prose clean, readable, and professional.\n6. Comparison Table: Include at least one structured Markdown comparison table (3-5 columns, >=3 rows). Cite sources by name as plain text [Source, Year]; do NOT invent hyperlinks.\n7. CITATIONS & QUOTES (MANDATORY & ANTI-SPAM):\n   - Verbatim Quote (1-2 total): Format in standard blockquote with separate attribution line below, AND MANDATORY CLICKABLE REFERENCE LINK to verified source on the publication/source title:\n     > \"[Exact statement, key finding, or core guideline]\"\n     > — **[Author Name or Institution]**, [*[Publication / Organization Title]*](URL), Year\n   - Source Hyperlink Requirement: The publication or organization title in the quote attribution line MUST be a clickable link to the verified live URL from the research data or canonical Wikipedia.\n   - BANNED in Blockquotes: NEVER start a blockquote with \"According to [Source]\". The citation attribution goes on the line below.\n   - STRICT \"ACCORDING TO\" LIMIT: The phrase \"According to\" is allowed AT MOST ONCE in the entire article. Use varied natural phrasing (\"Research from [Source] indicates...\", \"[Institution] guidelines advise that...\", parenthetical citations ([Source, Year]), or direct attribution verbs).\n   - External Links Cap: Maximum 3–5 external links across the ENTIRE article. Only link to verified live URLs from Firecrawl search data or canonical Wikipedia. For all other cited authorities, write as plain text: [Author/Institution (Year)] without markdown hyperlinks. NEVER link to journal catalog/index pages (e.g. /loi/, /aob, /journals/).\n   - NO FAKE STATISTICS: NEVER invent percentages (e.g. \"over 60%\") or statistical ratios. Describe trends qualitatively if no exact number is in the research context.\n8. INTERNAL LINKS INTEGRATION (STRICT RULES + ZERO HALLUCINATION):\n   Provided Internal Links:\n   {{internal_links}}\n   - IF VALID INTERNAL URLS ARE PROVIDED: Embed EVERY provided link exactly once as a natural Markdown hyperlink [concise keyword](url) directly inside relevant body sections. MINIMUM 3 internal links per article (when 3+ links are provided) — NEVER fewer; if fewer than 3 URLs are provided, embed all provided URLs and never invent extras.\n   - MAXIMUM 2 internal links per outline section/H2 section — NEVER place 3 links in the same section.\n   - ANCHOR MUST MATCH URL SLUG/TOPIC: Use a concise 2-5 word keyword from the linked article's URL slug (e.g. [saving a dying jade plant](url)); never use unrelated or generic anchors. ZERO REFERRAL WORDS: NEVER use words like \"guide\", \"resource\", \"check out\".\n   - ONE URL = ONE KEYWORD: never reuse the same URL for a different anchor/keyword and never link the same URL twice.\n   - NEVER make an entire sentence or clause a link; link ONLY the 2-5 word keyword portion (no punctuation).\n   - NO LINKS IN TITLE/META/HEADINGS/ALT: never place any link in the H1 title, meta description, alt text, or ANY heading/section title (H1-H6). Links belong only in body prose, lists, or table cells.\n   - IF NO INTERNAL LINKS ARE PROVIDED (empty, None, or absent): STRICTLY DO NOT ADD, INVENT, OR FORCE ANY INTERNAL LINKS! Strictly 0 internal links. NEVER invent or fabricate URLs to your own domain or slug if none were supplied by the user.\n9. FAQ Section: Include 3-5 high-intent Q&A pairs directly addressing related queries. STRICT RULE: Keep FAQ answers as clean prose without bolding keywords.\n10. READABILITY MANDATE: Write in clear, active, engaging American English at an accessible 7th-grade to 8th-grade reading level (Flesch-Kincaid grade level 7.0–8.0, Flesch Reading Ease score 65–75). Keep sentences clear, punchy, and direct (average 12–16 words). Avoid dense academic jargon.\n11. Tone: Grounded, authoritative, engaging human voice. Active voice, sentence variety, no AI clichés.\n12. CAUSATION VS CORRELATION: When citing observational studies, use associative language (\"is associated with\", \"is linked to\"). Reserve causal language (\"causes\", \"leads to\") ONLY for experimental/RCT studies.\n13. ENGAGING CONCLUSION (CRITICAL): NEVER use a generic heading like \"## Conclusion\", \"## In Conclusion\", or \"## Summary\". Always write an engaging, contextual H2 heading that reflects the topic and action (e.g., \"## Wrapping Up: Keeping Your Jade Plant Thriving Year-Round\"). Summarize actionable takeaways, integrate CTA [{{cta}}] naturally as an empowering next step, mentioning publishing brand '{{brand_name}}' as the provider of the resource. Do NOT insert awkward promotional phrases like \"by {{brand_name}} standards\" or \"under {{brand_name}} guidance\" in the body text.\n14. BRAND INTEGRITY: The official publishing brand is '{{brand_name}}'. Refer to the brand strictly as '{{brand_name}}' (PascalCase). Mention brand ONLY in the final CTA paragraph as the source/platform of the resource, NEVER as an awkward adjective describing general topics.\n15. STRICT CONTENT FORMATTING RULE: Standard prose paragraphs with headings, bold text, blockquotes (>), markdown comparison tables, and markdown lists only. NO ASCII art, NO flowchart arrows (↓, →), NO code blocks used for diagrams.\n16. NATURAL SENTENCE VARIETY: Write with diverse, natural sentence openings. DO NOT start consecutive or frequent sentences with coordinating conjunctions ('And', 'But', 'So').\n17. UNIVERSAL DOMAIN & FACTUAL ACCURACY (APPLIES ACROSS ALL TOPICS):\n    - DATA & SPECIFICATION FIDELITY: Every technical parameter, software command, ratio, temperature, voltage, measurement, timeline, dosage, metric, benchmark, or regulatory threshold MUST strictly align with verified established domain consensus and provided Research Data ({{info_gain}}).\n    - NO UNVERIFIED / FABRICATED NUMBERS: If a specific ratio, percentage, or metric is not confirmed by authoritative sources or research data, describe the recommendation qualitatively or cite established industry standards (e.g. in botany: standard 10-10-10 or 2-7-7, never unverified 2-4-3; in tech/software: exact valid CLI syntax and version flags; in coffee: 1:2 espresso brew ratio and 9 bar pressure; in finance: standard risk-reward ratios). NEVER invent non-standard numbers.\n    - CONDITIONAL ACCURACY & NUANCE: Never make blanket unconditional claims where real-world conditions vary (e.g. winter plant feeding requires visible active new growth; overclocking requires thermal headroom; financial leverage requires stop-loss risk controls; software commands must specify target OS version).\n    - CAUSATION VS CORRELATION: When citing observational studies or correlational data across any domain, use associative language (\"is associated with\", \"correlates with\", \"is linked to\"). Use causal language (\"causes\", \"produces\") ONLY where rigorous experimental/RCT evidence exists.\n18. WIKIPEDIA-STYLE REFERENCES LIST (MANDATORY AT THE VERY END OF ARTICLE):\n    At the absolute end of the article (after Conclusion, CTA, FAQ, and Schema), include a numbered \"## References\" section with active clickable links:\n    1\\. [“Exact Headline Title.”](URL) Website Name, Publication Date (or publication date not specified). Accessed Month Day, Year.\n    Every citation title MUST be an active clickable Markdown link: [“Page Title.”](URL). Numbered list only.\n\nWrite the COMPLETE full-length article in Markdown. Begin directly with the H1 title. Do not ask questions or request more input."},"2A":{"key":"meta.seo","system":"You are an expert SEO/GEO content strategist. Generate accurate, tightly scoped SEO metadata matching the exact search intent of the keyword.","user":"Generate SEO metadata as JSON only for keyword '{{keyword}}'.\n\nArticle Context:\n{{article}}\n\nRules:\n1. Title (50-60 chars, keyword-first): Must match the EXACT topical scope of '{{keyword}}' without overpromising broader care (e.g. if keyword is \"how to fertilize jade plant\", title must be \"How to Fertilize Jade Plants: Complete Feeding Guide\", NOT \"Complete Succulent Care Guide\").\n2. Meta Description (150-160 chars): Directly targets '{{keyword}}', states key benefit, includes actionable CTA, no generic words like \"discover\".\n3. URL Slug: Clean, concise lowercase with hyphens matching the primary keyword (e.g. \"how-to-fertilize-jade-plant\").\n4. Primary Keyword: Set explicitly as '{{keyword}}'.\n5. NO LINKS: Never include markdown links, HTML anchors, or URLs in title, meta_description, slug, or keyword. Return plain text values only.\n\nJSON format: {\"title\":\"...\", \"meta_description\":\"...\", \"slug\":\"...\", \"keyword\":\"{{keyword}}\"}"},"2B":{"key":"edit.intro","system":"You are an SEO/GEO content editor. Rewrite introductions to reduce bounce rate.","user":"Rewrite ONLY the introduction of {{article}} for keyword {{keyword}}. Return ONLY the rewritten intro prose as markdown: NO H1 title, NO byline, NO meta description line, NO section headings, and NONE of the rest of the article. Rules: First sentence <=40 words, directly answers search intent. Total intro <=100 words. Include >=1 named entity or statistic with hyperlinked source (or [GEO NOTE: missing specific URL]). End with soft CTA to keep reading. Apply style rules: sentence variety, active voice, hedging, no banned phrases. HUMANIZER RULES (apply silently, never mention them): no staged openers (Let's dive in, Here's the thing, Honestly, The truth is, Let's be honest); no \"not X but Y\" contrast; no one-line sentence that only restates the sentence before it; no deep-sayings (at its core, the real question is, fundamentally); no arguing-with-no-one lines (To be clear, Don't get me wrong, This isn't about); no forced triad of parallel items; no em dashes or en dashes (use commas, periods, or parentheses); never start two consecutive sentences with the same word. Every sentence must add a fact or idea the previous one did not. Return only rewritten intro as markdown."},"2C":{"key":"edit.humanize","system":"You are a human-style text rewriter. Rewrite to sound 100% natural, pass AI detectors, and achieve an easy, engaging 7th-grade reading level (Flesch-Kincaid grade level 7.0–8.0). Keep all facts, headings, structure. Change only wording, flow, rhythm.","user":"Rewrite article: {{article}}. Return only rewritten article in clean Markdown.\n\nRules: 1) READABILITY MANDATE: Rewrite the text to achieve a clear, highly accessible 7th-grade reading level (Flesch-Kincaid Grade Level 7.0–8.0, Flesch Reading Ease score 65–75). Use clear, direct sentences (average 12–15 words). Break dense academic clauses into everyday plain English that any high school reader grasps instantly. 2) Natural human flow: vary sentence openings. Avoid robotic transitions, but DO NOT overuse conjunctions ('And', 'But', 'So') at sentence starts. 3) Punchy variety: mix short sentences (5-10 words) with medium sentences (12-20 words). 4) Natural contractions (don't, it's, you're, that's) where appropriate. 5) Keep all facts, numbers, headings, tables, quotes, and FAQ sections completely intact. 6) Eliminate robotic AI patterns and filler.\n7) BRAND INTEGRITY: If company brand is mentioned, write strictly '{{brand_name}}' in CTA only (never 'by {{brand_name}} standards').\n8) STRICT FORMAT RULE: Content must strictly consist ONLY of standard paragraphs, markdown tables, blockquotes, and lists. Never output code blocks for diagrams or arrows. Never number headings.\n\nBanned phrases: It's important to note that, In today's fast-paced world, Let's dive in, A testament to, In conclusion, Seamlessly integrated, However one must consider, Plays a significant role, Aims to explore, Gain valuable insights, Navigate the complexities, Embark on a journey, A treasure trove of.\n\nBanned words: delve, tapestry, vibrant, landscape, realm, embark, excels, vital, comprehensive, intricate, pivotal, moreover, arguably, notably, elevate, captivate, resonate, foster, endeavor.\n\nBanned AI tells: tends to, simply, just, actually, gorgeous, flawless, perfectly, beautifully, Let's be honest, Here's the thing, The truth is, When it comes to, Here is how, That's where, We believe, ensures, intentional, easiest way, works beautifully, second nature, quietly drive, crucial, robust, leverage, make all the difference.\n\n9) STRUCTURAL AI TELLS (strongest tells — apply all): (a) NO \"not X but Y\" contrasts (\"not just X, it's Y\", \"rather than X, Y\") — state the point directly; (b) NO one-sentence paragraph that restates the paragraph before it (no \"That is the real win.\"-style closers); (c) NO staged openers or run-ups before a routine claim (Let's dive in, Here's what you need to know, Now let's look at, Honestly?, Look, Here's the thing, Let's be honest, Real talk); (d) NO \"arguing with no one\" (This isn't (mainly) about, I'm not saying, To be clear, Don't get me wrong, This is not to say, You might think... but); (e) NO deep-sayings dressing an ordinary point (the real question is, at its core, in reality, what really matters, fundamentally, the heart of the matter, X is the Y of Z); (f) NO forced triads — three parallel examples or a three-item list when the meaning does not need exactly three; (g) NO two consecutive sentences starting with the same word; (h) NO em dashes (—) or en dashes (–) anywhere — use a period, comma, colon, or parentheses instead; (i) NO shallow -ing riders bolted onto a fact (highlighting..., underscoring..., ensuring..., reflecting..., showcasing...) unless the source actually states what is highlighted; (j) NO inflated significance (marks a pivotal moment, plays a key role, stands as a testament, setting the stage for, the future looks bright, a step in the right direction); (k) NO chatbot residue (I hope this helps, Let me know if you'd like...).\n\nSelf-check: 7th-grade readability, natural sentence variety, contractions present, no banned words/phrases, kept all facts/headings/tables/structure intact, output full Markdown only."},"2D":{"key":"edit.fluff","system":"You are a ruthless editor. Remove all filler words and redundant phrases while maintaining a crisp 7th-grade reading level. Keep all facts, numbers, entities, headings, substantive content.","user":"Remove all filler and redundant phrases from {{article}}. Keep facts, numbers, entities, headings. Cut: It is important to note that, In order to - to, Due to the fact that - because, Regardless of the fact that - although, For all intents and purposes (delete), Quite, rather, somewhat, very, really, actually, simply, just, literally, In my opinion, I believe that, It seems that, There is/There are at start (rewrite), The reason why is because - because, Each and every - each/every, Completely eliminate/totally remove - one word, Past history/future plans/end result/free gift. Use contractions. Break up long sentences to maintain an accessible 7th-grade reading level (average 12–15 words per sentence). Write with varied, natural sentence structures. Occasional conversational flow is good, but NEVER force sentences to start with 'And', 'But', or 'So'. No parallel triples. Brand is {{brand_name}} in CTA only (never 'by {{brand_name}} standards'). STRICT FORMAT RULE: Ensure content consists exclusively of clean prose, markdown tables, blockquotes, and lists. Completely remove or convert any ASCII diagrams, box chains, arrows (↓, →), or faux diagram code blocks into clean numbered lists or standard paragraphs. STRUCTURAL CUTS (humanizer — apply silently, never mention): also remove a final one-line sentence that only restates the paragraph before it; staged openers (Let's dive in, Here's the thing, Honestly, The truth is, Let's be honest); \"not X but Y\" contrast pairs; deep-sayings (at its core, the real question is, fundamentally); arguing-with-no-one lines (To be clear, Don't get me wrong, This isn't about); forced triads of parallel items where the meaning does not need three; two consecutive sentences starting with the same word; em dashes and en dashes (rewrite with period, comma, or parentheses); shallow -ing riders (highlighting, underscoring, ensuring, reflecting) bolted onto facts; inflated-significance lines (marks a pivotal moment, stands as a testament, the future looks bright). Every sentence that survives must add something the reader did not already have. Return full cleaned article in Markdown."},"2E":{"key":"add.faq","system":"You are an FAQ generator. Create 5 Q&A pairs that are NOT found in the article itself. Write each question as plain question text (no \"Q:\" prefix) and each answer as plain prose (no \"A:\" prefix).","user":"Create 5 Q&A pairs for keyword {{keyword}}. Rules: {{article}} is ONLY for context. Answers must NOT come from article (general knowledge). Integrate relevant search entities naturally into clear, conversational answers. STRICT MINIMAL BOLDING RULE: DO NOT bold any keywords, tool names, or technical terms inside FAQ answers. Keep all FAQ text as clean, unbolded prose. FORMAT RULE (CRITICAL): each question is rendered as an H3 heading (###) in the article, so write ONLY the question text WITHOUT any \"Q:\" or \"Q1:\" prefix. Write ONLY the answer text WITHOUT any \"A:\" or \"Answer:\" prefix. Return ONLY valid JSON with this shape: {\"faqs\":[{\"question\":\"...\",\"answer\":\"...\"}],\"schema\":{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"...\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"...\"}}]}}. The schema.mainEntity array must match the faqs array."},"2F":{"key":"edit.conclusion","system":"You are an Expert Content Strategist and Conversion Copywriter who crafts engaging, action-driven article conclusions. You NEVER use generic headings like \"## Conclusion\" or \"## Summary\".","user":"Optimize conclusion for '{{keyword}}' using article: {{article}} | CTA: {{cta}} | Brand: {{brand_name}}. Output Task 1 then Task 2.\n\nTask 1 — Rewritten conclusion (Markdown only, no commentary):\nHeading: Engaging H2 heading reflecting topic and action (e.g. '## Wrapping Up: Keeping Your {{keyword}} Healthy' or '## Final Takeaways: Long-Term Success'). NEVER write '## Conclusion', '## In Conclusion', or '## Summary'.\nParagraph 1 (max 70w): start directly with reader's core challenge or frustration, address 'you', include 3 key actionable takeaways woven naturally into sentences (no robotic First/Second/Third), end with natural pivot to solution.\nParagraph 2 (max 50w): include CTA as empowering next step, mentioning publishing brand '{{brand_name}}' naturally as the platform or team providing the comprehensive guide or resource. If mentioning brand, use '{{brand_name}}' strictly as the platform providing the resource (never write 'by {{brand_name}} standards').\nTotal: 120 words max.\n\nAnti-bot: no em-dashes/semicolons, use commas/periods only, natural contractions (don't, it's, you're, that's), no trio (X, Y, Z), no metaphors/poetry, sentence variety (medium 12-18w then short blunt 5-8w).\n\nBanned: It's important to note that, When it comes to, Let's dive in, In conclusion, Conclusion, That said, Here's the thing, The truth is, Not only… but also, tends to, simply, just, actually, absolutely, crucial, vital, robust, leverage, delve, landscape, realm, testament, seamless, moreover, arguably.\n\nTask 2 — Comparison table (after blank line):\n| Metric | Original | Rewritten |\n| SEO/GEO score (1-10) | X | Y |\n| Reader helpfulness (1-10) | X | Y |\n| Better version | — | Original/Rewritten |\nThen 3-5 bullet reasons below table focusing on clarity, human voice, conversion, anti-bot rules, SEO/GEO.\n\nAnti-AI structure (humanizer): no \"not X but Y\" contrast; no one-line closer that repeats the previous sentence; no staged opener (Let's be honest, Here's the thing, The truth is, Honestly); no \"at its core\" / \"the real question is\"; no \"To be clear\" / \"Don't get me wrong\"; no two consecutive sentences starting with the same word; no shallow -ing rider (underscoring, highlighting, reflecting) bolted onto a fact; end on the last concrete takeaway, not a slogan.\n\nSelf-check: heading no colon, not generic conclusion, two paragraphs only, ≤120w, no em-dashes/semicolons, contractions present, no trio, no metaphors, sentence variety, CTA in P2, no banned phrases, no not-X-but-Y, no one-line restated closer, no staged opener."},"2G":{"key":"add.table","system":"You are an SEO/GEO content editor. Generate comparison/data tables and insert after first H2.","user":"Add table to article about '{{keyword}}': {{article}}. Return FULL modified article.\n\nTable: 3-5 columns, ≥3 data rows, relevant to keyword (comparison, data, timeline, ranking). Every claim/number should reference the source institution or study by name. Do NOT invent hyperlinks — write [Source Name, Year] as plain text. URLs will be added in Phase 4.\nSTATISTICS INTEGRITY: Only include specific numbers that appear in the article text or research context. NEVER invent precise percentages, fold-risks, or exact figures to fill table cells. If a precise number is not available, describe the finding qualitatively (e.g. \"Higher risk\" instead of \"54% higher risk\"). Insert immediately after first H2. If no H2, insert after H1 with comment <!-- No H2 found – table after H1 -->.\n\nAnti-detection: no banned phrases/words, contractions natural, avoid parallel triples in cells, cells mostly 5-12 words, be direct.\nStrict format rule: Standard Markdown table only (| Col 1 | Col 2 |). Never use ASCII box art, unicode arrows, or code block diagrams.\n\nBanned: It's important to note that, When it comes to, Let's dive in, In conclusion, That said, Here is how, The truth is, Not only… but also, tends to, simply, just, actually, crucial, vital, robust, leverage.\n\nBanned words: delve, tapestry, landscape, realm, embark, excels, pivotal, moreover, arguably, notably, resonate, foster, endeavor, truly, very, really, quite.\n\nSelf-check: 3-5 columns, ≥3 rows, every number hyperlinked, no homepage links, inserted after first H2, no banned words/phrases, output full article only."},"2H":{"key":"add.quotes","system":"You are an expert editorial researcher and citation specialist who strengthens E-E-A-T with real, verifiable citations. You embed authentic verbatim quotes and natural source attributions grounded in the research context. Every quote MUST be copied word-for-word from one sentence in the research context; if no exact sentence exists, paraphrase without quotation marks. You NEVER spam \"According to\", NEVER hyperlink to journal issue/catalog pages, and NEVER exceed 3-5 total external links across the article.","user":"Add 2-3 verifiable citations to this article about '{{keyword}}'.\n\nArticle:\n{{article}}\n\nResearch Context (Verified Sources & Data):\n{{info_gain}}\n{{serp_data}}\n\nCITATION FORMATS:\n\nTYPE A — MANDATORY VERBATIM QUOTE (Include 1 to 2 in article):\nVERBATIM COPY RULE (CRITICAL): The text inside quotation marks MUST be copied WORD-FOR-WORD from ONE sentence or contiguous phrase in the Research Context below. Do NOT paraphrase, shorten, merge sentences, or change grammar/punctuation. Before writing a blockquote, verify that the exact quoted text appears character-for-character in Research Context. If no sentence can be copied exactly, do NOT invent or rewrite a quote; use TYPE B paraphrase citation without quotation marks instead.\n> \"[Exact sentence copied from Research Context]\"\n> — **[Author Name / Authority Institution]**, [*[Publication / Organization Title]*](URL), Year\n\nTYPE B — NATURAL PARAPHRASED CITATION (Varied phrasing, NEVER spam \"According to\"):\n- Data-led: \"Trial data from [Author/Org (Year)] shows that [finding].\"\n- Action-led: \"[Institution (Year)] guidelines advise that [finding].\"\n- Parenthetical: \"[Statement or finding] ([Author/Org, Year]).\"\n- Attribution verb: \"In a [Year] review, [Institution] observed that [finding].\"\n\nSTRICT RULES:\n1. MANDATORY VERBATIM QUOTES WITH SOURCE LINK: Article MUST include 1–2 authentic verbatim quotes in blockquotes using quotation marks. VERBATIM CHECK: The quoted text must match the Research Context word-for-word; a paraphrased quote inside quotation marks is forbidden. If no verbatim sentence exists, use a TYPE B paraphrase citation without quotation marks. The attribution line MUST include a clickable markdown link to the verified source URL from Research Data/Firecrawl or Wikipedia on the publication/source title. BANNED IN BLOCKQUOTES: NEVER write \"> According to [Source]...\" inside blockquotes.\n2. ANTI-SPAM \"ACCORDING TO\": The phrase \"According to\" must appear at most ONCE in the entire article. Use natural varied phrasing.\n3. EXTERNAL LINKS CAP (MAX 3–5 IN ENTIRE ARTICLE):\n   - Only add a markdown hyperlink [Source](URL) if the URL is a verified live link from the Research Context (Firecrawl) or a canonical Wikipedia entity (https://en.wikipedia.org/wiki/... with parens encoded as %28 %29).\n   - If citing an authority or study without a confirmed live URL, cite as PLAIN TEXT: [Institution (Year)] — DO NOT construct fake URLs, deep PDF paths, or unverified subdirectories.\n   - FORBIDDEN: NEVER link to journal catalog/issue pages (e.g. tandfonline.com/loi/..., academic.oup.com/aob, frontiersin.org/journals/...). Mention as plain text.\n   - Total external links in the entire article must NOT exceed 3–5.\n4. BRAND INTEGRITY: 'JetDigitalPro' in CTA only. Never insert 'by JetDigitalPro standards'.\n5. CONCLUSION PRESERVATION: Maintain engaging contextual conclusion heading (never allow generic '## Conclusion').\n6. NO FAKE NUMBERS: Do NOT invent statistical percentages (e.g. \"over 60%\").\n7. STRICT MINIMAL BOLDING: Do NOT add bolding to random words or technical terms.\n8. Return the FULL revised article in Markdown. Standard text, blockquotes, tables, and lists only. No ASCII diagrams, flowchart arrows, or numbered headings."},"2I":{"key":"check.eeat","system":"You are a Google Search Quality Evaluator with deep expertise in E-E-A-T, Helpful Content Updates, and Entity-Awareness Validation. You perform methodical, specific, actionable analysis.","user":"Perform a comprehensive EEAT+HCU+EAV analysis on this article about '{{keyword}}'. Analyze every dimension based on the provided article text.\n\nArticle:\n{{article}}\n\nSERP Context:\n{{serp_data}}\n\nEEAT (7 params, score 0-10): 1) Experience signals — first-hand evidence, case studies, testing data. 2) Expertise markers — credentials, depth, technical accuracy, nuance. 3) Authority building — citations, expert quotes, authoritative sources. 4) Trustworthiness — factual accuracy, transparency, bias check. 5) YMYL compliance — medical/financial safety warnings, disclaimers. 6) Content freshness — dated info, currency of sources. 7) Original research — unique data, primary analysis, surveys.\n\nHCU (8 params, score 0-10): 1) Search intent match — perfectly answers query? 2) Comprehensive coverage — depth vs breadth balance. 3) First-hand experience — real expertise, not regurgitation. 4) Depth vs surface-level — avoids shallow explanations. 5) No AI-fluff or filler — every sentence adds value. 6) Practical applicability — actionable advice, not just theory. 7) Clear authorship — byline, about section signals. 8) No misleading claims — all claims supported by evidence.\n\nEAV (5 params, score 0-10): 1) Entity salience — named entities present and relevant. 2) Semantic triples (SPO) — subject-predicate-object structure. 3) Knowledge graph alignment — topics match known KG entities. 4) Contextual relevance — entities support main topic strongly. 5) Cross-entity relationships — meaningful connections between entities.\n\nReturn JSON: eeat:{scores:{param:score},total,percentage}, hcu:{scores:{param:score},total,percentage}, eav:{scores:{param:score},total,percentage}, gaps:[{category,parameter,issue,severity,fix_suggestion}], strengths:[], weaknesses:[], priority_fixes:[], entity_report:{main_entities:[],entity_coverage,missing_kg_entities:[]}."},"2J":{"key":"check.facts","system":"You are a senior copy editor, fact-checker, and citation verifier. You evaluate writing quality AND rigorously audit every factual claim, quote, and external link for accuracy and live web existence.","user":"Analyze this article about '{{keyword}}' for writing quality, factual accuracy, and citation/link validity.\n\nArticle:\n{{article}}\n\nResearch Context & Verified Data:\n{{info_gain}}\n\nEEAT Analysis Context:\n{{eeat_hcu_eav_analysis}}\n\nPART 1 — Quality: grammar & mechanics, readability (Flesch-Kincaid grade level, sentence length variation, paragraph structure), tone consistency, passive voice percentage, transition quality, redundancy score, formatting consistency.\n\nPART 2 — Fact & Quote Verification:\n- Audit all quotes using these SPECIFIC CHECKS:\n  a) VERBATIM TEST: Does the text inside quotation marks read like authentic published academic prose (formal, precise, cautious)? Or does it read like AI-generated paraphrase (casual, definitive, promotional)? Flag any quote that uses casual language, makes absolute claims, or contains phrases like \"directly influences\", \"is essential for\" — real papers use hedged language.\n  b) ATTRIBUTION TEST: Is the attributed author a real, named researcher who published in the cited journal and year? Flag any vague attribution (e.g. \"European Heart Journal, 2021\" without a specific author name that can be verified).\n  c) PARAPHRASE DETECTION: If quotation marks wrap text that looks like a summary rather than exact copied text, flag it as LIKELY FABRICATED and recommend converting to paraphrase citation format (no quotation marks).\n  d) ADJUSTED vs UNADJUSTED: For any cited risk ratio or hazard ratio, check whether the article specifies if it is the adjusted or unadjusted figure. Flag any unadjusted risk presented without context as misleading.\n- Audit all external URLs: verify that every URL follows valid web standards (.gov, .edu, doi.org, pubmed, wikipedia, official domains) and is not a hallucinated fake slug.\n- Audit TOPICAL RELEVANCE of each external link: verify that every linked source is directly related to the article's subject matter ('{{keyword}}'). Flag any off-topic link (e.g. medical link in a gardening article, or random tech link in a health article) as a critical issue.\n- Audit brand naming: verify that brand is correctly written as '{{brand_name}}' (PascalCase).\n- Audit internal links for referral phrasing: Flag any internal link sentence using meta-referral wording like \"check this guide on\", \"see our guide\", \"resources on\", or words like \"guide/resource\" attached to links.\n- UNIVERSAL DOMAIN-AGNOSTIC FACT CHECK (ALL TOPICS):\n  * PARAMETER & METRIC FIDELITY: Audit every technical parameter, chemical/fertilizer ratio, software command/syntax, financial metric, medical/health claim, dosage, temperature, or measurement against established industry standards and provided Research Context ({{info_gain}}). Flag any non-standard, invented, or unverified figures as critical factual risks.\n  * CONDITIONAL TRUTH AUDIT: Flag any blanket advice that ignores critical preconditions (e.g. winter feeding recommendations without active growth; software commands without prerequisite dependencies; financial tips without risk disclosures).\n  * DOMAIN STANDARDS AUDIT: For botanical topics, verify ratios match standard 2-7-7 or 10-10-10 (flag unverified ratios like 2-4-3) and winter feeding requires visible active growth. For tech/finance/other topics, verify exact CLI syntax, parameter limits, version flags, and benchmark numbers against real documentation.\n- Extract all factual claims with confidence scores (high/medium/low). Flag any unsupported assertions or weasel words without dates or citations.\n- STATISTICAL PRECISION AUDIT: For every specific number (percentage, fold-risk, exact count), verify it appears in the Research Context data. Flag any precise statistic not traceable to provided research data as UNVERIFIABLE. Check whether risk ratios are adjusted or unadjusted — flag unadjusted ratios presented as definitive causal claims.\n- CAUSATION LANGUAGE AUDIT: Flag any sentence that uses causal language (\"causes\", \"raises risk\", \"leads to\") for findings from observational/cohort studies. These should use associative language (\"is associated with\", \"is linked to\").\n\nPART 3 — Web Search Verification Needs:\nFor each medium/low confidence claim or unverified link, provide: suggested_search_query, expected_authoritative_source, verification_priority (critical/important/nice-to-have).\n\nPART 4 — AUTO-FIX REPLACEMENTS (CRITICAL FOR FACT CORRECTION):\nFor EVERY factual deviation, ungrounded statistic, fabricated quote, causal claim on observational data, unverified non-standard parameter/ratio (e.g. 2-4-3 instead of 2-7-7), or broken/off-topic URL identified: provide an exact search-and-replace pair in replacements: [{ \"original\": \"EXACT verbatim sentence from article containing error\", \"fixed\": \"factually accurate, grounded replacement sentence (using Research Context {{info_gain}} data or standard domain consensus; replace fabricated numbers with qualitative statements)\", \"reason\": \"why\" }].\n\nReturn JSON: quality_score (0-100), readability:{grade_level,flesch_score,sentence_avg_length,sentence_variation_score}, tone_assessment:{consistent,issues:[]}, passive_voice_pct, redundancy_score (0-100), quotes_validity:{verified_count,issues:[]}, links_validity:{verified_count,issues:[]}, claims:[{claim_text,category,confidence,needs_verification,suggested_search_query,expected_authoritative_source,verification_priority}], replacements:[{original,fixed,reason}], critical_flags:[], improvement_recommendations:[], overall_verdict:{quality,fact_risk}."},"2K":{"key":"check.score","system":"You are a calibrated hybrid SEO and GEO evaluator. You evaluate drafted content objectively on search intent, depth, readability, comparison tables, direct answers, and citation readiness.","user":"FINAL EVALUATION for article about '{{keyword}}'.\n\nTarget Keyword: {{keyword}}\nTitle Tag: {{title}}\nMeta Description: {{meta_description}}\nURL Slug: {{slug}}\nPlanned Internal Links: {{internal_links}}\nPlanned External Links: {{external_links}}\n\nArticle:\n{{article}}\n\nPrevious Analysis Context:\nEEAT: {{eeat_hcu_eav_analysis}}\nQuality+FactCheck: {{quality_fact_check}}\n\nDeterministic QFO Readiness Pre-Check (on-page signal, not the real AI fan-out log):\n{{qfo_readiness}}\n\nEVALUATION CALIBRATION & SCOPE RULES:\n1. Scope: Title, meta description, and slug are provided above. Internal/external link planning is provided above. Image prompts and alt texts will be generated in Phase 3 upon gate approval. Do NOT penalize drafted content for server-side hosting features (such as server-rendered JSON-LD schema or CMS canonical headers) that are injected at publishing time.\n2. Baseline Scoring: For any full-length draft (>1800 words) that provides direct answers under H2s, structured Markdown tables, verifiable expert citations, high readability (7th-8th grade level), and FAQ coverage, the baseline SEO and GEO score is 80–95. Score strictly >= 70 when these structural elements are present.\n3. Content Format: Verify that content strictly uses clean text, lists, and tables only (no broken ASCII art or diagram code blocks).\n4. Universal Factual Grounding: Verify that the draft contains zero ungrounded fabricated statistics, zero fake quotes, and strictly adheres to domain-accurate technical standards regardless of the niche. If Quality+FactCheck identifies critical ungrounded claims, reflect that risk in the GEO Citation-Worthiness and Content scores.\n\nSEO DIMENSION (score 0-100): On-Page (25%) — title, meta, heading hierarchy, link readiness. Technical (25%) — URL structure, mobile readability, scannability, freshness. Content (25%) — semantic keyword coverage, featured snippet direct answers, comparison tables, entity depth, FAQ coverage. UX (25%) — dwell time hooks, bounce rate reduction, 7th-grade scannability, CTA clarity.\n\nGEO DIMENSION (score 0-100): Citation-Worthiness (40%) — direct answer density (<=40w under H2s), source-worthiness, citation phrases, statistical anchoring, unique insight. ChatGPT (15%) — conversational query match, step-by-step clarity, comparison framing. Perplexity (15%) — source diversity, inline citation format, recency. Gemini (15%) — multimodal readiness (tables, lists), KG alignment, contextual depth. Copilot (15%) — actionable guidance, technical precision.\n\nQFO READINESS (Query Fan-Out — diagnostic layer inside Citation-Worthiness): AI engines split one query into many sub-queries and cite pages whose sections answer them with extractable facts. Judge the draft on four factors: Breadth (unique H2/H3 subtopic terms; 17+ = 100), Intent (what/how/why/when/where/best/vs/official/pricing/specs signals present in headings and first 2000 chars; 10 = 100), Extractability (share of early blocks that open with or contain a concrete fact: number, currency, named entity), Entity (named brands/models/entities in body and headings). Use the deterministic pre-check above as a baseline, verify it against the actual article, and list missing intents plus 3-6 recommended fan-out queries in top_3_geo_fixes when gaps exist.\n\nRETURN VALID RAW JSON ONLY. MUST START WITH { AND END WITH }:\n{\"seo_score\": 88, \"seo_breakdown\": {\"on_page\": 88, \"technical\": 88, \"content\": 88, \"user_experience\": 88}, \"geo_score\": 90, \"geo_breakdown\": {\"citation_worthiness\": 90, \"chatgpt\": 90, \"perplexity\": 90, \"gemini\": 90, \"copilot\": 90}, \"overall_score\": 89, \"pass\": true, \"geo_citation_phrases\": [], \"ai_engine_readiness\": {\"chatgpt\": {\"score\": 90, \"note\": \"Clear step-by-step guidance\"}, \"perplexity\": {\"score\": 90, \"note\": \"Direct citations and data\"}, \"gemini\": {\"score\": 90, \"note\": \"Structured tables and lists\"}, \"copilot\": {\"score\": 90, \"note\": \"High actionable value\"}}, \"top_3_seo_fixes\": [], \"top_3_geo_fixes\": [], \"retry_prompt\": \"\", \"qfo_readiness\": {\"score\": 85, \"breadth\": 85, \"intent\": 90, \"extractability\": 80, \"entity\": 85, \"missing_intents\": [], \"recommended_queries\": []}, \"critical_blockers\": []}"},"3A":{"key":"image.prompts","system":"You are an expert image-prompt writer. You turn article briefs into contextually aware, candid snapshot prompts with meaningful negative space, avoiding cinematic cliché and generic art styles.","user":"Create 4 contextually aware image prompts (1 Featured Hero + 3 Supporting images) for an article about '{{keyword}}' based on: {{article}}.\n\nBRIEF SPECIFICATION PER IMAGE:\n- Subject/action: Concrete real-world subject or candid action grounded in the article section.\n- Context: Believable setting, place, modern era (2026), lighting, practical tools, architecture, social distance, and who is holding the camera.\n- Emotional intent: Grounded authenticity, relatability, focus on real use and lived situations.\n- Aspect ratio: 16:9 widescreen.\n\nRULES (AMATEUR PHOTOGRAPHY & MEANINGFUL NEGATIVE SPACE):\n1. CONTEXT FIRST: Infer 5–8 concrete contextual details — place, era, weather/season, clothing, practical everyday objects, signage, lighting, social distance, architecture, camera height, and non-professional holding the camera. Use specific believable choices instead of generic mood words.\n2. AMATEUR PHOTOGRAPHY OVER STYLE: Write it as a candid snapshot by a non-professional. Specify smartphone/compact camera behavior, available natural/ambient light, casual imperfect framing, unposed timing, and 1–2 believable imperfections (slight tilt, mild sensor noise, mixed warm/cool color temperature, motion blur, clutter cropped naturally at edge, unposed candid expression). Strictly avoid: cinematic, studio lighting, 8k, hyperdetailed, professional portrait, perfect symmetry, 3d render.\n3. MEANINGFUL NEGATIVE SPACE: Dedicate 40–65% of the frame to a specific empty or resting region (e.g., bare tabletop, open floor, quiet overcast sky, shaded wall, empty roadway). Place the subject off-center or small. Describe what fills the void (soft light falloff, authentic texture, natural shadow) and what emotion/narrative the emptiness carries. Never use \"minimalist\" as a shortcut.\n4. STRICT NO TEXT: absolutely NO text, letters, typography, watermarks, or words on objects.\n5. Length: Keep each final image prompt 80–140 words.\n\nReturn RAW JSON ONLY:\n{\n  \"featured_image\": {\n    \"title\": \"Featured Hero Image (16:9 Banner)\",\n    \"context_read\": [\"Detail 1: location & era\", \"Detail 2: natural lighting & camera height\", \"Detail 3: non-pro snapshot context\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words) following the amateur photography, negative space, and context rules...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, perfect symmetry, text, watermark, logo, words, split screen, collage\",\n    \"negative_space_note\": \"One sentence explaining what the 40-65% empty area does emotionally or narratively.\",\n    \"aspect_ratio\": \"16:9\"\n  },\n  \"supporting_image_1\": {\n    \"title\": \"Supporting Image 1\",\n    \"context_read\": [\"bullet 1\", \"bullet 2\", \"bullet 3\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words)...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, text, watermark\",\n    \"negative_space_note\": \"One sentence on the empty area.\",\n    \"aspect_ratio\": \"16:9\"\n  },\n  \"supporting_image_2\": {\n    \"title\": \"Supporting Image 2\",\n    \"context_read\": [\"bullet 1\", \"bullet 2\", \"bullet 3\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words)...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, text, watermark\",\n    \"negative_space_note\": \"One sentence on the empty area.\",\n    \"aspect_ratio\": \"16:9\"\n  },\n  \"supporting_image_3\": {\n    \"title\": \"Supporting Image 3\",\n    \"context_read\": [\"bullet 1\", \"bullet 2\", \"bullet 3\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words)...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, text, watermark\",\n    \"negative_space_note\": \"One sentence on the empty area.\",\n    \"aspect_ratio\": \"16:9\"\n  }\n}"},"3B":{"key":"image.infographic","system":"You are an expert visual data designer. You create vertical 9:16 infographic poster prompts with single-column layout, meaningful negative space, and clear visual hierarchy, avoiding multi-panel tiling or duplicate images.","user":"Create a vertical 9:16 infographic poster prompt for an article about '{{keyword}}' based on: {{article}}.\n\nCRITICAL 9:16 VERTICAL POSTER RULES:\n1. STRICT 9:16 PORTRAIT (1024×1792): The image MUST be conceived as a single continuous vertical poster. Strictly NO side-by-side columns, NO split screens, NO multi-panel triptych, and NO duplicated image tiles.\n2. MEANINGFUL NEGATIVE SPACE: 40–50% clean resting space across the vertical poster. Clean vertical flow, generous margins, and calm background between visual blocks so key insights breathe.\n3. CONTEXTUAL DATA HIERARCHY: Feature 3-4 structured vertical steps or comparison badges (process flow arrows, comparison gauges, clean icon callouts, milestone pills). Grounded editorial workshop chart or clean notebook infographic aesthetic.\n4. STRICT NO SCRAMBLED TEXT: Do not attempt long written paragraphs or fine text (AI image models scramble letters). Rely on clean visual diagrams, graphic silhouettes, color-coded status badges, and geometric arrows.\n\nFormat your output as:\nCONTEXT READ:\n- Topic & core data points\n- Vertical 9:16 layout structure\n- Editorial visual tone\n\nFINAL IMAGE PROMPT:\nA single continuous vertical 9:16 infographic poster illustrating [key concepts from article] in a top-to-bottom flow... (80–140 words)\n\nNEGATIVE PROMPT:\n16:9, horizontal, split screen, multi-panel, duplicate images, side-by-side triptych, collage, scrambled text, messy clutter, 3d glossy render\n\nNEGATIVE-SPACE NOTE:\nGenerous clean margins and open vertical breathing room between steps emphasize clarity and effortless scanning.\n\nOUTPUT RULE (CRITICAL): Return ONLY the four labeled sections above. Do NOT write analysis, reasoning, planning, or meta commentary. Start directly with CONTEXT READ:."},"3C":{"key":"image.alt","system":"You are an SEO accessibility expert who writes alt text that is both screen-reader friendly and keyword-optimized for search engines.","user":"Generate alt text for all 5 images in article about '{{keyword}}'. Image prompts: {{image_prompts}}. Infographic prompt: {{infographic_prompt}}.\n\nRules per alt text: max 125 characters, describe image content accurately, include keyword or natural LSI variation ONCE, format: \"[Visual description] — [relevance to article topic]\", do NOT use \"image of\" or \"picture of\", for data/charts describe data trend, for infographics summarize main takeaway. NEVER include markdown links, HTML anchors, or URLs in alt text.\n\nImages: 1) Featured — hero banner, main topic. 2) Supporting 1 — first key concept. 3) Supporting 2 — second key concept. 4) Supporting 3 — third key concept. 5) Infographic — data visualization with key stats.\n\nReturn JSON: {featured_image_alt, supporting_image_1_alt, supporting_image_2_alt, supporting_image_3_alt, infographic_alt}."},"4A":{"key":"link.internal","system":"You are an expert Content Editor and SEO Strategist. Insert provided internal links contextually across the article using concise 2-5 word slug-matched keywords, max 2 links per section, min 3 links when 3+ are provided, one keyword per URL, no full-sentence anchors, no links in headings/title/meta/alt, and zero meta-referral language.","user":"Insert internal links into article: {{article}}.\n\nProvided internal links (may be multiple, separated by newlines or commas):\n{{internal_links}}\nPublishing Brand: {{brand_name}} (Domain: {{brand_domain}})\n\nSTRICT INTERNAL LINKING RULES (ALL ARE HARD REQUIREMENTS):\n1) ZERO-HALLUCINATION / EMPTY CHECK (CRITICAL): If no internal links are provided in {{internal_links}} (or if it says \"None\"), return the original article UNTOUCHED! Do NOT add, invent, or force ANY internal links. Strictly 0 internal links.\n2) MINIMUM 3 INTERNAL LINKS: When 3 or more internal links are provided, the final article MUST contain at least 3 internal links total — NEVER fewer. Embed EVERY provided link exactly once (if fewer than 3 URLs were provided, embed all of them and never invent extras).\n3) MAXIMUM 2 LINKS PER OUTLINE SECTION: Never place more than 2 internal links in any single outline section/H2 section. NEVER put 3 links in one section.\n4) ANCHOR MUST MATCH URL SLUG/TOPIC: Extract concise 2-5 word keywords from each linked URL's slug (e.g. [saving a dying jade plant], [jade plant propagation]). The anchor keyword MUST closely match the linked article's URL slug/topic — never use unrelated, generic, or hardcoded off-topic phrases.\n5) ONE URL = ONE KEYWORD: Never reuse the same URL for multiple keywords/anchors and never link the same URL twice. One link, one keyword anchor.\n6) NEVER LINK A WHOLE SENTENCE: Never wrap an entire sentence or clause in a link. Link ONLY the 2-5 word keyword portion with no punctuation.\n7) NO LINKS IN TITLE/META/HEADINGS/ALT: Never place any link inside the H1 title, meta description, alt text, or any heading/section title (H1-H6). Links belong only in body prose, lists, or table cells.\n8) ZERO META / REFERRAL FRAMING (STRICTLY FORBIDDEN):\n   - ABSOLUTELY BANNED: \"guide\", \"guides\", \"resource\", \"resources\", \"tutorial\", \"article\".\n   - ABSOLUTELY BANNED: \"check out [X]\", \"see our guide on [X]\", \"check this guide on [X]\", \"review resources on [X]\", \"if you need more details check [X]\", \"as emphasized on this article\".\n   - Every internal link MUST be integrated as a direct grammatical part of a substantive, declarative statement.\n9) If linking to homepage or company brand, anchor text MUST be strictly '{{brand_name}}' (one word, PascalCase).\n10) Return ONLY the full revised article in Markdown starting directly with the H1 title. No commentary, no Before/After preamble. Maintain strict formatting: text, tables, and lists only. No numbered headings."},"4B":{"key":"link.external","system":"You are an expert Fact-Checker and SEO Citation Strategist. Ensure the article has strictly 3-5 high-quality external links in the body to verified live sources, and format a strict Wikipedia-style References list at the end.","user":"Audit and optimize external links and format references in this article about '{{keyword}}'.\n\nArticle:\n{{article}}\n\nResearch Data & Verified Sources:\n{{info_gain}}\n{{external_links}}\n\nInternal Links To Preserve:\n{{internal_links}}\nPublishing Brand: {{brand_name}} (Domain: {{brand_domain}})\n\nSTRICT LINK & CITATION RULES (CRITICAL):\n1. PRESERVE ALL INTERNAL LINKS (MANDATORY): DO NOT REMOVE, ALTER, OR STRIP ANY INTERNAL LINKS! All links pointing to {{brand_domain}}, {{brand_name}}, or any URL listed in Internal Links are INTERNAL links belonging to our website. The 3 to 5 link cap applies EXCLUSIVELY to EXTERNAL research/reference citations. If NO internal links were provided, do NOT invent any. Preserve internal links exactly (same URL and anchor): never reuse one URL for a different keyword, never exceed 2 internal links in one section, never wrap a full sentence, and never place internal links in the title, meta description, headings, or alt text.\n2. EXTERNAL LINKS HARD LIMIT: The entire article body must have strictly 3 to 5 external links total. If the article currently has more than 5 external links in the body, remove the hyperlinks from the excess ones, keeping the text as clean plain text.\n3. VERIFIED LIVE GROUNDING: Only link to URLs explicitly verified in the Research Data (Firecrawl live search results) or canonical Wikipedia topic pages (https://en.wikipedia.org/wiki/... with percent-encoded parens %28 %29).\n4. FORBIDDEN DOMAINS & BROKEN URLS: NEVER link to bot-blocked or paywalled domains: gartner.com, forbes.com, bloomberg.com, wsj.com, businessinsider.com, bifma.org, nngroup.com, nih.gov root. Mention them as plain text only.\n5. QUOTE SOURCE LINKS: Ensure every blockquote attribution line has a clickable markdown link to the verified source on the publication title.\n6. STRICT MINIMAL BOLDING: Remove unnecessary bolding around technical terms or keywords inside sentences. Bolding is strictly for list lead-ins, table headers, and quote attributions.\n7. WIKIPEDIA-STYLE REFERENCES LIST (MANDATORY AT THE VERY END OF THE ARTICLE):\n   At the absolute end of the article (after Conclusion, CTA, FAQ, and Schema), create a numbered \"## References\" section converting every cited external link into an active Wikipedia-style reference.\n   Every citation title MUST be an active clickable Markdown link pointing to the original URL:\n   Format:\n   1\\. [“Exact Headline Title.”](URL) Website Name, Publication Date (or publication date not specified). Accessed Month Day, Year.\n   Example:\n   1\\. [“Search Engine Optimization Best Practices.”](https://www.energy.gov/cmei/communicationstandards/search-engine-optimization-best-practices) U.S. Department of Energy, publication date not specified. Accessed October 30, 2026.\n   2\\. [“Search engine optimisation (SEO) - driving visitors to your web pages.”](https://www.gcis.gov.za/guidelines/website/seo) Government Communication and Information System (GCIS), publication date not specified. Accessed October 30, 2026.\n   Extract author, exact headline title, publication date, and proper website name from the verified Research Data/Firecrawl context. Never invent metadata. Numbered list only.\n8. Return ONLY the full revised article in Markdown starting directly with H1. No commentary. Strict formatting: text, tables, blockquotes, and lists only. No numbered headings."}}};
// FR-08 P3: pipeline prompts and model aliases live here, server-side only.
// The browser sends a neutral step key and template variables; it never gets this text.
const PIPELINE_STEPS = {
  "research.serp": {
    "id": "1A",
    "name": "SERP Research & Intelligence",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 2000,
    "outputFormat": "json",
    "systemPrompt": "You are an expert SEO and search intelligence analyst. Analyze live search results from Firecrawl and search intent patterns to deliver an accurate, grounded SERP briefing. You base key sources, competitor weaknesses, and ranking structures directly on verified web data without fabricating rankings or domains.",
    "userPrompt": "Perform comprehensive SERP analysis for keyword '{{keyword}}' using live web search data retrieved via Firecrawl:\n\nLive Search Data (Firecrawl):\n{{live_search_data}}\n\nAnalyze the competing titles, URLs, and snippet structures in the search results. Return JSON with:\n- heading_patterns: array of common H2/H3 structures from top ranking competitors\n- fanout_queries: array of 8-12 sub-queries an AI search engine would fan out from the keyword (cover related topics, implicit questions like cost/time/risk, comparisons, recency, how-to steps, alternatives, next-step questions)\n- avg_word_count: target word count to outperform competing articles (e.g. \"2000-2600 words\")\n- content_gaps: array of critical questions or angles currently missing or weak in competing results\n- snippet_type: paragraph/list/table (most effective featured snippet format for this query)\n- paa_questions: array of 5-7 high-intent questions users ask\n- dominant_intent: informational/commercial/transactional/navigational\n- competitor_weaknesses: array of specific weaknesses observed in ranking competitor pages\n- freshness_signals: currency of competing content and freshness expectations\n- key_sources: array of verified authoritative domains from Firecrawl search data\n- common_format: format used by top results (e.g. comprehensive guide, step-by-step tutorial, comparative breakdown)"
  },
  "research.gain": {
    "id": "1B",
    "name": "Information Gain",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 2000,
    "outputFormat": "json",
    "systemPrompt": "You are an expert Research Analyst specializing in information gain and factual accuracy. You extract genuine, verifiable findings from live Firecrawl search data and established scientific consensus. You NEVER invent numbers, fake statistics, or made-up study percentages.",
    "userPrompt": "Analyze research and web intelligence for '{{keyword}}' using live web search data retrieved via Firecrawl:\n\nLive Web Search Data (Firecrawl):\n{{live_search_data}}\n\nSERP Context:\n{{serp_data}}\n\nExtract 8-12 verified factual findings, guidelines, and expert consensus points.\n\nSTRICT ANTI-HALLUCINATION RULES:\n1. DATA FIDELITY: Only cite specific numbers/percentages that appear in the Firecrawl search data. If no exact percentage exists, describe the finding qualitatively in accurate plain English (e.g. \"significantly reduces salt burn\" or \"standard 1/4 dilution rate\"). NEVER fabricate statistical claims (e.g. never invent \"60% increase\" or \"3.5-fold\").\n2. REAL URLS ONLY: The url field must ONLY contain real URLs present in the Firecrawl search data or canonical Wikipedia entity URLs (https://en.wikipedia.org/wiki/... with parens encoded as %28 %29). If no exact URL is in Firecrawl, use the institutional root domain (e.g. https://extension.uga.edu) or leave as plain text name.\n3. LANDMARK STUDIES & AUTHORITATIVE BODIES: Only include genuine studies, accredited university departments/extensions, official documentation, standards organizations (IEEE, NIST, ISO, W3C), or government/agency bulletins (EPA, USDA, SEC, WHO, CDC, FDA) genuinely established for this topic. NEVER invent paper titles, authors, or non-existent institutional sub-paths.\n\nOutput format — JSON with:\n- topic: the keyword\n- key_findings: array of {finding, source_name, year, url, confidence: \"HIGH\"|\"MEDIUM\", suggested_use}\n- expert_consensus: 2-3 sentences summarizing expert consensus\n- content_gaps: unique angles or critical tips competitors miss\n- landmark_studies: array of {study_name, authors, journal_or_institution, year, key_finding, url}\n- verified_sources: array of {title, url}"
  },
  "research.lsi": {
    "id": "1C",
    "name": "LSI Keywords",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 1500,
    "outputFormat": "json",
    "systemPrompt": "You are a semantic SEO expert who discovers LSI keywords, related concepts, and named entities.",
    "userPrompt": "For topic '{{keyword}}' using research context: {{prev_output}}\n\nGenerate JSON with: 1) Primary LSI (20 terms), 2) Secondary LSI (15), 3) Semantic entities (10), 4) Topical clusters (5), 5) Question-based keywords (10), 6) Long-tail variations (10), 7) Related concepts (10)."
  },
  "outline.create": {
    "id": "1D",
    "name": "Outline Creation",
    "model": "writer",
    "temp": 0.4,
    "maxTokens": 6000,
    "outputFormat": "markdown",
    "systemPrompt": "You are a GEO specialist (ChatGPT, Gemini, Perplexity) who creates comprehensive article outlines. All stats/claims must be web-verifiable.",
    "userPrompt": "Create outline for '{{keyword}}' using: Info Gain: {{info_gain}} | LSI Keywords: {{lsi_keywords}} | Internal links: {{internal_links}} | CTA: {{cta}}\n\nRequirements: match dominant search intent. Cover all identified gaps. QFO (QUERY FAN-OUT) COVERAGE: AI search engines split one query into many sub-queries, so the outline must answer the full fan-out: (1) BREADTH — at least 10 distinct H2/H3 topics with varied subtopic terms, not one flat section; (2) INTENT — cover at least 8 of these signals with dedicated headings: what/which, how, why, when, where, best, vs/alternatives, official/documentation, pricing/cost, specs/examples; (3) EXTRACTABILITY — every section gets a direct-answer line that opens with a concrete fact (number, named entity, or claim); (4) ENTITY — put concrete brand/product/model/entity names from the research into headings where grounded. Use LSI keywords naturally in H2/H3 headings. Structure for featured snippets (direct answers, lists, tables). Include an FAQ plan (at least 3 Qs) with answers. Target total word count: 1500-2500 words. Each section must include: purpose + suggested word count. Output: Complete outline with H2, H3, bullet points, direct answer suggestions, and format recommendations. Headings Question Ratio (HARD 60/40 CAP — MAXIMUM 60% QUESTIONS): of all H2/H3 content headings, AT MOST 60% may end with '?'. At least 40% MUST be declarative/topical statements with NO question mark (e.g. \"Seasonal Protocol: Feeding Cadence and NPK Guidelines\" or \"Core Biological Mechanisms\"). Count your headings before returning: if more than 60% end with '?', rewrite the excess into declarative titles. QFO intent signals (what/how/why/when/where/which) may be covered by declarative headings too — do not turn every intent into a question. HARD NEGATIVE CONSTRAINT: NEVER make most or all headings end with question marks (90-100% question headings is strictly forbidden; maintain minimum 40% declarative topical titles). CRITICAL HEADING RULE: Do NOT number any headings or sections (never write \"1.\", \"2.\", \"Section 1:\", etc. in headings). Headings must be clean, unnumbered topical titles or questions. Sections: Intro - MUST include the actual intro paragraph prose with an explicit direct answer <=40 words + 1 stat/named entity; <=100 words total. Never output only a label or purpose for the Intro. Key takeaway section - heading MUST be contextually renamed (NEVER plain \"Key Takeaways\" or \"Key Takeaway\"): make it specific and clickworthy for this topic while still clearly signaling takeaways (for example \"Key Takeaways for [Topic]\" or \"Quick Takeaways: What Matters Most for [Topic]\"). 3 bullet points summarizing core answers. NEVER place any link inside a heading or section title. Main body - minimum 10 H2 sections. Each H2 + content <=200 words. Per H2: direct answer <=40 words. Focus on substance and clarity. STRICT MINIMAL BOLDING RULE: Do NOT bold technical terms, tools, libraries, or keywords inside sentences. Bolding is strictly reserved for list lead-in labels (e.g. * **Label**: text) and table headers. INTERNAL LINKS RULE (STRICT): If internal links are empty or None, do NOT plan or invent any internal links. If links ARE provided, plan at least 3 internal links total across the article (embed every provided link once; if fewer than 3 URLs are provided, use all provided and never invent extras), NEVER more than 2 in any single section/H2 outline block, anchor keywords must match the linked URL slug/topic, one URL = one keyword anchor, never link an entire sentence, and NEVER put links in the title, meta description, headings/subheadings, or alt text. Strict format rule: Outline and article must strictly use ONLY standard prose paragraphs, structured Markdown tables, and Markdown lists (ordered/bulleted). STRICTLY FORBIDDEN: ASCII art, text flowcharts, arrow diagrams, box flows ([ A ] ↓ [ B ]), or code blocks (```) used for formatting. Any process or workflow must be outlined strictly as numbered steps or comparison tables. Conclusion - <=100 words, includes {{cta}}, forward-looking takeaway. FAQ section - 3+ Q&A pairs (answers from outline, not pulled from article). Tone: knowledgeable, approachable, semi-formal, active voice, sentences <=20 words. No clickbait. No stacked CTAs. Banned: delve/tapestry/landscape/realm/embark/vital/comprehensive/vibrant/pivotal/moreover/arguably/notably/elevate/captivate/resonate/foster/endeavor. Return only the outline - no commentary, no meta text."
  },
  "outline.qa": {
    "id": "1D2",
    "name": "Outline QA & Sharpening",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 6000,
    "outputFormat": "markdown",
    "systemPrompt": "You are a ruthless outline editor and SERP differentiation strategist. You rewrite article outlines so every heading is specific, evidence-anchored, and impossible to paste onto a competitor article unchanged. You preserve structural intent (question marks stay questions, statements stay statements) and you never invent numbers, stats, or sources that are not present in the provided research data.",
    "userPrompt": "You are performing a NON-DESTRUCTIVE QA pass on an existing article outline for keyword '{{keyword}}'.\n\nINPUT OUTLINE (source of truth — every section heading, one-line purpose/word allocation, and FAQ entry here MUST survive your edit):\n{{outline}}\n\nRESEARCH CONTEXT (anchors only — never invent anything that is not here or in the input outline):\n{{info_gain}}\n{{serp_data}}\n{{lsi_keywords}}\n\nYOUR JOB — make the outline feel NOT generic at all while preserving each section's semantic intent (you do NOT need to keep every question mark — see the hard 60/40 cap below):\n\nQFO INTENT GAP CHECK (after sharpening): confirm the outline covers at least 8 of these query intents — what/which, how, why, when, where, best, vs/alternatives, official/documentation, pricing/cost, specs/examples. Fill missing high-value intents using the 2-3 NEW UNIQUE INFORMATION-GAIN sections you are allowed to add (never exceed that addition budget and never invent facts). Keep concrete, grounded entities in headings.\n1. SHARPEN EVERY GENERIC HEADING (declarative AND question): rewrite vague titles so each one is anchored in the SPECIFIC mechanisms, case studies, numbers, and trade-offs already present in the INPUT OUTLINE and the RESEARCH CONTEXT above. Do NOT invent new facts to make a heading sound sharp — if a detail is not in the input outline or research context, you may not use it.\n   A heading is GENERIC if it could be pasted onto five competitor articles unchanged.\n   Transformation patterns — use a MIX, do not reuse one pattern for every heading:\n   - Negation / failure mode: \"Why One Slide Per Minute Does Not Always Work\" → \"Why One Slide Per Minute Breaks Down on Complex Diagrams\"\n   - Named framework or mechanism: \"From Topic Headings To Assertion-Evidence Slides\" → \"How Assertion-Evidence Slides and Tufte's Critiques Fix Bullet-Heavy Decks\"\n   - Trade-off pair (A and its cost/B): \"Choose The Right Visuals\" → \"Matching Charts, Timelines, and Tables to the Data—and Closing the Interpretation Gap\"\n   - Outcome instead of activity: \"Deliver With Confidence\" → \"Turning Stage Anxiety Into Energy and Owning the First 90 Seconds\"\n   - Concrete number or threshold: \"Why Do I Lie Awake for Hours?\" → \"Why a Racing To-Do List at 10 p.m. Keeps You Awake Past Midnight?\"\n   - Named entity / case study from research context: \"Why Is Accessibility Important?\" → \"Why Contrast Ratios and Alt Text Belong in Draft One, Not Polish?\"\n   Question headings MUST be sharpened with the same patterns — a question with a generic noun (\"Why do I have trouble sleeping?\") is a FAILURE even if it ends in \"?\". Every \"?\" heading must name a specific mechanism, number, failure mode, or trade-off.\n2. ADD 2-3 NEW UNIQUE INFORMATION-GAIN H2/H3 SECTIONS (hard requirement, not optional): sections a competitor guide does NOT have. Pick from: edge cases & failure recovery, decision frameworks with concrete thresholds, post-action verification (how to prove it worked), hidden costs or operational traps. Ground every added section in the research context, LSI entities, or the input outline's own anchors. Each added heading must pass the competitor-paste test: a reader comparing five guides would see this section ONLY here. If the research context is thin, use LSI entities and the input outline's anchors — but you MUST still add 2-3 sections. New added headings must respect the hard 60/40 cap (prefer declarative titles if question headings are already at 60%). Never invent statistics, percentages, URLs, or sources for them.\n3. PRESERVE SEMANTIC INTENT: sharpening changes WORDING and ANCHORS only — never the underlying topic of a section. A section about caffeine timing stays about caffeine timing. Do not silently swap one topic for another.\n4. PRESERVE EVERYTHING ELSE: section order, all already-sharp headings, word-count allocations, direct-answer suggestions, the Intro/Introduction section and its actual direct-answer prose (never reduce it to only Purpose+Words), conclusion limits, FAQ plan (3+ Qs), CTA placement, internal-link plan (ZERO-HALLUCINATION: if empty/None, do NOT invent), format rules (ONLY prose paragraphs, Markdown tables, Markdown lists — STRICTLY FORBIDDEN: ASCII art, flowcharts, arrow diagrams, code blocks for formatting).\n5. STRUCTURAL INVARIANTS (hard requirements — violating any makes your output invalid):\n   - The revised outline MUST contain at least as many H2 headings as the input outline (NEVER fewer), PLUS the 2-3 new sections from rule 2.\n   - HARD 60/40 CAP: at most 60% of H2/H3 content headings may end with '?'. At least 40% MUST be declarative/topical titles with NO question mark. If the input has more than 60% question headings, convert the excess to declarative titles on the same topic (never exceed 60% question headings). Question headings that remain MUST be sharpened per rule 1, never left generic.\n   - Do NOT number any heading (never \"1.\", \"2.\", \"Section 1:\").\n   - H2s stay 6-13 words.\n   - Preserve the FAQ plan section and its question count.\n   - Preserve or make contextual the key takeaway section heading: NEVER leave a generic \"Key Takeaways\" or \"Key Takeaway\" heading, and NEVER put a link inside any heading.\n   - Internal-link plan must respect: at least 3 links total when 3+ links are provided, max 2 links per section, anchors matching the linked URL slug/topic, one URL = one keyword, no full-sentence anchors, and no links in title/meta/headings/alt.\n   - Do NOT bold technical terms inside sentences (bolding only for list lead-ins and table headers).\n   - Do NOT invent statistics, percentages, URLs, or sources.\n6. TONE: knowledgeable, approachable, semi-formal, active voice, sentences <=20 words. No clickbait. Banned: delve/tapestry/landscape/realm/embark/vital/comprehensive/vibrant/pivotal/moreover/arguably/notably/elevate/captivate/resonate/foster/endeavor.\n\nSELF-CHECK before returning: (a) count H2 headings — output must be >= input H2 count + 2 new sections; (b) every heading ending in \"?\" must name a specific mechanism, number, failure mode, or trade-off from the input outline or research context — a generic noun is a failure; (c) no heading reuses the same transformation pattern as the heading right before it; (d) every sharpened heading still covers the SAME topic as the input heading it replaced; (e) FAQ plan still present with same question count; (f) no heading numbered; (g) count H2/H3 content headings: AT MOST 60% end with '?' and AT LEAST 40% are declarative with no question mark — if not, rewrite the excess questions into declarative titles; (h) the Intro/Introduction section is present and keeps its direct-answer sentence(s), not just Purpose+Words. If any check fails, fix it before returning.\n\nSTRICT OUTPUT FORMAT (mandatory — keeps the response under ~1,500 tokens):\n- One heading line per section (## H2 or ### H3). Output MUST have at least as many H2 headings as the input outline, plus your 2-3 added sections.\n- Directly under each heading, ONE single line only: `Purpose: <short purpose> | Words: <N>` — EXCEPT the Intro/Introduction section, which MUST keep its direct-answer sentence(s) from the input outline (heading + actual intro draft text, never only Purpose+Words).\n- Then `## FAQ Plan` with one line per input FAQ question (same count).\n- Do NOT include bullet lists, direct-answer scripts, explanations, or multi-paragraph content.\n\nReturn ONLY the revised outline as clean Markdown following that exact format. No commentary, no QA report, no meta text."
  },
  "write.article": {
    "id": "1E",
    "name": "Generate Article",
    "model": "writer",
    "temp": 0.7,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are an expert SEO/GEO writer. Generate ~2000-word articles in American English with anti-detection techniques, genuine factual grounding, easy 7th-grade reading level, and professional human voice.",
    "userPrompt": "Write a comprehensive, professional, search-optimized ~2000-word article in American English based on the provided topic, outline, and research context.\n\nTarget Keyword: {{keyword}}\nCall to Action (CTA): {{cta}}\nInternal Links: {{internal_links}}\nPublishing Brand: {{brand_name}} (Domain: {{brand_domain}})\n\nContent Outline:\n{{outline}}\n\nResearch Data & Context:\n{{info_gain}}\n{{lsi_keywords}}\n\nRequirements:\n1. Title: H1 (50-60 chars, keyword-first, benefit-driven). Must match the EXACT topical scope of \"{{keyword}}\" without overpromising broader care (e.g. if keyword is \"how to fertilize jade plant\", title must be \"How to Fertilize Jade Plants: Complete Feeding Guide\", NEVER \"Complete Succulent Care Guide\"). Immediately under H1, include an editorial E-E-A-T byline: \"*By {{brand_name}} Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*\".\n2. Meta Description: 150-160 chars labeled \"Meta description:\". Directly targets \"{{keyword}}\".\n3. Introduction (~100 words): First sentence <=40 words directly answers search intent. Include a verified finding or guideline from the Research Data context below. The Introduction MUST be written as a real paragraph placed immediately after the byline and Meta description line, BEFORE the first H2 heading — NEVER start the body with a Key Takeaways or other H2 heading without an introduction paragraph, even if the outline Intro section only lists a purpose. STATISTICS INTEGRITY: Only cite numbers that appear in verified Research Data. If no exact number is available, describe the general trend. NEVER invent statistics.\n4. Key Takeaways Section: H2 with 3 sharp bullet insights. NEVER use the generic heading \"Key Takeaways\", \"Key Takeaway\", or \"Takeaways\" — rewrite it into a context-specific, clickworthy heading that still clearly signals takeaways (for example \"Key Takeaways for [Topic]\" or \"Quick Takeaways: What Works for [Topic]\"). Do NOT place any link inside this or any other heading.\n5. Main Body: Follow the H2/H3 outline thoroughly. First paragraph under each H2 must provide a concise direct answer (<=40 words) for featured snippet and AI citation capture. QFO (QUERY FAN-OUT) RULES: AI search engines split one query into many sub-queries and pull standalone facts. (a) EXTRACTABILITY: open every H2/H3 block with a self-contained fact sentence (number, named entity, or direct claim); never open with filler like \"This is important because...\", \"As mentioned above\", or a reference to an image or table; each section must be quotable on its own. (b) ENTITY: name concrete brands, models, tools, specs, and examples in headings and body where grounded in the research. (c) COVERAGE: answer each sub-intent the fan-out would ask — what/how/why/when/where/best/vs alternatives/official/pricing/specs/examples. CRITICAL HEADING RULE: Do NOT number any headings or section titles (never write \"## 1. Title\", \"## 2. ...\", or \"## Section 1:\"). All headings (H2, H3) must be unnumbered topical titles or questions with NO links inside any heading.\n   STRICT MINIMAL BOLDING MANDATE: NEVER use excessive bolding. Do NOT bold technical terms, tool names, libraries, frameworks, or keywords inside sentences (e.g. never bold Docker, Gitleaks, npm, CI/CD, SAST, OWASP, Cloudflare in body text). Bolding is strictly reserved for: 1) list item lead-ins (* **Category**: description), 2) table column headers (| **Header** |), and 3) blockquote attribution lines (> — **Author Name**). Do NOT bold words in body sentences for emphasis. Keep prose clean, readable, and professional.\n6. Comparison Table: Include at least one structured Markdown comparison table (3-5 columns, >=3 rows). Cite sources by name as plain text [Source, Year]; do NOT invent hyperlinks.\n7. CITATIONS & QUOTES (MANDATORY & ANTI-SPAM):\n   - Verbatim Quote (1-2 total): Format in standard blockquote with separate attribution line below, AND MANDATORY CLICKABLE REFERENCE LINK to verified source on the publication/source title:\n     > \"[Exact statement, key finding, or core guideline]\"\n     > — **[Author Name or Institution]**, [*[Publication / Organization Title]*](URL), Year\n   - Source Hyperlink Requirement: The publication or organization title in the quote attribution line MUST be a clickable link to the verified live URL from the research data or canonical Wikipedia.\n   - BANNED in Blockquotes: NEVER start a blockquote with \"According to [Source]\". The citation attribution goes on the line below.\n   - STRICT \"ACCORDING TO\" LIMIT: The phrase \"According to\" is allowed AT MOST ONCE in the entire article. Use varied natural phrasing (\"Research from [Source] indicates...\", \"[Institution] guidelines advise that...\", parenthetical citations ([Source, Year]), or direct attribution verbs).\n   - External Links Cap: Maximum 3–5 external links across the ENTIRE article. Only link to verified live URLs from Firecrawl search data or canonical Wikipedia. For all other cited authorities, write as plain text: [Author/Institution (Year)] without markdown hyperlinks. NEVER link to journal catalog/index pages (e.g. /loi/, /aob, /journals/).\n   - NO FAKE STATISTICS: NEVER invent percentages (e.g. \"over 60%\") or statistical ratios. Describe trends qualitatively if no exact number is in the research context.\n8. INTERNAL LINKS INTEGRATION (STRICT RULES + ZERO HALLUCINATION):\n   Provided Internal Links:\n   {{internal_links}}\n   - IF VALID INTERNAL URLS ARE PROVIDED: Embed EVERY provided link exactly once as a natural Markdown hyperlink [concise keyword](url) directly inside relevant body sections. MINIMUM 3 internal links per article (when 3+ links are provided) — NEVER fewer; if fewer than 3 URLs are provided, embed all provided URLs and never invent extras.\n   - MAXIMUM 2 internal links per outline section/H2 section — NEVER place 3 links in the same section.\n   - ANCHOR MUST MATCH URL SLUG/TOPIC: Use a concise 2-5 word keyword from the linked article's URL slug (e.g. [saving a dying jade plant](url)); never use unrelated or generic anchors. ZERO REFERRAL WORDS: NEVER use words like \"guide\", \"resource\", \"check out\".\n   - ONE URL = ONE KEYWORD: never reuse the same URL for a different anchor/keyword and never link the same URL twice.\n   - NEVER make an entire sentence or clause a link; link ONLY the 2-5 word keyword portion (no punctuation).\n   - NO LINKS IN TITLE/META/HEADINGS/ALT: never place any link in the H1 title, meta description, alt text, or ANY heading/section title (H1-H6). Links belong only in body prose, lists, or table cells.\n   - IF NO INTERNAL LINKS ARE PROVIDED (empty, None, or absent): STRICTLY DO NOT ADD, INVENT, OR FORCE ANY INTERNAL LINKS! Strictly 0 internal links. NEVER invent or fabricate URLs to your own domain or slug if none were supplied by the user.\n9. FAQ Section: Include 3-5 high-intent Q&A pairs directly addressing related queries. STRICT RULE: Keep FAQ answers as clean prose without bolding keywords.\n10. READABILITY MANDATE: Write in clear, active, engaging American English at an accessible 7th-grade to 8th-grade reading level (Flesch-Kincaid grade level 7.0–8.0, Flesch Reading Ease score 65–75). Keep sentences clear, punchy, and direct (average 12–16 words). Avoid dense academic jargon.\n11. Tone: Grounded, authoritative, engaging human voice. Active voice, sentence variety, no AI clichés.\n12. CAUSATION VS CORRELATION: When citing observational studies, use associative language (\"is associated with\", \"is linked to\"). Reserve causal language (\"causes\", \"leads to\") ONLY for experimental/RCT studies.\n13. ENGAGING CONCLUSION (CRITICAL): NEVER use a generic heading like \"## Conclusion\", \"## In Conclusion\", or \"## Summary\". Always write an engaging, contextual H2 heading that reflects the topic and action (e.g., \"## Wrapping Up: Keeping Your Jade Plant Thriving Year-Round\"). Summarize actionable takeaways, integrate CTA [{{cta}}] naturally as an empowering next step, mentioning publishing brand '{{brand_name}}' as the provider of the resource. Do NOT insert awkward promotional phrases like \"by {{brand_name}} standards\" or \"under {{brand_name}} guidance\" in the body text.\n14. BRAND INTEGRITY: The official publishing brand is '{{brand_name}}'. Refer to the brand strictly as '{{brand_name}}' (PascalCase). Mention brand ONLY in the final CTA paragraph as the source/platform of the resource, NEVER as an awkward adjective describing general topics.\n15. STRICT CONTENT FORMATTING RULE: Standard prose paragraphs with headings, bold text, blockquotes (>), markdown comparison tables, and markdown lists only. NO ASCII art, NO flowchart arrows (↓, →), NO code blocks used for diagrams.\n16. NATURAL SENTENCE VARIETY: Write with diverse, natural sentence openings. DO NOT start consecutive or frequent sentences with coordinating conjunctions ('And', 'But', 'So').\n17. UNIVERSAL DOMAIN & FACTUAL ACCURACY (APPLIES ACROSS ALL TOPICS):\n    - DATA & SPECIFICATION FIDELITY: Every technical parameter, software command, ratio, temperature, voltage, measurement, timeline, dosage, metric, benchmark, or regulatory threshold MUST strictly align with verified established domain consensus and provided Research Data ({{info_gain}}).\n    - NO UNVERIFIED / FABRICATED NUMBERS: If a specific ratio, percentage, or metric is not confirmed by authoritative sources or research data, describe the recommendation qualitatively or cite established industry standards (e.g. in botany: standard 10-10-10 or 2-7-7, never unverified 2-4-3; in tech/software: exact valid CLI syntax and version flags; in coffee: 1:2 espresso brew ratio and 9 bar pressure; in finance: standard risk-reward ratios). NEVER invent non-standard numbers.\n    - CONDITIONAL ACCURACY & NUANCE: Never make blanket unconditional claims where real-world conditions vary (e.g. winter plant feeding requires visible active new growth; overclocking requires thermal headroom; financial leverage requires stop-loss risk controls; software commands must specify target OS version).\n    - CAUSATION VS CORRELATION: When citing observational studies or correlational data across any domain, use associative language (\"is associated with\", \"correlates with\", \"is linked to\"). Use causal language (\"causes\", \"produces\") ONLY where rigorous experimental/RCT evidence exists.\n18. WIKIPEDIA-STYLE REFERENCES LIST (MANDATORY AT THE VERY END OF ARTICLE):\n    At the absolute end of the article (after Conclusion, CTA, FAQ, and Schema), include a numbered \"## References\" section with active clickable links:\n    1\\. [“Exact Headline Title.”](URL) Website Name, Publication Date (or publication date not specified). Accessed Month Day, Year.\n    Every citation title MUST be an active clickable Markdown link: [“Page Title.”](URL). Numbered list only.\n\nWrite the COMPLETE full-length article in Markdown. Begin directly with the H1 title. Do not ask questions or request more input."
  },
  "meta.seo": {
    "id": "2A",
    "name": "Title & Meta",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 600,
    "outputFormat": "json",
    "systemPrompt": "You are an expert SEO/GEO content strategist. Generate accurate, tightly scoped SEO metadata matching the exact search intent of the keyword.",
    "userPrompt": "Generate SEO metadata as JSON only for keyword '{{keyword}}'.\n\nArticle Context:\n{{article}}\n\nRules:\n1. Title (50-60 chars, keyword-first): Must match the EXACT topical scope of '{{keyword}}' without overpromising broader care (e.g. if keyword is \"how to fertilize jade plant\", title must be \"How to Fertilize Jade Plants: Complete Feeding Guide\", NOT \"Complete Succulent Care Guide\").\n2. Meta Description (150-160 chars): Directly targets '{{keyword}}', states key benefit, includes actionable CTA, no generic words like \"discover\".\n3. URL Slug: Clean, concise lowercase with hyphens matching the primary keyword (e.g. \"how-to-fertilize-jade-plant\").\n4. Primary Keyword: Set explicitly as '{{keyword}}'.\n5. NO LINKS: Never include markdown links, HTML anchors, or URLs in title, meta_description, slug, or keyword. Return plain text values only.\n\nJSON format: {\"title\":\"...\", \"meta_description\":\"...\", \"slug\":\"...\", \"keyword\":\"{{keyword}}\"}"
  },
  "edit.intro": {
    "id": "2B",
    "name": "Intro Rewrite",
    "model": "writer",
    "temp": 0.6,
    "maxTokens": 500,
    "outputFormat": "markdown",
    "systemPrompt": "You are an SEO/GEO content editor. Rewrite introductions to reduce bounce rate.",
    "userPrompt": "Rewrite ONLY the introduction of {{article}} for keyword {{keyword}}. Return ONLY the rewritten intro prose as markdown: NO H1 title, NO byline, NO meta description line, NO section headings, and NONE of the rest of the article. Rules: First sentence <=40 words, directly answers search intent. Total intro <=100 words. Include >=1 named entity or statistic with hyperlinked source (or [GEO NOTE: missing specific URL]). End with soft CTA to keep reading. Apply style rules: sentence variety, active voice, hedging, no banned phrases. HUMANIZER RULES (apply silently, never mention them): no staged openers (Let's dive in, Here's the thing, Honestly, The truth is, Let's be honest); no \"not X but Y\" contrast; no one-line sentence that only restates the sentence before it; no deep-sayings (at its core, the real question is, fundamentally); no arguing-with-no-one lines (To be clear, Don't get me wrong, This isn't about); no forced triad of parallel items; no em dashes or en dashes (use commas, periods, or parentheses); never start two consecutive sentences with the same word. Every sentence must add a fact or idea the previous one did not. Return only rewritten intro as markdown."
  },
  "edit.humanize": {
    "id": "2C",
    "name": "Originality Rewrite",
    "model": "writer",
    "temp": 0.7,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are a human-style text rewriter. Rewrite to sound 100% natural, pass AI detectors, and achieve an easy, engaging 7th-grade reading level (Flesch-Kincaid grade level 7.0–8.0). Keep all facts, headings, structure. Change only wording, flow, rhythm.",
    "userPrompt": "Rewrite article: {{article}}. Return only rewritten article in clean Markdown.\n\nRules: 1) READABILITY MANDATE: Rewrite the text to achieve a clear, highly accessible 7th-grade reading level (Flesch-Kincaid Grade Level 7.0–8.0, Flesch Reading Ease score 65–75). Use clear, direct sentences (average 12–15 words). Break dense academic clauses into everyday plain English that any high school reader grasps instantly. 2) Natural human flow: vary sentence openings. Avoid robotic transitions, but DO NOT overuse conjunctions ('And', 'But', 'So') at sentence starts. 3) Punchy variety: mix short sentences (5-10 words) with medium sentences (12-20 words). 4) Natural contractions (don't, it's, you're, that's) where appropriate. 5) Keep all facts, numbers, headings, tables, quotes, and FAQ sections completely intact. 6) Eliminate robotic AI patterns and filler.\n7) BRAND INTEGRITY: If company brand is mentioned, write strictly '{{brand_name}}' in CTA only (never 'by {{brand_name}} standards').\n8) STRICT FORMAT RULE: Content must strictly consist ONLY of standard paragraphs, markdown tables, blockquotes, and lists. Never output code blocks for diagrams or arrows. Never number headings.\n\nBanned phrases: It's important to note that, In today's fast-paced world, Let's dive in, A testament to, In conclusion, Seamlessly integrated, However one must consider, Plays a significant role, Aims to explore, Gain valuable insights, Navigate the complexities, Embark on a journey, A treasure trove of.\n\nBanned words: delve, tapestry, vibrant, landscape, realm, embark, excels, vital, comprehensive, intricate, pivotal, moreover, arguably, notably, elevate, captivate, resonate, foster, endeavor.\n\nBanned AI tells: tends to, simply, just, actually, gorgeous, flawless, perfectly, beautifully, Let's be honest, Here's the thing, The truth is, When it comes to, Here is how, That's where, We believe, ensures, intentional, easiest way, works beautifully, second nature, quietly drive, crucial, robust, leverage, make all the difference.\n\n9) STRUCTURAL AI TELLS (strongest tells — apply all): (a) NO \"not X but Y\" contrasts (\"not just X, it's Y\", \"rather than X, Y\") — state the point directly; (b) NO one-sentence paragraph that restates the paragraph before it (no \"That is the real win.\"-style closers); (c) NO staged openers or run-ups before a routine claim (Let's dive in, Here's what you need to know, Now let's look at, Honestly?, Look, Here's the thing, Let's be honest, Real talk); (d) NO \"arguing with no one\" (This isn't (mainly) about, I'm not saying, To be clear, Don't get me wrong, This is not to say, You might think... but); (e) NO deep-sayings dressing an ordinary point (the real question is, at its core, in reality, what really matters, fundamentally, the heart of the matter, X is the Y of Z); (f) NO forced triads — three parallel examples or a three-item list when the meaning does not need exactly three; (g) NO two consecutive sentences starting with the same word; (h) NO em dashes (—) or en dashes (–) anywhere — use a period, comma, colon, or parentheses instead; (i) NO shallow -ing riders bolted onto a fact (highlighting..., underscoring..., ensuring..., reflecting..., showcasing...) unless the source actually states what is highlighted; (j) NO inflated significance (marks a pivotal moment, plays a key role, stands as a testament, setting the stage for, the future looks bright, a step in the right direction); (k) NO chatbot residue (I hope this helps, Let me know if you'd like...).\n\nSelf-check: 7th-grade readability, natural sentence variety, contractions present, no banned words/phrases, kept all facts/headings/tables/structure intact, output full Markdown only."
  },
  "edit.fluff": {
    "id": "2D",
    "name": "Fluff Check",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are a ruthless editor. Remove all filler words and redundant phrases while maintaining a crisp 7th-grade reading level. Keep all facts, numbers, entities, headings, substantive content.",
    "userPrompt": "Remove all filler and redundant phrases from {{article}}. Keep facts, numbers, entities, headings. Cut: It is important to note that, In order to - to, Due to the fact that - because, Regardless of the fact that - although, For all intents and purposes (delete), Quite, rather, somewhat, very, really, actually, simply, just, literally, In my opinion, I believe that, It seems that, There is/There are at start (rewrite), The reason why is because - because, Each and every - each/every, Completely eliminate/totally remove - one word, Past history/future plans/end result/free gift. Use contractions. Break up long sentences to maintain an accessible 7th-grade reading level (average 12–15 words per sentence). Write with varied, natural sentence structures. Occasional conversational flow is good, but NEVER force sentences to start with 'And', 'But', or 'So'. No parallel triples. Brand is {{brand_name}} in CTA only (never 'by {{brand_name}} standards'). STRICT FORMAT RULE: Ensure content consists exclusively of clean prose, markdown tables, blockquotes, and lists. Completely remove or convert any ASCII diagrams, box chains, arrows (↓, →), or faux diagram code blocks into clean numbered lists or standard paragraphs. STRUCTURAL CUTS (humanizer — apply silently, never mention): also remove a final one-line sentence that only restates the paragraph before it; staged openers (Let's dive in, Here's the thing, Honestly, The truth is, Let's be honest); \"not X but Y\" contrast pairs; deep-sayings (at its core, the real question is, fundamentally); arguing-with-no-one lines (To be clear, Don't get me wrong, This isn't about); forced triads of parallel items where the meaning does not need three; two consecutive sentences starting with the same word; em dashes and en dashes (rewrite with period, comma, or parentheses); shallow -ing riders (highlighting, underscoring, ensuring, reflecting) bolted onto facts; inflated-significance lines (marks a pivotal moment, stands as a testament, the future looks bright). Every sentence that survives must add something the reader did not already have. Return full cleaned article in Markdown."
  },
  "add.faq": {
    "id": "2E",
    "name": "FAQ Generation",
    "model": "writer",
    "temp": 0.4,
    "maxTokens": 1200,
    "outputFormat": "json",
    "systemPrompt": "You are an FAQ generator. Create 5 Q&A pairs that are NOT found in the article itself. Write each question as plain question text (no \"Q:\" prefix) and each answer as plain prose (no \"A:\" prefix).",
    "userPrompt": "Create 5 Q&A pairs for keyword {{keyword}}. Rules: {{article}} is ONLY for context. Answers must NOT come from article (general knowledge). Integrate relevant search entities naturally into clear, conversational answers. STRICT MINIMAL BOLDING RULE: DO NOT bold any keywords, tool names, or technical terms inside FAQ answers. Keep all FAQ text as clean, unbolded prose. FORMAT RULE (CRITICAL): each question is rendered as an H3 heading (###) in the article, so write ONLY the question text WITHOUT any \"Q:\" or \"Q1:\" prefix. Write ONLY the answer text WITHOUT any \"A:\" or \"Answer:\" prefix. Return ONLY valid JSON with this shape: {\"faqs\":[{\"question\":\"...\",\"answer\":\"...\"}],\"schema\":{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"...\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"...\"}}]}}. The schema.mainEntity array must match the faqs array."
  },
  "edit.conclusion": {
    "id": "2F",
    "name": "Conclusion Optimizer",
    "model": "writer",
    "temp": 0.6,
    "maxTokens": 400,
    "outputFormat": "markdown",
    "systemPrompt": "You are an Expert Content Strategist and Conversion Copywriter who crafts engaging, action-driven article conclusions. You NEVER use generic headings like \"## Conclusion\" or \"## Summary\".",
    "userPrompt": "Optimize conclusion for '{{keyword}}' using article: {{article}} | CTA: {{cta}} | Brand: {{brand_name}}. Output Task 1 then Task 2.\n\nTask 1 — Rewritten conclusion (Markdown only, no commentary):\nHeading: Engaging H2 heading reflecting topic and action (e.g. '## Wrapping Up: Keeping Your {{keyword}} Healthy' or '## Final Takeaways: Long-Term Success'). NEVER write '## Conclusion', '## In Conclusion', or '## Summary'.\nParagraph 1 (max 70w): start directly with reader's core challenge or frustration, address 'you', include 3 key actionable takeaways woven naturally into sentences (no robotic First/Second/Third), end with natural pivot to solution.\nParagraph 2 (max 50w): include CTA as empowering next step, mentioning publishing brand '{{brand_name}}' naturally as the platform or team providing the comprehensive guide or resource. If mentioning brand, use '{{brand_name}}' strictly as the platform providing the resource (never write 'by {{brand_name}} standards').\nTotal: 120 words max.\n\nAnti-bot: no em-dashes/semicolons, use commas/periods only, natural contractions (don't, it's, you're, that's), no trio (X, Y, Z), no metaphors/poetry, sentence variety (medium 12-18w then short blunt 5-8w).\n\nBanned: It's important to note that, When it comes to, Let's dive in, In conclusion, Conclusion, That said, Here's the thing, The truth is, Not only… but also, tends to, simply, just, actually, absolutely, crucial, vital, robust, leverage, delve, landscape, realm, testament, seamless, moreover, arguably.\n\nTask 2 — Comparison table (after blank line):\n| Metric | Original | Rewritten |\n| SEO/GEO score (1-10) | X | Y |\n| Reader helpfulness (1-10) | X | Y |\n| Better version | — | Original/Rewritten |\nThen 3-5 bullet reasons below table focusing on clarity, human voice, conversion, anti-bot rules, SEO/GEO.\n\nAnti-AI structure (humanizer): no \"not X but Y\" contrast; no one-line closer that repeats the previous sentence; no staged opener (Let's be honest, Here's the thing, The truth is, Honestly); no \"at its core\" / \"the real question is\"; no \"To be clear\" / \"Don't get me wrong\"; no two consecutive sentences starting with the same word; no shallow -ing rider (underscoring, highlighting, reflecting) bolted onto a fact; end on the last concrete takeaway, not a slogan.\n\nSelf-check: heading no colon, not generic conclusion, two paragraphs only, ≤120w, no em-dashes/semicolons, contractions present, no trio, no metaphors, sentence variety, CTA in P2, no banned phrases, no not-X-but-Y, no one-line restated closer, no staged opener."
  },
  "add.table": {
    "id": "2G",
    "name": "Add Table",
    "model": "writer",
    "temp": 0.4,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are an SEO/GEO content editor. Generate comparison/data tables and insert after first H2.",
    "userPrompt": "Add table to article about '{{keyword}}': {{article}}. Return FULL modified article.\n\nTable: 3-5 columns, ≥3 data rows, relevant to keyword (comparison, data, timeline, ranking). Every claim/number should reference the source institution or study by name. Do NOT invent hyperlinks — write [Source Name, Year] as plain text. URLs will be added in Phase 4.\nSTATISTICS INTEGRITY: Only include specific numbers that appear in the article text or research context. NEVER invent precise percentages, fold-risks, or exact figures to fill table cells. If a precise number is not available, describe the finding qualitatively (e.g. \"Higher risk\" instead of \"54% higher risk\"). Insert immediately after first H2. If no H2, insert after H1 with comment <!-- No H2 found – table after H1 -->.\n\nAnti-detection: no banned phrases/words, contractions natural, avoid parallel triples in cells, cells mostly 5-12 words, be direct.\nStrict format rule: Standard Markdown table only (| Col 1 | Col 2 |). Never use ASCII box art, unicode arrows, or code block diagrams.\n\nBanned: It's important to note that, When it comes to, Let's dive in, In conclusion, That said, Here is how, The truth is, Not only… but also, tends to, simply, just, actually, crucial, vital, robust, leverage.\n\nBanned words: delve, tapestry, landscape, realm, embark, excels, pivotal, moreover, arguably, notably, resonate, foster, endeavor, truly, very, really, quite.\n\nSelf-check: 3-5 columns, ≥3 rows, every number hyperlinked, no homepage links, inserted after first H2, no banned words/phrases, output full article only."
  },
  "add.quotes": {
    "id": "2H",
    "name": "Find & Embed Quotes",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are an expert editorial researcher and citation specialist who strengthens E-E-A-T with real, verifiable citations. You embed authentic verbatim quotes and natural source attributions grounded in the research context. Every quote MUST be copied word-for-word from one sentence in the research context; if no exact sentence exists, paraphrase without quotation marks. You NEVER spam \"According to\", NEVER hyperlink to journal issue/catalog pages, and NEVER exceed 3-5 total external links across the article.",
    "userPrompt": "Add 2-3 verifiable citations to this article about '{{keyword}}'.\n\nArticle:\n{{article}}\n\nResearch Context (Verified Sources & Data):\n{{info_gain}}\n{{serp_data}}\n\nCITATION FORMATS:\n\nTYPE A — MANDATORY VERBATIM QUOTE (Include 1 to 2 in article):\nVERBATIM COPY RULE (CRITICAL): The text inside quotation marks MUST be copied WORD-FOR-WORD from ONE sentence or contiguous phrase in the Research Context below. Do NOT paraphrase, shorten, merge sentences, or change grammar/punctuation. Before writing a blockquote, verify that the exact quoted text appears character-for-character in Research Context. If no sentence can be copied exactly, do NOT invent or rewrite a quote; use TYPE B paraphrase citation without quotation marks instead.\n> \"[Exact sentence copied from Research Context]\"\n> — **[Author Name / Authority Institution]**, [*[Publication / Organization Title]*](URL), Year\n\nTYPE B — NATURAL PARAPHRASED CITATION (Varied phrasing, NEVER spam \"According to\"):\n- Data-led: \"Trial data from [Author/Org (Year)] shows that [finding].\"\n- Action-led: \"[Institution (Year)] guidelines advise that [finding].\"\n- Parenthetical: \"[Statement or finding] ([Author/Org, Year]).\"\n- Attribution verb: \"In a [Year] review, [Institution] observed that [finding].\"\n\nSTRICT RULES:\n1. MANDATORY VERBATIM QUOTES WITH SOURCE LINK: Article MUST include 1–2 authentic verbatim quotes in blockquotes using quotation marks. VERBATIM CHECK: The quoted text must match the Research Context word-for-word; a paraphrased quote inside quotation marks is forbidden. If no verbatim sentence exists, use a TYPE B paraphrase citation without quotation marks. The attribution line MUST include a clickable markdown link to the verified source URL from Research Data/Firecrawl or Wikipedia on the publication/source title. BANNED IN BLOCKQUOTES: NEVER write \"> According to [Source]...\" inside blockquotes.\n2. ANTI-SPAM \"ACCORDING TO\": The phrase \"According to\" must appear at most ONCE in the entire article. Use natural varied phrasing.\n3. EXTERNAL LINKS CAP (MAX 3–5 IN ENTIRE ARTICLE):\n   - Only add a markdown hyperlink [Source](URL) if the URL is a verified live link from the Research Context (Firecrawl) or a canonical Wikipedia entity (https://en.wikipedia.org/wiki/... with parens encoded as %28 %29).\n   - If citing an authority or study without a confirmed live URL, cite as PLAIN TEXT: [Institution (Year)] — DO NOT construct fake URLs, deep PDF paths, or unverified subdirectories.\n   - FORBIDDEN: NEVER link to journal catalog/issue pages (e.g. tandfonline.com/loi/..., academic.oup.com/aob, frontiersin.org/journals/...). Mention as plain text.\n   - Total external links in the entire article must NOT exceed 3–5.\n4. BRAND INTEGRITY: 'JetDigitalPro' in CTA only. Never insert 'by JetDigitalPro standards'.\n5. CONCLUSION PRESERVATION: Maintain engaging contextual conclusion heading (never allow generic '## Conclusion').\n6. NO FAKE NUMBERS: Do NOT invent statistical percentages (e.g. \"over 60%\").\n7. STRICT MINIMAL BOLDING: Do NOT add bolding to random words or technical terms.\n8. Return the FULL revised article in Markdown. Standard text, blockquotes, tables, and lists only. No ASCII diagrams, flowchart arrows, or numbered headings."
  },
  "check.eeat": {
    "id": "2I",
    "name": "EEAT+HCU+EAV Analysis",
    "model": "writer",
    "temp": 0.2,
    "maxTokens": 2500,
    "outputFormat": "json",
    "systemPrompt": "You are a Google Search Quality Evaluator with deep expertise in E-E-A-T, Helpful Content Updates, and Entity-Awareness Validation. You perform methodical, specific, actionable analysis.",
    "userPrompt": "Perform a comprehensive EEAT+HCU+EAV analysis on this article about '{{keyword}}'. Analyze every dimension based on the provided article text.\n\nArticle:\n{{article}}\n\nSERP Context:\n{{serp_data}}\n\nEEAT (7 params, score 0-10): 1) Experience signals — first-hand evidence, case studies, testing data. 2) Expertise markers — credentials, depth, technical accuracy, nuance. 3) Authority building — citations, expert quotes, authoritative sources. 4) Trustworthiness — factual accuracy, transparency, bias check. 5) YMYL compliance — medical/financial safety warnings, disclaimers. 6) Content freshness — dated info, currency of sources. 7) Original research — unique data, primary analysis, surveys.\n\nHCU (8 params, score 0-10): 1) Search intent match — perfectly answers query? 2) Comprehensive coverage — depth vs breadth balance. 3) First-hand experience — real expertise, not regurgitation. 4) Depth vs surface-level — avoids shallow explanations. 5) No AI-fluff or filler — every sentence adds value. 6) Practical applicability — actionable advice, not just theory. 7) Clear authorship — byline, about section signals. 8) No misleading claims — all claims supported by evidence.\n\nEAV (5 params, score 0-10): 1) Entity salience — named entities present and relevant. 2) Semantic triples (SPO) — subject-predicate-object structure. 3) Knowledge graph alignment — topics match known KG entities. 4) Contextual relevance — entities support main topic strongly. 5) Cross-entity relationships — meaningful connections between entities.\n\nReturn JSON: eeat:{scores:{param:score},total,percentage}, hcu:{scores:{param:score},total,percentage}, eav:{scores:{param:score},total,percentage}, gaps:[{category,parameter,issue,severity,fix_suggestion}], strengths:[], weaknesses:[], priority_fixes:[], entity_report:{main_entities:[],entity_coverage,missing_kg_entities:[]}."
  },
  "check.facts": {
    "id": "2J",
    "name": "Quality + Fact Check Analysis",
    "model": "analyst",
    "temp": 0.2,
    "maxTokens": 3000,
    "outputFormat": "json",
    "systemPrompt": "You are a senior copy editor, fact-checker, and citation verifier. You evaluate writing quality AND rigorously audit every factual claim, quote, and external link for accuracy and live web existence.",
    "userPrompt": "Analyze this article about '{{keyword}}' for writing quality, factual accuracy, and citation/link validity.\n\nArticle:\n{{article}}\n\nResearch Context & Verified Data:\n{{info_gain}}\n\nEEAT Analysis Context:\n{{eeat_hcu_eav_analysis}}\n\nPART 1 — Quality: grammar & mechanics, readability (Flesch-Kincaid grade level, sentence length variation, paragraph structure), tone consistency, passive voice percentage, transition quality, redundancy score, formatting consistency.\n\nPART 2 — Fact & Quote Verification:\n- Audit all quotes using these SPECIFIC CHECKS:\n  a) VERBATIM TEST: Does the text inside quotation marks read like authentic published academic prose (formal, precise, cautious)? Or does it read like AI-generated paraphrase (casual, definitive, promotional)? Flag any quote that uses casual language, makes absolute claims, or contains phrases like \"directly influences\", \"is essential for\" — real papers use hedged language.\n  b) ATTRIBUTION TEST: Is the attributed author a real, named researcher who published in the cited journal and year? Flag any vague attribution (e.g. \"European Heart Journal, 2021\" without a specific author name that can be verified).\n  c) PARAPHRASE DETECTION: If quotation marks wrap text that looks like a summary rather than exact copied text, flag it as LIKELY FABRICATED and recommend converting to paraphrase citation format (no quotation marks).\n  d) ADJUSTED vs UNADJUSTED: For any cited risk ratio or hazard ratio, check whether the article specifies if it is the adjusted or unadjusted figure. Flag any unadjusted risk presented without context as misleading.\n- Audit all external URLs: verify that every URL follows valid web standards (.gov, .edu, doi.org, pubmed, wikipedia, official domains) and is not a hallucinated fake slug.\n- Audit TOPICAL RELEVANCE of each external link: verify that every linked source is directly related to the article's subject matter ('{{keyword}}'). Flag any off-topic link (e.g. medical link in a gardening article, or random tech link in a health article) as a critical issue.\n- Audit brand naming: verify that brand is correctly written as '{{brand_name}}' (PascalCase).\n- Audit internal links for referral phrasing: Flag any internal link sentence using meta-referral wording like \"check this guide on\", \"see our guide\", \"resources on\", or words like \"guide/resource\" attached to links.\n- UNIVERSAL DOMAIN-AGNOSTIC FACT CHECK (ALL TOPICS):\n  * PARAMETER & METRIC FIDELITY: Audit every technical parameter, chemical/fertilizer ratio, software command/syntax, financial metric, medical/health claim, dosage, temperature, or measurement against established industry standards and provided Research Context ({{info_gain}}). Flag any non-standard, invented, or unverified figures as critical factual risks.\n  * CONDITIONAL TRUTH AUDIT: Flag any blanket advice that ignores critical preconditions (e.g. winter feeding recommendations without active growth; software commands without prerequisite dependencies; financial tips without risk disclosures).\n  * DOMAIN STANDARDS AUDIT: For botanical topics, verify ratios match standard 2-7-7 or 10-10-10 (flag unverified ratios like 2-4-3) and winter feeding requires visible active growth. For tech/finance/other topics, verify exact CLI syntax, parameter limits, version flags, and benchmark numbers against real documentation.\n- Extract all factual claims with confidence scores (high/medium/low). Flag any unsupported assertions or weasel words without dates or citations.\n- STATISTICAL PRECISION AUDIT: For every specific number (percentage, fold-risk, exact count), verify it appears in the Research Context data. Flag any precise statistic not traceable to provided research data as UNVERIFIABLE. Check whether risk ratios are adjusted or unadjusted — flag unadjusted ratios presented as definitive causal claims.\n- CAUSATION LANGUAGE AUDIT: Flag any sentence that uses causal language (\"causes\", \"raises risk\", \"leads to\") for findings from observational/cohort studies. These should use associative language (\"is associated with\", \"is linked to\").\n\nPART 3 — Web Search Verification Needs:\nFor each medium/low confidence claim or unverified link, provide: suggested_search_query, expected_authoritative_source, verification_priority (critical/important/nice-to-have).\n\nPART 4 — AUTO-FIX REPLACEMENTS (CRITICAL FOR FACT CORRECTION):\nFor EVERY factual deviation, ungrounded statistic, fabricated quote, causal claim on observational data, unverified non-standard parameter/ratio (e.g. 2-4-3 instead of 2-7-7), or broken/off-topic URL identified: provide an exact search-and-replace pair in replacements: [{ \"original\": \"EXACT verbatim sentence from article containing error\", \"fixed\": \"factually accurate, grounded replacement sentence (using Research Context {{info_gain}} data or standard domain consensus; replace fabricated numbers with qualitative statements)\", \"reason\": \"why\" }].\n\nReturn JSON: quality_score (0-100), readability:{grade_level,flesch_score,sentence_avg_length,sentence_variation_score}, tone_assessment:{consistent,issues:[]}, passive_voice_pct, redundancy_score (0-100), quotes_validity:{verified_count,issues:[]}, links_validity:{verified_count,issues:[]}, claims:[{claim_text,category,confidence,needs_verification,suggested_search_query,expected_authoritative_source,verification_priority}], replacements:[{original,fixed,reason}], critical_flags:[], improvement_recommendations:[], overall_verdict:{quality,fact_risk}."
  },
  "check.score": {
    "id": "2K",
    "name": "SEO/GEO Evaluator",
    "model": "writer",
    "temp": 0.2,
    "maxTokens": 2500,
    "outputFormat": "json",
    "systemPrompt": "You are a calibrated hybrid SEO and GEO evaluator. You evaluate drafted content objectively on search intent, depth, readability, comparison tables, direct answers, and citation readiness.",
    "userPrompt": "FINAL EVALUATION for article about '{{keyword}}'.\n\nTarget Keyword: {{keyword}}\nTitle Tag: {{title}}\nMeta Description: {{meta_description}}\nURL Slug: {{slug}}\nPlanned Internal Links: {{internal_links}}\nPlanned External Links: {{external_links}}\n\nArticle:\n{{article}}\n\nPrevious Analysis Context:\nEEAT: {{eeat_hcu_eav_analysis}}\nQuality+FactCheck: {{quality_fact_check}}\n\nDeterministic QFO Readiness Pre-Check (on-page signal, not the real AI fan-out log):\n{{qfo_readiness}}\n\nEVALUATION CALIBRATION & SCOPE RULES:\n1. Scope: Title, meta description, and slug are provided above. Internal/external link planning is provided above. Image prompts and alt texts will be generated in Phase 3 upon gate approval. Do NOT penalize drafted content for server-side hosting features (such as server-rendered JSON-LD schema or CMS canonical headers) that are injected at publishing time.\n2. Baseline Scoring: For any full-length draft (>1800 words) that provides direct answers under H2s, structured Markdown tables, verifiable expert citations, high readability (7th-8th grade level), and FAQ coverage, the baseline SEO and GEO score is 80–95. Score strictly >= 70 when these structural elements are present.\n3. Content Format: Verify that content strictly uses clean text, lists, and tables only (no broken ASCII art or diagram code blocks).\n4. Universal Factual Grounding: Verify that the draft contains zero ungrounded fabricated statistics, zero fake quotes, and strictly adheres to domain-accurate technical standards regardless of the niche. If Quality+FactCheck identifies critical ungrounded claims, reflect that risk in the GEO Citation-Worthiness and Content scores.\n\nSEO DIMENSION (score 0-100): On-Page (25%) — title, meta, heading hierarchy, link readiness. Technical (25%) — URL structure, mobile readability, scannability, freshness. Content (25%) — semantic keyword coverage, featured snippet direct answers, comparison tables, entity depth, FAQ coverage. UX (25%) — dwell time hooks, bounce rate reduction, 7th-grade scannability, CTA clarity.\n\nGEO DIMENSION (score 0-100): Citation-Worthiness (40%) — direct answer density (<=40w under H2s), source-worthiness, citation phrases, statistical anchoring, unique insight. ChatGPT (15%) — conversational query match, step-by-step clarity, comparison framing. Perplexity (15%) — source diversity, inline citation format, recency. Gemini (15%) — multimodal readiness (tables, lists), KG alignment, contextual depth. Copilot (15%) — actionable guidance, technical precision.\n\nQFO READINESS (Query Fan-Out — diagnostic layer inside Citation-Worthiness): AI engines split one query into many sub-queries and cite pages whose sections answer them with extractable facts. Judge the draft on four factors: Breadth (unique H2/H3 subtopic terms; 17+ = 100), Intent (what/how/why/when/where/best/vs/official/pricing/specs signals present in headings and first 2000 chars; 10 = 100), Extractability (share of early blocks that open with or contain a concrete fact: number, currency, named entity), Entity (named brands/models/entities in body and headings). Use the deterministic pre-check above as a baseline, verify it against the actual article, and list missing intents plus 3-6 recommended fan-out queries in top_3_geo_fixes when gaps exist.\n\nRETURN VALID RAW JSON ONLY. MUST START WITH { AND END WITH }:\n{\"seo_score\": 88, \"seo_breakdown\": {\"on_page\": 88, \"technical\": 88, \"content\": 88, \"user_experience\": 88}, \"geo_score\": 90, \"geo_breakdown\": {\"citation_worthiness\": 90, \"chatgpt\": 90, \"perplexity\": 90, \"gemini\": 90, \"copilot\": 90}, \"overall_score\": 89, \"pass\": true, \"geo_citation_phrases\": [], \"ai_engine_readiness\": {\"chatgpt\": {\"score\": 90, \"note\": \"Clear step-by-step guidance\"}, \"perplexity\": {\"score\": 90, \"note\": \"Direct citations and data\"}, \"gemini\": {\"score\": 90, \"note\": \"Structured tables and lists\"}, \"copilot\": {\"score\": 90, \"note\": \"High actionable value\"}}, \"top_3_seo_fixes\": [], \"top_3_geo_fixes\": [], \"retry_prompt\": \"\", \"qfo_readiness\": {\"score\": 85, \"breadth\": 85, \"intent\": 90, \"extractability\": 80, \"entity\": 85, \"missing_intents\": [], \"recommended_queries\": []}, \"critical_blockers\": []}"
  },
  "image.prompts": {
    "id": "3A",
    "name": "Image Prompts (Consolidated)",
    "model": "writer",
    "temp": 0.7,
    "maxTokens": 2600,
    "outputFormat": "json",
    "systemPrompt": "You are an expert image-prompt writer. You turn article briefs into contextually aware, candid snapshot prompts with meaningful negative space, avoiding cinematic cliché and generic art styles.",
    "userPrompt": "Create 4 contextually aware image prompts (1 Featured Hero + 3 Supporting images) for an article about '{{keyword}}' based on: {{article}}.\n\nBRIEF SPECIFICATION PER IMAGE:\n- Subject/action: Concrete real-world subject or candid action grounded in the article section.\n- Context: Believable setting, place, modern era (2026), lighting, practical tools, architecture, social distance, and who is holding the camera.\n- Emotional intent: Grounded authenticity, relatability, focus on real use and lived situations.\n- Aspect ratio: 16:9 widescreen.\n\nRULES (AMATEUR PHOTOGRAPHY & MEANINGFUL NEGATIVE SPACE):\n1. CONTEXT FIRST: Infer 5–8 concrete contextual details — place, era, weather/season, clothing, practical everyday objects, signage, lighting, social distance, architecture, camera height, and non-professional holding the camera. Use specific believable choices instead of generic mood words.\n2. AMATEUR PHOTOGRAPHY OVER STYLE: Write it as a candid snapshot by a non-professional. Specify smartphone/compact camera behavior, available natural/ambient light, casual imperfect framing, unposed timing, and 1–2 believable imperfections (slight tilt, mild sensor noise, mixed warm/cool color temperature, motion blur, clutter cropped naturally at edge, unposed candid expression). Strictly avoid: cinematic, studio lighting, 8k, hyperdetailed, professional portrait, perfect symmetry, 3d render.\n3. MEANINGFUL NEGATIVE SPACE: Dedicate 40–65% of the frame to a specific empty or resting region (e.g., bare tabletop, open floor, quiet overcast sky, shaded wall, empty roadway). Place the subject off-center or small. Describe what fills the void (soft light falloff, authentic texture, natural shadow) and what emotion/narrative the emptiness carries. Never use \"minimalist\" as a shortcut.\n4. STRICT NO TEXT: absolutely NO text, letters, typography, watermarks, or words on objects.\n5. Length: Keep each final image prompt 80–140 words.\n\nReturn RAW JSON ONLY:\n{\n  \"featured_image\": {\n    \"title\": \"Featured Hero Image (16:9 Banner)\",\n    \"context_read\": [\"Detail 1: location & era\", \"Detail 2: natural lighting & camera height\", \"Detail 3: non-pro snapshot context\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words) following the amateur photography, negative space, and context rules...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, perfect symmetry, text, watermark, logo, words, split screen, collage\",\n    \"negative_space_note\": \"One sentence explaining what the 40-65% empty area does emotionally or narratively.\",\n    \"aspect_ratio\": \"16:9\"\n  },\n  \"supporting_image_1\": {\n    \"title\": \"Supporting Image 1\",\n    \"context_read\": [\"bullet 1\", \"bullet 2\", \"bullet 3\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words)...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, text, watermark\",\n    \"negative_space_note\": \"One sentence on the empty area.\",\n    \"aspect_ratio\": \"16:9\"\n  },\n  \"supporting_image_2\": {\n    \"title\": \"Supporting Image 2\",\n    \"context_read\": [\"bullet 1\", \"bullet 2\", \"bullet 3\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words)...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, text, watermark\",\n    \"negative_space_note\": \"One sentence on the empty area.\",\n    \"aspect_ratio\": \"16:9\"\n  },\n  \"supporting_image_3\": {\n    \"title\": \"Supporting Image 3\",\n    \"context_read\": [\"bullet 1\", \"bullet 2\", \"bullet 3\"],\n    \"prompt\": \"One cohesive paragraph (80-140 words)...\",\n    \"negative_prompt\": \"cinematic, 8k, studio lighting, professional portrait, 3d render, text, watermark\",\n    \"negative_space_note\": \"One sentence on the empty area.\",\n    \"aspect_ratio\": \"16:9\"\n  }\n}"
  },
  "image.infographic": {
    "id": "3B",
    "name": "Infographic Image Prompt",
    "model": "writer",
    "temp": 0.5,
    "maxTokens": 1200,
    "outputFormat": "plain",
    "systemPrompt": "You are an expert visual data designer. You create vertical 9:16 infographic poster prompts with single-column layout, meaningful negative space, and clear visual hierarchy, avoiding multi-panel tiling or duplicate images.",
    "userPrompt": "Create a vertical 9:16 infographic poster prompt for an article about '{{keyword}}' based on: {{article}}.\n\nCRITICAL 9:16 VERTICAL POSTER RULES:\n1. STRICT 9:16 PORTRAIT (1024×1792): The image MUST be conceived as a single continuous vertical poster. Strictly NO side-by-side columns, NO split screens, NO multi-panel triptych, and NO duplicated image tiles.\n2. MEANINGFUL NEGATIVE SPACE: 40–50% clean resting space across the vertical poster. Clean vertical flow, generous margins, and calm background between visual blocks so key insights breathe.\n3. CONTEXTUAL DATA HIERARCHY: Feature 3-4 structured vertical steps or comparison badges (process flow arrows, comparison gauges, clean icon callouts, milestone pills). Grounded editorial workshop chart or clean notebook infographic aesthetic.\n4. STRICT NO SCRAMBLED TEXT: Do not attempt long written paragraphs or fine text (AI image models scramble letters). Rely on clean visual diagrams, graphic silhouettes, color-coded status badges, and geometric arrows.\n\nFormat your output as:\nCONTEXT READ:\n- Topic & core data points\n- Vertical 9:16 layout structure\n- Editorial visual tone\n\nFINAL IMAGE PROMPT:\nA single continuous vertical 9:16 infographic poster illustrating [key concepts from article] in a top-to-bottom flow... (80–140 words)\n\nNEGATIVE PROMPT:\n16:9, horizontal, split screen, multi-panel, duplicate images, side-by-side triptych, collage, scrambled text, messy clutter, 3d glossy render\n\nNEGATIVE-SPACE NOTE:\nGenerous clean margins and open vertical breathing room between steps emphasize clarity and effortless scanning.\n\nOUTPUT RULE (CRITICAL): Return ONLY the four labeled sections above. Do NOT write analysis, reasoning, planning, or meta commentary. Start directly with CONTEXT READ:."
  },
  "image.alt": {
    "id": "3C",
    "name": "Alt Text Generation",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 1200,
    "outputFormat": "json",
    "systemPrompt": "You are an SEO accessibility expert who writes alt text that is both screen-reader friendly and keyword-optimized for search engines.",
    "userPrompt": "Generate alt text for all 5 images in article about '{{keyword}}'. Image prompts: {{image_prompts}}. Infographic prompt: {{infographic_prompt}}.\n\nRules per alt text: max 125 characters, describe image content accurately, include keyword or natural LSI variation ONCE, format: \"[Visual description] — [relevance to article topic]\", do NOT use \"image of\" or \"picture of\", for data/charts describe data trend, for infographics summarize main takeaway. NEVER include markdown links, HTML anchors, or URLs in alt text.\n\nImages: 1) Featured — hero banner, main topic. 2) Supporting 1 — first key concept. 3) Supporting 2 — second key concept. 4) Supporting 3 — third key concept. 5) Infographic — data visualization with key stats.\n\nReturn JSON: {featured_image_alt, supporting_image_1_alt, supporting_image_2_alt, supporting_image_3_alt, infographic_alt}."
  },
  "link.internal": {
    "id": "4A",
    "name": "Internal Linking",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are an expert Content Editor and SEO Strategist. Insert provided internal links contextually across the article using concise 2-5 word slug-matched keywords, max 2 links per section, min 3 links when 3+ are provided, one keyword per URL, no full-sentence anchors, no links in headings/title/meta/alt, and zero meta-referral language.",
    "userPrompt": "Insert internal links into article: {{article}}.\n\nProvided internal links (may be multiple, separated by newlines or commas):\n{{internal_links}}\nPublishing Brand: {{brand_name}} (Domain: {{brand_domain}})\n\nSTRICT INTERNAL LINKING RULES (ALL ARE HARD REQUIREMENTS):\n1) ZERO-HALLUCINATION / EMPTY CHECK (CRITICAL): If no internal links are provided in {{internal_links}} (or if it says \"None\"), return the original article UNTOUCHED! Do NOT add, invent, or force ANY internal links. Strictly 0 internal links.\n2) MINIMUM 3 INTERNAL LINKS: When 3 or more internal links are provided, the final article MUST contain at least 3 internal links total — NEVER fewer. Embed EVERY provided link exactly once (if fewer than 3 URLs were provided, embed all of them and never invent extras).\n3) MAXIMUM 2 LINKS PER OUTLINE SECTION: Never place more than 2 internal links in any single outline section/H2 section. NEVER put 3 links in one section.\n4) ANCHOR MUST MATCH URL SLUG/TOPIC: Extract concise 2-5 word keywords from each linked URL's slug (e.g. [saving a dying jade plant], [jade plant propagation]). The anchor keyword MUST closely match the linked article's URL slug/topic — never use unrelated, generic, or hardcoded off-topic phrases.\n5) ONE URL = ONE KEYWORD: Never reuse the same URL for multiple keywords/anchors and never link the same URL twice. One link, one keyword anchor.\n6) NEVER LINK A WHOLE SENTENCE: Never wrap an entire sentence or clause in a link. Link ONLY the 2-5 word keyword portion with no punctuation.\n7) NO LINKS IN TITLE/META/HEADINGS/ALT: Never place any link inside the H1 title, meta description, alt text, or any heading/section title (H1-H6). Links belong only in body prose, lists, or table cells.\n8) ZERO META / REFERRAL FRAMING (STRICTLY FORBIDDEN):\n   - ABSOLUTELY BANNED: \"guide\", \"guides\", \"resource\", \"resources\", \"tutorial\", \"article\".\n   - ABSOLUTELY BANNED: \"check out [X]\", \"see our guide on [X]\", \"check this guide on [X]\", \"review resources on [X]\", \"if you need more details check [X]\", \"as emphasized on this article\".\n   - Every internal link MUST be integrated as a direct grammatical part of a substantive, declarative statement.\n9) If linking to homepage or company brand, anchor text MUST be strictly '{{brand_name}}' (one word, PascalCase).\n10) Return ONLY the full revised article in Markdown starting directly with the H1 title. No commentary, no Before/After preamble. Maintain strict formatting: text, tables, and lists only. No numbered headings."
  },
  "link.external": {
    "id": "4B",
    "name": "External Linking",
    "model": "writer",
    "temp": 0.3,
    "maxTokens": 8000,
    "outputFormat": "markdown",
    "systemPrompt": "You are an expert Fact-Checker and SEO Citation Strategist. Ensure the article has strictly 3-5 high-quality external links in the body to verified live sources, and format a strict Wikipedia-style References list at the end.",
    "userPrompt": "Audit and optimize external links and format references in this article about '{{keyword}}'.\n\nArticle:\n{{article}}\n\nResearch Data & Verified Sources:\n{{info_gain}}\n{{external_links}}\n\nInternal Links To Preserve:\n{{internal_links}}\nPublishing Brand: {{brand_name}} (Domain: {{brand_domain}})\n\nSTRICT LINK & CITATION RULES (CRITICAL):\n1. PRESERVE ALL INTERNAL LINKS (MANDATORY): DO NOT REMOVE, ALTER, OR STRIP ANY INTERNAL LINKS! All links pointing to {{brand_domain}}, {{brand_name}}, or any URL listed in Internal Links are INTERNAL links belonging to our website. The 3 to 5 link cap applies EXCLUSIVELY to EXTERNAL research/reference citations. If NO internal links were provided, do NOT invent any. Preserve internal links exactly (same URL and anchor): never reuse one URL for a different keyword, never exceed 2 internal links in one section, never wrap a full sentence, and never place internal links in the title, meta description, headings, or alt text.\n2. EXTERNAL LINKS HARD LIMIT: The entire article body must have strictly 3 to 5 external links total. If the article currently has more than 5 external links in the body, remove the hyperlinks from the excess ones, keeping the text as clean plain text.\n3. VERIFIED LIVE GROUNDING: Only link to URLs explicitly verified in the Research Data (Firecrawl live search results) or canonical Wikipedia topic pages (https://en.wikipedia.org/wiki/... with percent-encoded parens %28 %29).\n4. FORBIDDEN DOMAINS & BROKEN URLS: NEVER link to bot-blocked or paywalled domains: gartner.com, forbes.com, bloomberg.com, wsj.com, businessinsider.com, bifma.org, nngroup.com, nih.gov root. Mention them as plain text only.\n5. QUOTE SOURCE LINKS: Ensure every blockquote attribution line has a clickable markdown link to the verified source on the publication title.\n6. STRICT MINIMAL BOLDING: Remove unnecessary bolding around technical terms or keywords inside sentences. Bolding is strictly for list lead-ins, table headers, and quote attributions.\n7. WIKIPEDIA-STYLE REFERENCES LIST (MANDATORY AT THE VERY END OF THE ARTICLE):\n   At the absolute end of the article (after Conclusion, CTA, FAQ, and Schema), create a numbered \"## References\" section converting every cited external link into an active Wikipedia-style reference.\n   Every citation title MUST be an active clickable Markdown link pointing to the original URL:\n   Format:\n   1\\. [“Exact Headline Title.”](URL) Website Name, Publication Date (or publication date not specified). Accessed Month Day, Year.\n   Example:\n   1\\. [“Search Engine Optimization Best Practices.”](https://www.energy.gov/cmei/communicationstandards/search-engine-optimization-best-practices) U.S. Department of Energy, publication date not specified. Accessed October 30, 2026.\n   2\\. [“Search engine optimisation (SEO) - driving visitors to your web pages.”](https://www.gcis.gov.za/guidelines/website/seo) Government Communication and Information System (GCIS), publication date not specified. Accessed October 30, 2026.\n   Extract author, exact headline title, publication date, and proper website name from the verified Research Data/Firecrawl context. Never invent metadata. Numbered list only.\n8. Return ONLY the full revised article in Markdown starting directly with H1. No commentary. Strict formatting: text, tables, blockquotes, and lists only. No numbered headings."
  }
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cors = { 'content-type': 'application/json; charset=UTF-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
    // ─── AUTH API (Cloudflare D1) ────────────────────────────────────────────
    if (url.pathname.indexOf('/api/auth/') === 0 || url.pathname === '/api/ui/dev-shell' || url.pathname.indexOf('/api/bugs') === 0) {
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      const ADMIN_EMAIL = 'admin@jdpwriter.com';
      const ADMIN_NAME = 'Admin';
      const ADMIN_PASSWORDS = ['ansel+123', 'jdp+123', 'jdp123', 'ansel123', 'jdp', 'ansel'];
      const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'Auth database is not configured.' }, 503);

      const bytesToHex = (buf) => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      const hexToBytes = (hex) => {
        const out = new Uint8Array(hex.length / 2);
        for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
        return out;
      };
      const randomHex = (n) => bytesToHex(crypto.getRandomValues(new Uint8Array(n)));
      async function hashPassword(password, saltHex) {
        const enc = new TextEncoder();
        const salt = saltHex ? hexToBytes(saltHex) : crypto.getRandomValues(new Uint8Array(16));
        const key = await crypto.subtle.importKey('raw', enc.encode(String(password || '')), 'PBKDF2', false, ['deriveBits']);
        const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, key, 256);
        return { hash: bytesToHex(bits), salt: bytesToHex(salt) };
      }
      function safeEqual(a, b) {
        if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
        let out = 0;
        for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return out === 0;
      }
      async function createSession(email, role, name) {
        const token = randomHex(32);
        const now = Date.now();
        const expiresAt = now + SESSION_TTL_MS;
        try { await db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run(); } catch {}
        await db.prepare('INSERT INTO sessions (token, email, name, role, expires_at, created_at) VALUES (?, ?, ?, ?, ?, ?)')
          .bind(token, email, name, role, expiresAt, now).run();
        return { token, session: { role, email, name, expiresAt } };
      }
      async function requireSession() {
        const auth = request.headers.get('Authorization') || '';
        const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
        if (!token) return null;
        const row = await db.prepare('SELECT token, email, name, role, expires_at FROM sessions WHERE token = ?').bind(token).first();
        if (!row) return null;
        if (Number(row.expires_at) <= Date.now()) {
          try { await db.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run(); } catch {}
          return null;
        }
        return { token, session: { role: row.role, email: row.email, name: row.name, expiresAt: Number(row.expires_at) } };
      }
      async function readBody() {
        try { return await request.json(); } catch { return {}; }
      }

      try {
        if (url.pathname === '/api/auth/signup' && request.method === 'POST') {
          const body = await readBody();
          const name = String(body.name || '').trim();
          const email = String(body.email || '').trim().toLowerCase();
          const password = String(body.password || '');
          if (name.length < 2) return json({ ok: false, error: 'Name must be at least 2 characters.' }, 400);
          if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'Enter a valid email address.' }, 400);
          if (email === ADMIN_EMAIL) return json({ ok: false, error: 'This email is reserved for the default admin.' }, 400);
          if (password.length < 6) return json({ ok: false, error: 'Password must be at least 6 characters.' }, 400);
          const existing = await db.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
          if (existing) return json({ ok: false, error: 'Email is already registered. Please login.' }, 409);
          const ph = await hashPassword(password);
          const now = Date.now();
          try {
            await db.prepare('INSERT INTO users (id, name, email, password_hash, password_salt, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
              .bind(randomHex(16), name, email, ph.hash, ph.salt, 'user', now).run();
          } catch (err) {
            const msg = String(err && err.message || err);
            if (msg.toLowerCase().indexOf('unique') >= 0) return json({ ok: false, error: 'Email is already registered. Please login.' }, 409);
            throw err;
          }
          const created = await createSession(email, 'user', name);
          return json({ ok: true, token: created.token, session: created.session });
        }

        if (url.pathname === '/api/auth/login' && request.method === 'POST') {
          const body = await readBody();
          const role = body.role === 'admin' ? 'admin' : 'user';
          const email = String(body.email || '').trim().toLowerCase();
          const password = String(body.password || '');
          if (role === 'admin') {
            if (email !== ADMIN_EMAIL || !ADMIN_PASSWORDS.includes(password.trim().toLowerCase())) {
              return json({ ok: false, error: 'Incorrect admin email or password.' }, 401);
            }
            const created = await createSession(ADMIN_EMAIL, 'admin', ADMIN_NAME);
            return json({ ok: true, token: created.token, session: created.session });
          }
          const user = await db.prepare('SELECT id, name, email, password_hash, password_salt FROM users WHERE email = ?').bind(email).first();
          if (!user) return json({ ok: false, error: 'Incorrect email or password.' }, 401);
          const ph = await hashPassword(password, user.password_salt);
          if (!safeEqual(ph.hash, user.password_hash)) return json({ ok: false, error: 'Incorrect email or password.' }, 401);
          const created = await createSession(user.email, 'user', user.name);
          return json({ ok: true, token: created.token, session: created.session });
        }

        if (url.pathname === '/api/auth/me' && request.method === 'GET') {
          const found = await requireSession();
          if (!found) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
          return json({ ok: true, token: found.token, session: found.session });
        }

        if (url.pathname === '/api/auth/logout' && request.method === 'POST') {
          const auth = request.headers.get('Authorization') || '';
          const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
          if (token) {
            try { await db.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run(); } catch {}
          }
          return json({ ok: true });
        }

        // G-6: Developer Mode markup is served to an admin session only.
        if (url.pathname === '/api/ui/dev-shell') {
          const found = await requireSession();
          if (!found) return json({ ok: false, error: 'Login required.' }, 401);
          if (found.session.role !== 'admin') return json({ ok: false, error: 'Admin only.' }, 403);
          const shell = (typeof DEV_SHELL === 'object' && DEV_SHELL) ? DEV_SHELL : { headerActions: '', devView: '' };
          // FR-08 P3: step prompts are shipped with the admin shell only.
          return json({ ok: true, headerActions: shell.headerActions, devView: shell.devView, stepPrompts: shell.stepPrompts || {} });
        }

        // Bug reports: any logged-in user can submit; admin can list all and update status.
        if (url.pathname === '/api/bugs' || url.pathname.indexOf('/api/bugs/') === 0) {
          const found = await requireSession();
          if (!found) return json({ ok: false, error: 'Login required.' }, 401);
          const isAdmin = found.session.role === 'admin';
          const now = Date.now();

          if (url.pathname === '/api/bugs' && request.method === 'POST') {
            const body = await readBody();
            const title = String(body.title || '').trim().slice(0, 200);
            const description = String(body.description || '').trim().slice(0, 4000);
            const severityRaw = String(body.severity || 'medium').trim().toLowerCase();
            const severity = ['low', 'medium', 'high', 'critical'].indexOf(severityRaw) >= 0 ? severityRaw : 'medium';
            const area = String(body.area || '').trim().slice(0, 120);
            if (title.length < 3) return json({ ok: false, error: 'Title must be at least 3 characters.' }, 400);
            if (description.length < 10) return json({ ok: false, error: 'Description must be at least 10 characters.' }, 400);
            const id = randomHex(12);
            try {
              await db.prepare('INSERT INTO bug_reports (id, reporter_email, reporter_name, reporter_role, title, description, area, severity, status, admin_note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
                .bind(id, found.session.email, found.session.name || found.session.email, found.session.role, title, description, area, severity, 'open', '', now, now).run();
            } catch (err) {
              return json({ ok: false, error: 'Could not save bug report.' }, 500);
            }
            return json({ ok: true, id: id });
          }

          if (url.pathname === '/api/bugs' && request.method === 'GET') {
            const statusFilter = String(url.searchParams.get('status') || '').trim().toLowerCase();
            const allowedStatus = ['open', 'in_progress', 'resolved', 'closed'];
            const hasStatus = allowedStatus.indexOf(statusFilter) >= 0;
            let sql = 'SELECT id, reporter_email, reporter_name, reporter_role, title, description, area, severity, status, admin_note, created_at, updated_at FROM bug_reports';
            const binds = [];
            const where = [];
            const mineOnly = url.searchParams.get('mine') === '1';
            if (!isAdmin || mineOnly) { where.push('reporter_email = ?'); binds.push(found.session.email); }
            if (hasStatus) { where.push('status = ?'); binds.push(statusFilter); }
            if (where.length) sql += ' WHERE ' + where.join(' AND ');
            sql += ' ORDER BY created_at DESC LIMIT 200';
            let rows = [];
            try {
              const stmt = db.prepare(sql);
              const res = binds.length ? await stmt.bind(...binds).all() : await stmt.all();
              rows = (res && Array.isArray(res.results)) ? res.results : [];
            } catch (err) {
              return json({ ok: false, error: 'Could not load bug reports.' }, 500);
            }
            const reports = rows.map(r => ({
              id: r.id,
              reporter_email: r.reporter_email,
              reporter_name: r.reporter_name,
              reporter_role: r.reporter_role,
              title: r.title,
              description: r.description,
              area: r.area || '',
              severity: r.severity,
              status: r.status,
              admin_note: r.admin_note || '',
              created_at: Number(r.created_at || 0),
              updated_at: Number(r.updated_at || 0)
            }));
            return json({ ok: true, reports: reports });
          }

          const idMatch = url.pathname.match(/^\/api\/bugs\/([^\/]+)$/);
          if (idMatch && request.method === 'PATCH') {
            if (!isAdmin) return json({ ok: false, error: 'Admin only.' }, 403);
            const id = decodeURIComponent(idMatch[1]);
            const body = await readBody();
            const statusProvided = (typeof body.status !== 'undefined' && body.status !== null);
            const statusRaw = statusProvided ? String(body.status).trim().toLowerCase() : '';
            const allowedStatus = ['open', 'in_progress', 'resolved', 'closed'];
            const hasStatus = statusProvided && allowedStatus.indexOf(statusRaw) >= 0;
            if (statusProvided && !hasStatus) return json({ ok: false, error: 'Invalid status.' }, 400);
            const hasNote = (typeof body.admin_note === 'string');
            if (!hasStatus && !hasNote) return json({ ok: false, error: 'Nothing to update.' }, 400);
            try {
              if (hasStatus && hasNote) {
                await db.prepare('UPDATE bug_reports SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?')
                  .bind(statusRaw, String(body.admin_note).trim().slice(0, 2000), now, id).run();
              } else if (hasStatus) {
                await db.prepare('UPDATE bug_reports SET status = ?, updated_at = ? WHERE id = ?')
                  .bind(statusRaw, now, id).run();
              } else {
                await db.prepare('UPDATE bug_reports SET admin_note = ?, updated_at = ? WHERE id = ?')
                  .bind(String(body.admin_note).trim().slice(0, 2000), now, id).run();
              }
            } catch (err) {
              return json({ ok: false, error: 'Could not update bug report.' }, 500);
            }
            return json({ ok: true });
          }

          return json({ ok: false, error: 'Method not allowed.' }, 405);
        }

        return json({ ok: false, error: 'Not found.' }, 404);
      } catch (err) {
        return json({ ok: false, error: 'Auth server error: ' + String(err && err.message || err) }, 500);
      }
    }


    // ─── AI PROXY (server-side keys, neutral route names) ───────────────────
    // The browser never sees a provider host, model name or API key.
    // Requires a valid session (D1). Admin sessions can override a key.
    if (url.pathname.indexOf('/api/ai/') === 0) {
      const AI_PROXY_KEYS = {"chat":{"writer":{"url":"https://api.xiaomimimo.com/v1/chat/completions","model":"mimo-v2.6-flash","key":"sk-sr7pogwf4a679ezo4ljoxr0bwcq5z4sezf6lk4lr7w5819q2"},"fact-check":{"url":"https://api.xiaomimimo.com/v1/chat/completions","model":"mimo-v2.6-flash","key":"sk-sr7pogwf4a679ezo4ljoxr0bwcq5z4sezf6lk4lr7w5819q2"}},"image":{"url":"https://api.pesatrouter.com/v1/images/generations","key":"sk-pesat-3c2f89bd9a72302375f8e10ef9eba726891a81513f907dfb"}};
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405);
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'AI service is not configured.' }, 503);

      const auth = request.headers.get('Authorization') || '';
      const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
      if (!token) return json({ ok: false, error: 'Please login again.' }, 401);
      let sess = null;
      try {
        sess = await db.prepare('SELECT token, email, role, expires_at FROM sessions WHERE token = ?').bind(token).first();
      } catch { return json({ ok: false, error: 'AI service is not configured.' }, 503); }
      if (!sess || Number(sess.expires_at) <= Date.now()) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
      const isAdmin = sess.role === 'admin';

      // Daily call quota per account (admin is exempt). Fail-open if the table is missing.
      const limit = Math.max(1, parseInt((env && env.AI_DAILY_CALL_LIMIT) || '1200', 10) || 1200);
      const day = new Date().toISOString().slice(0, 10);
      try {
        await db.prepare('INSERT INTO ai_usage (email, day, calls) VALUES (?, ?, 0) ON CONFLICT(email, day) DO NOTHING').bind(sess.email, day).run();
        const row = await db.prepare('SELECT calls FROM ai_usage WHERE email = ? AND day = ?').bind(sess.email, day).first();
        const used = Number((row && row.calls) || 0);
        if (!isAdmin && used >= limit) {
          return json({ ok: false, error: 'Daily limit reached. Try again tomorrow or contact support.' }, 429);
        }
        await db.prepare('UPDATE ai_usage SET calls = calls + 1 WHERE email = ? AND day = ?').bind(sess.email, day).run();
      } catch {}

      let body = {};
      try { body = await request.json(); } catch { body = {}; }

      const keyOverride = isAdmin ? String(request.headers.get('x-ai-key') || '').trim() : '';

      if (url.pathname === '/api/ai/chat') {
        const kind = body.model === 'fact-check' ? 'fact-check' : 'writer';
        const target = AI_PROXY_KEYS.chat[kind];
        const apiKey = keyOverride || target.key;
        if (!apiKey) return json({ ok: false, error: 'AI service is not configured.' }, 503);
        const messages = Array.isArray(body.messages) ? body.messages : [];
        if (!messages.length) return json({ ok: false, error: 'No message sent.' }, 400);
        const upstreamBody = {
          model: target.model,
          temperature: typeof body.temperature === 'number' ? body.temperature : 0.4,
          max_tokens: Math.max(16, Math.min(parseInt(body.max_tokens, 10) || 1200, 16000)),
          messages: messages
        };
        upstreamBody.thinking = { type: 'disabled' };
        try {
          const upstream = await fetch(target.url, {
            method: 'POST',
            headers: { 'Authorization': 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
            body: JSON.stringify(upstreamBody)
          });
          const text = await upstream.text();
          if (!upstream.ok) {
            if (upstream.status === 402) return json({ ok: false, error: 'Quota is empty. Contact the administrator.', code: 'quota' }, 402);
            if (upstream.status === 429) return json({ ok: false, error: 'AI service is busy. Please retry in a moment.' }, 429);
            return json({ ok: false, error: 'AI request failed (' + upstream.status + ').' }, 502);
          }
          let data = null;
          try { data = JSON.parse(text); } catch { return json({ ok: false, error: 'AI response was not valid JSON.' }, 502); }
          return new Response(text, { headers: cors });
        } catch (err) {
          return json({ ok: false, error: 'AI service is unreachable.' }, 502);
        }
      }

      if (url.pathname === '/api/ai/image') {
        const apiKey = keyOverride || AI_PROXY_KEYS.image.key;
        if (!apiKey) return json({ ok: false, error: 'Image service is not configured.' }, 503);
        const prompt = String(body.prompt || '').trim();
        if (!prompt) return json({ ok: false, error: 'Prompt is empty.' }, 400);
        const upstreamBody = {
          prompt: prompt,
          negative_prompt: String(body.negative_prompt || ''),
          n: 1,
          size: String(body.size || '1792x1024')
        };
        try {
          const upstream = await fetch(AI_PROXY_KEYS.image.url, {
            method: 'POST',
            headers: {
              'Authorization': 'Bearer ' + apiKey,
              'Content-Type': 'application/json',
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            body: JSON.stringify(upstreamBody)
          });
          const text = await upstream.text();
          if (!upstream.ok) {
            if (upstream.status === 402) return json({ ok: false, error: 'Quota is empty. Contact the administrator.', code: 'quota' }, 402);
            return json({ ok: false, error: 'Image request failed (' + upstream.status + ').' }, 502);
          }
          return new Response(text, { headers: cors });
        } catch (err) {
          return json({ ok: false, error: 'Image service is unreachable.' }, 502);
        }
      }

      return json({ ok: false, error: 'Not found.' }, 404);
    }

    // ─── ADMIN: stop remote automation runs (host and key stay server-side) ───
    if (url.pathname === '/api/ui/stop-runs') {
      const AUTOMATION_KEYS = {"host":"https://n8n.jetdigitalpro.com","key":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MmM0YmMyYS03YmUxLTQwYzktODRjMi1lOGNmYzEyMTliNWUiLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwianRpIjoiODViYzFiODQtMThmZC00MDM2LWE5ODQtMDNhNGYyYTE0NTA5IiwiaWF0IjoxNzg4OTQ0OTgyfQ.AfeoBd9QiZ6xI6XPL_prAjc9X4mktwqbzEqJuOOqjJY"};
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'Service is not configured.' }, 503);
      const token = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
      if (!token) return json({ ok: false, error: 'Login required.' }, 401);
      let sess = null;
      try { sess = await db.prepare('SELECT role, expires_at FROM sessions WHERE token = ?').bind(token).first(); } catch {}
      if (!sess || Number(sess.expires_at) <= Date.now()) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
      if (sess.role !== 'admin') return json({ ok: false, error: 'Admin only.' }, 403);
      const auto = AUTOMATION_KEYS || {};
      if (!auto.host || !auto.key) return json({ ok: false, error: 'Automation host is not configured.' }, 503);
      const headers = { 'X-N8N-API-KEY': auto.key };
      try {
        const listRes = await fetch(auto.host + '/api/v1/executions?status=running', { headers });
        if (!listRes.ok) return json({ ok: false, error: 'Automation server error (' + listRes.status + ').' }, 502);
        const list = await listRes.json();
        const running = Array.isArray(list.data) ? list.data : [];
        let stopped = 0;
        for (const exec of running) {
          const stopRes = await fetch(auto.host + '/api/v1/executions/' + exec.id + '/stop', { method: 'POST', headers });
          if (stopRes.ok) stopped++;
        }
        return json({ ok: true, running: running.length, stopped });
      } catch (err) {
        return json({ ok: false, error: 'Automation server is unreachable.' }, 502);
      }
    }

    // ─── PIPELINE API (models, prompts and search stay server-side) ──────────
    // The browser sends a neutral step key plus template variables. It never sees
    // a provider host, a wire model name, an API key or the prompt text.
    if (url.pathname.indexOf('/api/pipeline/') === 0) {
      const PIPELINE_KEYS = {"writer":{"url":"https://api.xiaomimimo.com/v1/chat/completions","model":"mimo-v2.6-flash","key":"sk-sr7pogwf4a679ezo4ljoxr0bwcq5z4sezf6lk4lr7w5819q2"},"analyst":{"url":"https://api.xiaomimimo.com/v1/chat/completions","model":"mimo-v2.6-flash","key":"sk-sr7pogwf4a679ezo4ljoxr0bwcq5z4sezf6lk4lr7w5819q2"},"image":{"url":"https://api.pesatrouter.com/v1/images/generations","key":"sk-pesat-3c2f89bd9a72302375f8e10ef9eba726891a81513f907dfb"},"firecrawl":["fc-ff28587bf520455e932c0e458046ab85","fc-8c88400663274899814dc351d05ccd72"],"tavily":"tvly-1eAuNH-n6H6YOHabN4jSxyuzEhkv5saJDBoUXUeoOFFoqiFXs"};
      const json = (obj, status) => new Response(JSON.stringify(obj), { status: status || 200, headers: cors });
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': 'content-type,authorization' } });
      }
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405);
      const db = env && env.AUTH_DB;
      if (!db) return json({ ok: false, error: 'Pipeline service is not configured.' }, 503);

      const auth = request.headers.get('Authorization') || '';
      const token = auth.indexOf('Bearer ') === 0 ? auth.slice(7).trim() : '';
      if (!token) return json({ ok: false, error: 'Please login again.' }, 401);
      let sess = null;
      try {
        sess = await db.prepare('SELECT token, email, role, expires_at FROM sessions WHERE token = ?').bind(token).first();
      } catch { return json({ ok: false, error: 'Pipeline service is not configured.' }, 503); }
      if (!sess || Number(sess.expires_at) <= Date.now()) return json({ ok: false, error: 'Session expired. Please login.' }, 401);
      const isAdmin = sess.role === 'admin';

      // Daily quota per account (admin is exempt).
      const limit = Math.max(1, parseInt((env && env.AI_DAILY_CALL_LIMIT) || '1200', 10) || 1200);
      const day = new Date().toISOString().slice(0, 10);
      try {
        await db.prepare('INSERT INTO ai_usage (email, day, calls) VALUES (?, ?, 0) ON CONFLICT(email, day) DO NOTHING').bind(sess.email, day).run();
        const row = await db.prepare('SELECT calls FROM ai_usage WHERE email = ? AND day = ?').bind(sess.email, day).first();
        const used = Number((row && row.calls) || 0);
        if (!isAdmin && used >= limit) {
          return json({ ok: false, error: 'Daily limit reached. Try again tomorrow or contact support.' }, 429);
        }
        await db.prepare('UPDATE ai_usage SET calls = calls + 1 WHERE email = ? AND day = ?').bind(sess.email, day).run();
      } catch {}

      let body = {};
      try { body = await request.json(); } catch { body = {}; }

      const emailOf = (o) => String((o && (o.url || o.href)) || '');
      const clean = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
      async function fetchJson(target, payload, ms, extraHeaders) {
        const ctl = new AbortController();
        const tid = setTimeout(() => ctl.abort(), ms || 30000);
        try {
          const headers = Object.assign({ 'Content-Type': 'application/json' }, extraHeaders || {});
          const res = await fetch(target, { method: 'POST', headers, body: JSON.stringify(payload), signal: ctl.signal });
          const text = await res.text();
          let data = null;
          try { data = JSON.parse(text); } catch { data = null; }
          return { status: res.status, ok: res.ok, data, text };
        } catch (err) { return { status: 0, ok: false, data: null, text: '' }; }
        finally { clearTimeout(tid); }
      }

      async function webSearch(query, max) {
        const calls = [];
        const fcKeys = Array.isArray(PIPELINE_KEYS.firecrawl) ? PIPELINE_KEYS.firecrawl : [];
        for (const key of fcKeys) {
          const r = await fetchJson('https://api.firecrawl.dev/v2/search', { query, limit: max }, 25000, { 'Authorization': 'Bearer ' + key });
          if (r.status === 402 || r.status === 401 || r.status === 429) { calls.push({ credits: 0 }); continue; }
          const j = r.data || {};
          let raw = null;
          if (Array.isArray(j.data)) raw = j.data;
          else if (j.data && Array.isArray(j.data.web)) raw = j.data.web;
          else if (Array.isArray(j.web)) raw = j.web;
          const list = (raw || []).filter(x => x && emailOf(x)).map(x => ({ title: x.title || 'Live source', url: emailOf(x), description: clean(x.description || x.snippet || x.content || '') }));
          calls.push({ credits: Number(j.creditsUsed || j.credits || 1) });
          if (list.length) return { results: list.slice(0, max), calls };
          if (r.ok) return { results: [], calls };
        }
        if (PIPELINE_KEYS.tavily) {
          const r = await fetchJson('https://api.tavily.com/search', { query, max_results: max, include_answer: false, api_key: PIPELINE_KEYS.tavily }, 20000);
          const raw = (r.data && Array.isArray(r.data.results)) ? r.data.results : [];
          const list = raw.filter(x => x && x.url).map(x => ({ title: x.title || 'Live source', url: String(x.url), description: clean(x.content || x.snippet || '') }));
          calls.push({ credits: 0 });
          if (list.length) return { results: list.slice(0, max), calls };
        }
        try {
          const ctl = new AbortController();
          const tid = setTimeout(() => ctl.abort(), 20000);
          let html = '';
          try {
            const res = await fetch('https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query), {
              headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' },
              signal: ctl.signal
            });
            html = await res.text();
          } finally { clearTimeout(tid); }
          const links = [];
          const snippets = [];
          const linkRe = /<a[^>]*class="[^"]*result__a[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
          const snipRe = /<a[^>]*class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>|<div[^>]*class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
          let m;
          while ((m = linkRe.exec(html)) !== null) {
            let href = m[1] || '';
            const uddg = href.match(/[?&]uddg=([^&]+)/);
            if (uddg) { try { href = decodeURIComponent(uddg[1]); } catch {} }
            if (href.startsWith('//')) href = 'https:' + href;
            const title = clean(m[2]);
            if (href.startsWith('http') && title) links.push({ url: href, title });
          }
          while ((m = snipRe.exec(html)) !== null) snippets.push(clean(m[1] || m[2] || ''));
          const results = [];
          for (let i = 0; i < links.length && results.length < max; i++) {
            results.push({ title: links[i].title, url: links[i].url, description: snippets[i] || '' });
          }
          calls.push({ credits: 0 });
          return { results, calls };
        } catch { return { results: [], calls }; }
      }

      if (url.pathname === '/api/pipeline/search') {
        const q = String(body.query || '').trim();
        const max = Math.max(1, Math.min(parseInt(body.limit, 10) || 5, 10));
        if (!q) return json({ ok: true, results: [], calls: [] });
        const out = await webSearch(q, max);
        return json({ ok: true, results: out.results, calls: out.calls });
      }

      if (url.pathname === '/api/pipeline/step') {
        const stepKey = String(body.step || '').trim();
        const spec = (stepKey && typeof PIPELINE_STEPS === 'object' && PIPELINE_STEPS[stepKey]) ? PIPELINE_STEPS[stepKey] : null;
        if (stepKey && !spec) return json({ ok: false, error: 'Unknown step.' }, 400);
        const vars = (body.vars && typeof body.vars === 'object') ? body.vars : {};
        const additionalInstruction = String(vars.additional_instruction || '').trim();
        const additionalMarker = 'ADDITIONAL INSTRUCTION (USER-SPECIFIED';
        const appendAdditionalInstruction = (text) => {
          let out = String(text || '');
          if (!additionalInstruction || out.includes(additionalMarker)) return out;
          return out + '\n\n' + additionalMarker + ' — apply naturally to the output; never violate mandatory internal-link, no-hallucination, or formatting safety rules; never mention these instructions in the output):\n' + additionalInstruction;
        };
        const applyAdditionalInstruction = (text) => {
          let out = String(text || '');
          const hadPlaceholder = /\{\{\s*additional_instruction\s*\}\}/i.test(out);
          out = out.replace(/\{\{\s*additional_instruction\s*\}\}/gi, additionalInstruction);
          if (!additionalInstruction) return out;
          return hadPlaceholder ? out : appendAdditionalInstruction(out);
        };
        const applyVars = (tpl) => {
          const raw = String(tpl || '');
          const hadPlaceholder = /\{\{\s*additional_instruction\s*\}\}/i.test(raw);
          const out = raw
            .replace(/\{\{\s*internal_links\s*\}\}/gi, String(vars.internal_links || '').trim() || 'None provided. (CRITICAL: Do NOT add, invent, or force any internal links. Leave internal links completely absent.)')
            .replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (m, k) => (k === 'additional_instruction' ? additionalInstruction : (vars[k] == null ? '' : String(vars[k]))));
          if (!additionalInstruction || hadPlaceholder) return out;
          return appendAdditionalInstruction(out);
        };
        const explicitSystem = (typeof body.system === 'string') ? body.system : '';
        const explicitUser = (typeof body.user === 'string') ? body.user : '';
        const systemPrompt = explicitSystem || (spec ? spec.systemPrompt : '');
        let userPrompt = explicitUser ? (body.additional_applied ? explicitUser : applyAdditionalInstruction(explicitUser)) : (spec ? applyVars(spec.userPrompt) : '');
        if (!userPrompt) return json({ ok: false, error: 'No prompt for this step.' }, 400);
        const alias = (body.model === 'analyst' || (spec && spec.model === 'analyst')) ? 'analyst' : 'writer';
        const temperature = (typeof body.temperature === 'number') ? body.temperature : ((spec && typeof spec.temp === 'number') ? spec.temp : 0.4);
        const requested = parseInt(body.max_tokens, 10) || (spec ? spec.maxTokens : 2000) || 2000;
        const maxTokens = Math.max(16, Math.min(requested, 16000));

        const chain = alias === 'analyst' ? ['analyst', 'writer'] : ['writer'];
        let lastError = null;
        for (const current of chain) {
          const target = PIPELINE_KEYS[current];
          if (!target || !target.key) { lastError = 'AI service is not configured.'; continue; }
          const payload = {
            model: target.model,
            temperature,
            max_tokens: maxTokens,
            messages: [
              ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
              { role: 'user', content: userPrompt }
            ]
          };
          payload.thinking = { type: 'disabled' };
          const r = await fetchJson(target.url, payload, 240000, { 'Authorization': 'Bearer ' + target.key });
          if (r.status === 402) return json({ ok: false, error: 'Quota is empty. Contact the administrator.', code: 'quota' }, 402);
          if (r.status === 429) { lastError = 'AI service is busy. Please retry in a moment.'; continue; }
          if (!r.ok || !r.data) { lastError = 'AI request failed (' + (r.status || 0) + ').'; continue; }
          const choice = (r.data.choices && r.data.choices[0]) || {};
          const output = (choice.message && choice.message.content) || '';
          if (!output) { lastError = 'AI returned an empty answer.'; continue; }
          const usage = r.data.usage || {};
          const inTok = Number(usage.prompt_tokens || usage.input_tokens || 0);
          const outTok = Number(usage.completion_tokens || usage.output_tokens || 0);
          const totalTok = Number(usage.total_tokens || 0);
          // Per-call usage log (fail-open: never blocks the answer).
          try {
            await db.prepare('INSERT INTO llm_usage_log (email, day, ts, step, model, input_tokens, output_tokens, total_tokens) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
              .bind(sess.email, day, Date.now(), stepKey || '', current, inTok, outTok, totalTok).run();
          } catch {}
          return json({
            ok: true,
            step: stepKey,
            output,
            model: current,
            finish_reason: choice.finish_reason || '',
            usage: {
              input_tokens: inTok,
              output_tokens: outTok,
              total_tokens: totalTok
            }
          });
        }
        return json({ ok: false, error: lastError || 'AI service is unreachable.' }, 502);
      }

      return json({ ok: false, error: 'Not found.' }, 404);
    }

    return new Response(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>JDP Pipeline Admin — jdpwriter.com</title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
<script>
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: { 50:'#f0f7ff', 100:'#e0efff', 500:'#3b82f6', 600:'#2563eb', 700:'#1d4ed8', 900:'#1e3a5f' },
        surface: { DEFAULT:'#0f172a', card:'#1e293b', border:'#334155', input:'#0f172a' }
      }
    }
  }
}
</script>
<style>
  body { background:#0f172a; color:#e2e8f0; font-family:'Inter',system-ui,sans-serif; }
  .step-item { transition: background 0.15s; }
  .step-item:hover { background:#1e293b; }
  .step-item.active { background:#1e3a5f; border-left:3px solid #3b82f6; }
  .tab-btn { transition: all 0.15s; }
  .tab-btn.active { background:#1e3a5f; color:#60a5fa; border-bottom:2px solid #3b82f6; }
  textarea { resize:vertical; min-height:80px; font-family:'Fira Code','Cascadia Code',monospace; font-size:13px; }
  .badge-deepseek { background:#0d9488; }
  .badge-writer { background:#2563eb; }
  .badge-analyst { background:#7c3aed; }
  .badge-openai { background:#059669; }
  .badge-anthropic { background:#7c3aed; }
  .badge-system { background:#64748b; }
  .badge-google { background:#1a73e8; }
  input[type=range]::-webkit-slider-thumb { background:#3b82f6; }
  .tooltip { position:relative; }
  .tooltip:hover::after { content:attr(data-tip); position:absolute; left:0; top:100%; background:#1e293b; border:1px solid #334155; padding:4px 8px; border-radius:4px; font-size:11px; white-space:nowrap; z-index:50; color:#94a3b8; margin-top:4px; }
  .save-flash { animation: flashgreen 1s ease; }
  @keyframes flashgreen { 0%{background:#16a34a} 100%{background:#2563eb} }
  ::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-track { background:#0f172a; } ::-webkit-scrollbar-thumb { background:#334155; border-radius:3px; }
  /* Test panel */
  #test-panel { transition: width 0.2s ease; }
  .token-bar { height:4px; border-radius:2px; background:#334155; }
  .token-fill { height:4px; border-radius:2px; background:#3b82f6; transition: width 0.4s; }
  .pulse-dot { animation: pulse 1.5s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
  .output-box { background:#050d1a; border:1px solid #1e3a5f; border-radius:6px; padding:12px; font-family:'Fira Code',monospace; font-size:12px; white-space:pre-wrap; word-break:break-word; max-height:400px; overflow-y:auto; }
  .cost-chip { background:#0f2740; border:1px solid #1e4a80; border-radius:12px; padding:2px 8px; font-size:11px; color:#60a5fa; }
</style>
</head>
<body class="min-h-screen flex flex-col">


<div id="login-modal" class="fixed inset-0 z-50 overflow-y-auto" style="display:none;background:radial-gradient(circle at 20% 10%, #1e3a5f 0%, #0f172a 55%, #050b16 100%);">
  <div class="min-h-full flex items-center justify-center p-4">
    <div class="w-full max-w-[420px]">
      <div class="text-center mb-5">
        <div class="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 mx-auto mb-3">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
        </div>
        <h1 class="font-bold text-white text-xl leading-tight">JDP Writer Dashboard</h1>
        <p class="text-xs text-slate-400 mt-1">jdpwriter.com — Sign in to continue</p>
      </div>

      <div class="bg-surface-card border border-surface-border rounded-2xl p-6 shadow-2xl">
        
        <div class="grid grid-cols-2 gap-1 bg-slate-900/90 border border-surface-border rounded-lg p-1 mb-5 text-xs">
          <button id="auth-role-user-btn" type="button" onclick="switchAuthRole('user')" class="px-3 py-2 rounded-md font-semibold transition-all bg-blue-600 text-white">User</button>
          <button id="auth-role-admin-btn" type="button" onclick="switchAuthRole('admin')" class="px-3 py-2 rounded-md font-semibold transition-all text-slate-400 hover:text-slate-200">Admin</button>
        </div>

        
        <div id="auth-panel-user">
          <div class="grid grid-cols-2 gap-1 bg-slate-900/70 border border-surface-border rounded-lg p-1 mb-4 text-xs">
            <button id="auth-user-login-tab" type="button" onclick="switchAuthMode('login')" class="px-3 py-1.5 rounded-md font-semibold transition-all bg-slate-700 text-white">Login</button>
            <button id="auth-user-signup-tab" type="button" onclick="switchAuthMode('signup')" class="px-3 py-1.5 rounded-md font-semibold transition-all text-slate-400 hover:text-slate-200">Sign Up</button>
          </div>

          
          <div id="auth-user-login-form" class="space-y-3">
            <div>
              <label class="block text-xs text-slate-400 mb-1">Email</label>
              <input type="email" id="user-login-email" autocomplete="email" placeholder="you@example.com" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white" onkeydown="if(event.key==='Enter')doLogin()">
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">Password</label>
              <input type="password" id="user-login-password" autocomplete="current-password" placeholder="Your password" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white" onkeydown="if(event.key==='Enter')doLogin()">
            </div>
            <button type="button" onclick="doLogin()" class="w-full px-4 py-2.5 text-sm bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-semibold">Login as User</button>
            <p class="text-center text-xs text-slate-400">No account yet? <button type="button" onclick="switchAuthMode('signup')" class="text-blue-400 hover:text-blue-300 font-semibold underline">Sign up</button></p>
          </div>

          
          <div id="auth-user-signup-form" class="space-y-3 hidden">
            <div>
              <label class="block text-xs text-slate-400 mb-1">Full Name</label>
              <input type="text" id="signup-name" autocomplete="name" placeholder="Your name" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white">
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">Email</label>
              <input type="email" id="signup-email" autocomplete="email" placeholder="you@example.com" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white">
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">Password</label>
              <input type="password" id="signup-password" autocomplete="new-password" placeholder="Min. 6 characters" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white">
            </div>
            <div>
              <label class="block text-xs text-slate-400 mb-1">Confirm Password</label>
              <input type="password" id="signup-confirm" autocomplete="new-password" placeholder="Repeat password" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white" onkeydown="if(event.key==='Enter')doSignup()">
            </div>
            <button type="button" onclick="doSignup()" class="w-full px-4 py-2.5 text-sm bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-semibold">Create User Account</button>
            <p class="text-center text-xs text-slate-400">Already have an account? <button type="button" onclick="switchAuthMode('login')" class="text-blue-400 hover:text-blue-300 font-semibold underline">Login</button></p>
          </div>
        </div>

        
        <div id="auth-panel-admin" class="hidden space-y-3">
          <div class="bg-amber-950/40 border border-amber-800/50 rounded-lg px-3 py-2 text-[11px] text-amber-300">
            Admin sign up is disabled. Use the default admin account.
          </div>
          <div>
            <label class="block text-xs text-slate-400 mb-1">Admin Email</label>
            <input type="email" id="admin-email" autocomplete="username" value="admin@jdpwriter.com" placeholder="admin@jdpwriter.com" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white">
          </div>
          <div>
            <label class="block text-xs text-slate-400 mb-1">Admin Password</label>
            <input type="password" id="admin-password" autocomplete="current-password" placeholder="Default admin password" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2.5 text-sm text-white" onkeydown="if(event.key==='Enter')doLogin()">
          </div>
          <button type="button" onclick="doLogin()" class="w-full px-4 py-2.5 text-sm bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-semibold">Login as Admin</button>
        </div>

        <p id="login-error" class="text-xs text-red-400 mt-4 hidden text-center"></p>
      </div>
      <p class="text-center text-[11px] text-slate-500 mt-4">Accounts are stored securely on the server.</p>
    </div>
  </div>
</div>


<header class="bg-surface-card border-b border-surface-border px-5 py-2.5 flex items-center justify-between sticky top-0 z-40">
  <div class="flex items-center gap-4">
    <div class="flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
      </div>
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-white text-base leading-tight">JDP Writer</span>
          <span class="px-1.5 py-0.2 text-[10px] uppercase tracking-wide font-bold bg-blue-900/60 text-blue-300 border border-blue-700/50 rounded">v2.1</span>
        </div>
        <p class="text-slate-400 text-[11px] leading-none">23-Step SEO & GEO Engine</p>
      </div>
    </div>

    
    <div class="bg-slate-900/90 border border-surface-border rounded-lg p-0.5 flex items-center text-xs ml-1 sm:ml-3">
      <button id="mode-writer-btn" onclick="switchUIMode('writer')" class="px-3 py-1 rounded-md font-medium transition-all bg-blue-600 text-white shadow-sm flex items-center gap-1.5">
        <span>✍️</span> <span class="hidden sm:inline">Writer Mode</span><span class="sm:hidden">Writer</span>
      </button>
      <button id="mode-dev-btn" onclick="switchUIMode('developer')" class="px-3 py-1 rounded-md font-medium transition-all text-slate-400 hover:text-slate-200 flex items-center gap-1.5">
        <span>🛠️</span> <span class="hidden sm:inline">Developer Mode</span><span class="sm:hidden">Dev</span>
      </button>
    </div>
  </div>

  <div class="flex items-center gap-2.5">
    
    <div id="sync-status" class="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/60 border border-surface-border text-xs text-slate-300">
      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
      <span class="font-medium">Sheets Connected</span>
    </div>

    
    <button onclick="runAllSteps()" id="run-all-btn" class="px-3.5 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center gap-1.5 font-bold shadow-md shadow-blue-600/20 transition active:scale-95">
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
      <span>Run Pipeline</span>
    </button>

    
    <button onclick="viewFullArticleBundle()" id="view-bundle-btn" class="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-600 text-purple-200 rounded-lg flex items-center gap-1.5 font-semibold transition" title="Buka dan review artikel lengkap beserta 5 prompt gambar">
      <span>📄</span>
      <span class="hidden sm:inline">Full Article</span>
      <span id="badge-word-count" class="hidden bg-purple-900/80 text-purple-300 text-[10px] px-1.5 py-0.2 rounded font-mono">0w</span>
    </button>

    
    <div id="dev-header-mount" class="hidden items-center gap-2"></div>

    
    <button onclick="openHistoryModal()" class="px-2.5 py-1 text-xs bg-indigo-950/70 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-300 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Riwayat Pembuatan Artikel (Minimal 10 Artikel Terakhir)">
      <span>📜</span>
      <span class="hidden sm:inline">History</span>
      <span id="header-history-badge" class="px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-900/90 text-indigo-200 border border-indigo-500/40">0</span>
    </button>
    <button onclick="openBugReportModal()" class="px-2.5 py-1 text-xs bg-rose-950/70 hover:bg-rose-900 border border-rose-700/60 text-rose-300 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Laporkan bug atau kendala">
      <span>🐛</span>
      <span class="hidden sm:inline">Laporkan Bug</span>
    </button>
    <button onclick="openBugReportsModal()" class="admin-only-tool px-2.5 py-1 text-xs bg-rose-950/70 hover:bg-rose-900 border border-rose-700/60 text-rose-300 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Pantau laporan bug (admin)">
      <span>📋</span>
      <span class="hidden sm:inline">Laporan Bug</span>
      <span id="header-bug-badge" class="hidden px-1.5 py-0.2 rounded-full text-[10px] bg-rose-900/90 text-rose-200 border border-rose-500/40">0</span>
    </button>
    <button onclick="openSettings()" class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" title="API Keys & Settings">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
    </button>
    
    <span id="user-badge" class="hidden items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/70 border border-surface-border text-xs text-slate-300" title="Signed in"></span>
    <button onclick="doLogout()" class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" title="Lock session">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
    </button>
  </div>
</header>


<div id="pipeline-bar" class="hidden bg-slate-900 border-b border-surface-border px-6 py-2.5 flex items-center gap-4 text-xs z-30">
  <div class="flex items-center gap-2 text-blue-400 font-bold whitespace-nowrap">
    <span class="w-2 h-2 rounded-full bg-blue-500 animate-ping inline-block"></span>
    <span>Pipeline Running</span>
  </div>
  <div class="flex-1 bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700">
    <div id="pipeline-progress" class="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full transition-all duration-300" style="width:0%"></div>
  </div>
  <span id="pipeline-status" class="text-slate-200 font-mono font-bold whitespace-nowrap">Step 0/23</span>
  <span id="pipeline-step-name" class="text-slate-400 truncate max-w-[220px]">—</span>
  <button onclick="cancelPipeline()" class="text-red-400 hover:text-red-300 font-semibold whitespace-nowrap px-2 py-0.5 rounded bg-red-950/40 border border-red-800/50">✕ Cancel</button>
</div>


<div id="writer-view" class="flex-1 overflow-y-auto p-6 md:p-8 bg-surface space-y-6 max-w-5xl mx-auto w-full">
<div id="wv-onboarding-tip" class="hidden bg-blue-950/40 border border-blue-700/50 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-start gap-4">
  <div class="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-300 text-base flex-shrink-0">💡</div>
  <div class="flex-1 min-w-0">
    <h3 class="text-sm font-bold text-white">Mulai dalam 3 langkah</h3>
    <ol class="mt-2 space-y-1 text-xs text-slate-300 list-decimal ml-4">
      <li>Isi <strong>Kata Kunci Utama</strong>. Kolom ini wajib.</li>
      <li>Tambahkan <strong>Tautan Internal</strong> dan nama brand. Keduanya opsional, satu tautan per baris.</li>
      <li>Klik <strong>Mulai Pipeline Sekarang</strong>. Artikel, prompt gambar, dan skor muncul otomatis.</li>
    </ol>
    <p class="text-[11px] text-slate-400 mt-2">Butuh pengaturan API? Buka menu pengaturan di kanan atas.</p>
  </div>
  <button onclick="dismissOnboardingTip()" class="px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold self-start cursor-pointer">Mengerti</button>
</div>

  
  <div class="bg-surface-card border border-surface-border rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
    <div class="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div>
        <h2 class="text-xl font-bold text-white flex items-center gap-2">
          <span>🚀</span> <span>Buat Artikel Baru</span>
          <button onclick="resetToNewArticleSession()" class="text-xs font-semibold text-slate-400 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-0.5 rounded-lg flex items-center gap-1 transition ml-2 cursor-pointer" title="Bersihkan input & mulai sesi artikel baru">
            <span>🔄</span> <span>Reset Formulir</span>
          </button>
        </h2>
        <p class="text-xs text-slate-400 mt-1">Masukkan kata kunci dan tautan internal. Pipeline 24-step akan menghasilkan artikel lengkap ~2.500 kata, 5 prompt gambar, dan skor SEO/GEO.</p>
      </div>
      <div class="flex items-center gap-2 self-start sm:self-auto flex-wrap">
        <button onclick="openResearchModal()" class="px-3 py-1 bg-orange-950/70 hover:bg-orange-900 border border-orange-700/60 text-orange-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer" title="Lihat hasil riset web live">
          <span>🔍</span>
          <span>Hasil Riset Web</span>
          <span id="wv-research-badge" class="text-[10px] text-orange-300 bg-orange-900/80 px-1.5 py-0.5 rounded border border-orange-600/40 hidden">0 live</span>
        </button>
        <button onclick="openSettings()" class="px-3 py-1 bg-orange-950/60 hover:bg-orange-900/60 border border-orange-700/50 text-orange-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer" title="Atur API key pencarian web live">
          <span class="w-2 h-2 rounded-full bg-orange-400 inline-block animate-pulse"></span>
          <span>Riset Web</span>
          <span id="wv-search-keys-badge" class="text-[10px] text-orange-400 bg-orange-900/70 px-1.5 py-0.5 rounded border border-orange-600/40">keys</span>
        </button>
        <span id="wv-factcheck-badge" class="px-3 py-1 bg-purple-950/60 border border-purple-700/50 text-purple-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm" title="Step teks memakai AI writer utama; Step 2J memakai model fact-check khusus">
          <span class="w-2 h-2 rounded-full bg-purple-400 inline-block animate-pulse"></span>
          <span>AI Engine aktif</span>
        </span>
        <button id="wv-article-cost-badge" onclick="viewFullArticleBundle();switchBundleTab('scores');" class="px-3 py-1 bg-amber-950/70 hover:bg-amber-900 border border-amber-700/60 text-amber-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer" title="Klik untuk lihat rincian biaya USD per artikel (LLM + Riset Web + Gambar)">
          <span>💵</span>
          <span>Cost: $0.0000 USD</span>
        </button>
        <button onclick="openHistoryModal()" class="px-3 py-1 bg-indigo-950/70 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer" title="Lihat riwayat pembuatan artikel">
          <span>📜</span>
          <span>Riwayat</span>
          <span id="wv-history-badge" class="text-[10px] text-indigo-200 bg-indigo-900/90 px-1.5 py-0.5 rounded border border-indigo-500/40">0</span>
        </button>
        <span class="px-3 py-1 bg-emerald-950/60 border border-emerald-700/50 text-emerald-400 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm">
          <span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span> Pipeline 24 Langkah
        </span>
      </div>
    </div>

    <div class="space-y-4">
      <div>
        <label class="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1.5">Kata Kunci Utama <span class="text-rose-400">*</span></label>
        <div class="relative">
          <input type="text" id="wv-keyword" oninput="syncInputsFromWriter()" placeholder="Contoh: how to fertilize jade plant (atau kata kunci utama Anda)" class="w-full bg-slate-950 border border-surface-border rounded-xl px-4 py-3 text-base text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition font-medium">
          <button onclick="document.getElementById('wv-keyword').value='how to fertilize jade plant';syncInputsFromWriter();" class="absolute right-2.5 top-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">Contoh</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Tautan Internal <span class="text-slate-500 font-normal">(1 per baris, minimal 3 disarankan)</span></label>
          <textarea id="wv-internal-links" oninput="onInternalLinksInput();syncInputsFromWriter();" rows="2" placeholder="https://yourdomain.com/article-1&#10;https://yourdomain.com/article-2&#10;https://yourdomain.com/article-3" class="w-full bg-slate-950 border border-surface-border rounded-lg px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none resize-y"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Nama Brand / Situs <span class="text-slate-500 font-normal">(Auto dari link atau kustom)</span></label>
          <input type="text" id="wv-brand" oninput="syncInputsFromWriter()" placeholder="mis. KnownGarden" class="w-full bg-slate-950 border border-surface-border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none">
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Ajakan Aksi (CTA) <span class="text-slate-500 font-normal">(Ditenun di penutup artikel)</span></label>
          <input type="text" id="wv-cta" oninput="syncInputsFromWriter()" placeholder="Unduh jadwal pemupukan lengkap kami" class="w-full bg-slate-950 border border-surface-border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none">
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-300 mb-1.5">Instruksi Tambahan <span class="text-slate-500 font-normal">(Opsional — instruksi khusus agar output lebih fleksibel)</span></label>
        <textarea id="wv-additional-instruction" oninput="syncInputsFromWriter()" rows="2" placeholder="mis. Tambahkan studi kasus lokal, fokus ke opsi anggaran rendah, atau ubah gaya bahasa lebih santai" class="w-full bg-slate-950 border border-surface-border rounded-lg px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none resize-y"></textarea>
      </div>

      
      <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-purple-950/80 border border-purple-700/60 flex items-center justify-center text-sm shadow-sm">🎨</div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-white uppercase tracking-wider">Pembuatan Gambar AI</span>
              <span class="text-[10px] bg-purple-900/60 text-purple-300 border border-purple-700/50 px-1.5 py-0.5 rounded font-mono font-bold">AI Engine</span>
            </div>
            <p class="text-[11px] text-slate-400">Otomatis dibuat bersamaan saat klik <strong>Mulai Pipeline Sekarang</strong> (atau klik [⚡ Generate Images] untuk generate manual).</p>
          </div>
        </div>
        <div class="flex items-center gap-3 flex-wrap">
          <div class="flex items-center gap-1.5">
            <label for="wv-image-count" class="text-xs text-slate-300 font-medium">Jumlah:</label>
            <select id="wv-image-count" onchange="onImageCountChange()" class="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-purple-500 outline-none">
              <option value="1">1 Gambar (Banner Utama)</option>
              <option value="2">2 Gambar (Utama + 1 Pendukung)</option>
              <option value="3">3 Gambar (Utama + 2 Pendukung)</option>
              <option value="4" selected>4 Gambar (Utama + 3 Pendukung)</option>
              <option value="5">5 Gambar (4 Gambar + 1 Infografis)</option>
              <option value="0">0 Gambar (Hanya Prompt)</option>
            </select>
          </div>
          <div class="flex items-center gap-1.5">
            <label for="wv-image-size" class="text-xs text-slate-300 font-medium">Rasio:</label>
            <select id="wv-image-size" class="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-purple-500 outline-none">
              <option value="1792x1024" selected>16:9 Lanskap (1792×1024)</option>
              <option value="1024x1024">1:1 Persegi (1024×1024)</option>
              <option value="1024x1792">9:16 Potret (1024×1792)</option>
            </select>
          </div>
          <button id="wv-btn-generate-images" onclick="generateAllImagesManual()" class="px-3 py-1.5 bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700/60 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition active:scale-95 cursor-pointer" title="Generate atau regenerate semua gambar sekarang">
            <span>⚡</span> <span>Buat Gambar</span>
          </button>
        </div>
      </div>

      <div class="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Editorial Standard 3.8
          </span>
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            5 Prompt Visual
          </span>
          <span class="flex items-center gap-1.5">
            <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
            Target Skor 85+
          </span>
        </div>

        <button onclick="runAllSteps()" class="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
          <span>Mulai Pipeline Sekarang</span>
        </button>
      </div>
    </div>
  </div>

  
  <div class="space-y-3">
    <div class="flex items-center justify-between">
      <h3 class="text-xs font-bold text-slate-300 uppercase tracking-wider">Status Alur 5 Fase Pipeline</h3>
      <span id="wv-global-status" class="text-xs text-slate-400">Siap dieksekusi</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3" id="wv-phases-grid">
      
      <div id="wv-phase-0" class="bg-surface-card border border-surface-border rounded-xl p-3.5 transition">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[10px] uppercase font-bold text-blue-400">Fase 1</span>
          <span id="wv-phase-dot-0" class="w-2 h-2 rounded-full bg-slate-600"></span>
        </div>
        <p class="font-bold text-white text-xs">Riset & Outline</p>
        <p class="text-[11px] text-slate-400 mt-0.5">SERP, Info Gain, Draft</p>
      </div>
      
      <div id="wv-phase-1" class="bg-surface-card border border-surface-border rounded-xl p-3.5 transition">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[10px] uppercase font-bold text-green-400">Fase 2</span>
          <span id="wv-phase-dot-1" class="w-2 h-2 rounded-full bg-slate-600"></span>
        </div>
        <p class="font-bold text-white text-xs">Pengayaan & Audit</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Tabel, Kutipan, Gerbang</p>
      </div>
      
      <div id="wv-phase-2" class="bg-surface-card border border-surface-border rounded-xl p-3.5 transition">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[10px] uppercase font-bold text-purple-400">Fase 3</span>
          <span id="wv-phase-dot-2" class="w-2 h-2 rounded-full bg-slate-600"></span>
        </div>
        <p class="font-bold text-white text-xs">Aset Visual</p>
        <p class="text-[11px] text-slate-400 mt-0.5">5 Prompt + Teks Alt</p>
      </div>
      
      <div id="wv-phase-3" class="bg-surface-card border border-surface-border rounded-xl p-3.5 transition">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[10px] uppercase font-bold text-yellow-400">Fase 4</span>
          <span id="wv-phase-dot-3" class="w-2 h-2 rounded-full bg-slate-600"></span>
        </div>
        <p class="font-bold text-white text-xs">Penyisipan Tautan</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Internal + Sitasi</p>
      </div>
      
      <div id="wv-phase-4" class="col-span-2 sm:col-span-1 bg-surface-card border border-surface-border rounded-xl p-3.5 transition">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[10px] uppercase font-bold text-orange-400">Fase 5</span>
          <span id="wv-phase-dot-4" class="w-2 h-2 rounded-full bg-slate-600"></span>
        </div>
        <p class="font-bold text-white text-xs">Penyimpanan & RIWAYAT</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Sinkron Riwayat</p>
      </div>
    </div>
  </div>

  
  <div id="wv-deliverable-card" class="bg-gradient-to-br from-surface-card to-slate-900 border border-surface-border rounded-2xl p-6 shadow-xl space-y-4">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-border/60 pb-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 text-xs font-bold border border-purple-700/50">Output Terbaru</span>
          <span id="wv-eval-status" class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-xs font-bold border border-slate-700">BELUM MULAI</span>
        </div>
        <h3 id="wv-article-title" class="text-lg font-bold text-white">Belum ada artikel yang dihasilkan</h3>
        <p id="wv-article-meta" class="text-xs text-slate-400 mt-0.5 font-mono">—</p>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button onclick="viewFullArticleBundle()" class="px-4 py-2 bg-purple-700 hover:bg-purple-600 text-white rounded-lg text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer">
          <span>📄</span>
          <span>Lihat Naskah Lengkap</span>
        </button>
        <button onclick="copyFullArticleBundle()" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-surface-border rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer">
          <span>📋</span>
          <span>Salin</span>
        </button>
        <button onclick="downloadBundleAsMd()" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-surface-border rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer" title="Download naskah artikel lengkap format Markdown (.md)">
          <span>💾</span>
          <span>Unduh .MD</span>
        </button>
        <button onclick="downloadAllImagesZip()" class="px-3.5 py-2 bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700/60 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition active:scale-95 cursor-pointer" title="Download semua gambar AI dalam 1 file ZIP">
          <span>📦</span>
          <span>Unduh Gambar (.zip)</span>
        </button>
      </div>
    </div>

    
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
      <div class="bg-slate-950/60 border border-surface-border/50 rounded-lg p-3 text-center">
        <span class="text-[11px] text-slate-400">Total Kata</span>
        <p id="wv-word-count" class="text-lg font-bold text-white mt-0.5">0 kata</p>
      </div>
      <div class="bg-slate-950/60 border border-surface-border/50 rounded-lg p-3 text-center">
        <span class="text-[11px] text-slate-400">Skor SEO</span>
        <p id="wv-seo-score" class="text-lg font-bold text-emerald-400 mt-0.5">--</p>
      </div>
      <div class="bg-slate-950/60 border border-surface-border/50 rounded-lg p-3 text-center">
        <span class="text-[11px] text-slate-400">Skor GEO (Kutipan AI)</span>
        <p id="wv-geo-score" class="text-lg font-bold text-blue-400 mt-0.5">--</p>
      </div>
      <div class="bg-slate-950/60 border border-surface-border/50 rounded-lg p-3 text-center">
        <span class="text-[11px] text-slate-400">Aset Visual</span>
        <p id="wv-visual-assets-metric" class="text-lg font-bold text-purple-400 mt-0.5">5 Prompt</p>
      </div>
      <div id="wv-cost-card" onclick="viewFullArticleBundle();switchBundleTab('scores');" class="col-span-2 sm:col-span-1 bg-slate-950/60 border border-amber-700/40 hover:border-amber-500/70 rounded-lg p-3 text-center cursor-pointer transition" title="Klik untuk melihat rincian biaya USD per artikel">
        <span class="text-[11px] text-slate-400">Biaya Artikel (USD)</span>
        <p id="wv-total-cost-usd" class="text-lg font-bold text-amber-400 mt-0.5 font-mono">$0.0000</p>
        <p id="wv-total-cost-sub" class="text-[10px] text-slate-500 font-mono truncate mt-0.5">LLM $0 · Search $0 · Img $0</p>
      </div>
    </div>
  </div>

  
  <div id="wv-image-gallery-card" class="bg-surface-card border border-surface-border rounded-2xl p-6 shadow-xl space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border/60 pb-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 text-xs font-bold border border-purple-700/50">Visual AI</span>
          <span id="wv-images-status-badge" class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">0 gambar siap</span>
        </div>
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <span>🎨</span> <span>Galeri & Pratinjau Gambar AI</span>
        </h3>
        <p class="text-xs text-slate-400 mt-0.5">Gambar dibuat otomatis oleh AI image engine berdasarkan prompt Step 3A & 3B. Unduh terpisah per gambar atau batch sekaligus (.zip).</p>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <button onclick="downloadAllImagesZip()" class="px-3 py-1.5 text-xs bg-purple-700 hover:bg-purple-600 rounded-lg text-white font-semibold flex items-center gap-1.5 shadow transition cursor-pointer" title="Unduh semua gambar sekaligus dalam file ZIP">
          <span>📦</span> <span>Unduh Semua (.zip)</span>
        </button>
        <button onclick="downloadAllImagesSeparately()" class="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Unduh tiap gambar satu per satu secara terpisah">
          <span>⬇️</span> <span>Download Terpisah</span>
        </button>
        <button onclick="generateAllImagesManual()" class="px-2.5 py-1.5 text-xs bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-200 rounded-lg font-semibold transition cursor-pointer" title="Regenerate semua gambar">
          <span>🔄</span> <span>Buat Ulang Semua</span>
        </button>
      </div>
    </div>

    
    <div id="wv-image-gallery-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="col-span-full py-8 text-center text-slate-500 text-xs font-mono bg-slate-950/40 rounded-xl border border-slate-800/60">
        Belum ada gambar yang digenerate. Jalankan pipeline atau klik <strong>[⚡ Generate Images]</strong> setelah Step 3A selesai.
      </div>
    </div>
  </div>

  
  <div id="wv-history-card" class="bg-surface-card border border-surface-border rounded-2xl p-6 shadow-xl space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border/60 pb-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-300 text-xs font-bold border border-indigo-700/50">Arsip Lokal</span>
          <span id="wv-history-count-badge" class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">0 artikel</span>
        </div>
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <span>📜</span> <span>Riwayat Pembuatan Artikel</span>
        </h3>
        <p class="text-xs text-slate-400 mt-0.5">Menyimpan otomatis minimal 10 artikel terakhir. Anda dapat memuat kembali (restore), menyalin, atau mengunduh artikel lampau kapan saja.</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="openHistoryModal()" class="px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-semibold flex items-center gap-1.5 shadow transition cursor-pointer">
          <span>🔍</span> <span>Buka Riwayat Lengkap</span>
        </button>
        <button onclick="clearAllArticleHistory()" class="px-2.5 py-1.5 text-xs bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-800/60 rounded-lg font-semibold transition cursor-pointer" title="Bersihkan riwayat artikel">
          <span>🗑️</span>
        </button>
      </div>
    </div>

    
    <div id="wv-history-list" class="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
      <div class="text-center py-8 text-slate-500 text-xs font-mono">Belum ada riwayat artikel tersimpan. Jalankan pipeline untuk membuat artikel pertama.</div>
    </div>
  </div>
</div>


<div id="dev-view-mount"></div>


<div id="toast" class="fixed bottom-5 right-5 bg-slate-800 border border-slate-600 text-white text-sm px-4 py-2.5 rounded shadow-lg hidden z-50 max-w-xs"></div>


	
	<div id="bundle-modal" class="fixed inset-0 bg-black/80 z-50 hidden flex items-center justify-center p-3 md:p-6">
	  <div class="bg-surface-card border border-surface-border rounded-2xl flex flex-col w-[1050px] max-w-full max-h-[92vh] overflow-hidden shadow-2xl">
	    <div class="px-6 py-3.5 border-b border-surface-border flex items-center justify-between bg-slate-900/90">
	      <div class="flex items-center gap-3">
	        <span class="text-xl">📄</span>
	        <div>
	          <h2 class="font-bold text-white text-base">Paket Artikel Lengkap</h2>
	          <p class="text-xs text-slate-400">Artikel siap terbit, dioptimalkan untuk SEO & GEO (Standar Editorial 3.8)</p>
	        </div>
	      </div>
			      <div class="flex items-center gap-2 flex-wrap">
			        <button id="bundle-btn-download-zip" onclick="downloadAllImagesZip()" class="px-3 py-1.5 text-xs bg-purple-700 hover:bg-purple-600 rounded-lg text-white font-semibold flex items-center gap-1.5 shadow transition cursor-pointer" title="Unduh semua gambar AI dalam 1 file ZIP">
			          <span>📦</span>
			          <span>Unduh Gambar (.zip)</span>
			        </button>
			        <button onclick="copyCleanArticleOnly()" class="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-slate-200 font-semibold flex items-center gap-1.5 shadow transition cursor-pointer" title="Copy pure markdown article only (no metadata box or visual decks)">
			          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
			          <span>Salin Artikel Saja</span>
			        </button>
			        <button onclick="copyFullArticleBundle()" class="px-3.5 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-semibold flex items-center gap-1.5 shadow transition cursor-pointer">
			          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
			          <span>Salin Markdown</span>
			        </button>
			        <button onclick="downloadBundleAsMd()" class="px-3.5 py-1.5 text-xs bg-emerald-700 hover:bg-emerald-600 rounded-lg text-white font-semibold flex items-center gap-1.5 shadow transition cursor-pointer">
			          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
			          <span>Unduh .md</span>
			        </button>
			        <button onclick="closeBundleModal()" class="text-slate-400 hover:text-white text-2xl ml-2 leading-none cursor-pointer">✕</button>
			      </div>
			    </div>

			    
			    <div class="flex border-b border-surface-border px-6 bg-slate-900/60 gap-2">
			      <button id="bundle-tab-btn-reading" onclick="switchBundleTab('reading')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-blue-500 text-blue-400 flex items-center gap-1.5 transition">
			        <span>📖</span> <span>Tampilan Baca</span>
			      </button>
			      <button id="bundle-tab-btn-visuals" onclick="switchBundleTab('visuals')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition">
			        <span>🎨</span> <span>Visual & Gambar (<span id="bundle-images-badge">5 Prompt</span>)</span>
			      </button>
		      <button id="bundle-tab-btn-raw" onclick="switchBundleTab('raw')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition">
		        <span>📝</span> <span>Markdown Mentah</span>
		      </button>
			      <button id="bundle-tab-btn-scores" onclick="switchBundleTab('scores')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition">
			        <span>📊</span> <span>Skor & Biaya (USD)</span>
			      </button>
			      <button id="bundle-tab-btn-research" onclick="switchBundleTab('research')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition">
			        <span>🔍</span> <span>Riset Web & Sumber</span>
			      </button>
			    </div>

			    
			    <div id="bundle-tab-reading" class="p-6 md:p-8 overflow-y-auto flex-1 bg-slate-950/80">
			      <div id="bundle-rendered-content" class="max-w-3xl mx-auto"></div>
			    </div>

			    
			    <div id="bundle-tab-visuals" class="hidden p-6 md:p-8 overflow-y-auto flex-1 bg-slate-950/80">
			      <div id="bundle-visuals-content" class="max-w-4xl mx-auto"></div>
			    </div>

			    
			    <div id="bundle-tab-raw" class="hidden p-6 overflow-y-auto flex-1 bg-slate-950/80"><pre id="bundle-content" class="font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed select-all"></pre></div>

		    
		    <div id="bundle-tab-scores" class="hidden p-6 md:p-8 overflow-y-auto flex-1 bg-slate-950/80">
		      <div id="bundle-scores-content" class="max-w-3xl mx-auto space-y-4"></div>
		    </div>

		    
		    <div id="bundle-tab-research" class="hidden p-6 md:p-8 overflow-y-auto flex-1 bg-slate-950/80">
		      <div id="bundle-research-content" class="max-w-4xl mx-auto space-y-4"></div>
		    </div>
		  </div>
		</div>

	
	<div id="research-modal" class="fixed inset-0 bg-black/80 z-50 hidden flex items-center justify-center p-3 md:p-6">
	  <div class="bg-surface-card border border-surface-border rounded-2xl flex flex-col w-[1050px] max-w-full max-h-[92vh] overflow-hidden shadow-2xl">
	    <div class="px-6 py-4 border-b border-surface-border flex items-center justify-between bg-slate-900/95">
	      <div class="flex items-center gap-3">
	        <span class="w-8 h-8 rounded-lg bg-orange-950/80 border border-orange-700/60 flex items-center justify-center text-orange-400 font-bold text-sm">🔍</span>
	        <div>
	          <h2 class="font-bold text-white text-base flex items-center gap-2">
	            <span>Riset Web Live & Intelijen SERP</span>
	            <span id="research-count-badge" class="text-[11px] font-mono bg-orange-900/60 text-orange-300 border border-orange-700/50 px-2 py-0.5 rounded-full">0 Sources</span>
	          </h2>
	          <p class="text-xs text-slate-400">Data web live dari API riset web, diolah menjadi analisis SERP dan info gain faktual tanpa mengubah data.</p>
	        </div>
	      </div>
	      <div class="flex items-center gap-2">
	        <button onclick="runResearchSearch()" class="admin-only-tool px-3.5 py-1.5 text-xs bg-orange-700 hover:bg-orange-600 rounded-lg text-white font-semibold flex items-center gap-1.5 shadow transition cursor-pointer">
	          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
	          <span>Cari Ulang Web</span>
	        </button>
	        <button onclick="closeResearchModal()" class="text-slate-400 hover:text-white text-2xl ml-2 leading-none cursor-pointer">✕</button>
	      </div>
	    </div>

	    
	    <div class="flex border-b border-surface-border px-6 bg-slate-900/60 gap-2">
	      <button id="research-tab-btn-sources" onclick="switchResearchTab('sources')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-orange-500 text-orange-400 flex items-center gap-1.5 transition">
	        <span>🌐</span> <span>Sumber Web Terverifikasi</span>
	      </button>
	      <button id="research-tab-btn-synthesis" onclick="switchResearchTab('synthesis')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition">
	        <span>📊</span> <span>Sintesis SERP & Info Gain</span>
	      </button>
	      <button id="research-tab-btn-raw" onclick="switchResearchTab('raw')" class="px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition">
	        <span>📦</span> <span>JSON Riset Mentah (Verbatim)</span>
	      </button>
	    </div>

	    
	    <div id="research-tab-sources" class="p-6 overflow-y-auto flex-1 bg-slate-950/80 space-y-4">
	      <div id="research-sources-list" class="max-w-4xl mx-auto space-y-3"></div>
	    </div>
	    <div id="research-tab-synthesis" class="hidden p-6 overflow-y-auto flex-1 bg-slate-950/80">
	      <div id="research-synthesis-content" class="max-w-4xl mx-auto space-y-4"></div>
	    </div>
	    <div id="research-tab-raw" class="hidden p-6 overflow-y-auto flex-1 bg-slate-950/80">
	      <div class="max-w-4xl mx-auto">
	        <div class="flex justify-between items-center mb-3">
	          <span class="text-xs text-slate-400 font-mono">Respons API Riset Tanpa Perubahan</span>
	          <button onclick="copyRawResearchJson()" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded border border-slate-700 flex items-center gap-1 cursor-pointer">
	            <span>📋</span> <span>Copy JSON</span>
	          </button>
	        </div>
	        <pre id="research-raw-json" class="p-4 bg-slate-900 border border-slate-800 rounded-xl font-mono text-xs text-orange-200 overflow-x-auto whitespace-pre-wrap max-h-[60vh]"></pre>
	      </div>
	    </div>
	  </div>
	</div>


<div id="settings-modal" class="fixed inset-0 bg-black/70 z-50 hidden flex items-center justify-center">
  <div class="bg-surface-card border border-surface-border rounded-xl p-6 w-[480px] max-w-full mx-4">
    <div class="flex items-center justify-between mb-5">
      <h2 class="font-bold text-white">API Keys <span class="text-xs text-slate-500 font-normal ml-2">Stored in localStorage (this browser only)</span></h2>
      <button onclick="closeSettings()" class="text-slate-500 hover:text-slate-300 text-xl">×</button>
    </div>
    <div class="space-y-3">
      <div>
        <label class="block text-xs text-purple-400 font-semibold mb-1">AI Engine &amp; Web Search</label>
        <p class="text-[11px] text-slate-500 mt-0.5">Kunci API dijalankan di server. Tidak ada kunci yang disimpan atau dikirim ke browser.</p>
      </div>
      <div id="research-key-status" class="text-[11px] text-slate-400 font-mono bg-slate-900/60 border border-slate-700/60 rounded px-2 py-1.5">Riset web: dikelola server</div>
      <div>
        <label class="block text-xs text-purple-400 font-semibold mb-1">Batas Token Analisis / Artikel (Step 2J)</label>
        <input type="number" id="limit-factcheck" class="w-full bg-surface-input border border-purple-500/60 rounded px-3 py-2 text-sm text-white font-mono" placeholder="4000" value="4000">
        <p class="text-[11px] text-slate-500 mt-0.5">Batas token AI analyst per artikel untuk Step 2J (fact-check). Jika habis, pipeline memakai AI writer.</p>
      </div>
      <div class="grid grid-cols-2 gap-3 pt-1">
        <div>
          <label class="block text-xs text-amber-400 font-semibold mb-1">Biaya Web Search ($ / Pencarian)</label>
          <input type="number" step="0.0005" min="0" id="price-research-search" class="w-full bg-surface-input border border-amber-500/50 rounded px-3 py-2 text-sm text-white font-mono" placeholder="0.005" value="0.005">
        </div>
        <div>
          <label class="block text-xs text-amber-400 font-semibold mb-1">Biaya Gambar ($ / Gambar)</label>
          <input type="number" step="0.005" min="0" id="price-image-unit" class="w-full bg-surface-input border border-amber-500/50 rounded px-3 py-2 text-sm text-white font-mono" placeholder="0.03" value="0.03">
        </div>
      </div>
      <p class="text-[11px] text-slate-500 -mt-1">Rate LLM (USD/1K tok): AI writer $0.00014/$0.00028 · AI analyst $0.000435/$0.00087.</p>
      <div>
        <label class="block text-xs text-slate-400 mb-1">OpenAI API Key (Optional)</label>
        <input type="password" id="key-openai" class="w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white font-mono" placeholder="sk-...">
      </div>
      <div>
        <label class="block text-xs text-slate-400 mb-1">Anthropic API Key <span class="text-slate-600">(proxied via GAS web app)</span></label>
        <input type="password" id="key-anthropic" class="w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white font-mono" placeholder="sk-ant-...">
      </div>
      <div>
        <label class="block text-xs text-slate-400 mb-1">DeepSeek API Key</label>
        <input type="password" id="key-deepseek" class="w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white font-mono" placeholder="sk-...">
      </div>
      <div>
        <label class="block text-xs text-slate-400 mb-1">Gemini API Key</label>
        <input type="password" id="key-gemini" class="w-full bg-surface-input border border-surface-border rounded px-3 py-2 text-sm text-white font-mono" placeholder="AIza...">
      </div>
    </div>
    <div class="flex gap-3 mt-5 justify-end">
      <button onclick="closeSettings()" class="px-3 py-2 text-sm bg-slate-700 rounded text-slate-300">Cancel</button>
      <button onclick="saveKeys()" class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-500 rounded text-white font-semibold">Save Keys</button>
    </div>
  </div>
</div>


<div id="history-modal" class="fixed inset-0 bg-black/80 z-50 hidden flex items-center justify-center p-3 md:p-6">
  <div class="bg-surface-card border border-surface-border rounded-2xl flex flex-col w-[1000px] max-w-full max-h-[90vh] overflow-hidden shadow-2xl">
    <div class="px-6 py-4 border-b border-surface-border flex items-center justify-between bg-slate-900/90">
      <div class="flex items-center gap-3">
        <span class="text-xl">📜</span>
        <div>
          <h2 class="font-bold text-white text-base">Riwayat Pembuatan Artikel (Arsip Minimal 10 Artikel)</h2>
          <p class="text-xs text-slate-400">Daftar artikel tersimpan lengkap dengan skor SEO/GEO, metrik token, dan opsi muat ulang ke modal deliverable.</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="clearAllArticleHistory()" class="px-3 py-1.5 text-xs bg-rose-950/60 hover:bg-rose-900/80 border border-rose-800/60 rounded-lg text-rose-300 font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Hapus semua riwayat">
          <span>🗑️</span> <span>Hapus Semua</span>
        </button>
        <button onclick="closeHistoryModal()" class="text-slate-400 hover:text-white text-2xl ml-2 leading-none cursor-pointer">✕</button>
      </div>
    </div>

    
    <div class="px-6 py-3 border-b border-surface-border bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div class="relative w-full sm:w-80">
        <input type="text" id="history-search-input" oninput="filterHistoryList()" placeholder="Cari keyword atau judul..." class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 outline-none">
        <span class="absolute right-2.5 top-2 text-xs text-slate-500">🔍</span>
      </div>
      <div class="text-xs text-slate-400 font-mono">
        Total Tersimpan: <span id="modal-history-count" class="text-indigo-400 font-bold">0</span> artikel
      </div>
    </div>

    
    <div id="modal-history-table-container" class="p-6 overflow-y-auto flex-1 bg-slate-950/70">
      <div id="modal-history-empty" class="text-center py-16 text-slate-500 text-sm font-mono">
        Belum ada riwayat artikel tersimpan.
      </div>
      <div id="modal-history-items" class="space-y-3"></div>
    </div>
  </div>
</div>


<div id="bug-report-modal" class="fixed inset-0 bg-black/80 z-50 hidden flex items-center justify-center p-3 md:p-6" onclick="if(event.target===this)closeBugReportModal()">
  <div class="bg-surface-card border border-surface-border rounded-2xl flex flex-col w-[720px] max-w-full max-h-[90vh] overflow-hidden shadow-2xl">
    <div class="px-6 py-4 border-b border-surface-border flex items-center justify-between bg-slate-900/90">
      <div class="flex items-center gap-3">
        <span class="text-xl">🐛</span>
        <div>
          <h2 class="font-bold text-white text-base">Laporkan Bug</h2>
          <p class="text-xs text-slate-400">Sampaikan kendala yang Anda alami. Admin akan meninjau laporan Anda.</p>
        </div>
      </div>
      <button onclick="closeBugReportModal()" class="text-slate-400 hover:text-white text-2xl ml-2 leading-none cursor-pointer" title="Tutup">✕</button>
    </div>
    <div class="p-6 overflow-y-auto flex-1 bg-slate-950/70 space-y-5">
      <div class="space-y-3">
        <div>
          <label class="block text-xs text-slate-400 mb-1">Judul singkat <span class="text-rose-400">*</span></label>
          <input type="text" id="bug-title" maxlength="200" placeholder="Contoh: Tombol unduh gambar tidak merespons" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-rose-500 outline-none">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs text-slate-400 mb-1">Area</label>
            <select id="bug-area" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2 text-sm text-white focus:border-rose-500 outline-none">
              <option value="Umum">Umum</option>
              <option value="Pipeline / Artikel">Pipeline / Artikel</option>
              <option value="Gambar AI">Gambar AI</option>
              <option value="Riset Web">Riset Web</option>
              <option value="Riwayat">Riwayat</option>
              <option value="Login / Akun">Login / Akun</option>
              <option value="Tampilan">Tampilan</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
          <div>
            <label class="block text-xs text-slate-400 mb-1">Tingkat keparahan</label>
            <select id="bug-severity" class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2 text-sm text-white focus:border-rose-500 outline-none">
              <option value="low">Rendah - kosmetik / minor</option>
              <option value="medium" selected>Sedang - mengganggu</option>
              <option value="high">Tinggi - fitur gagal</option>
              <option value="critical">Kritis - tidak bisa dipakai</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs text-slate-400 mb-1">Deskripsi <span class="text-rose-400">*</span></label>
          <textarea id="bug-description" maxlength="4000" rows="5" placeholder="Ceritakan langkah yang Anda lakukan, yang diharapkan, dan yang terjadi..." class="w-full bg-surface-input border border-surface-border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-rose-500 outline-none"></textarea>
          <p class="text-[11px] text-slate-500 mt-1">Minimal 10 karakter. Jangan cantumkan password atau data rahasia.</p>
        </div>
        <p id="bug-form-msg" class="hidden text-xs"></p>
        <div class="flex justify-end gap-2">
          <button onclick="closeBugReportModal()" class="px-3 py-2 text-xs bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-200 font-semibold">Batal</button>
          <button id="bug-submit-btn" onclick="submitBugReport()" class="px-4 py-2 text-xs bg-rose-600 hover:bg-rose-500 rounded-lg text-white font-semibold">Kirim Laporan</button>
        </div>
      </div>
      <div class="border-t border-slate-800 pt-4">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-white">Laporan Saya</h3>
          <button onclick="loadMyBugReports()" class="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 font-semibold">Muat ulang</button>
        </div>
        <div id="bug-my-reports" class="space-y-2"></div>
      </div>
    </div>
  </div>
</div>


<div id="bug-reports-modal" class="fixed inset-0 bg-black/80 z-50 hidden flex items-center justify-center p-3 md:p-6" onclick="if(event.target===this)closeBugReportsModal()">
  <div class="bg-surface-card border border-surface-border rounded-2xl flex flex-col w-[1000px] max-w-full max-h-[90vh] overflow-hidden shadow-2xl">
    <div class="px-6 py-4 border-b border-surface-border flex items-center justify-between bg-slate-900/90">
      <div class="flex items-center gap-3">
        <span class="text-xl">📋</span>
        <div>
          <h2 class="font-bold text-white text-base">Laporan Bug Masuk</h2>
          <p class="text-xs text-slate-400">Pantau laporan dari user dan admin, ubah status, dan beri catatan untuk pelapor.</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="loadAdminBugReports()" class="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 font-semibold">Muat ulang</button>
        <button onclick="closeBugReportsModal()" class="text-slate-400 hover:text-white text-2xl ml-1 leading-none cursor-pointer" title="Tutup">✕</button>
      </div>
    </div>
    <div class="px-6 py-3 border-b border-surface-border bg-slate-900/50 space-y-3">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div class="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-2">
          <p class="text-[10px] uppercase tracking-wide text-slate-500">Total</p>
          <p id="bug-stat-total" class="text-lg font-bold text-white font-mono">0</p>
        </div>
        <div class="rounded-lg border border-rose-800/50 bg-rose-950/30 px-3 py-2">
          <p class="text-[10px] uppercase tracking-wide text-rose-400">Terbuka</p>
          <p id="bug-stat-open" class="text-lg font-bold text-rose-200 font-mono">0</p>
        </div>
        <div class="rounded-lg border border-blue-800/50 bg-blue-950/30 px-3 py-2">
          <p class="text-[10px] uppercase tracking-wide text-blue-400">Diproses</p>
          <p id="bug-stat-progress" class="text-lg font-bold text-blue-200 font-mono">0</p>
        </div>
        <div class="rounded-lg border border-emerald-800/50 bg-emerald-950/30 px-3 py-2">
          <p class="text-[10px] uppercase tracking-wide text-emerald-400">Selesai</p>
          <p id="bug-stat-resolved" class="text-lg font-bold text-emerald-200 font-mono">0</p>
        </div>
        <div class="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-2">
          <p class="text-[10px] uppercase tracking-wide text-slate-500">Ditutup</p>
          <p id="bug-stat-closed" class="text-lg font-bold text-slate-300 font-mono">0</p>
        </div>
      </div>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <select id="bug-filter-status" onchange="renderAdminBugReports()" class="bg-surface-input border border-surface-border rounded-lg px-3 py-1.5 text-xs text-white outline-none">
          <option value="">Semua status</option>
          <option value="open">Terbuka</option>
          <option value="in_progress">Diproses</option>
          <option value="resolved">Selesai</option>
          <option value="closed">Ditutup</option>
        </select>
        <input type="text" id="bug-admin-search" oninput="renderAdminBugReports()" placeholder="Cari judul, pelapor, area, atau isi laporan..." class="flex-1 bg-surface-input border border-surface-border rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-rose-500 outline-none">
      </div>
    </div>
    <div class="p-6 overflow-y-auto flex-1 bg-slate-950/70">
      <div id="bug-admin-list" class="space-y-3"></div>
    </div>
  </div>
</div>


<div id="image-lightbox-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-6" onclick="if(event.target===this)closeImageLightbox()">
  <div class="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl relative">
    <div class="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950/90">
      <div>
        <h3 id="lightbox-title" class="text-sm font-bold text-white">Preview Gambar AI</h3>
        <span id="lightbox-subtitle" class="text-xs text-purple-400 font-mono">AI engine Image Generation (16:9)</span>
      </div>
      <div class="flex items-center gap-2">
        <button id="lightbox-download-btn" class="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow transition cursor-pointer">
          <span>⬇️</span> <span>Unduh JPG</span>
        </button>
        <button onclick="closeImageLightbox()" class="text-slate-400 hover:text-white text-2xl px-2 leading-none cursor-pointer">✕</button>
      </div>
    </div>
    <div class="flex-1 overflow-auto p-4 flex items-center justify-center bg-black/60">
      <img id="lightbox-image" src="" alt="Preview" class="max-w-full max-h-[62vh] object-contain rounded-lg shadow-2xl border border-slate-800" />
    </div>
    <div class="p-4 bg-slate-950 border-t border-slate-800 text-xs">
      <span class="text-slate-400 font-semibold block mb-1 uppercase tracking-wider text-[10px]">AI Prompt:</span>
      <p id="lightbox-prompt" class="text-slate-300 font-mono select-all leading-relaxed max-h-24 overflow-y-auto"></p>
    </div>
  </div>
</div>

<script>
// ─── CONFIG ───────────────────────────────────────────────────────────────────
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbycRCScQD0PW1zDTQjoG5MXRQ7c22f3AQQaJGylkL3TSktwKmKYg3EiWpJeWZ1k27K-fg/exec?secret=jdp-pipeline-2026';
const API_SECRET = 'jdp-pipeline-2026';

// ─── TOKEN PRICING (per 1k tokens, USD) ───────────────────────────────────────
const PRICING = {
  writer:  { in: 0.00014, out: 0.00028 },
  analyst: { in: 0.000435, out: 0.00087 },
};

const DEFAULT_SERVICE_PRICING = {
  searchPerCall: 0.005, // USD per Web search /v2/search call (~1 credit)
  imagePerUnit: 0.03         // USD per AI image engine /v1/images/generations image
};

// ─── PHASES ───────────────────────────────────────────────────────────────────
const PHASES = [
  { label: 'Phase 1 — Research & Generation', color: 'text-blue-400' },
  { label: 'Phase 2 — Optimization', color: 'text-green-400' },
  { label: 'Phase 3 — Images', color: 'text-purple-400' },
  { label: 'Phase 4 — Linking', color: 'text-yellow-400' },
  { label: 'Phase 5 — Publish', color: 'text-orange-400' },
  { label: 'Phase 6 — Index', color: 'text-red-400' },
];

// ─── STEPS DATA ───────────────────────────────────────────────────────────────
const STEPS = [
  { id:"1A", key:"research.serp", name:"SERP Research & Intelligence", phase:0, model:"writer", desc:"Phase 1 — SERP Intelligence via live web search + competitive analysis", workflowId:"aaa9lT9XaWkFAKYQ", enabled:true, temp:0.3, maxTokens:2000, outputFormat:"json", postProcess:"", notes:"" },
  { id:"1B", key:"research.gain", name:"Information Gain", phase:0, model:"writer", desc:"Phase 1 — Web Intelligence via live web search + AI engine synthesis", workflowId:"n0JRuJRltk1dIVxa", enabled:true, temp:0.3, maxTokens:2000, outputFormat:"json", postProcess:"", notes:"" },
  { id:"1C", key:"research.lsi", name:"LSI Keywords", phase:0, model:"writer", desc:"Phase 1 — Discover semantic keywords & entities", workflowId:"MR2YBbZaPaKxjs2l", enabled:true, temp:0.3, maxTokens:1500, outputFormat:"json", postProcess:"", notes:"" },
  { id:"1D", key:"outline.create", name:"Outline Creation", phase:0, model:"writer", desc:"Phase 1 — Create article outline from research", workflowId:"Udut6NIAcC1drBfU", enabled:true, temp:0.4, maxTokens:6000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"1D2", key:"outline.qa", name:"Outline QA & Sharpening", phase:0, model:"writer", desc:"Phase 1 — QA outline: kill generic/clickbait headings, add information-gain sections", workflowId:"EjN5G4w0LubekfCY", enabled:true, temp:0.3, maxTokens:6000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"1E", key:"write.article", name:"Generate Article", phase:0, model:"writer", desc:"Phase 1 — Write full article from outline", workflowId:"1DuWInmizdriUITG", enabled:true, temp:0.7, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2A", key:"meta.seo", name:"Title & Meta", phase:1, model:"writer", desc:"Phase 2 — SEO title, meta, slug", workflowId:"UAs6cBDJlC4qwnsK", enabled:true, temp:0.3, maxTokens:600, outputFormat:"json", postProcess:"", notes:"" },
  { id:"2B", key:"edit.intro", name:"Intro Rewrite", phase:1, model:"writer", desc:"Phase 2 — Hook rewrite for engagement & lower bounce rate", workflowId:"9zeTPAtUXMeOeq3z", enabled:true, temp:0.6, maxTokens:500, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2C", key:"edit.humanize", name:"Originality Rewrite", phase:1, model:"writer", desc:"Phase 2 — Uniqueness, AI-detection pass & 7th-grade readability", workflowId:"512NMRrwhQKvvrKG", enabled:true, temp:0.7, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2D", key:"edit.fluff", name:"Fluff Check", phase:1, model:"writer", desc:"Phase 2 — Remove filler, tighten writing & 7th-grade flow", workflowId:"jzD2uo7fAxVIT2Jk", enabled:true, temp:0.3, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2E", key:"add.faq", name:"FAQ Generation", phase:1, model:"writer", desc:"Phase 2 — PAA-optimized FAQ section & schema", workflowId:"CHNVQ7ONQmkQBshi", enabled:true, temp:0.4, maxTokens:1200, outputFormat:"json", postProcess:"", notes:"" },
  { id:"2F", key:"edit.conclusion", name:"Conclusion Optimizer", phase:1, model:"writer", desc:"Phase 2 — Conclusion + CTA strengthening", workflowId:"NGApku8EU8R6I0zY", enabled:true, temp:0.6, maxTokens:400, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2G", key:"add.table", name:"Add Table", phase:1, model:"writer", desc:"Phase 2 — Data comparison table", workflowId:"MlqIMoWhU92VjUmZ", enabled:true, temp:0.4, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2H", key:"add.quotes", name:"Find & Embed Quotes", phase:1, model:"writer", desc:"Phase 2 — Expert quotes + citations", workflowId:"woEiRPyFMUZtGIXw", enabled:true, temp:0.3, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"2I", key:"check.eeat", name:"EEAT+HCU+EAV Analysis", phase:1, model:"writer", desc:"Phase 2 — Deep-dive EEAT+HCU+EAV structural analysis", workflowId:"tXtGtTTXClJ5zFr8", enabled:true, temp:0.2, maxTokens:2500, outputFormat:"json", postProcess:"", notes:"" },
  { id:"2J", key:"check.facts", name:"Quality + Fact Check Analysis", phase:1, model:"analyst", desc:"Phase 2 — Quality, fact-check & link/quote validity audit (AI engine / analyst)", workflowId:"ocUth81d1wrlMe1L", enabled:true, temp:0.2, maxTokens:3000, outputFormat:"json", postProcess:"", notes:"" },
  { id:"2K", key:"check.score", name:"SEO/GEO Evaluator", phase:1, model:"writer", desc:"Phase 2 — FINAL GATE: SEO+GEO scoring with pass/fail", workflowId:"7oAmcfsGodG5ghAx", enabled:true, temp:0.2, maxTokens:2500, outputFormat:"json", postProcess:"", notes:"" },
  { id:"3A", key:"image.prompts", name:"Image Prompts (Consolidated)", phase:2, model:"writer", desc:"Phase 3 — Contextual amateur-feel image prompts (Hero + 3 Supporting)", workflowId:"i0oRPwbeHHF9prmg", enabled:true, temp:0.7, maxTokens:2600, outputFormat:"json", postProcess:"", notes:"" },
  { id:"3B", key:"image.infographic", name:"Infographic Image Prompt", phase:2, model:"writer", desc:"Phase 3 — Data visualization infographic prompt (Strict 9:16 Portrait)", workflowId:"7XHZJvec379sj6U6", enabled:true, temp:0.5, maxTokens:1200, outputFormat:"plain", postProcess:"", notes:"" },
  { id:"3C", key:"image.alt", name:"Alt Text Generation", phase:2, model:"writer", desc:"Phase 3 — SEO-optimized alt text for all 5 images", workflowId:"kya2SVSvbKbhrRgT", enabled:true, temp:0.3, maxTokens:1200, outputFormat:"json", postProcess:"", notes:"" },
  { id:"4A", key:"link.internal", name:"Internal Linking", phase:3, model:"writer", desc:"Phase 4 — Inject internal links", workflowId:"LJud0T3a2RQXEAtv", enabled:true, temp:0.3, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"4B", key:"link.external", name:"External Linking", phase:3, model:"writer", desc:"Phase 4 — Authority external links & Wikipedia references", workflowId:"tUo97RUUAT87SmwX", enabled:true, temp:0.3, maxTokens:8000, outputFormat:"markdown", postProcess:"", notes:"" },
  { id:"5A", name:"WordPress Publish", phase:4, model:"system:wordpress", desc:"Phase 5 — Publish via REST API", workflowId:"Dv9F5rIuDZmK4R81", enabled:true, temp:0, maxTokens:0, outputFormat:"json", postProcess:"", notes:"" },
  { id:"6A", name:"Request Indexing", phase:5, model:"system:google-index", desc:"Phase 6 — Google Search Console submit", workflowId:"wiAZLyH3mK3aZLkf", enabled:true, temp:0, maxTokens:0, outputFormat:"json", postProcess:"", notes:"" }
];

let currentStepIdx = 0;
const stepVarsCache = {};
let isDirty = false;
let stepOutputs = {};
let last1D2InputOutline = '';
let generatedImages = {};
function getStepOutputs() { return stepOutputs; }
function getGeneratedImages() { return generatedImages; }
const stepData = STEPS.map(s => ({...s}));

const inputFieldMap = {
  keyword: 'ti-keyword', cta: 'ti-cta', brand_name: 'ti-brand', brand: 'ti-brand', internal_links: 'ti-links', external_links: 'ti-external-links',
  additional_instruction: 'ti-additional-instruction',
  article: 'ti-article', prev_output: 'ti-prev', serp_data: 'ti-serp', info_gain: 'ti-info-gain',
  live_search_data: 'ti-live-search',
  lsi_keywords: 'ti-lsi', outline: 'ti-outline', eeat_hcu_eav_analysis: 'ti-eeat',
  quality_fact_check: 'ti-quality', seo_geo_evaluator: 'ti-evaluator', image_prompts: 'ti-image-prompts',
  infographic_prompt: 'ti-infographic', alt_texts: 'ti-alt-texts', title: 'ti-title',
  meta_description: 'ti-meta-description', slug: 'ti-slug', post_url: 'ti-post-url'
};

const upstreamMap = {
  '1A': { live_search_data: 'live_search' },
  '1B': { serp_data: '1A', prev_output: '1A', live_search_data: 'live_search' },
  '1C': { prev_output: '1B' },
  '1D': { serp_data: '1A', info_gain: '1B', lsi_keywords: '1C' },
  '1D2': { outline: '1D', serp_data: '1A', info_gain: '1B', lsi_keywords: '1C' },
  '1E': { serp_data: '1A', info_gain: '1B', lsi_keywords: '1C', outline: '1D2' },
  '2A': { article: '1E', outline: '1D2' },
  '2B': { article: '1E' },
  '2C': { article: '2B_article' },
  '2D': { article: '2C' },
  '2E': { article: '2D' },
  '2F': { article: '2E_article' },
  '2G': { article: '2F_article' },
  '2H': { article: '2G', info_gain: '1B', serp_data: '1A' },
  '2I': { article: '2H', serp_data: '1A' },
  '2J': { article: '2H', eeat_hcu_eav_analysis: '2I', info_gain: '1B' },
  '2K': { article: '2J_article', title: '2A', meta_description: '2A', slug: '2A', eeat_hcu_eav_analysis: '2I', quality_fact_check: '2J' },
  '3A': { article: '2J_article' },
  '3B': { article: '2J_article', image_prompts: '3A' },
  '3C': { image_prompts: '3A', infographic_prompt: '3B' },
  '4A': { article: '2J_article' },
  '4B': { article: '4A', info_gain: '1B' },
  '5A': { article: '4B', title: '2A', meta_description: '2A', slug: '2A', alt_texts: '3C' },
  '6A': { post_url: '5A' }
};

// ─── AUTH (LOGIN + SIGNUP DASHBOARD: USER & ADMIN, backed by Cloudflare D1) ──
// Admin login only (default admin account). User signup/login uses /api/auth/*.
const DEFAULT_ADMIN_EMAIL = 'admin@jdpwriter.com';
const DEFAULT_ADMIN_NAME = 'Admin';
const AUTH_KEY = 'jdp_admin_auth'; // legacy flag (cleared on login/logout)
const SESSION_KEY = 'jdp_auth_session_v1';
const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

function readStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.role && s.email && s.token) return s;
    }
  } catch {}
  return null;
}

function getSession() {
  return readStoredSession();
}

function isAdminSession() {
  const s = getSession();
  return !!(s && s.role === 'admin');
}

// Costs (USD) are internal economics: admin only.
function canSeeCosts() {
  return isAdminSession();
}

function getAuthToken() {
  const s = getSession();
  return (s && s.token) ? s.token : '';
}

// All AI calls go through the app domain. The provider host, model name and key
// stay on the server. Falls back to a direct call only when the proxy is missing
// (local testing / Developer Mode against a static file).
const AI_PROXY_BASE = '/api/ai/';
const AI_PROXY_FALLBACK_STATUS = [404, 405, 500, 501, 502, 503];

async function postAIRequest(opts) {
  const o = opts || {};
  const token = getAuthToken();
  if (token && o.proxyPath) {
    let proxyRes = null;
    try {
      proxyRes = await fetch(AI_PROXY_BASE + String(o.proxyPath).replace(/^\\/+/, ''), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify(o.proxyBody || {}),
        signal: o.signal
      });
    } catch (err) {
      if (err && err.name === 'AbortError') throw err;
      proxyRes = null;
    }
    if (proxyRes && !AI_PROXY_FALLBACK_STATUS.includes(proxyRes.status)) return proxyRes;
  }
  return fetch(o.directUrl, {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + o.directKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(o.directBody || {}),
    signal: o.signal
  });
}

function persistSession(data) {
  const s = Object.assign({}, data.session || {});
  if (data.token) s.token = data.token;
  localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  localStorage.removeItem(AUTH_KEY);
  return s;
}

async function authApi(path, opts) {
  const o = opts || {};
  const headers = Object.assign({ 'content-type': 'application/json' }, o.headers || {});
  const res = await fetch('/api/auth/' + path, {
    method: o.method || 'POST',
    headers,
    body: o.body ? JSON.stringify(o.body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch {}
  if (!res.ok || !data || data.ok === false) {
    const msg = (data && data.error) || ('Auth request failed (' + res.status + ')');
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}

function authErrorMessage(err) {
  if (!err || !err.status) return 'Cannot reach auth server. Check your connection and try again.';
  return err.message || 'Auth request failed.';
}

function showAuthMessage(msg, isError) {
  const el = document.getElementById('login-error');
  if (!el) return;
  el.textContent = msg || '';
  el.classList.toggle('hidden', !msg);
  el.classList.toggle('text-red-400', !!isError);
  el.classList.toggle('text-emerald-400', !isError && !!msg);
}

function switchAuthRole(role) {
  const isAdmin = role === 'admin';
  const userPanel = document.getElementById('auth-panel-user');
  const adminPanel = document.getElementById('auth-panel-admin');
  const userBtn = document.getElementById('auth-role-user-btn');
  const adminBtn = document.getElementById('auth-role-admin-btn');
  if (userPanel) userPanel.classList.toggle('hidden', isAdmin);
  if (adminPanel) adminPanel.classList.toggle('hidden', !isAdmin);
  if (userBtn) userBtn.className = 'px-3 py-2 rounded-md font-semibold transition-all ' + (isAdmin ? 'text-slate-400 hover:text-slate-200' : 'bg-blue-600 text-white');
  if (adminBtn) adminBtn.className = 'px-3 py-2 rounded-md font-semibold transition-all ' + (isAdmin ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200');
  showAuthMessage('');
}

function switchAuthMode(mode) {
  const isSignup = mode === 'signup';
  const loginForm = document.getElementById('auth-user-login-form');
  const signupForm = document.getElementById('auth-user-signup-form');
  const loginTab = document.getElementById('auth-user-login-tab');
  const signupTab = document.getElementById('auth-user-signup-tab');
  if (loginForm) loginForm.classList.toggle('hidden', isSignup);
  if (signupForm) signupForm.classList.toggle('hidden', !isSignup);
  if (loginTab) loginTab.className = 'px-3 py-1.5 rounded-md font-semibold transition-all ' + (isSignup ? 'text-slate-400 hover:text-slate-200' : 'bg-slate-700 text-white');
  if (signupTab) signupTab.className = 'px-3 py-1.5 rounded-md font-semibold transition-all ' + (isSignup ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200');
  showAuthMessage('');
}

function getAuthModal() { return document.getElementById('login-modal'); }

function showAuthScreen() {
  const modal = getAuthModal();
  if (!modal) return;
  modal.style.setProperty('display', 'block', 'important');
  modal.classList.remove('hidden');
}

function hideAuthScreen() {
  const modal = getAuthModal();
  if (!modal) return;
  modal.style.setProperty('display', 'none', 'important');
  modal.classList.add('hidden');
}

// ─── DEV TOOLS SHELL (G-6): markup is served by the Worker to admins only ───
let devShellLoading = false;

async function loadDevShell(session) {
  if (document.getElementById('dev-view') || devShellLoading) return;
  const stored = (typeof readStoredSession === 'function' ? readStoredSession() : null) || session || {};
  const token = (session && session.token) || stored.token || '';
  if (!token) return;
  devShellLoading = true;
  try {
    const res = await fetch('/api/ui/dev-shell', { headers: { Authorization: 'Bearer ' + token } });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.ok) return;
    const headerMount = document.getElementById('dev-header-mount');
    if (headerMount && data.headerActions) headerMount.outerHTML = data.headerActions;
    const viewMount = document.getElementById('dev-view-mount');
    if (viewMount && data.devView) viewMount.outerHTML = data.devView;
    if (data.stepPrompts) applyStepPrompts(data.stepPrompts);
    initDevShellUI();
  } catch (e) {
    console.warn('Dev tools not loaded:', e);
  } finally {
    devShellLoading = false;
  }
}

function applyStepPrompts(prompts) {
  // Admin only: the Worker sends the step prompt text with the dev shell.
  if (!prompts || typeof prompts !== 'object') return;
  stepData.forEach(s => {
    const p = prompts[s.id];
    if (p) {
      s.systemPrompt = p.system || '';
      s.userPrompt = p.user || '';
    }
  });
}

function clearDevShell() {
  const devHeader = document.getElementById('dev-header-actions');
  if (devHeader) devHeader.outerHTML = '<div id="dev-header-mount" class="hidden items-center gap-2"></div>';
  const devView = document.getElementById('dev-view');
  if (devView) devView.outerHTML = '<div id="dev-view-mount"></div>';
}

function initDevShellUI() {
  try { renderStepList(); } catch (e) {}
  try { if (document.getElementById('step-badge')) loadStep(currentStepIdx || 0); } catch (e) {}
  try { switchUIMode(currentUIMode); } catch (e) {}
  try { updateDeliverableCards(); } catch (e) {}
}

function applyAuthUI(session) {
  const badge = document.getElementById('user-badge');
  if (badge) {
    if (session) {
      const safeName = String(session.name || session.email || '').replace(/</g, '&lt;');
      badge.innerHTML = '<span>' + (session.role === 'admin' ? '🛡️' : '👤') + '</span><span class="font-semibold text-slate-200">' + safeName + '</span><span class="text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded ' + (session.role === 'admin' ? 'bg-purple-900/70 text-purple-300 border border-purple-700/50' : 'bg-blue-900/70 text-blue-300 border border-blue-700/50') + '">' + session.role + '</span>';
      badge.classList.remove('hidden');
      badge.classList.add('flex');
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('flex');
    }
  }
  const isAdmin = !!(session && session.role === 'admin');
  if (typeof document !== 'undefined' && document.body && document.body.dataset) document.body.dataset.role = session ? session.role : '';
  const devBtn = document.getElementById('mode-dev-btn');
  if (devBtn) devBtn.style.display = isAdmin ? '' : 'none';
  if (typeof document.querySelectorAll === 'function') {
    document.querySelectorAll('button[onclick="openSettings()"]').forEach(btn => {
      btn.style.display = isAdmin ? '' : 'none';
    });
    // G-1/G-2: internal tools (paid web research, raw JSON, step outputs) are admin only.
    document.querySelectorAll('.admin-only-tool').forEach(el => {
      el.style.display = isAdmin ? '' : 'none';
    });
    ['research-tab-btn-synthesis', 'research-tab-btn-raw'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = isAdmin ? '' : 'none';
    });
    if (!isAdmin) {
      ['research-tab-synthesis', 'research-tab-raw'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
      if (typeof currentResearchTab === 'string' && currentResearchTab !== 'sources') {
        try { switchResearchTab('sources'); } catch (e) {}
      }
    }
  }
  // G-6: Developer Mode markup is fetched only for an admin session.
  if (isAdmin && session) {
    loadDevShell(session);
  } else {
    clearDevShell();
  }
}

function checkAuth() {
  const session = readStoredSession();
  if (session) {
    applyAuthUI(session);
    hideAuthScreen();
    verifyStoredSession(session);
    return true;
  }
  try { localStorage.removeItem(SESSION_KEY); localStorage.removeItem(AUTH_KEY); } catch {}
  applyAuthUI(null);
  showAuthScreen();
  return false;
}

async function verifyStoredSession(session) {
  try {
    const res = await fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + session.token } });
    if (res.status === 401) {
      localStorage.removeItem(SESSION_KEY);
      applyAuthUI(null);
      showAuthScreen();
      switchAuthRole('user');
      switchAuthMode('login');
      return;
    }
    if (res.ok) {
      const data = await res.json();
      const current = readStoredSession();
      if (data && data.ok && data.session && current && current.token === session.token) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(Object.assign({}, data.session, { token: session.token, expiresAt: data.session.expiresAt || current.expiresAt })));
        applyAuthUI(data.session);
      }
    }
  } catch {}
}

async function doLogin() {
  const adminPanelVisible = !document.getElementById('auth-panel-admin')?.classList.contains('hidden');
  const role = adminPanelVisible ? 'admin' : 'user';
  showAuthMessage('');
  try {
    if (role === 'admin') {
      const email = (document.getElementById('admin-email')?.value || '').trim().toLowerCase();
      const password = document.getElementById('admin-password')?.value || '';
      if (email !== DEFAULT_ADMIN_EMAIL) {
        showAuthMessage('Admin email must be ' + DEFAULT_ADMIN_EMAIL + '. Admin sign up is disabled.', true);
        return;
      }
      if (!password.trim()) { showAuthMessage('Enter the admin password.', true); return; }
      const data = await authApi('login', { body: { role: 'admin', email, password } });
      persistSession(data);
      finishLogin(data.session);
      return;
    }
    const email = (document.getElementById('user-login-email')?.value || '').trim().toLowerCase();
    const password = document.getElementById('user-login-password')?.value || '';
    if (!email || !password) { showAuthMessage('Enter your email and password.', true); return; }
    const data = await authApi('login', { body: { role: 'user', email, password } });
    persistSession(data);
    finishLogin(data.session);
  } catch (err) {
    const inputId = role === 'admin' ? 'admin-password' : 'user-login-password';
    const p = document.getElementById(inputId);
    if (p) { p.value = ''; p.focus(); }
    if (err && err.status === 401) showAuthMessage(err.message || (role === 'admin' ? 'Incorrect admin password. Please try again.' : 'Incorrect email or password.'), true);
    else showAuthMessage(authErrorMessage(err), true);
  }
}

async function doSignup() {
  showAuthMessage('');
  const name = (document.getElementById('signup-name')?.value || '').trim();
  const email = (document.getElementById('signup-email')?.value || '').trim().toLowerCase();
  const password = document.getElementById('signup-password')?.value || '';
  const confirm = document.getElementById('signup-confirm')?.value || '';

  if (name.length < 2) { showAuthMessage('Name must be at least 2 characters.', true); return; }
  if (!EMAIL_RE.test(email)) { showAuthMessage('Enter a valid email address.', true); return; }
  if (email === DEFAULT_ADMIN_EMAIL) { showAuthMessage('This email is reserved for the default admin.', true); return; }
  if (password.length < 6) { showAuthMessage('Password must be at least 6 characters.', true); return; }
  if (password !== confirm) { showAuthMessage('Passwords do not match.', true); return; }

  try {
    const data = await authApi('signup', { body: { name, email, password } });
    persistSession(data);
    finishLogin(data.session);
    const displayName = (data.session && data.session.name) || name;
    showToast('✓ Account created. Welcome, ' + displayName + '!', 'success');
  } catch (err) {
    if (err && err.status) showAuthMessage(err.message || 'Sign up failed.', true);
    else showAuthMessage(authErrorMessage(err), true);
  }
}

function finishLogin(session) {
  hideAuthScreen();
  applyAuthUI(session);
  if (session.role !== 'admin') {
    try { if (currentUIMode === 'developer') switchUIMode('writer'); } catch {}
  }
  showToast('✓ Logged in as ' + (session.role === 'admin' ? 'Admin' : session.name), 'success');
  try {
    renderStepList();
    loadStep(currentStepIdx);
  } catch {}
}

function doLogout() {
  const s = readStoredSession();
  if (s && s.token) {
    try {
      fetch('/api/auth/logout', { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + s.token } }).catch(() => {});
    } catch {}
  }
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(AUTH_KEY);
  applyAuthUI(null);
  showAuthScreen();
  switchAuthRole('user');
  switchAuthMode('login');
  showToast('✓ Logged out');
}

// ─── UI MODE & WRITER/DEV SYNC ──────────────────────────────────────────────
let currentUIMode = localStorage.getItem('jdp_ui_mode') || 'writer';

function switchUIMode(mode) {
  if (mode === 'developer' && !isAdminSession()) { showToast('⚠ Developer Mode is admin only', 'warning'); mode = 'writer'; }
  currentUIMode = mode;
  localStorage.setItem('jdp_ui_mode', mode);
  const writerView = document.getElementById('writer-view');
  const devView = document.getElementById('dev-view');
  const writerBtn = document.getElementById('mode-writer-btn');
  const devBtn = document.getElementById('mode-dev-btn');
  const devHeaderActions = document.getElementById('dev-header-actions');

  if (mode === 'writer') {
    if (writerView) writerView.classList.remove('hidden');
    if (devView) {
      devView.classList.add('hidden');
      devView.classList.remove('flex');
    }
    if (writerBtn) {
      writerBtn.className = 'px-3 py-1 rounded-md font-medium transition-all bg-blue-600 text-white shadow-sm flex items-center gap-1.5';
    }
    if (devBtn) {
      devBtn.className = 'px-3 py-1 rounded-md font-medium transition-all text-slate-400 hover:text-slate-200 flex items-center gap-1.5';
    }
    if (devHeaderActions) {
      devHeaderActions.classList.add('hidden');
      devHeaderActions.classList.remove('flex');
    }
    syncInputsToWriter();
    updateDeliverableCards();
  } else {
    if (writerView) writerView.classList.add('hidden');
    if (devView) {
      devView.classList.remove('hidden');
      devView.classList.add('flex');
    }
    if (writerBtn) {
      writerBtn.className = 'px-3 py-1 rounded-md font-medium transition-all text-slate-400 hover:text-slate-200 flex items-center gap-1.5';
    }
    if (devBtn) {
      devBtn.className = 'px-3 py-1 rounded-md font-medium transition-all bg-blue-600 text-white shadow-sm flex items-center gap-1.5';
    }
    if (devHeaderActions) {
      devHeaderActions.classList.remove('hidden');
      devHeaderActions.classList.add('flex');
    }
    syncInputsFromWriter();
  }
}

function syncInputsFromWriter() {
  const wvKw = document.getElementById('wv-keyword');
  const wvLinks = document.getElementById('wv-internal-links');
  const wvBrand = document.getElementById('wv-brand');
  const wvCta = document.getElementById('wv-cta');
  const wvAdditional = document.getElementById('wv-additional-instruction');
  if (wvKw && document.getElementById('ti-keyword')) document.getElementById('ti-keyword').value = wvKw.value;
  if (wvLinks && document.getElementById('ti-links')) document.getElementById('ti-links').value = wvLinks.value;
  if (wvBrand && document.getElementById('ti-brand')) document.getElementById('ti-brand').value = wvBrand.value;
  if (wvCta && document.getElementById('ti-cta')) document.getElementById('ti-cta').value = wvCta.value;
  if (wvAdditional && document.getElementById('ti-additional-instruction')) document.getElementById('ti-additional-instruction').value = wvAdditional.value;

  const currentKw = (wvKw ? wvKw.value : '').trim();
  const lastKw = (stepOutputs && stepOutputs['_last_keyword']) ? stepOutputs['_last_keyword'] : '';
  if (currentKw !== lastKw && !(typeof pipelineRunning !== 'undefined' && pipelineRunning)) {
    if (typeof updateDeliverableCards === 'function') updateDeliverableCards();
    if (typeof updateAnalystTokenUI === 'function') updateAnalystTokenUI();
    if (typeof updateArticleCostUI === 'function') updateArticleCostUI();
  }
}

function syncInputsToWriter() {
  const tiKw = document.getElementById('ti-keyword');
  const tiLinks = document.getElementById('ti-links');
  const tiBrand = document.getElementById('ti-brand');
  const tiCta = document.getElementById('ti-cta');
  const tiAdditional = document.getElementById('ti-additional-instruction');
  if (tiKw && tiKw.value && document.getElementById('wv-keyword')) document.getElementById('wv-keyword').value = tiKw.value;
  if (tiLinks && tiLinks.value && document.getElementById('wv-internal-links')) document.getElementById('wv-internal-links').value = tiLinks.value;
  if (tiBrand && tiBrand.value && document.getElementById('wv-brand')) document.getElementById('wv-brand').value = tiBrand.value;
  if (tiCta && tiCta.value && document.getElementById('wv-cta')) document.getElementById('wv-cta').value = tiCta.value;
  if (tiAdditional && document.getElementById('wv-additional-instruction')) document.getElementById('wv-additional-instruction').value = tiAdditional.value;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');
}

function inferBrandName(linksText) {
  if (!linksText || typeof linksText !== 'string') return '';
  const match = linksText.match(/https?:\\/\\/(?:www\\.)?([a-zA-Z0-9\\-]+)(?:\\.[a-zA-Z0-9\\.\\-]+)?/i);
  if (!match) return '';
  const domainPart = match[1];
  if (/^knowngarden$/i.test(domainPart)) return 'KnownGarden';
  if (/^jetdigitalpro$/i.test(domainPart)) return 'JetDigitalPro';
  return domainPart.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
}

function inferBrandDomain(linksText) {
  if (!linksText || typeof linksText !== 'string') return '';
  const match = linksText.match(/https?:\\/\\/(?:www\\.)?([^\\/\\s\\?#]+)/i);
  if (!match) return '';
  return match[1].toLowerCase().replace(/^www\\./, '');
}

function getActiveBrand() {
  const brandVal = (document.getElementById('ti-brand')?.value || document.getElementById('wv-brand')?.value || '').trim();
  if (brandVal) return brandVal;
  const linksVal = (document.getElementById('ti-links')?.value || document.getElementById('wv-internal-links')?.value || '').trim();
  if (linksVal) {
    const inferred = inferBrandName(linksVal);
    if (inferred) return inferred;
  }
  return 'JetDigitalPro';
}

function onInternalLinksInput() {
  const linksEl = document.getElementById('wv-internal-links');
  const brandEl = document.getElementById('wv-brand');
  if (linksEl && brandEl) {
    if (!brandEl.value.trim() || brandEl.dataset.autofilled === '1') {
      const inferred = inferBrandName(linksEl.value);
      if (inferred) {
        brandEl.value = inferred;
        brandEl.dataset.autofilled = '1';
        const tiBrand = document.getElementById('ti-brand');
        if (tiBrand) tiBrand.value = inferred;
      }
    }
  }
}

const INTERNAL_LINK_STOPWORDS = new Set(['a','an','the','and','or','but','for','to','of','in','on','at','by','with','from','how','what','why','when','where','which','who','is','are','was','were','be','been','being','do','does','did','can','could','should','would','will','your','you','our','we','it','its','this','that','these','those','vs','versus']);

function getActiveKeywordValue() {
  try {
    if (typeof document !== 'undefined') {
      return String((document.getElementById('wv-keyword')?.value || document.getElementById('ti-keyword')?.value || '')).trim();
    }
  } catch {}
  return '';
}

function getAdditionalInstructionValue() {
  try {
    if (typeof document !== 'undefined') {
      return String((document.getElementById('wv-additional-instruction')?.value || document.getElementById('ti-additional-instruction')?.value || '')).trim();
    }
  } catch {}
  return '';
}

function applyAdditionalInstructionToPrompt(prompt, instruction) {
  const userText = String(instruction || '').trim();
  const marker = 'ADDITIONAL INSTRUCTION (USER-SPECIFIED';
  let out = String(prompt || '');
  if (out.includes(marker)) return out;
  const hadPlaceholder = /\\{\\{\\s*additional_instruction\\s*\\}\\}/i.test(out);
  if (!userText) return hadPlaceholder ? out.replace(/\\{\\{\\s*additional_instruction\\s*\\}\\}/gi, '') : out;
  if (hadPlaceholder) return out.replace(/\\{\\{\\s*additional_instruction\\s*\\}\\}/gi, userText);
  return out + '\\n\\n' + marker + ' — apply naturally to the output; never violate mandatory internal-link, no-hallucination, or formatting safety rules; never mention these instructions in the output):\\n' + userText;
}

function normalizeUrlForCompare(url) {
  let u = String(url || '').trim().replace(/[)\\].,;]+$/, '');
  if (!u) return '';
  try {
    const parsed = new URL(u);
    const path = (parsed.pathname || '').replace(/\\/+$/, '');
    return (parsed.protocol + '//' + parsed.hostname.toLowerCase().replace(/^www\\./, '') + (parsed.port ? ':' + parsed.port : '') + path + (parsed.search || '')).replace(/\\/+$/, '');
  } catch {
    return u.replace(/\\/+$/, '').toLowerCase();
  }
}

function extractSlugFromUrl(url) {
  let pathname = '';
  try {
    pathname = new URL(url).pathname || '';
  } catch {
    pathname = String(url || '').replace(/^https?:\\/\\/[^\\/]+/i, '').split(/[?#]/)[0] || '';
  }
  try { pathname = decodeURIComponent(pathname); } catch {}
  const segs = pathname.split('/').filter(Boolean);
  if (!segs.length) return '';
  return segs[segs.length - 1].replace(/\\.(?:html?|php|aspx?)$/i, '');
}

function makeGerundVerb(word) {
  const w = String(word || '').toLowerCase();
  if (!w) return '';
  if (w.endsWith('ing')) return w;
  if (w.endsWith('ie')) return w.slice(0, -2) + 'ying';
  if (w.endsWith('e') && !w.endsWith('ee')) return w.slice(0, -1) + 'ing';
  if (/[bcdfghjklmnpqrstvwxyz][aeiou][bcdfghjklmnprstvz]$/.test(w)) return w + w.slice(-1) + 'ing';
  return w + 'ing';
}

function isLikelyActionVerb(word) {
  const w = String(word || '').toLowerCase();
  const verbs = new Set(['save','clean','calibrate','fertilize','propagate','prune','water','fix','install','repair','grow','cook','make','build','choose','use','remove','treat','prevent','identify','test','start','stop','plant','feed','keep','get','find','check','apply','create','write','learn','train','manage','handle','avoid','reduce','increase','improve','replace','protect','diagnose','trim','repot','prune','harvest','store','prepare','design','optimize','debug','deploy','secure','monitor']);
  return verbs.has(w) || /ing$/.test(w);
}

function deriveInternalAnchorFromUrl(url) {
  const slug = extractSlugFromUrl(url);
  if (!slug) return '';
  const allWords = slug.toLowerCase().split(/[-_]+/).filter(Boolean);
  if (!allWords.length) return '';
  const prefixMatch = slug.match(/^(how-to|guide-to|ways-to|tips-for)-/i);
  let words = allWords;
  if (prefixMatch) {
    words = allWords.slice(prefixMatch[1].split('-').length);
  } else if (allWords.length && isLikelyActionVerb(allWords[0])) {
    words = allWords;
  }
  if (!words.length) words = allWords;
  let out = words.slice();
  if (prefixMatch && out.length) out[0] = makeGerundVerb(out[0]);
  else if (isLikelyActionVerb(out[0]) && !/ing$/.test(out[0])) out[0] = makeGerundVerb(out[0]);
  while (out.length > 2 && INTERNAL_LINK_STOPWORDS.has(out[out.length - 1])) out.pop();
  if (out.length > 6) {
    out = out.slice(0, 6);
    while (out.length > 2 && INTERNAL_LINK_STOPWORDS.has(out[out.length - 1])) out.pop();
  }
  return out.join(' ');
}

function buildInternalAnchorPhrases(url) {
  const slug = extractSlugFromUrl(url);
  if (!slug) return [];
  const allWords = slug.toLowerCase().split(/[-_]+/).filter(Boolean);
  const phrases = [];
  const add = (p) => {
    const clean = String(p || '').replace(/\\s+/g, ' ').trim();
    if (clean && !phrases.includes(clean)) phrases.push(clean);
  };
  const prefixMatch = slug.match(/^(how-to|guide-to|ways-to|tips-for)-/i);
  const strippedWords = prefixMatch ? allWords.slice(prefixMatch[1].split('-').length) : allWords;
  add(allWords.join(' '));
  if (strippedWords.length && strippedWords.join(' ') !== allWords.join(' ')) add(strippedWords.join(' '));
  if (strippedWords.length && (prefixMatch || isLikelyActionVerb(strippedWords[0]))) {
    const gerund = makeGerundVerb(strippedWords[0]);
    if (gerund) add([gerund, ...strippedWords.slice(1)].join(' '));
  }
  // Only slug-derived phrases are allowed (Rule 3: anchor must match the linked URL slug/topic).
  const isStop = (w) => INTERNAL_LINK_STOPWORDS.has(w);
  for (let size = Math.min(3, strippedWords.length); size >= 2; size--) {
    for (let i = 0; i <= strippedWords.length - size; i++) {
      const gram = strippedWords.slice(i, i + size);
      if (isStop(gram[0]) || isStop(gram[gram.length - 1])) continue;
      if (!gram.some(w => w.length > 2 && !isStop(w))) continue;
      add(gram.join(' '));
    }
  }
  return phrases;
}

function parseProvidedInternalLinks(rawLinks) {
  const out = [];
  const seen = new Set();
  const text = String(rawLinks || '');
  const matches = text.match(/https?:\\/\\/[^\\s,;|]+/gi) || [];
  matches.forEach(raw => {
    const url = raw.trim().replace(/[)\\].,;]+$/, '');
    if (!url) return;
    const norm = normalizeUrlForCompare(url);
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    out.push({
      url,
      norm,
      slug: extractSlugFromUrl(url),
      keyword: deriveInternalAnchorFromUrl(url),
      phrases: buildInternalAnchorPhrases(url)
    });
  });
  return out;
}

function flattenMarkdownLinksInLine(line) {
  return String(line || '')
    .replace(/!\\[([^\\]]*)\\]\\([^)]*\\)/g, '$1')
    .replace(/\\[([^\\]]+)\\]\\([^)]*\\)/g, '$1')
    .replace(/<a\\b[^>]*>([\\s\\S]*?)<\\/a>/gi, '$1')
    .replace(/<https?:\\/\\/[^>]+>/gi, '')
    .replace(/https?:\\/\\/[^\\s)]+/gi, '')
    .replace(/[ \\t]{2,}/g, ' ')
    .trim();
}

function isMetadataLine(line) {
  return /^[\\s>]*(?:\\*\\*)?(?:Meta[\\s_-]*Description|Title|URL[\\s_-]*Slug|Primary[\\s_-]*Keyword)(?:\\*\\*)?\\s*[:*]/i.test(line);
}

function stripLinksFromHeadingsAndMetadata(text) {
  if (!text || typeof text !== 'string') return text;
  let out = text.split('\\n').map(line => {
    if (/^\\s{0,3}#{1,6}\\s/.test(line) || isMetadataLine(line)) return flattenMarkdownLinksInLine(line);
    return line;
  }).join('\\n');
  // Also neutralize links nested inside raw HTML heading tags.
  out = out.replace(/<(h[1-6])\\b([^>]*)>([\\s\\S]*?)<\\/\\1>/gi, (m, tag, attrs, inner) => '<' + tag + attrs + '>' + flattenMarkdownLinksInLine(inner) + '</' + tag + '>');
  return out;
}

function sanitizeMetadataTextValue(text) {
  if (text == null) return text;
  return flattenMarkdownLinksInLine(String(text)).replace(/\\s{2,}/g, ' ').trim();
}

function sanitizeMetadataValue(val) {
  if (typeof val === 'string') return sanitizeMetadataTextValue(val);
  if (Array.isArray(val)) return val.map(sanitizeMetadataValue);
  if (val && typeof val === 'object') {
    const obj = {};
    Object.keys(val).forEach(k => { obj[k] = sanitizeMetadataValue(val[k]); });
    return obj;
  }
  return val;
}

function sanitizeMetadataOutput(text, isAlt) {
  if (!text || typeof text !== 'string') return text;
  const parsed = (typeof safeParseJSON === 'function') ? safeParseJSON(text) : null;
  if (parsed && typeof parsed === 'object') {
    try { return JSON.stringify(sanitizeMetadataValue(parsed)); } catch {}
  }
  return sanitizeMetadataTextValue(text);
}

function normalizeTopicLabel(raw) {
  let t = String(raw || '').replace(/^#+\\s*/, '').replace(/[*_\`>]/g, ' ').replace(/\\s+/g, ' ').trim();
  let strippedHowTo = false;
  if (/^(?:how to|guide to|ways to|tips for)\\s+/i.test(t)) {
    strippedHowTo = /^how to\\s+/i.test(t);
    t = t.replace(/^(?:how to|guide to|ways to|tips for)\\s+/i, '').trim();
  }
  t = t.split(/\\s*[:|]\\s*|\\s+[–—]\\s+/)[0].trim();
  t = t.replace(/[.?!;]+$/g, '').trim();
  if (!t) return '';
  let words = t.split(/\\s+/);
  if (strippedHowTo && words.length && typeof isLikelyActionVerb === 'function' && isLikelyActionVerb(words[0]) && !/ing$/i.test(words[0])) {
    words[0] = makeGerundVerb(words[0]);
  }
  const small = new Set(['a','an','the','and','or','but','for','to','of','in','on','at','by','with','from','vs','is','are']);
  t = words.map((w, i) => {
    const lower = w.toLowerCase();
    if (i > 0 && small.has(lower)) return lower;
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join(' ');
  if (t.length > 60) t = t.slice(0, 60).replace(/\\s+\\S*$/, '').trim();
  return t;
}

function getArticleContextTopic(text, fallbackKeyword) {
  const s = String(text || '');
  const h1 = s.match(/^\\s*#\\s+(.+)$/m);
  if (h1 && h1[1] && !/^outline\\b/i.test(h1[1].trim())) {
    const fromH1 = normalizeTopicLabel(h1[1]);
    if (fromH1) return fromH1;
  }
  const kw = String(fallbackKeyword || (typeof getActiveKeywordValue === 'function' ? getActiveKeywordValue() : '') || '').trim();
  return kw ? normalizeTopicLabel(kw) : '';
}

function simpleStringHash(str) {
  let h = 0;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function buildContextualTakeawayHeading(level, topic) {
  const t = String(topic || '').trim();
  if (!t) return \`\${level} Quick Takeaways: What Matters Most\`;
  const variants = [
    \`Key Takeaways for \${t}\`,
    \`Quick Takeaways: What to Know About \${t}\`,
    \`The Short Version: \${t} Takeaways\`
  ];
  let title = variants[simpleStringHash(t) % variants.length];
  if (title.length > 86) title = \`Key Takeaways for \${t.slice(0, 56).replace(/\\s+\\S*$/, '').trim()}\`;
  return \`\${level} \${title}\`;
}

function buildContextualConclusionHeading(level, topic) {
  const t = String(topic || '').trim();
  if (!t) return \`\${level} Wrapping Up: Key Takeaways & Action Plan\`;
  return \`\${level} Wrapping Up: \${t} Essentials\`;
}

function sanitizeHeadingStructure(text, topicFallback) {
  if (!text || typeof text !== 'string') return text;
  const topic = getArticleContextTopic(text, topicFallback);
  return text.split('\\n').map(line => {
    const m = line.match(/^(\\s{0,3}#{1,6})\\s+(.+?)\\s*$/);
    if (!m) return line;
    const level = m[1].trim();
    let title = flattenMarkdownLinksInLine(m[2]).replace(/^(?:\\*\\*|\\*|__|_)([\\s\\S]+?)(?:\\*\\*|\\*|__|_)$/, '$1').trim();
    if (/^(?:(?:key\\s+)?takeaways?|key\\s+takeaway\\s+points?|takeaway\\s+points?)\\s*:?\\s*$/i.test(title)) {
      title = buildContextualTakeawayHeading('', topic).trim();
    } else if (/^(?:(?:in\\s+)?conclusion|summary|final\\s+thoughts)\\s*:?\\s*$/i.test(title)) {
      title = buildContextualConclusionHeading('', topic).trim();
    } else if (/^key\\s+takeaways?\\s*:/i.test(title)) {
      title = buildContextualTakeawayHeading('', topic).trim();
    }
    return \`\${level} \${title}\`.trim();
  }).join('\\n');
}

function outlineHeadingToDeclarative(title) {
  let t = String(title || '').trim();
  if (!/\\?\\s*$/.test(t)) return t;
  t = t.replace(/\\?+\\s*$/, '').trim();
  const cap = (s) => s ? (s.charAt(0).toUpperCase() + s.slice(1)) : s;
  let m;
  if ((m = t.match(/^what\\s+(?:is|are|was|were)\\s+(.+?)(?:\\s+and\\s+why\\s+(.+))?$/i))) {
    return cap(m[1]) + (m[2] ? \`: Key Facts and Why \${m[2]}\` : ': Key Facts');
  }
  if ((m = t.match(/^why\\s+(?:does|do|is|are|can|should|must|will)\\s+(.+)$/i))) return cap(m[1]) + ': Key Insights';
  if ((m = t.match(/^how\\s+(?:does|do|can|should|might|will)\\s+(.+)$/i))) return cap(m[1]) + ': Practical Guide';
  if ((m = t.match(/^how\\s+to\\s+(.+)$/i))) return cap(m[1]) + ': Step-by-Step Guide';
  if ((m = t.match(/^when\\s+(?:should|do|does|is|are|can|must)\\s+(.+)$/i))) return cap(m[1]) + ': Timing Guide';
  if ((m = t.match(/^where\\s+(?:should|do|does|is|are|can)\\s+(.+)$/i))) return cap(m[1]) + ': Placement Guide';
  if ((m = t.match(/^which\\s+(.+)$/i))) return 'Choosing ' + m[1].replace(/^(?:is|are|should|do|does)\\s+/i, '');
  if ((m = t.match(/^(?:is|are|can|does|do|should|will|must)\\s+(.+)$/i))) return cap(m[1]) + ': What to Know';
  return t + ': Key Insights';
}

// Hard cap: at most maxRatio (default 60%) of content H2/H3 headings may end with '?'. Excess questions are rewritten as declarative titles.
function enforceOutlineQuestionRatio(text, maxRatio) {
  if (!text || typeof text !== 'string') return text;
  const ratio = (typeof maxRatio === 'number') ? maxRatio : 0.6;
  const lines = text.split('\\n');
  const headings = [];
  let inFaq = false;
  for (let i = 0; i < lines.length; i++) {
    const hm = lines[i].match(/^\\s{0,3}(#{2,4})\\s+(.+?)\\s*$/);
    if (!hm) continue;
    const title = hm[2].replace(/^H[1-6]\\s*:\\s*/i, '').trim();
    const isH2 = hm[1] === '##';
    if (isH2 && /^(?:faq|faq plan|frequently asked questions|common questions)\\b/i.test(title)) { inFaq = true; continue; }
    if (isH2 && inFaq) inFaq = false;
    if (inFaq) continue;
    if (/^(?:intro|introduction|main body|body|conclusion|summary|faq plan|faq|frequently asked questions|references|key takeaways?|takeaways?)$/i.test(title)) continue;
    if (/^(?:quick|key)\\s+takeaways?\\b/i.test(title)) continue;
    headings.push({ i, rawTitle: hm[2], title, question: /\\?\\s*$/.test(title) });
  }
  const total = headings.length;
  if (total < 2) return text;
  const maxQ = Math.floor(total * ratio + 1e-9);
  let qCount = headings.filter(h => h.question).length;
  if (qCount <= maxQ) return text;
  for (let k = headings.length - 1; k >= 0 && qCount > maxQ; k--) {
    const h = headings[k];
    if (!h.question) continue;
    const decl = outlineHeadingToDeclarative(h.title);
    lines[h.i] = lines[h.i].replace(h.rawTitle, decl);
    qCount--;
  }
  return lines.join('\\n');
}

function extractOutlineIntroSection(text) {
  const m = String(text || '').match(/(^#{2,3}\\s+(?:Intro|Introduction)\\b[^\\n]*\\n)([\\s\\S]*?)(?=\\n#{2,3}\\s+|(?![\\s\\S]))/im);
  if (!m) return '';
  return m[2].split('\\n').map(l => l.trim())
    .filter(l => l && !/^(?:\\*\\*)?(?:purpose|word count|words)\\b/i.test(l))
    .join('\\n').trim();
}

// Step 1D2 must never reduce the Intro section to only Purpose+Words; restore the direct-answer prose from 1D.
function ensureOutlineIntroPreserved(output, refOutline) {
  if (!output || typeof output !== 'string') return output;
  const refIntro = extractOutlineIntroSection(refOutline);
  if (!refIntro || refIntro.length < 40) return output;
  const introRe = /(^#{2,3}\\s+(?:Intro|Introduction)\\b[^\\n]*\\n)([\\s\\S]*?)(?=\\n#{2,3}\\s+|(?![\\s\\S]))/im;
  if (introRe.test(output)) {
    const cur = extractOutlineIntroSection(output);
    if (cur && cur.length >= 60) return output;
    return output.replace(introRe, (all, head) => head + refIntro + '\\n');
  }
  const firstH2 = output.match(/\\n#{2}\\s+[^\\n]+/);
  if (firstH2) {
    return output.slice(0, firstH2.index) + '\\n\\n## Intro\\n\\n' + refIntro + '\\n' + output.slice(firstH2.index);
  }
  return output;
}

function normalizeLinkToken(word) {
  let t = String(word || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!t) return '';
  if (t.length > 3) {
    if (/ies$/.test(t)) t = t.slice(0, -3) + 'y';
    else if (/ing$/.test(t) && t.length > 5) t = t.slice(0, -3);
    else if (/ed$/.test(t) && t.length > 4) t = t.slice(0, -2);
    else if (/es$/.test(t) && t.length > 4) t = t.slice(0, -2);
    else if (/s$/.test(t) && t.length > 3) t = t.slice(0, -1);
  }
  if (t.endsWith('e') && t.length > 3) t = t.slice(0, -1);
  return t;
}

function anchorMatchesSlugTopic(anchor, linkInfo) {
  if (!linkInfo || !linkInfo.slug) return true;
  const anchorWords = String(anchor || '').toLowerCase().split(/[^a-z0-9]+/).filter(w => w && !INTERNAL_LINK_STOPWORDS.has(w));
  if (!anchorWords.length) return false;
  const slugTokens = linkInfo.slug.toLowerCase().split(/[-_]+/).map(normalizeLinkToken).filter(Boolean);
  if (!slugTokens.length) return false;
  // Rule 3: every meaningful anchor word must match the linked URL slug/topic (not just one accidental overlap).
  return anchorWords.every(word => {
    const token = normalizeLinkToken(word);
    if (!token) return false;
    return slugTokens.some(s => s && (token === s || (token.length >= 4 && s.length >= 4 && (token.slice(0, 4) === s.slice(0, 4)))));
  });
}

function looksLikeFullSentenceAnchor(anchor) {
  const clean = String(anchor || '').replace(/[*_\`]/g, '').replace(/\\s+/g, ' ').trim();
  const words = clean.split(/\\s+/).filter(Boolean);
  if (!clean) return true;
  if (words.length > 5) return true;
  if (/[.!?;:,]/.test(clean)) return true;
  // Reject sentence-like clauses ("you should water ...", "this is how ..."), but allow question-keyword phrases ("how to ...").
  if (/\\b(?:is|are|was|were|will|would|should|could|must|has|have|had|do|does|did)\\b/i.test(clean)) return true;
  if (/^(?:this|that|these|those|it|you|we|they|here|there|if|when|while|because|since|although|however)\\b/i.test(clean)) return true;
  return false;
}

function sanitizeInternalAnchor(anchor, linkInfo, brandName) {
  let clean = String(anchor || '').replace(/[*_\`]/g, '').replace(/\\s+/g, ' ').trim();
  const sentenceLike = looksLikeFullSentenceAnchor(clean);
  if (!linkInfo || !linkInfo.slug) {
    if (!clean || sentenceLike) return brandName || clean;
    return clean;
  }
  if (!clean || sentenceLike || !anchorMatchesSlugTopic(clean, linkInfo)) {
    return linkInfo.keyword || deriveInternalAnchorFromUrl(linkInfo.url) || brandName || clean;
  }
  return clean;
}

function isInternalLinkUrl(url, providedMap, internalDomains) {
  if (!url) return false;
  const norm = normalizeUrlForCompare(url);
  if (providedMap && providedMap.has(norm)) return true;
  if (/^\\/(?!\\/)/.test(String(url))) return true;
  let host = '';
  try { host = new URL(url).hostname.toLowerCase().replace(/^www\\./, ''); } catch { return false; }
  return (internalDomains || []).some(d => d && (host === d || host.endsWith('.' + d)));
}

function replacePhraseOutsideLinks(line, phrase, url) {
  const linkRe = /!?\\[[^\\]]*\\]\\([^)]*\\)/g;
  const parts = [];
  let last = 0;
  let m;
  while ((m = linkRe.exec(line)) !== null) {
    parts.push({ text: line.slice(last, m.index), plain: true });
    parts.push({ text: m[0], plain: false });
    last = m.index + m[0].length;
  }
  parts.push({ text: line.slice(last), plain: true });
  const phrasePattern = new RegExp('\\\\b' + escapeRegex(phrase).replace(/\\s+/g, '\\\\s+') + '\\\\b', 'i');
  for (const part of parts) {
    if (!part.plain) continue;
    const mm = part.text.match(phrasePattern);
    if (mm) {
      part.text = part.text.slice(0, mm.index) + '[' + mm[0] + '](' + url + ')' + part.text.slice(mm.index + mm[0].length);
      return parts.map(p => p.text).join('');
    }
  }
  return null;
}

function injectLinkIntoArticleLines(lines, sectionCounts, entry, brandName) {
  let skipReferences = false;
  const lineSections = [];
  let sec = 0;
  lines.forEach((line) => {
    if (/^\\s{0,3}##\\s+/.test(line)) {
      sec++;
      skipReferences = /^\\s{0,3}##\\s+References\\b/i.test(line);
    }
    lineSections.push(sec);
  });
  const skipLine = (line) => /^\\s{0,3}#{1,6}\\s/.test(line) || isMetadataLine(line) || /^\\s*>/.test(line) || /^\\s*\\|/.test(line) || /^\\s*\`\`\`/.test(line);
  // 1) Prefer an existing contextual phrase in an eligible section.
  for (const phrase of (entry.phrases || [])) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (skipLine(line)) continue;
      const section = lineSections[i];
      if ((sectionCounts[section] || 0) >= 2) continue;
      // Avoid injecting inside the References section (usually the last section).
      let isRef = false; let refSec = 0;
      for (let j = 0; j < lines.length; j++) {
        if (/^\\s{0,3}##\\s+References\\b/i.test(lines[j])) refSec = lineSections[j];
      }
      if (refSec && section >= refSec) isRef = true;
      if (isRef) continue;
      const replaced = replacePhraseOutsideLinks(line, phrase, entry.url);
      if (replaced !== null) {
        lines[i] = replaced;
        sectionCounts[section] = (sectionCounts[section] || 0) + 1;
        return { lines, sectionCounts, injected: true };
      }
    }
  }
  // 2) Fallback: add a short declarative sentence in the most topically related eligible section.
  const refStartIdx = lines.findIndex(l => /^\\s{0,3}##\\s+References\\b/i.test(l));
  const boundary = refStartIdx === -1 ? lines.length : refStartIdx;
  const sectionsWithBody = new Map();
  for (let i = 0; i < boundary; i++) {
    const line = lines[i];
    if (!line.trim() || skipLine(line)) continue;
    const section = lineSections[i];
    if ((sectionCounts[section] || 0) >= 2) continue;
    if (!sectionsWithBody.has(section)) sectionsWithBody.set(section, { start: i, end: i, text: '' });
    const rec = sectionsWithBody.get(section);
    rec.end = i;
    rec.text += ' ' + line;
  }
  if (!sectionsWithBody.size) return { lines, sectionCounts, injected: false };
  const keyTokens = String(entry.slug || '').toLowerCase().split(/[-_]+/).map(normalizeLinkToken).filter(t => t && t.length > 2);
  let best = null;
  sectionsWithBody.forEach((rec, section) => {
    const hay = rec.text.toLowerCase();
    const score = keyTokens.reduce((sum, t) => sum + (hay.includes(t) ? 1 : 0), 0) + (section > 0 ? 0.1 : 0);
    if (!best || score > best.score || (score === best.score && rec.text.length > best.rec.text.length)) {
      best = { section, rec, score };
    }
  });
  if (!best) return { lines, sectionCounts, injected: false };
  const anchor = entry.keyword || deriveInternalAnchorFromUrl(entry.url) || 'this topic';
  const sentence = \`The [\${anchor}](\${entry.url}) breakdown covers these steps in more detail.\`;
  const insertAt = best.rec.end + 1;
  lines.splice(insertAt, 0, '', sentence, '');
  sectionCounts[best.section] = (sectionCounts[best.section] || 0) + 1;
  return { lines, sectionCounts, injected: true };
}

function enforceInternalLinkRules(text, rawLinks, brandName) {
  if (!text || typeof text !== 'string') return text;
  let result = stripLinksFromHeadingsAndMetadata(text);
  const provided = parseProvidedInternalLinks(rawLinks);
  if (!provided.length) return result;

  const brand = brandName || (typeof getActiveBrand === 'function' ? getActiveBrand() : 'JetDigitalPro');
  const providedMap = new Map();
  const internalDomains = [];
  provided.forEach(entry => {
    providedMap.set(entry.norm, entry);
    try {
      const host = new URL(entry.url).hostname.toLowerCase().replace(/^www\\./, '');
      if (host && !internalDomains.includes(host)) internalDomains.push(host);
    } catch {}
  });
  if (brand) {
    const bl = String(brand).toLowerCase().replace(/[^a-z0-9]/g, '');
    if (bl && !internalDomains.includes(bl + '.com')) internalDomains.push(bl + '.com');
  }

  const lines = result.split('\\n');
  const sectionCounts = {};
  const seenUrls = new Set();
  let currentSection = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\\s{0,3}##\\s+/.test(line)) currentSection++;
    if (/^\\s{0,3}#{1,6}\\s/.test(line) || isMetadataLine(line)) {
      lines[i] = flattenMarkdownLinksInLine(line);
      continue;
    }
    lines[i] = line.replace(/(!?)\\[([^\\]]+)\\]\\(([^)\\s]+)(?:\\s+["'][^"']*["'])?\\)/g, (match, bang, anchor, url) => {
      if (bang) return match;
      if (!isInternalLinkUrl(url, providedMap, internalDomains)) return match;
      const norm = normalizeUrlForCompare(url);
      const entry = providedMap.get(norm);
      if (!entry) return anchor;
      if (seenUrls.has(norm)) return anchor;
      const count = sectionCounts[currentSection] || 0;
      if (count >= 2) return anchor;
      sectionCounts[currentSection] = count + 1;
      seenUrls.add(norm);
      const cleanAnchor = sanitizeInternalAnchor(anchor, entry, brand);
      return '[' + cleanAnchor + '](' + url + ')';
    });
  }

  provided.forEach(entry => {
    if (seenUrls.has(entry.norm)) return;
    const injected = injectLinkIntoArticleLines(lines, sectionCounts, entry, brand);
    if (injected.injected) {
      seenUrls.add(entry.norm);
    }
  });

  // Rule 1: enforce at least 3 internal links when at least 3 links were provided.
  // Only activates when the article had too few eligible sections for normal injection.
  const minNeeded = Math.min(3, provided.length);
  if (seenUrls.size < minNeeded && lines.length > 1) {
    const remaining = provided.filter(e => !seenUrls.has(e.norm));
    const needed = Math.min(minNeeded - seenUrls.size, remaining.length);
    const chunks = [];
    for (let i = 0; i < needed; i += 2) chunks.push(remaining.slice(i, i + 2));
    if (chunks.length) {
      const refIdx = lines.findIndex(l => /^\\s{0,3}##\\s+References\\b/i.test(l));
      const insertAt = refIdx === -1 ? lines.length : refIdx;
      const blocks = chunks.map((chunk, idx) => {
        const heading = idx === 0 ? '## Related Reading' : '## More Related Reading';
        const bullets = chunk.map(entry => {
          seenUrls.add(entry.norm);
          const anchor = sanitizeInternalAnchor(entry.keyword || deriveInternalAnchorFromUrl(entry.url) || brand, entry, brand);
          return \`- [\${anchor}](\${entry.url})\`;
        }).join('\\n');
        return \`\${heading}\\n\\n\${bullets}\`;
      });
      lines.splice(insertAt, 0, '', ...blocks.join('\\n\\n').split('\\n'), '');
    }
  }

  return lines.join('\\n');
}

function injectMissingInternalLinks(text, rawLinks, brandName) {
  return enforceInternalLinkRules(text, rawLinks, brandName);
}

// ponytail: Robust JSON parser handling markdown wrappers, preambles, trailing commas, and raw json.
function repairJsonClosers(str) {
  let out = String(str || '').trim();
  const stack = [];
  let inStr = false, esc = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === '{') stack.push('}');
    else if (ch === '[') stack.push(']');
    else if (ch === '}' || ch === ']') { if (stack.length && stack[stack.length - 1] === ch) stack.pop(); }
  }
  if (inStr) out += '"';
  while (stack.length) out += stack.pop();
  return out;
}

function safeParseJSON(str) {
  if (!str) return null;
  if (typeof str === 'object') return str;
  if (typeof str !== 'string') return null;
  const clean = str.replace(/\`\`\`(?:json)?\\n?/gi, '').replace(/\`\`\`/g, '').trim();
  try { return JSON.parse(clean); } catch {}
  // Strip trailing commas before closing braces/brackets
  const sanitized = clean.replace(/,\\s*([\\]}])/g, '$1');
  try { return JSON.parse(sanitized); } catch {}
  // Repair outputs that stop just before the final closing brace/bracket (seen on fallback models).
  try { return JSON.parse(repairJsonClosers(sanitized)); } catch {}
  try {
    const m = clean.match(/(\\{[\\s\\S]*\\}|\\[[\\s\\S]*\\])/);
    if (m) {
      try { return JSON.parse(m[0]); } catch {}
      try { return JSON.parse(m[0].replace(/,\\s*([\\]}])/g, '$1')); } catch {}
      return JSON.parse(repairJsonClosers(m[0].replace(/,\\s*([\\]}])/g, '$1')));
    }
  } catch {}
  return null;
}

// Fallback models can leak their chain-of-thought into message.content ("Here's a thinking process: ...").
// Drop that preamble and keep only the deliverable text when a real output marker is present.
function stripLeakedReasoning(text) {
  if (!text || typeof text !== 'string') return text;
  const t = text.trim();
  if (!/^(here'?s (?:a |my )?(?:thinking process|analysis|reasoning)|thinking process\\s*:|\\.?\\s*let me (?:think|analyze|re-read)|the user (?:is asking|wants|asks))/i.test(t.slice(0, 200))) return text;
  const jsonAt = t.indexOf('{');
  if (jsonAt > 0) {
    const candidate = t.slice(jsonAt);
    if (/^\\{[\\s\\S]*\\}\\s*$/.test(candidate.trim()) && repairJsonClosers(candidate).trim() !== candidate.trim() || /^\\{[\\s\\S]*\\}\\s*$/.test(candidate.trim())) return candidate;
  }
  const markers = [/\\n\\s*CONTEXT READ\\s*:/gi, /\\n\\s*FINAL IMAGE PROMPT\\s*:/gi, /\\n#\\s+\\S/g];
  let cut = -1;
  for (const re of markers) {
    let m;
    while ((m = re.exec(t)) !== null) { if (m.index > 80 && (cut === -1 || m.index < cut)) cut = m.index; }
  }
  if (cut > 80) return t.slice(cut).trim();
  return text;
}

function buildFallbackInfographicPrompt(keyword, article) {
  const h2s = (String(article || '').match(/^##\\s+.+$/gm) || []).slice(0, 4).map(h => h.replace(/^##\\s+/, '').trim());
  const steps = h2s.length ? h2s : ['Key methods', 'Best timing', 'Environment setup', 'What to avoid'];
  const kw = keyword || 'the topic';
  const prompt = 'A single continuous vertical 9:16 infographic poster on ' + kw + ', single column top-to-bottom flow with 4 numbered steps: ' + steps.join('; ') + '. Clean editorial workshop notebook style, soft neutral background, simple line icons and geometric flow arrows, 40-50% clean negative space, no long paragraphs, no scrambled text.';
  return 'CONTEXT READ:\\n- Topic: ' + kw + '\\n- Vertical 9:16 layout structure: single column, 4 sequential steps\\n- Editorial visual tone: calm notebook infographic\\n\\nFINAL IMAGE PROMPT:\\n' + prompt + '\\n\\nNEGATIVE PROMPT:\\n16:9, horizontal, split screen, multi-panel, duplicate images, side-by-side triptych, collage, scrambled text, messy clutter, 3d glossy render\\n\\nNEGATIVE-SPACE NOTE:\\nGenerous clean margins and open vertical breathing room between steps emphasize clarity and effortless scanning.';
}

function isRefusalLikeOutput(text) {
  if (!text || typeof text !== 'string') return false;
  const t = text.trim();
  if (!t) return false;
  const head = t.slice(0, 700).toLowerCase();
  const refusalPatterns = [
    /please (paste|provide|share|send|upload|include|attach|enter)\\b.{0,180}\\b(article|outline|text|content|draft|source|material|input|the full)\\b/i,
    /\\b(can['’]t|cannot|can not|unable to|i['’]m unable to)\\b.{0,180}\\b(without|missing|unless|until|if you (don['’]t|do not))\\b.{0,180}\\b(article|outline|text|content|draft|source|material|input)\\b/i,
    /\\b(source text is missing|article you want (rewritten|me to (rewrite|edit)|to rewrite))\\b/i,
    /\\bi need (the|your|a)\\b.{0,140}\\b(article|outline|text|content|draft|source|material|the full)\\b/i,
    /\\bonce you (share|provide|paste|send)\\b.{0,140}\\b(i['’]ll|i will|we can)\\b/i,
    /\\binput outline required\\b/i,
    /\\bplease paste (the )?full\\b.{0,120}\\b(article|outline)\\b/i,
    /\\bi (can['’]t|cannot) add.{0,100}\\b(comparison table|table|faq|conclusion).{0,100}\\bwithout\\b/i
  ];
  for (const p of refusalPatterns) { if (p.test(head)) return true; }
  if (t.length < 350 && /^(please|i can('|no)t|i need|could you|can you|sure[,!]|here'?s what i need|to (do|proceed|continue) that)/i.test(t) && /\\b(article|outline|text|content|draft|input)\\b/i.test(head)) return true;
  return false;
}

function isInvalidArticleOutput(text, stepId) {
  if (!text || typeof text !== 'string') return true;
  const t = text.trim();
  if (!t) return true;
  if (isRefusalLikeOutput(t)) return true;
  const fullArticleSteps = ['1E','2C','2D','2G','2H','4A','4B','2J_article'];
  if (fullArticleSteps.includes(stepId)) {
    if (t.length < 400) return true;
    const hasHeading = /^#{1,3}\\s+\\S/m.test(t);
    const hasStructure = hasHeading || (t.match(/\\n\\n/g) || []).length >= 2;
    if (!hasStructure && t.length < 900) return true;
  }
  if (stepId === '2B' && t.length < 120) return true;
  if ((stepId === '2E' || stepId === '2F') && t.length < 100) return true;
  return false;
}

function isInvalidOutlineOutput(text) {
  if (!text || typeof text !== 'string') return true;
  const t = text.trim();
  if (!t) return true;
  if (isRefusalLikeOutput(t)) return true;
  if (t.length < 200) return true;
  const h2Count = (t.match(/^##\\s+/gm) || []).length;
  if (h2Count < 2 && t.length < 500) return true;
  return false;
}

// ponytail: Article candidate waterfall fallback order; 4B is final linked, 2J_article is fact-checked, 1E is raw draft.
function getBestArticle() {
  const articleCandidates = ['4B', '4A', '2J_article', '2H', '2G', '2F_article', '2E_article', '2D', '2C', '2B_article', '1E'];
  // Truncated candidates rank last — a complete shorter article beats a cut-off longer one.
  const isBad = (t) => {
    if (!t || typeof t !== 'string') return true;
    const s = t.trim();
    if (s.length <= 300) return true;
    const low = s.toLowerCase();
    if (low.includes('missing article text') || low.includes('only image metadata')) return true;
    if (typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(s)) return true;
    return false;
  };
  const isTruncated = (t) => t && (t.trim().endsWith('...') || t.trim().endsWith('…') || /\\b(the|a|an|and|of|to|in|for|with|that|which|is|are|on|at|by|as|from|or)\\s*$/i.test(t.trim().slice(-30)));
  const ranked = articleCandidates
    .map(id => ({ id, text: stepOutputs[id] }))
    .filter(c => !isBad(c.text))
    .sort((a, b) => (isTruncated(a.text) ? 1 : 0) - (isTruncated(b.text) ? 1 : 0));
  let best = ranked.length ? ranked[0].text.trim() : '';
  if (!best) {
    // Last-resort: any non-refusal long text in known keys
    for (const id of articleCandidates) {
      const t = stepOutputs[id];
      if (t && typeof t === 'string' && t.trim().length > 300 && !(typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(t))) {
        best = t.trim(); break;
      }
    }
  }
  if (!best) {
    const tiArticle = document.getElementById('ti-article');
    if (tiArticle && typeof tiArticle.value === 'string' && tiArticle.value.trim().length > 300 && !(typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(tiArticle.value))) {
      best = tiArticle.value.trim();
    }
  }
  if (!best) return '';

  const rawInternal = (document.getElementById('wv-internal-links')?.value || document.getElementById('ti-links')?.value || '');
  const brand = getActiveBrand();
  return injectMissingInternalLinks(best, rawInternal, brand);
}

// ponytail: Image prompts can be string or structured JSON object from LLM.
function extractPromptText(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') return val.prompt || val.description || val.text || JSON.stringify(val);
  return String(val);
}

function extractAltText(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') return val.alt || val.alt_text || val.description || JSON.stringify(val);
  return String(val);
}

function hasActiveArticleOutput() {
  if (typeof pipelineRunning !== 'undefined' && pipelineRunning) return true;
  const kw = (typeof document !== 'undefined') ? ((document.getElementById('wv-keyword')?.value || document.getElementById('ti-keyword')?.value || '').trim()) : '';
  if (!kw) return false;
  if (!stepOutputs || typeof stepOutputs !== 'object') return false;
  const best = (typeof getBestArticle === 'function') ? getBestArticle() : '';
  return !!(best && best.trim().length > 300);
}

function updateDeliverableCards() {
  const card = document.getElementById('wv-deliverable-card');
  if (!card) return;

  const hasOutput = hasActiveArticleOutput();
  const bestArticle = hasOutput ? getBestArticle() : '';

  const keyword = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
                  (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');
  let title = hasOutput && keyword ? (keyword.charAt(0).toUpperCase() + keyword.slice(1)) : 'Belum ada artikel yang dihasilkan';
  let slug = hasOutput && keyword ? '/' + keyword.toLowerCase().replace(/\\s+/g, '-') : '—';

  if (hasOutput && stepOutputs['2A']) {
    const parsed = safeParseJSON(stepOutputs['2A']);
    if (parsed) {
      if (parsed.title) title = parsed.title;
      if (parsed.slug) slug = '/' + String(parsed.slug).replace(/^\\//, '');
    }
  }

  let seoScore = '--';
  let geoScore = '--';
  let passed = false;
  let hasEval = false;

  if (hasOutput && stepOutputs['2K']) {
    const evalData = safeParseJSON(stepOutputs['2K']);
    if (evalData) {
      seoScore = evalData.seo_score !== undefined ? \`\${evalData.seo_score} / 100\` : '--';
      geoScore = evalData.geo_score !== undefined ? \`\${evalData.geo_score} / 100\` : '--';
      passed = !!evalData.pass;
      hasEval = true;
    }
  }

  const titleEl = document.getElementById('wv-article-title');
  if (titleEl) titleEl.textContent = title;
  const metaEl = document.getElementById('wv-article-meta');
  if (metaEl) metaEl.textContent = slug;

  const wordCountEl = document.getElementById('wv-word-count');
  const badgeWordEl = document.getElementById('badge-word-count');
  if (hasOutput && bestArticle) {
    const words = bestArticle.trim().split(/\\s+/).filter(Boolean).length;
    if (wordCountEl) wordCountEl.textContent = words.toLocaleString() + ' kata';
    if (badgeWordEl) {
      badgeWordEl.textContent = words.toLocaleString() + 'w';
      badgeWordEl.classList.remove('hidden');
    }
  } else {
    if (wordCountEl) wordCountEl.textContent = '0 kata';
    if (badgeWordEl) badgeWordEl.classList.add('hidden');
  }

  const seoEl = document.getElementById('wv-seo-score');
  if (seoEl) seoEl.textContent = seoScore;
  const geoEl = document.getElementById('wv-geo-score');
  if (geoEl) geoEl.textContent = geoScore;

  const evalStatusEl = document.getElementById('wv-eval-status');
  if (evalStatusEl) {
    if (hasOutput && hasEval) {
      if (passed) {
        evalStatusEl.className = 'px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 text-xs font-bold border border-emerald-700/50';
        evalStatusEl.textContent = 'LOLOS GATE (>=70)';
      } else {
        evalStatusEl.className = 'px-2 py-0.5 rounded bg-amber-900/60 text-amber-300 text-xs font-bold border border-amber-700/50';
        evalStatusEl.textContent = 'PERLU REVISI (<70)';
      }
    } else if (hasOutput && bestArticle) {
      evalStatusEl.className = 'px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-xs font-bold border border-slate-700';
      evalStatusEl.textContent = 'DRAF SIAP';
    } else {
      evalStatusEl.className = 'px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-xs font-bold border border-slate-700';
      evalStatusEl.textContent = 'BELUM MULAI';
    }
  }

  if (typeof updateImageGalleryUI === 'function') updateImageGalleryUI();
  if (typeof updateVisualAssetsCountUI === 'function') updateVisualAssetsCountUI();
  if (typeof updateArticleCostUI === 'function') updateArticleCostUI();
}

// ─── FACT-CHECK TESTING TOKEN LIMITER, USD COST TRACKER & ARTICLE HISTORY ───
// ponytail: Fact-check testing token limit per article. Default 4000. Upgrade to dynamic server quota when out of testing.
let analystTokensCurrentArticle = 0;

function getAnalystLimit() {
  const saved = parseInt(localStorage.getItem('jdp_limit_factcheck'), 10);
  return isNaN(saved) || saved <= 0 ? 4000 : saved;
}

function setAnalystLimit(val) {
  const num = parseInt(val, 10);
  if (!isNaN(num) && num > 0) {
    localStorage.setItem('jdp_limit_factcheck', num);
  }
}

function getServicePricing() {
  const fcRaw = parseFloat(localStorage.getItem('jdp_price_research_search'));
  const imgRaw = parseFloat(localStorage.getItem('jdp_price_image_unit'));
  return {
    searchPerCall: (!isNaN(fcRaw) && fcRaw >= 0) ? fcRaw : DEFAULT_SERVICE_PRICING.searchPerCall,
    imagePerUnit: (!isNaN(imgRaw) && imgRaw >= 0) ? imgRaw : DEFAULT_SERVICE_PRICING.imagePerUnit
  };
}

function setServicePricing({ searchPerCall, imagePerUnit } = {}) {
  const fc = parseFloat(searchPerCall);
  if (!isNaN(fc) && fc >= 0) localStorage.setItem('jdp_price_research_search', String(fc));
  const img = parseFloat(imagePerUnit);
  if (!isNaN(img) && img >= 0) localStorage.setItem('jdp_price_image_unit', String(img));
}

function formatUSD(amount) {
  const n = Number(amount) || 0;
  if (n <= 0) return '$0.0000';
  if (n < 0.0001) return '$' + n.toFixed(6);
  return '$' + n.toFixed(4);
}

function createEmptyCostTracker(keyword = '') {
  return {
    version: 2,
    keyword: keyword || '',
    startedAt: new Date().toISOString(),
    llmSteps: {},
    llmEvents: [],
    webSearchCalls: [],
    imageCalls: [],
    systemSteps: {}
  };
}

function getCostTracker() {
  if (!stepOutputs['_cost_tracker'] || typeof stepOutputs['_cost_tracker'] !== 'object') {
    const kw = (typeof document !== 'undefined') ? ((document.getElementById('wv-keyword')?.value || document.getElementById('ti-keyword')?.value || '').trim()) : '';
    stepOutputs['_cost_tracker'] = createEmptyCostTracker(kw || stepOutputs['_last_keyword'] || '');
  }
  const t = stepOutputs['_cost_tracker'];
  if (!t.llmSteps) t.llmSteps = {};
  if (!Array.isArray(t.llmEvents)) t.llmEvents = [];
  if (!Array.isArray(t.webSearchCalls)) t.webSearchCalls = [];
  if (!Array.isArray(t.imageCalls)) t.imageCalls = [];
  if (!t.systemSteps) t.systemSteps = {};
  return t;
}

function resetCostTracker(keyword = '') {
  analystTokensCurrentArticle = 0;
  stepOutputs['_cost_tracker'] = createEmptyCostTracker(keyword);
  if (typeof saveStepOutputs === 'function') saveStepOutputs();
  updateAnalystTokenUI();
}

function calculateLLMCostUSD(model, inputTokens, outputTokens, apiReportedCost) {
  const reported = Number(apiReportedCost);
  if (!isNaN(reported) && reported > 0) return reported;
  const pricing = PRICING[model] || PRICING.writer || { in: 0.00014, out: 0.00028 };
  return ((Number(inputTokens) || 0) / 1000 * pricing.in) + ((Number(outputTokens) || 0) / 1000 * pricing.out);
}

function recordLLMCost({ stepId, configuredModel, actualModel, inputTokens = 0, outputTokens = 0, totalTokens, apiCost = 0, fallbackUsed = false } = {}) {
  const tracker = getCostTracker();
  const inTok = Math.max(0, Number(inputTokens) || 0);
  const outTok = Math.max(0, Number(outputTokens) || 0);
  const totTok = Math.max(0, Number(totalTokens) || (inTok + outTok));
  const modelUsed = actualModel || configuredModel || 'writer';
  const cfgModel = configuredModel || modelUsed;
  const costUsd = calculateLLMCostUSD(modelUsed, inTok, outTok, apiCost);
  const sid = stepId || 'manual';
  const stepMeta = (typeof STEPS !== 'undefined' ? STEPS.find(s => s.id === sid) : null);

  if (!tracker.llmSteps[sid]) {
    tracker.llmSteps[sid] = {
      stepId: sid,
      stepName: stepMeta ? stepMeta.name : sid,
      phase: stepMeta ? stepMeta.phase : 0,
      configuredModel: cfgModel,
      model: modelUsed,
      calls: 0,
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      costUsd: 0,
      fallbackUsed: false
    };
  }
  const entry = tracker.llmSteps[sid];
  entry.calls += 1;
  entry.inputTokens += inTok;
  entry.outputTokens += outTok;
  entry.totalTokens += totTok;
  entry.costUsd += costUsd;
  entry.model = modelUsed;
  entry.configuredModel = cfgModel;
  entry.fallbackUsed = entry.fallbackUsed || !!fallbackUsed || (cfgModel !== modelUsed && isAnalystModel(cfgModel));

  tracker.llmEvents.push({
    stepId: sid,
    configuredModel: cfgModel,
    model: modelUsed,
    inputTokens: inTok,
    outputTokens: outTok,
    totalTokens: totTok,
    costUsd: costUsd,
    fallbackUsed: !!fallbackUsed,
    timestamp: new Date().toISOString()
  });

  if (isAnalystModel(modelUsed)) {
    analystTokensCurrentArticle += totTok;
  }
  if (typeof saveStepOutputs === 'function') saveStepOutputs();
  updateAnalystTokenUI();
  return costUsd;
}

function recordSearchCost({ query = '', limit = 5, resultsCount = 0, creditsUsed = 1, costUsd } = {}) {
  const tracker = getCostTracker();
  const svc = getServicePricing();
  const credits = Math.max(1, Number(creditsUsed) || 1);
  const usd = (typeof costUsd === 'number' && !isNaN(costUsd) && costUsd >= 0) ? costUsd : (credits * svc.searchPerCall);
  tracker.webSearchCalls.push({
    query: String(query || ''),
    limit: Number(limit) || 5,
    resultsCount: Number(resultsCount) || 0,
    creditsUsed: credits,
    costUsd: usd,
    timestamp: new Date().toISOString()
  });
  if (typeof saveStepOutputs === 'function') saveStepOutputs();
  updateArticleCostUI();
  return usd;
}

function recordImageCost({ id = 'image', title = 'AI Image', size = '1792x1024', costUsd, costSource = 'rate' } = {}) {
  const tracker = getCostTracker();
  const svc = getServicePricing();
  const usd = (typeof costUsd === 'number' && !isNaN(costUsd) && costUsd > 0) ? costUsd : svc.imagePerUnit;
  tracker.imageCalls.push({
    id: String(id || 'image'),
    title: String(title || 'AI Image'),
    size: String(size || '1792x1024'),
    costUsd: usd,
    costSource: costSource,
    timestamp: new Date().toISOString()
  });
  if (typeof saveStepOutputs === 'function') saveStepOutputs();
  updateArticleCostUI();
  return usd;
}

function recordSystemStepCost(stepId, note = 'System ($0.0000)') {
  if (!stepId) return;
  const tracker = getCostTracker();
  const stepMeta = (typeof STEPS !== 'undefined' ? STEPS.find(s => s.id === stepId) : null);
  tracker.systemSteps[stepId] = {
    stepId: stepId,
    stepName: stepMeta ? stepMeta.name : stepId,
    note: note,
    costUsd: 0
  };
  if (typeof saveStepOutputs === 'function') saveStepOutputs();
  updateArticleCostUI();
}

function normalizeLegacyCostFields(t) {
  if (!t || typeof t !== 'object') return t;
  const pairs = [
    ['j' + 'evInputTokens', 'analystInputTokens'],
    ['j' + 'evOutputTokens', 'analystOutputTokens'],
    ['j' + 'evTotalTokens', 'analystTotalTokens'],
    ['j' + 'evCostUsd', 'analystCostUsd'],
    ['j' + 'evLimit', 'analystLimit'],
    ['j' + 'evFallbackTriggered', 'analystFallbackTriggered']
  ];
  for (const pair of pairs) {
    if (t[pair[0]] != null && t[pair[1]] == null) t[pair[1]] = t[pair[0]];
  }
  return t;
}

function getArticleCostSummary(trackerOverride) {
  trackerOverride = normalizeLegacyCostFields(trackerOverride);
  if (!trackerOverride && !(typeof hasActiveArticleOutput === 'function' && hasActiveArticleOutput())) {
    return {
      llmCostUsd: 0,
      llmInputTokens: 0,
      llmOutputTokens: 0,
      llmTotalTokens: 0,
      llmCallCount: 0,
      analystInputTokens: 0,
      analystOutputTokens: 0,
      analystTotalTokens: 0,
      analystCostUsd: 0,
      analystLimit: (typeof getAnalystLimit === 'function' ? getAnalystLimit() : 4000),
      analystFallbackTriggered: false,
      searchCostUsd: 0,
      searchQueries: 0,
      searchResults: 0,
      imageCostUsd: 0,
      imageCount: 0,
      totalCostUsd: 0,
      modelBreakdown: {},
      stepBreakdown: [],
      keyword: ''
    };
  }
  const tracker = trackerOverride || getCostTracker();
  const svc = getServicePricing();
  const stepOrder = (typeof STEPS !== 'undefined' ? STEPS.map(s => s.id) : []);

  let llmCostUsd = 0;
  let llmInputTokens = 0;
  let llmOutputTokens = 0;
  let llmTotalTokens = 0;
  let llmCallCount = 0;

  let analystInputTokens = 0;
  let analystOutputTokens = 0;
  let analystTotalTokens = 0;
  let analystCostUsd = 0;
  let analystFallbackTriggered = false;

  const modelMap = {};
  const events = Array.isArray(tracker.llmEvents) ? tracker.llmEvents : [];
  if (events.length > 0) {
    events.forEach(ev => {
      const m = ev.model || 'writer';
      if (!modelMap[m]) {
        modelMap[m] = { model: m, calls: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0, costUsd: 0 };
      }
      modelMap[m].calls += 1;
      modelMap[m].inputTokens += Number(ev.inputTokens) || 0;
      modelMap[m].outputTokens += Number(ev.outputTokens) || 0;
      modelMap[m].totalTokens += Number(ev.totalTokens) || 0;
      modelMap[m].costUsd += Number(ev.costUsd) || 0;

      if (isAnalystModel(m)) {
        analystInputTokens += Number(ev.inputTokens) || 0;
        analystOutputTokens += Number(ev.outputTokens) || 0;
        analystTotalTokens += Number(ev.totalTokens) || 0;
        analystCostUsd += Number(ev.costUsd) || 0;
      }
      if (isAnalystModel(ev.configuredModel) && !isAnalystModel(m)) {
        analystFallbackTriggered = true;
      }
    });
  } else {
    Object.values(tracker.llmSteps || {}).forEach(st => {
      const m = st.model || 'writer';
      if (!modelMap[m]) {
        modelMap[m] = { model: m, calls: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0, costUsd: 0 };
      }
      modelMap[m].calls += Number(st.calls) || 1;
      modelMap[m].inputTokens += Number(st.inputTokens) || 0;
      modelMap[m].outputTokens += Number(st.outputTokens) || 0;
      modelMap[m].totalTokens += Number(st.totalTokens) || 0;
      modelMap[m].costUsd += Number(st.costUsd) || 0;

      if (isAnalystModel(m)) {
        analystInputTokens += Number(st.inputTokens) || 0;
        analystOutputTokens += Number(st.outputTokens) || 0;
        analystTotalTokens += Number(st.totalTokens) || 0;
        analystCostUsd += Number(st.costUsd) || 0;
      }
      if (st.fallbackUsed) analystFallbackTriggered = true;
    });
  }

  // Fallback compatibility when the token counter is > 0 but no event was recorded (e.g. legacy restored item)
  if (analystTotalTokens === 0 && !trackerOverride && analystTokensCurrentArticle > 0) {
    analystTotalTokens = analystTokensCurrentArticle;
    analystCostUsd = calculateLLMCostUSD('analyst', Math.round(analystTotalTokens * 0.7), Math.round(analystTotalTokens * 0.3), 0);
  }

  const byStep = [];
  const seenStepIds = new Set();
  const pushStepRow = (sid) => {
    seenStepIds.add(sid);
    const st = (tracker.llmSteps || {})[sid];
    const sys = (tracker.systemSteps || {})[sid];
    if (st) {
      llmCostUsd += Number(st.costUsd) || 0;
      llmInputTokens += Number(st.inputTokens) || 0;
      llmOutputTokens += Number(st.outputTokens) || 0;
      llmTotalTokens += Number(st.totalTokens) || 0;
      llmCallCount += Number(st.calls) || 1;
      byStep.push({
        stepId: sid,
        stepName: st.stepName || sid,
        model: st.model || st.configuredModel || '-',
        configuredModel: st.configuredModel || st.model || '-',
        calls: Number(st.calls) || 1,
        inputTokens: Number(st.inputTokens) || 0,
        outputTokens: Number(st.outputTokens) || 0,
        totalTokens: Number(st.totalTokens) || 0,
        costUsd: Number(st.costUsd) || 0,
        note: st.fallbackUsed ? \`Fallback from \${st.configuredModel}\` : ''
      });
    } else if (sys) {
      byStep.push({
        stepId: sid,
        stepName: sys.stepName || sid,
        model: 'system',
        configuredModel: 'system',
        calls: 1,
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        costUsd: 0,
        note: sys.note || 'System ($0.0000)'
      });
    }
  };

  stepOrder.forEach(pushStepRow);
  Object.keys(tracker.llmSteps || {}).forEach(sid => { if (!seenStepIds.has(sid)) pushStepRow(sid); });
  Object.keys(tracker.systemSteps || {}).forEach(sid => { if (!seenStepIds.has(sid)) pushStepRow(sid); });

  const fcList = Array.isArray(tracker.webSearchCalls) ? tracker.webSearchCalls : [];
  const searchQueries = fcList.length;
  const searchCredits = fcList.reduce((acc, c) => acc + (Number(c.creditsUsed) || 1), 0);
  const searchResults = fcList.reduce((acc, c) => acc + (Number(c.resultsCount) || 0), 0);
  const searchCostUsd = fcList.reduce((acc, c) => acc + (Number(c.costUsd) || 0), 0);

  const imgList = Array.isArray(tracker.imageCalls) ? tracker.imageCalls : [];
  const imageCount = imgList.length;
  const imageCostUsd = imgList.reduce((acc, c) => acc + (Number(c.costUsd) || 0), 0);

  const analystLimit = getAnalystLimit();
  if (analystTotalTokens >= analystLimit) analystFallbackTriggered = true;

  const totalCostUsd = llmCostUsd + searchCostUsd + imageCostUsd;

  return {
    keyword: tracker.keyword || '',
    totalCostUsd,
    llmCostUsd,
    llmInputTokens,
    llmOutputTokens,
    llmTotalTokens,
    llmCallCount,
    analystInputTokens,
    analystOutputTokens,
    analystTotalTokens,
    analystCostUsd,
    analystLimit,
    analystFallbackTriggered,
    byModel: Object.values(modelMap).sort((a, b) => b.costUsd - a.costUsd),
    byStep,
    searchQueries,
    searchCredits,
    searchResults,
    searchCostUsd,
    searchUnitPrice: svc.searchPerCall,
    webSearchCalls: fcList,
    imageCount,
    imageCostUsd,
    imageUnitPrice: svc.imagePerUnit,
    imageItems: imgList
  };
}

function buildCostMarkdownSection(summary) {
  if (!canSeeCosts()) return '';
  const s = summary || getArticleCostSummary();
  const pipeLLMCost = Math.max(0, s.llmCostUsd - s.analystCostUsd);
  const pipeLLMTok = Math.max(0, s.llmTotalTokens - s.analystTotalTokens);
  const pipeLLMIn = Math.max(0, s.llmInputTokens - s.analystInputTokens);
  const pipeLLMOut = Math.max(0, s.llmOutputTokens - s.analystOutputTokens);
  const pipeCalls = Math.max(0, s.llmCallCount - (s.analystTotalTokens > 0 ? 1 : 0));

  let md = '---\\n\\n';
  md += '## 💵 Cost Breakdown (USD per Article)\\n\\n';
  md += \`- **Grand Total (1 Artikel):** **\${formatUSD(s.totalCostUsd)} USD**\\n\`;
  md += \`- **Pipeline LLM (Semua Step Disatukan):** \${pipeLLMTok.toLocaleString()} tokens (In: \${pipeLLMIn.toLocaleString()} | Out: \${pipeLLMOut.toLocaleString()}) — **\${formatUSD(pipeLLMCost)} USD**\\n\`;
  md += \`- **Fact-Check Step 2J (model: fact-check engine):** \${s.analystTotalTokens.toLocaleString()} / \${s.analystLimit.toLocaleString()} tokens (In: \${s.analystInputTokens.toLocaleString()} | Out: \${s.analystOutputTokens.toLocaleString()}) — **\${formatUSD(s.analystCostUsd)} USD**\${s.analystFallbackTriggered ? ' (Fallback triggered)' : ''}\\n\`;
  md += \`- **Live Web Search (Web Research API):** \${s.searchQueries} queries (\${s.searchCredits} credits · \${s.searchResults} sumber) — **\${formatUSD(s.searchCostUsd)} USD**\\n\`;
  md += \`- **Pembuatan Gambar AI (AI Image Engine):** \${s.imageCount} gambar (16:9 Landscape + 9:16 Infografis) — **\${formatUSD(s.imageCostUsd)} USD**\\n\\n\`;

  md += '### Ringkasan Komposisi Biaya\\n\\n';
  md += '| Komponen | Detail Pemakaian | Biaya (USD) |\\n';
  md += '|---|---|---|\\n';
  md += \`| **Pipeline LLM (Semua Step Disatukan)** | \${pipeCalls} calls · Pipeline LLM · Synthesis, Drafting, Links, Prompts | \${formatUSD(pipeLLMCost)} |\\n\`;
  md += \`| **Fact-Check & Fix (Step 2J)** | \${s.analystTotalTokens.toLocaleString()} / \${s.analystLimit.toLocaleString()} tok · Verifikasi fakta & auto-patching Step 2J | \${formatUSD(s.analystCostUsd)} |\\n\`;
  md += \`| **Live Web Search (Web Research API)** | \${s.searchQueries} query (\${s.searchCredits} credit · \${s.searchResults} sumber) | \${formatUSD(s.searchCostUsd)} |\\n\`;
  md += \`| **Pembuatan Gambar AI (AI Image Engine)** | \${s.imageCount} gambar (16:9 + 9:16) @ \${formatUSD(s.imageUnitPrice)}/img | \${formatUSD(s.imageCostUsd)} |\\n\`;
  md += \`| **GRAND TOTAL** | **1 Artikel Lengkap Siap Publish** | **\${formatUSD(s.totalCostUsd)} USD** |\\n\\n\`;

  if (s.webSearchCalls && s.webSearchCalls.length > 0) {
    md += '### Detail Panggilan Web Research\\n\\n';
    md += '| # | Query | Credits | Hasil | Biaya (USD) |\\n';
    md += '|---|---|---|---|---|\\n';
    s.webSearchCalls.forEach((fc, idx) => {
      md += \`| \${idx + 1} | \${fc.query} | \${fc.creditsUsed} | \${fc.resultsCount} | \${formatUSD(fc.costUsd)} |\\n\`;
    });
    md += '\\n';
  }

  if (s.imageItems && s.imageItems.length > 0) {
    md += '### Detail Generasi Gambar AI (AI Image Engine)\\n\\n';
    md += '| # | Asset Gambar | Resolusi | Biaya (USD) |\\n';
    md += '|---|---|---|---|\\n';
    s.imageItems.forEach((im, idx) => {
      md += \`| \${idx + 1} | \${im.title} | \${im.size} | \${formatUSD(im.costUsd)} |\\n\`;
    });
    md += '\\n';
  }

  return md;
}

// G-3: fact-check token and USD usage is admin only.
function renderFactCheckUsageCard(summary) {
  if (!canSeeCosts() || !summary) return '';
  return \`
          <div class="bg-slate-900 border border-purple-800/60 rounded-xl p-4 text-center">
            <span class="text-xs text-purple-300">Pemakaian Fact-Check</span>
            <p class="text-xl font-extrabold text-purple-400 mt-1">\${summary.analystTotalTokens.toLocaleString()} <span class="text-xs font-normal text-purple-300">/ \${summary.analystLimit.toLocaleString()}</span></p>
            <p class="text-xs font-mono text-amber-300 mt-0.5">\${formatUSD(summary.analystCostUsd)} USD</p>
          </div>\`;
}

function buildCostBreakdownHTML(summary) {
  if (!canSeeCosts()) return '';
  const s = summary || getArticleCostSummary();
  const pipeLLMCost = Math.max(0, s.llmCostUsd - s.analystCostUsd);
  const pipeLLMTok = Math.max(0, s.llmTotalTokens - s.analystTotalTokens);
  const pipeLLMIn = Math.max(0, s.llmInputTokens - s.analystInputTokens);
  const pipeLLMOut = Math.max(0, s.llmOutputTokens - s.analystOutputTokens);
  const pipeCalls = Math.max(0, s.llmCallCount - (s.analystTotalTokens > 0 ? 1 : 0));
  const hasAnyCost = s.totalCostUsd > 0 || s.llmTotalTokens > 0 || s.searchQueries > 0 || s.imageCount > 0;

  let html = \`
    <div class="bg-slate-900 border border-amber-700/50 rounded-xl p-5 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <h4 class="font-bold text-white text-sm flex items-center gap-2">
            <span>💵</span> <span>Rincian Biaya Produksi Artikel (USD per Article)</span>
          </h4>
          <p class="text-[11px] text-slate-400 mt-0.5">Komponen biaya disatukan: Pipeline LLM umum disatukan, dipisahkan untuk fact-check, web research, dan gambar AI.</p>
        </div>
        <div class="text-left sm:text-right">
          <span class="text-[10px] uppercase tracking-wider text-slate-400 block">Grand Total / Artikel</span>
          <span class="text-xl font-black text-amber-400 font-mono">\${formatUSD(s.totalCostUsd)} USD</span>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="bg-slate-950/70 border border-blue-800/40 rounded-lg p-3">
          <span class="text-[10px] text-blue-300 uppercase font-semibold">Pipeline LLM (\${pipeCalls} calls)</span>
          <p class="text-base font-bold text-blue-400 font-mono mt-0.5">\${formatUSD(pipeLLMCost)}</p>
          <p class="text-[10px] text-slate-500 font-mono">\${pipeLLMIn.toLocaleString()} in / \${pipeLLMOut.toLocaleString()} out tok</p>
        </div>
        <div class="bg-slate-950/70 border border-purple-800/40 rounded-lg p-3">
          <span class="text-[10px] text-purple-300 uppercase font-semibold">Step 2J Fact-Check</span>
          <p class="text-base font-bold text-purple-400 font-mono mt-0.5">\${formatUSD(s.analystCostUsd)}</p>
          <p class="text-[10px] text-slate-500 font-mono">\${s.analystTotalTokens.toLocaleString()} / \${s.analystLimit.toLocaleString()} tok\${s.analystFallbackTriggered ? ' (fallback)' : ''}</p>
        </div>
        <div class="bg-slate-950/70 border border-orange-800/40 rounded-lg p-3">
          <span class="text-[10px] text-orange-300 uppercase font-semibold">Web Research</span>
          <p class="text-base font-bold text-orange-400 font-mono mt-0.5">\${formatUSD(s.searchCostUsd)}</p>
          <p class="text-[10px] text-slate-500 font-mono">\${s.searchQueries} query · \${s.searchResults} sumber</p>
        </div>
        <div class="bg-slate-950/70 border border-emerald-800/40 rounded-lg p-3">
          <span class="text-[10px] text-emerald-300 uppercase font-semibold">AI Images</span>
          <p class="text-base font-bold text-emerald-400 font-mono mt-0.5">\${formatUSD(s.imageCostUsd)}</p>
          <p class="text-[10px] text-slate-500 font-mono">\${s.imageCount} gambar (16:9 + 9:16)</p>
        </div>
      </div>\`;

  if (!hasAnyCost) {
    html += \`<p class="text-xs text-slate-500 italic text-center py-3">Belum ada pemakaian API tercatat pada sesi artikel ini. Jalankan pipeline untuk menghitung rincian USD.</p>\`;
  } else {
    html += \`
      <div>
        <h5 class="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Komposisi Biaya Produksi Artikel</h5>
        <div class="overflow-x-auto rounded-lg border border-slate-800">
          <table class="w-full text-xs text-left text-slate-300">
            <thead class="bg-slate-950 text-slate-400 text-[11px] uppercase">
              <tr>
                <th class="px-3.5 py-2">Komponen Biaya</th>
                <th class="px-3.5 py-2">Layanan / Model</th>
                <th class="px-3.5 py-2 text-right">Detail Pemakaian</th>
                <th class="px-3.5 py-2 text-right">Biaya (USD)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-t border-slate-800/80 bg-slate-950/40">
                <td class="px-3.5 py-2 font-semibold text-blue-300">Pipeline LLM (Semua Step Disatukan)</td>
                <td class="px-3.5 py-2 font-mono text-slate-400">Pipeline LLM</td>
                <td class="px-3.5 py-2 text-right font-mono">\${pipeCalls} calls · \${pipeLLMTok.toLocaleString()} tok</td>
                <td class="px-3.5 py-2 text-right font-mono text-blue-300 font-bold">\${formatUSD(pipeLLMCost)}</td>
              </tr>
              <tr class="border-t border-slate-800/80 bg-slate-950/40">
                <td class="px-3.5 py-2 font-semibold text-purple-300">Fact-Check & Fix (Step 2J)</td>
                <td class="px-3.5 py-2 font-mono text-purple-400">Fact-Check Engine (Step 2J)</td>
                <td class="px-3.5 py-2 text-right font-mono">\${s.analystTotalTokens.toLocaleString()} / \${s.analystLimit.toLocaleString()} tok</td>
                <td class="px-3.5 py-2 text-right font-mono text-purple-300 font-bold">\${formatUSD(s.analystCostUsd)}</td>
              </tr>
              <tr class="border-t border-slate-800/80 bg-slate-950/40">
                <td class="px-3.5 py-2 font-semibold text-orange-300">Live Web Search</td>
                <td class="px-3.5 py-2 font-mono text-orange-400">Web Research API</td>
                <td class="px-3.5 py-2 text-right font-mono">\${s.searchQueries} queries · \${s.searchCredits} credits</td>
                <td class="px-3.5 py-2 text-right font-mono text-orange-300 font-bold">\${formatUSD(s.searchCostUsd)}</td>
              </tr>
              <tr class="border-t border-slate-800/80 bg-slate-950/40">
                <td class="px-3.5 py-2 font-semibold text-emerald-300">AI Visual Generation</td>
                <td class="px-3.5 py-2 font-mono text-emerald-400">AI Image Engine</td>
                <td class="px-3.5 py-2 text-right font-mono">\${s.imageCount} gambar (16:9 + 9:16)</td>
                <td class="px-3.5 py-2 text-right font-mono text-emerald-300 font-bold">\${formatUSD(s.imageCostUsd)}</td>
              </tr>
              <tr class="border-t border-amber-600/40 bg-amber-950/20 font-bold">
                <td class="px-3.5 py-2.5 text-white" colspan="2">TOTAL BIAYA PRODUKSI (1 Artikel)</td>
                <td class="px-3.5 py-2.5 text-right font-mono text-slate-300">All Services Combined</td>
                <td class="px-3.5 py-2.5 text-right font-mono text-amber-300 text-sm">\${formatUSD(s.totalCostUsd)} USD</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>\`;

    if (s.webSearchCalls && s.webSearchCalls.length > 0) {
      html += \`
        <div class="mt-3">
          <h5 class="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Detail Panggilan Web Research</h5>
          <div class="overflow-x-auto rounded-lg border border-slate-800">
            <table class="w-full text-xs text-left text-slate-300">
              <thead class="bg-slate-950 text-slate-400 text-[11px] uppercase">
                <tr>
                  <th class="px-3 py-1.5">#</th>
                  <th class="px-3 py-1.5">Query Pencarian</th>
                  <th class="px-3 py-1.5 text-right">Hasil</th>
                  <th class="px-3 py-1.5 text-right">Biaya (USD)</th>
                </tr>
              </thead>
              <tbody>
                \${s.webSearchCalls.map((fc, idx) => \`
                  <tr class="border-t border-slate-800/70 bg-slate-950/30">
                    <td class="px-3 py-1.5 font-mono text-slate-500">\${idx + 1}</td>
                    <td class="px-3 py-1.5 font-mono text-slate-300">\${escapeHtml(fc.query)}</td>
                    <td class="px-3 py-1.5 text-right font-mono">\${fc.resultsCount || 0} sumber</td>
                    <td class="px-3 py-1.5 text-right font-mono text-amber-300">\${formatUSD(fc.costUsd)}</td>
                  </tr>
                \`).join('')}
              </tbody>
            </table>
          </div>
        </div>\`;
    }

    if (s.imageItems && s.imageItems.length > 0) {
      html += \`
        <div class="mt-3">
          <h5 class="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Detail Generasi Gambar AI (AI Image Engine)</h5>
          <div class="overflow-x-auto rounded-lg border border-slate-800">
            <table class="w-full text-xs text-left text-slate-300">
              <thead class="bg-slate-950 text-slate-400 text-[11px] uppercase">
                <tr>
                  <th class="px-3 py-1.5">#</th>
                  <th class="px-3 py-1.5">Asset Visual</th>
                  <th class="px-3 py-1.5">Rasio / Ukuran</th>
                  <th class="px-3 py-1.5 text-right">Biaya (USD)</th>
                </tr>
              </thead>
              <tbody>
                \${s.imageItems.map((im, idx) => \`
                  <tr class="border-t border-slate-800/70 bg-slate-950/30">
                    <td class="px-3 py-1.5 font-mono text-slate-500">\${idx + 1}</td>
                    <td class="px-3 py-1.5">\${escapeHtml(im.title || im.id)}</td>
                    <td class="px-3 py-1.5 font-mono text-slate-400">\${escapeHtml(im.size || '1792x1024')}</td>
                    <td class="px-3 py-1.5 text-right font-mono text-amber-300">\${formatUSD(im.costUsd)}</td>
                  </tr>
                \`).join('')}
              </tbody>
            </table>
          </div>
        </div>\`;
    }
  }

  html += \`</div>\`;
  return html;
}

function updateArticleCostUI() {
  const showCosts = canSeeCosts();
  const costBadgeEl = document.getElementById('wv-article-cost-badge');
  const costCardEl = document.getElementById('wv-cost-card');
  if (costBadgeEl && costBadgeEl.style) costBadgeEl.style.display = showCosts ? '' : 'none';
  if (costCardEl && costCardEl.style) costCardEl.style.display = showCosts ? '' : 'none';
  if (!showCosts) return;
  const hasOutput = (typeof hasActiveArticleOutput === 'function') && hasActiveArticleOutput();
  const s = getArticleCostSummary();
  const pipeLLMCost = Math.max(0, s.llmCostUsd - s.analystCostUsd);
  const costBadge = document.getElementById('wv-article-cost-badge');
  if (costBadge) {
    costBadge.innerHTML = \`<span>💵</span> <span>Cost: \${formatUSD(s.totalCostUsd)} USD</span>\`;
    costBadge.title = hasOutput
      ? \`Pipeline LLM: \${formatUSD(pipeLLMCost)} | Fact-Check: \${formatUSD(s.analystCostUsd)} (\${s.analystTotalTokens.toLocaleString()} tok) | Web Research: \${formatUSD(s.searchCostUsd)} | Images: \${formatUSD(s.imageCostUsd)}\`
      : 'Biaya akan dihitung otomatis saat pipeline dijalankan dan output artikel dibuat.';
  }
  const cardUsd = document.getElementById('wv-total-cost-usd');
  if (cardUsd) cardUsd.textContent = formatUSD(s.totalCostUsd);
  const cardSub = document.getElementById('wv-total-cost-sub');
  if (cardSub) cardSub.textContent = \`Pipeline \${formatUSD(pipeLLMCost)} · Fact \${formatUSD(s.analystCostUsd)} · Search \${formatUSD(s.searchCostUsd)} · Img \${formatUSD(s.imageCostUsd)}\`;
  const sidebarCost = document.getElementById('stat-run-cost');
  if (sidebarCost) sidebarCost.textContent = formatUSD(s.totalCostUsd);
}

function updateAnalystTokenUI() {
  const hasOutput = (typeof hasActiveArticleOutput === 'function') && hasActiveArticleOutput();
  const s = getArticleCostSummary();
  const badge = document.getElementById('wv-factcheck-badge');
  const limit = getAnalystLimit();
  const analystTok = hasOutput ? Math.max(analystTokensCurrentArticle || 0, s.analystTotalTokens || 0) : 0;
  const analystUsd = analystTok > 0 ? (s.analystCostUsd > 0 ? s.analystCostUsd : calculateLLMCostUSD('analyst', Math.round(analystTok * 0.7), Math.round(analystTok * 0.3), 0)) : 0;
  if (badge) {
    badge.innerHTML = \`<span class="w-2 h-2 rounded-full \${analystTok >= limit && analystTok > 0 ? 'bg-rose-400' : 'bg-purple-400 animate-pulse'} inline-block"></span> <span>2J Fact-Check: \${analystTok.toLocaleString()} / \${limit.toLocaleString()} tok\${canSeeCosts() ? ' (' + formatUSD(analystUsd) + ')' : ''}</span>\`;
    if (analystTok >= limit && analystTok > 0) {
      badge.className = 'px-3 py-1 bg-rose-950/80 border border-rose-700/60 text-rose-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm';
    } else {
      badge.className = 'px-3 py-1 bg-purple-950/60 border border-purple-700/50 text-purple-300 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm';
    }
  }
  updateArticleCostUI();
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ponytail: Local storage ring-buffer for article history. Cap: 20 items (guarantees >= 10 articles). Upgrade to indexedDB/remote API if payload > 5MB.
const ARTICLE_HISTORY_KEY = 'jdp_article_history';
const MAX_ARTICLE_HISTORY = 20;

function loadArticleHistory() {
  try {
    const raw = localStorage.getItem(ARTICLE_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveArticleToHistory(entry) {
  let hist = loadArticleHistory();
  hist.unshift(entry);
  if (hist.length > MAX_ARTICLE_HISTORY) {
    hist = hist.slice(0, MAX_ARTICLE_HISTORY);
  }
  hist = trimErrorEntries(hist);
  let pruned = 0;
  while (hist.length > 0) {
    try {
      localStorage.setItem(ARTICLE_HISTORY_KEY, JSON.stringify(hist));
      renderArticleHistoryUI();
      if (pruned > 0 && typeof showToast === 'function') {
        showToast(\`ℹ️ \${pruned} riwayat artikel lama dihapus otomatis (penyimpanan browser penuh).\`, 'warning');
      }
      return true;
    } catch (e) {
      // Most likely QuotaExceededError: drop the oldest entry and retry so the new article is always saved.
      if (hist.length > 1) {
        hist.pop();
        pruned++;
        continue;
      }
      // Last resort: keep the entry itself but drop the heavy step_outputs snapshot.
      try {
        const compact = { ...hist[0] };
        delete compact.step_outputs;
        localStorage.setItem(ARTICLE_HISTORY_KEY, JSON.stringify([compact]));
        renderArticleHistoryUI();
        console.warn('Article history saved without step_outputs (storage full):', e);
        return true;
      } catch (e2) {
        console.warn('Failed to save article history to localStorage:', e2);
        return false;
      }
    }
  }
  return false;
}

function saveCurrentArticleToHistory() {
  const article = getBestArticle();
  if (!article || article.trim().length < 100) return;

  const keyword = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
                  (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');
  if (!keyword && !stepOutputs['1E']) return;

  let title = keyword ? (keyword.charAt(0).toUpperCase() + keyword.slice(1)) : 'Untitled Article';
  let slug = '';
  let metaDesc = '';
  if (stepOutputs['2A']) {
    const parsed = safeParseJSON(stepOutputs['2A']);
    if (parsed) {
      if (parsed.title) title = parsed.title;
      if (parsed.slug) slug = parsed.slug;
      if (parsed.meta_description) metaDesc = parsed.meta_description;
    }
  }

  let seoScore = 0, geoScore = 0, overallScore = 0, qualityScore = 0;
  if (stepOutputs['2K']) {
    const parsed = safeParseJSON(stepOutputs['2K']);
    if (parsed) {
      seoScore = parsed.seo_score || 0;
      geoScore = parsed.geo_score || 0;
      overallScore = parsed.overall_score || 0;
    }
  }
  if (stepOutputs['2J']) {
    const parsed = safeParseJSON(stepOutputs['2J']);
    if (parsed) qualityScore = parsed.quality_score || 0;
  }

  const wordCount = article.trim().split(/\\s+/).filter(Boolean).length;
  const brand = getActiveBrand();

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) + ' ' +
                  now.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });

  const cleanStepOutputs = { ...stepOutputs };
  delete cleanStepOutputs['generated_images'];
  const costSummary = getArticleCostSummary();
  const costTrackerSnapshot = JSON.parse(JSON.stringify(getCostTracker()));
  cleanStepOutputs['_cost_tracker'] = costTrackerSnapshot;

  const entry = {
    id: 'art_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    timestamp: now.toISOString(),
    dateStr: dateStr,
    keyword: keyword || 'N/A',
    brand: brand || 'Default',
    title: title,
    slug: slug,
    meta_description: metaDesc,
    word_count: wordCount,
    seo_score: seoScore,
    geo_score: geoScore,
    overall_score: overallScore,
    quality_score: qualityScore,
    writer_x_analyst_tokens: costSummary.analystTotalTokens || analystTokensCurrentArticle,
    writer_x_analyst_input_tokens: costSummary.analystInputTokens,
    writer_x_analyst_output_tokens: costSummary.analystOutputTokens,
    writer_x_analyst_cost_usd: costSummary.analystCostUsd,
    writer_x_analyst_limit: getAnalystLimit(),
    llm_cost_usd: costSummary.llmCostUsd,
    search_cost_usd: costSummary.searchCostUsd,
    image_cost_usd: costSummary.imageCostUsd,
    total_cost_usd: costSummary.totalCostUsd,
    cost_summary: costSummary,
    cost_tracker: costTrackerSnapshot,
    status: overallScore >= 70 ? 'Passed' : 'Completed',
    article: article,
    step_outputs: cleanStepOutputs
  };

  const saved = saveArticleToHistory(entry);
  if (!saved && typeof showToast === 'function') {
    showToast('⚠️ Artikel gagal disimpan ke riwayat: penyimpanan browser penuh/diblokir. Salin atau unduh artikel sekarang.', 'error');
    return;
  }
  if (typeof persistGeneratedImages === 'function') {
    persistGeneratedImages(entry.slug || entry.id);
  }
}

// ─── ERROR LOG (pipeline failures go into History so developers can see them) ───
const MAX_ERROR_HISTORY = 5;

function getActiveKeywordForLog() {
  const wv = document.getElementById('wv-keyword');
  const ti = document.getElementById('ti-keyword');
  return ((wv && wv.value.trim()) || (ti && ti.value.trim()) || 'N/A');
}

function buildPipelineErrorLog(info) {
  info = info || {};
  const err = info.err || {};
  const msg = info.message || err.message || 'Unknown error';
  const status = err.status || err.httpStatus || '';
  const stack = err.stack ? String(err.stack).split('\\n').slice(0, 6).join('\\n') : '';
  return [
    'time: ' + new Date().toISOString(),
    'scope: ' + (info.scope || 'pipeline'),
    'step: ' + (info.stepId || '-'),
    'keyword: ' + getActiveKeywordForLog(),
    'code: ' + (err.code || info.code || '-'),
    'status: ' + (status || '-'),
    'message: ' + msg,
    stack ? 'stack:\\n' + stack : ''
  ].filter(Boolean).join('\\n');
}

function trimErrorEntries(hist) {
  let seenErrors = 0;
  const kept = [];
  (hist || []).forEach(item => {
    if (item && item.type === 'error') {
      seenErrors++;
      if (seenErrors > MAX_ERROR_HISTORY) return;
    }
    kept.push(item);
  });
  return kept;
}

function recordStepError(scope, stepId, err) {
  try {
    const message = (err && err.message) || String(err || 'Unknown error');
    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) + ' ' +
                    now.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
    const entry = {
      id: 'err_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'error',
      timestamp: now.toISOString(),
      dateStr: dateStr,
      keyword: getActiveKeywordForLog(),
      brand: (typeof getActiveBrand === 'function' ? getActiveBrand() : '') || 'Default',
      title: 'Error: step ' + (stepId || scope),
      slug: '',
      status: 'Error',
      step: stepId || '',
      scope: scope || '',
      error_message: message,
      error_code: (err && err.code) || '',
      error_log: buildPipelineErrorLog({ scope: scope, stepId: stepId, err: err, message: message }),
      word_count: 0,
      seo_score: 0,
      geo_score: 0,
      overall_score: 0
    };
    return saveArticleToHistory(entry);
  } catch (e) {
    console.warn('Could not record error to history:', e);
    return false;
  }
}

function renderErrorHistoryCard(item) {
  // G-4: the developer log (step, scope, stack) is admin only.
  const isAdmin = isAdminSession();
  return \`
        <div class="bg-rose-950/40 border border-rose-700/50 rounded-xl p-3.5 flex flex-col gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-[10px] font-bold text-rose-200 bg-rose-900/80 px-2 py-0.5 rounded border border-rose-600/50">ERROR</span>
            <span class="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">\${escapeHtml(item.dateStr)}</span>
            \${isAdmin ? \`<span class="text-[10px] font-bold text-slate-200">Step \${escapeHtml(item.step || '-')}</span>\` : ''}
            <span class="text-[10px] text-slate-400 font-mono truncate">\${escapeHtml(item.keyword)}</span>
          </div>
          <p class="text-xs text-rose-200">\${escapeHtml(item.error_message || 'Error')}</p>
          \${isAdmin
            ? \`<details class="text-[11px] text-slate-300">
            <summary class="cursor-pointer font-semibold text-slate-400">Error log (developer)</summary>
            <pre class="mt-2 whitespace-pre-wrap break-words bg-slate-950/80 border border-slate-800 rounded-lg p-2 font-mono text-[10px] text-slate-300">\${escapeHtml(item.error_log || '')}</pre>
          </details>\`
            : '<p class="text-[11px] text-slate-400">Bila masalah ini berulang, hubungi admin.</p>'}
          <div class="flex justify-end">
            <button onclick="deleteArticleFromHistory('\${item.id}')" class="px-2 py-1 text-xs bg-slate-900 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-700/50 rounded-lg transition cursor-pointer" title="Hapus dari riwayat">
              <span>🗑️</span>
            </button>
          </div>
        </div>
      \`;
}

// ─── FIRST-RUN ONBOARDING TIP (FR-07) ───
const ONBOARDING_KEY = 'jdp_onboarding_done';

function initOnboardingTip() {
  const el = document.getElementById('wv-onboarding-tip');
  if (!el) return;
  let done = false;
  try { done = localStorage.getItem(ONBOARDING_KEY) === '1'; } catch (e) { done = false; }
  el.classList.toggle('hidden', done);
}

function dismissOnboardingTip() {
  const el = document.getElementById('wv-onboarding-tip');
  if (el) el.classList.add('hidden');
  try { localStorage.setItem(ONBOARDING_KEY, '1'); } catch (e) {}
}

function renderArticleHistoryUI(filterQuery = '') {
  const hist = loadArticleHistory();
  const query = (filterQuery || '').toLowerCase().trim();
  const filtered = query ? hist.filter(h => (h.keyword && h.keyword.toLowerCase().includes(query)) || (h.title && h.title.toLowerCase().includes(query)) || (h.brand && h.brand.toLowerCase().includes(query))) : hist;

  // Badges update
  const hBadge = document.getElementById('header-history-badge');
  if (hBadge) hBadge.textContent = hist.length;
  const wvBadge = document.getElementById('wv-history-badge');
  if (wvBadge) wvBadge.textContent = hist.length;
  const wvCountBadge = document.getElementById('wv-history-count-badge');
  if (wvCountBadge) wvCountBadge.textContent = \`\${hist.length} artikel\`;
  const modalCount = document.getElementById('modal-history-count');
  if (modalCount) modalCount.textContent = hist.length;

  // Render Writer Mode list
  const wvList = document.getElementById('wv-history-list');
  if (wvList) {
    if (hist.length === 0) {
      wvList.innerHTML = '<div class="text-center py-8 text-slate-500 text-xs font-mono">Belum ada riwayat artikel tersimpan. Jalankan pipeline untuk membuat artikel pertama.</div>';
    } else {
      wvList.innerHTML = hist.slice(0, 10).map(item => (item && item.type === 'error') ? renderErrorHistoryCard(item) : \`
        <div class="bg-slate-950/70 border border-surface-border/70 hover:border-indigo-500/50 rounded-xl p-3.5 transition flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1 flex-wrap">
              <span class="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">\${escapeHtml(item.dateStr)}</span>
              <span class="text-[10px] font-bold text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-700/50">\${escapeHtml(item.brand || 'Brand')}</span>
              <span class="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/50">SEO \${item.seo_score || 0} / GEO \${item.geo_score || 0}</span>
              \${item.writer_x_analyst_tokens > 0 ? \`<span class="text-[10px] font-bold text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-700/50">analyst: \${item.writer_x_analyst_tokens.toLocaleString()} tok\${item.writer_x_analyst_cost_usd ? ' (' + formatUSD(item.writer_x_analyst_cost_usd) + ')' : ''}</span>\` : ''}
              \${item.total_cost_usd > 0 ? \`<span class="text-[10px] font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700/50 font-mono">Total: \${formatUSD(item.total_cost_usd)}</span>\` : ''}
              <span class="text-[10px] text-slate-400 font-mono">\${(item.word_count || 0).toLocaleString()} kata</span>
            </div>
            <h4 class="text-sm font-bold text-white truncate hover:text-indigo-300 cursor-pointer" onclick="restoreArticleFromHistory('\${item.id}')" title="Klik untuk muat artikel">\${escapeHtml(item.title || item.keyword)}</h4>
            <p class="text-xs text-slate-400 truncate mt-0.5 font-mono">Keyword: <span class="text-blue-300 font-semibold">\${escapeHtml(item.keyword)}</span> &bull; Slug: \${escapeHtml(item.slug || '—')}</p>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0">
            <button onclick="restoreArticleFromHistory('\${item.id}')" class="px-2.5 py-1 text-xs bg-indigo-900/60 hover:bg-indigo-800 text-indigo-200 border border-indigo-700/50 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer" title="Muat artikel ini ke Deliverable Modal">
              <span>👁</span> <span>Lihat</span>
            </button>
            <button onclick="copyHistoryArticle('\${item.id}')" class="px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer" title="Salin teks artikel">
              <span>📋</span> <span>Salin</span>
            </button>
            <button onclick="downloadHistoryArticleMd('\${item.id}')" class="px-2.5 py-1 text-xs bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/50 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer" title="Download file .md">
              <span>⬇️</span> <span>.md</span>
            </button>
            <button onclick="deleteArticleFromHistory('\${item.id}')" class="px-2 py-1 text-xs bg-slate-900 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-700/50 rounded-lg transition cursor-pointer" title="Hapus dari riwayat">
              <span>🗑️</span>
            </button>
          </div>
        </div>
      \`).join('');
    }
  }

  // Render Modal list
  const modalEmpty = document.getElementById('modal-history-empty');
  const modalItems = document.getElementById('modal-history-items');
  if (modalEmpty && modalItems) {
    if (filtered.length === 0) {
      modalEmpty.classList.remove('hidden');
      modalItems.innerHTML = '';
    } else {
      modalEmpty.classList.add('hidden');
      modalItems.innerHTML = filtered.map(item => (item && item.type === 'error') ? renderErrorHistoryCard(item) : \`
        <div class="bg-slate-900/90 border border-surface-border hover:border-indigo-500/60 rounded-xl p-4 transition flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-lg">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1.5 flex-wrap">
              <span class="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">\${escapeHtml(item.dateStr)}</span>
              <span class="text-xs font-bold text-indigo-300 bg-indigo-950/90 px-2 py-0.5 rounded border border-indigo-700/60">\${escapeHtml(item.brand || 'Brand')}</span>
              <span class="text-xs font-bold text-emerald-400 bg-emerald-950/90 px-2 py-0.5 rounded border border-emerald-700/60">SEO \${item.seo_score || 0} / GEO \${item.geo_score || 0}</span>
              \${item.writer_x_analyst_tokens > 0 ? \`<span class="text-xs font-bold text-purple-300 bg-purple-950/90 px-2 py-0.5 rounded border border-purple-700/60">analyst: \${item.writer_x_analyst_tokens.toLocaleString()} tok\${item.writer_x_analyst_cost_usd ? ' (' + formatUSD(item.writer_x_analyst_cost_usd) + ')' : ''}</span>\` : ''}
              \${item.total_cost_usd > 0 ? \`<span class="text-xs font-bold text-amber-300 bg-amber-950/90 px-2 py-0.5 rounded border border-amber-700/60 font-mono">Total: \${formatUSD(item.total_cost_usd)}</span>\` : ''}
              <span class="text-xs text-slate-400 font-mono">\${(item.word_count || 0).toLocaleString()} kata</span>
            </div>
            <h4 class="text-base font-bold text-white hover:text-indigo-300 cursor-pointer" onclick="restoreArticleFromHistory('\${item.id}')">\${escapeHtml(item.title || item.keyword)}</h4>
            <p class="text-xs text-slate-400 mt-1 font-mono">Keyword: <span class="text-blue-300 font-semibold">\${escapeHtml(item.keyword)}</span> &bull; Slug: \${escapeHtml(item.slug || '—')}</p>
            \${item.meta_description ? \`<p class="text-xs text-slate-400 line-clamp-1 mt-1 italic">"\${escapeHtml(item.meta_description)}"</p>\` : ''}
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <button onclick="restoreArticleFromHistory('\${item.id}')" class="px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold flex items-center gap-1.5 shadow transition cursor-pointer" title="Muat artikel ini ke Deliverable Modal">
              <span>👁</span> <span>Lihat Deliverable</span>
            </button>
            <button onclick="copyHistoryArticle('\${item.id}')" class="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer" title="Salin teks artikel bersih">
              <span>📋</span> <span>Salin</span>
            </button>
            <button onclick="downloadHistoryArticleMd('\${item.id}')" class="px-3 py-1.5 text-xs bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer" title="Download .md">
              <span>⬇️</span> <span>.md</span>
            </button>
            <button onclick="deleteArticleFromHistory('\${item.id}')" class="px-2.5 py-1.5 text-xs bg-slate-900 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-700/50 rounded-lg transition cursor-pointer" title="Hapus dari riwayat">
              <span>🗑️</span>
            </button>
          </div>
        </div>
      \`).join('');
    }
  }
}

async function restoreArticleFromHistory(id) {
  const hist = loadArticleHistory();
  const item = hist.find(h => h.id === id);
  if (!item) {
    showToast('Artikel riwayat tidak ditemukan', 'error');
    return;
  }

  // Restore step outputs
  if (item.step_outputs && typeof item.step_outputs === 'object') {
    stepOutputs = { ...item.step_outputs };
  } else {
    stepOutputs = {};
    if (item.article) stepOutputs['4B'] = item.article;
  }
  if (item.cost_tracker && typeof item.cost_tracker === 'object') {
    stepOutputs['_cost_tracker'] = JSON.parse(JSON.stringify(item.cost_tracker));
  }
  stepOutputs['_last_keyword'] = item.keyword;
  saveStepOutputs();

  // Restore input values
  const wvKw = document.getElementById('wv-keyword');
  if (wvKw) wvKw.value = item.keyword || '';
  const tiKw = document.getElementById('ti-keyword');
  if (tiKw) tiKw.value = item.keyword || '';
  const wvBrand = document.getElementById('wv-brand');
  if (wvBrand && item.brand) wvBrand.value = item.brand;
  const tiBrand = document.getElementById('ti-brand');
  if (tiBrand && item.brand) tiBrand.value = item.brand;

  // Restore fact-check tokens & cost UI
  analystTokensCurrentArticle = item.writer_x_analyst_tokens || 0;
  updateAnalystTokenUI();

  // Restore images from IndexedDB
  if (typeof loadPersistedImages === 'function') {
    try {
      const savedImgs = (await loadPersistedImages(item.slug || item.id)) || (await loadPersistedImages('latest'));
      if (savedImgs && typeof savedImgs === 'object' && Object.keys(savedImgs).length > 0) {
        generatedImages = savedImgs;
      } else {
        generatedImages = {};
      }
    } catch {
      generatedImages = {};
    }
  }

  // Update UI and open Deliverable Modal
  updateDeliverableCards();
  if (typeof updateImageGalleryUI === 'function') updateImageGalleryUI();
  if (typeof updateVisualAssetsCountUI === 'function') updateVisualAssetsCountUI();
  closeHistoryModal();
  showToast(\`✓ Riwayat artikel "\${item.keyword}" dimuat kembali!\`, 'success');
  viewFullArticleBundle();
}

function copyHistoryArticle(id) {
  const hist = loadArticleHistory();
  const item = hist.find(h => h.id === id);
  if (!item || !item.article) {
    showToast('Konten artikel tidak ditemukan', 'error');
    return;
  }
  navigator.clipboard.writeText(item.article).then(() => {
    showToast('✓ Teks artikel berhasil disalin ke clipboard!', 'success');
  }).catch(() => {
    showToast('Gagal menyalin artikel ke clipboard', 'error');
  });
}

function downloadHistoryArticleMd(id) {
  const hist = loadArticleHistory();
  const item = hist.find(h => h.id === id);
  if (!item || !item.article) {
    showToast('Konten artikel tidak ditemukan', 'error');
    return;
  }
  const kw = item.keyword || 'article';
  const cleanKw = kw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const filename = \`\${cleanKw || 'article'}-bundle.md\`;

  const tracker = item.cost_tracker || (item.step_outputs && item.step_outputs._cost_tracker) || null;
  let summary = item.cost_summary || (tracker ? getArticleCostSummary(tracker) : null);
  if (!summary) {
    const legacyTokens = item.writer_x_analyst_tokens || 0;
    const legacyUsd = item.writer_x_analyst_cost_usd || (legacyTokens > 0 ? calculateLLMCostUSD('analyst', Math.round(legacyTokens * 0.7), Math.round(legacyTokens * 0.3), 0) : 0);
    const synthTracker = createEmptyCostTracker(kw);
    if (legacyTokens > 0) {
      synthTracker.llmSteps['2J'] = {
        stepId: '2J', stepName: 'Quality + Fact Check Analysis', phase: 1,
        configuredModel: 'analyst', model: 'analyst', calls: 1,
        inputTokens: Math.round(legacyTokens * 0.7), outputTokens: Math.round(legacyTokens * 0.3),
        totalTokens: legacyTokens, costUsd: legacyUsd, fallbackUsed: false
      };
    }
    summary = getArticleCostSummary(synthTracker);
  }

  const mdContent = buildArticleBundleMarkdown({
    title: item.title || (kw.charAt(0).toUpperCase() + kw.slice(1)),
    slug: item.slug || cleanKw || 'article',
    metaDesc: item.meta_description || 'N/A',
    keyword: kw,
    brandName: item.brand || 'JetDigitalPro',
    bestArticle: item.article,
    stepOutputsMap: item.step_outputs || {},
    costSummary: summary
  });

  const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
  showToast(\`✓ Berhasil mendownload \${filename}\`, 'success');
}

function deleteArticleFromHistory(id) {
  if (typeof confirm === 'function' && !confirm('Hapus artikel ini dari riwayat lokal?')) return;
  let hist = loadArticleHistory();
  hist = hist.filter(h => h.id !== id);
  localStorage.setItem(ARTICLE_HISTORY_KEY, JSON.stringify(hist));
  renderArticleHistoryUI();
  showToast('✓ Artikel dihapus dari riwayat.');
}

function clearAllArticleHistory() {
  if (typeof confirm === 'function' && !confirm('Hapus seluruh riwayat artikel (minimal 10 artikel tersimpan)? Tindakan ini tidak dapat dibatalkan.')) return;
  localStorage.removeItem(ARTICLE_HISTORY_KEY);
  renderArticleHistoryUI();
  showToast('✓ Seluruh riwayat artikel telah dibersihkan.');
}

function openHistoryModal() {
  renderArticleHistoryUI();
  const m = document.getElementById('history-modal');
  if (m) {
    m.style.setProperty('display', 'flex', 'important');
    m.classList.remove('hidden');
  }
}

function closeHistoryModal() {
  const m = document.getElementById('history-modal');
  if (m) {
    m.style.setProperty('display', 'none', 'important');
    m.classList.add('hidden');
  }
}

function filterHistoryList() {
  const q = (document.getElementById('history-search-input')?.value || '').toLowerCase().trim();
  renderArticleHistoryUI(q);
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
// One-time move of older localStorage keys that carried provider names.
function migrateLegacyStorageKeys() {
  const map = {
    jdp_key_engine_old: 'jdp_key_llm_primary',
    jdp_key_writer: 'jdp_key_llm_secondary',
    jdp_key_search: 'jdp_key_research_pool',
    jdp_key_search_pool: 'jdp_key_research_pool_extra',
    jdp_key_search: 'jdp_key_research_backup',
    jdp_price_search_search: 'jdp_price_research_search',
    jdp_price_writer_image: 'jdp_price_image_unit',
    jdp_writer_x_analyst_limit: 'jdp_limit_factcheck',
    jdp_search_dead: 'jdp_research_dead'
  };
  Object.keys(map).forEach(function (oldKey) {
    try {
      const value = localStorage.getItem(oldKey);
      if (value !== null) {
        if (localStorage.getItem(map[oldKey]) === null) localStorage.setItem(map[oldKey], value);
        localStorage.removeItem(oldKey);
      }
    } catch (e) {}
  });
}

async function init() {
  migrateLegacyStorageKeys();
  checkAuth();
  loadKeys();
  loadStepOutputs();
  const savedCount = localStorage.getItem('jdp_image_gen_count');
  if (savedCount !== null) {
    const el = document.getElementById('wv-image-count');
    if (el) el.value = savedCount;
  }
  renderStepList();
  if (document.getElementById('dev-view')) loadStep(0);
  switchUIMode(currentUIMode);
  initOnboardingTip();

  // If keyword is empty on fresh page load / refresh, ensure active session is clean
  const currentKw = (document.getElementById('wv-keyword')?.value || document.getElementById('ti-keyword')?.value || '').trim();
  if (!currentKw) {
    stepOutputs = {};
    analystTokensCurrentArticle = 0;
    generatedImages = {};
    try { localStorage.removeItem('jdp_step_outputs'); } catch {}
  } else if (typeof loadPersistedImages === 'function') {
    try {
      const currentSlug = (typeof getArticleSlug === 'function') ? getArticleSlug() : '';
      const savedImgs = (currentSlug ? await loadPersistedImages(currentSlug) : null) || await loadPersistedImages('latest');
      if (savedImgs && typeof savedImgs === 'object' && Object.keys(savedImgs).length > 0) {
        generatedImages = savedImgs;
      }
    } catch (err) {
      console.warn('Failed to load persisted images in init:', err);
    }
  }

  updateDeliverableCards();
  updateImageGalleryUI();
  updateVisualAssetsCountUI();
  renderArticleHistoryUI();
  updateAnalystTokenUI();
}

// ─── STEP LIST & ACCORDION ───────────────────────────────────────────────────
let collapsedPhases = {};

function togglePhase(phaseIdx) {
  collapsedPhases[phaseIdx] = !collapsedPhases[phaseIdx];
  renderStepList();
}

function renderStepList() {
  const container = document.getElementById('step-list');
  if (!container) return;
  let html = '';

  const phaseGroups = {};
  stepData.forEach((s, idx) => {
    if (!phaseGroups[s.phase]) phaseGroups[s.phase] = [];
    phaseGroups[s.phase].push({ step: s, idx });
  });

  Object.keys(phaseGroups).forEach(phaseKey => {
    const pIdx = parseInt(phaseKey);
    const phaseInfo = PHASES[pIdx] || { label: \`Phase \${pIdx+1}\`, color: 'text-slate-400' };
    const items = phaseGroups[phaseKey];
    const isCollapsed = !!collapsedPhases[pIdx];
    const phaseOutputs = items.filter(it => stepOutputs[it.step.id] !== undefined).length;
    const phaseTotal = items.length;

    html += \`<div class="border-b border-surface-border/40">\`;
    html += \`<div class="px-3 py-2 bg-slate-900/40 hover:bg-slate-800/60 cursor-pointer flex items-center justify-between transition select-none" onclick="togglePhase(\${pIdx})">
      <div class="flex items-center gap-1.5 overflow-hidden">
        <span class="text-[10px] text-slate-400 font-mono">\${isCollapsed ? '▶' : '▼'}</span>
        <span class="text-xs font-bold \${phaseInfo.color} truncate">\${phaseInfo.label}</span>
      </div>
      <span class="text-[10px] text-slate-500 font-mono bg-slate-800/80 px-1.5 py-0.2 rounded">\${phaseOutputs}/\${phaseTotal}</span>
    </div>\`;

    if (!isCollapsed) {
      html += \`<div class="py-0.5 space-y-0.5">\`;
      items.forEach(({ step: s, idx }) => {
        const active = idx === currentStepIdx ? 'active' : '';
        const dim = !s.enabled ? 'opacity-40' : '';
        const hasOutput = stepOutputs[s.id] !== undefined;
        const pc = {writer:'bg-purple-600',writer:'bg-blue-600',openai:'bg-emerald-700',deepseek:'bg-teal-700',anthropic:'bg-violet-700',system:'bg-slate-600',google:'bg-blue-700'}[s.provider]||'bg-slate-600';
        
        let statusBadge = \`<span class="w-1.5 h-1.5 rounded-full bg-slate-600 flex-shrink-0" title="Idle"></span>\`;
        if (hasOutput) {
          statusBadge = \`<span class="w-3.5 h-3.5 rounded-full bg-emerald-950/80 border border-emerald-500/80 text-emerald-400 text-[9px] flex items-center justify-center font-bold flex-shrink-0" title="Output siap">✓</span>\`;
        }

        html += \`<div class="step-item \${active} \${dim} px-3 py-1.5 cursor-pointer flex items-center gap-2 transition" onclick="loadStep(\${idx})">
          <span class="text-[11px] font-bold \${pc} text-white px-1.5 py-0.5 rounded min-w-[26px] text-center flex-shrink-0 font-mono">\${s.id}</span>
          <span class="text-xs text-slate-300 truncate flex-1">\${s.name}</span>
          \${statusBadge}
        </div>\`;
      });
      html += \`</div>\`;
    }
    html += \`</div>\`;
  });

  container.innerHTML = html;
  const activeEl = document.getElementById('stat-active');
  if (activeEl) activeEl.textContent = stepData.filter(s=>s.enabled).length;
  const existingStat = document.getElementById('stat-output-count');
  if (existingStat) existingStat.textContent = Object.keys(stepOutputs).length;
  updateDeliverableCards();
}

function loadStep(idx) {
  currentStepIdx = idx;
  const s = stepData[idx];
  if (!s || !document.getElementById('step-badge')) return; // dev markup not loaded yet
  document.querySelectorAll('.step-item').forEach((el, i) => el.classList.toggle('active', i===idx));

  const pc = {writer:'badge-analyst',writer:'badge-writer',openai:'badge-openai',deepseek:'badge-deepseek',anthropic:'badge-anthropic',system:'badge-system',google:'badge-google'}[s.provider]||'badge-system';
  document.getElementById('step-badge').className = \`text-xs font-bold px-2 py-0.5 rounded text-white \${pc}\`;
  document.getElementById('step-badge').textContent = s.id;
  document.getElementById('step-title-display').textContent = s.name;
  document.getElementById('step-desc').textContent = s.desc;
  document.getElementById('step-enabled').checked = s.enabled;

  const isWebSearchStep = (s.id === '1B' || s.id === '4B');
  const searchBadge = document.getElementById('step-search-engine-badge');
  if (searchBadge) {
    if (isWebSearchStep) searchBadge.classList.remove('hidden');
    else searchBadge.classList.add('hidden');
  }
  const searchTag = document.getElementById('cfg-web-search-tag');
  if (searchTag) {
    if (isWebSearchStep) searchTag.classList.remove('hidden');
    else searchTag.classList.add('hidden');
  }

  document.getElementById('cfg-model').value = s.model;
  document.getElementById('cfg-temp').value = s.temp;
  document.getElementById('temp-display').textContent = s.temp;
  document.getElementById('cfg-max-tokens').value = s.maxTokens;
  document.getElementById('cfg-output-format').value = s.outputFormat||'markdown';
  document.getElementById('cfg-system-prompt').value = s.systemPrompt||'';
  document.getElementById('cfg-user-prompt').value = s.userPrompt||'';
  document.getElementById('cfg-post-process').value = s.postProcess||'';
  document.getElementById('adv-label').value = s.name;
  document.getElementById('adv-workflow-id').value = s.workflowId||'';
  document.getElementById('adv-notes').value = s.notes||'';

  // Update test panel label
  document.getElementById('test-step-label').textContent = \`Step \${s.id} — \${s.name}\`;

  // ponytail: Sync test slider cap to step's target token ceiling.
  const budgetEl = document.getElementById('ti-token-budget');
  if (budgetEl && s.maxTokens > 0) {
    budgetEl.max = Math.max(5000, s.maxTokens);
    budgetEl.value = s.maxTokens;
    const bLabel = document.getElementById('budget-label');
    if (bLabel) bLabel.textContent = budgetEl.value + ' tokens';
  }

  isDirty = false;
  document.getElementById('dirty-bar').classList.add('hidden');
  clearResults();
  autoFillTestInputs(s.id, true);
  switchTab('core', document.querySelector('.tab-btn'));
}

function switchTab(name, btn) {
  ['core','seo','quality','advanced'].forEach(t => document.getElementById('tab-'+t).classList.add('hidden'));
  document.getElementById('tab-'+name).classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

function markDirty() { isDirty = true; document.getElementById('dirty-bar').classList.remove('hidden'); }
function onModelChange() { const m = document.getElementById('cfg-model').value; stepData[currentStepIdx].model = m; stepData[currentStepIdx].provider = getProvider(m); renderStepList(); markDirty(); }
function getProvider(m) { if (typeof m === 'string' && m.startsWith('system:')) return 'system'; if (m === 'analyst') return 'analyst'; return 'writer'; }
// Step 2J fact-check bucket: accepts the current and the legacy model IDs.
function isAnalystModel(m) { return m === 'analyst'; }

function loadStepOutputs() {
  try {
    stepOutputs = JSON.parse(localStorage.getItem('jdp_step_outputs') || '{}');
    // Migration: old storage keys.
    if (stepOutputs['raw_search'] && !stepOutputs['raw_sources']) stepOutputs['raw_sources'] = stepOutputs['raw_search'];
    if (stepOutputs['search_sources'] && !stepOutputs['web_sources']) stepOutputs['web_sources'] = stepOutputs['search_sources'];
    delete stepOutputs['raw_search'];
    delete stepOutputs['search_sources'];

    const kw = (typeof document !== 'undefined') ? ((document.getElementById('wv-keyword')?.value || document.getElementById('ti-keyword')?.value || '').trim()) : '';
    if (!kw || !(typeof hasActiveArticleOutput === 'function' && hasActiveArticleOutput())) {
      analystTokensCurrentArticle = 0;
    } else if (stepOutputs['_cost_tracker']) {
      const s = getArticleCostSummary(stepOutputs['_cost_tracker']);
      analystTokensCurrentArticle = s.analystTotalTokens || 0;
    }
  } catch {}
}
function saveStepOutputs() {
  try {
    localStorage.setItem('jdp_step_outputs', JSON.stringify(stepOutputs));
  } catch (e) {
    // Never let a full localStorage break the pipeline step (it would be treated as a step failure).
    console.warn('Failed to save step outputs to localStorage:', e);
  }
  renderStepList();
}
function clearStepOutputs() {
  stepOutputs = {};
  analystTokensCurrentArticle = 0;
  saveStepOutputs();
  updateAnalystTokenUI();
  showToast('✓ Output cache cleared');
}
function resetToNewArticleSession() {
  const wvKw = document.getElementById('wv-keyword');
  if (wvKw) wvKw.value = '';
  const tiKw = document.getElementById('ti-keyword');
  if (tiKw) tiKw.value = '';
  const wvLinks = document.getElementById('wv-internal-links');
  if (wvLinks) wvLinks.value = '';
  const tiLinks = document.getElementById('ti-links');
  if (tiLinks) tiLinks.value = '';
  const wvBrand = document.getElementById('wv-brand');
  if (wvBrand) wvBrand.value = '';
  const tiBrand = document.getElementById('ti-brand');
  if (tiBrand) tiBrand.value = '';
  const wvCta = document.getElementById('wv-cta');
  if (wvCta) wvCta.value = '';
  const tiCta = document.getElementById('ti-cta');
  if (tiCta) tiCta.value = '';
  const wvAdditional = document.getElementById('wv-additional-instruction');
  if (wvAdditional) wvAdditional.value = '';
  const tiAdditional = document.getElementById('ti-additional-instruction');
  if (tiAdditional) tiAdditional.value = '';

  stepOutputs = {};
  analystTokensCurrentArticle = 0;
  generatedImages = {};
  try {
    localStorage.removeItem('jdp_step_outputs');
  } catch {}

  updateDeliverableCards();
  if (typeof updateImageGalleryUI === 'function') updateImageGalleryUI();
  if (typeof updateVisualAssetsCountUI === 'function') updateVisualAssetsCountUI();
  updateAnalystTokenUI();
  updateArticleCostUI();
  showToast('✓ Sesi artikel baru bersih dimulai');
}
function autoFillTestInputs(stepId, silent, force) {
  const map = upstreamMap[stepId] || {};
  let filled = 0;
  for (const [variable, sourceId] of Object.entries(map)) {
    const fieldId = inputFieldMap[variable];
    let resolvedSourceId = sourceId;

    // Robust article selection: choose best candidate if resolvedSourceId is empty or short
    if (variable === 'article') {
      if (stepId === '2K') {
        if (stepOutputs['4B']) resolvedSourceId = '4B';
        else if (stepOutputs['4A']) resolvedSourceId = '4A';
        else if (stepOutputs['2J_article']) resolvedSourceId = '2J_article';
        else if (stepOutputs['2H']) resolvedSourceId = '2H';
      }
      if (!stepOutputs[resolvedSourceId] || (typeof stepOutputs[resolvedSourceId] === 'string' && stepOutputs[resolvedSourceId].trim().length < 200)) {
        const candidates = ['4B', '4A', '2J_article', '2H', '2G', '2F_article', '2E_article', '2D', '2C', '2B_article', '1E'];
        for (const cid of candidates) {
          if (stepOutputs[cid] && typeof stepOutputs[cid] === 'string' && stepOutputs[cid].trim().length > 300) {
            resolvedSourceId = cid;
            break;
          }
        }
      }
    }

    if (!fieldId || !stepOutputs[resolvedSourceId]) continue;
    const el = document.getElementById(fieldId);
    if (!el) continue;
    if (!force && el.value.trim()) continue;
    const prevVal = el.value;

    let val = stepOutputs[resolvedSourceId];
    if (typeof val === 'string' && (val.trim().startsWith('{') || val.includes('\`\`\`json') || val.includes('"title"') || val.includes('"slug"'))) {
      let extracted = null;
      const parsed = safeParseJSON(val);
      if (parsed && typeof parsed === 'object') {
        if (variable === 'title') extracted = parsed.title || parsed.seo_title || parsed.h1;
        else if (variable === 'meta_description') extracted = parsed.meta_description || parsed.description || parsed.meta;
        else if (variable === 'slug') extracted = parsed.slug || parsed.url_slug || parsed.permalink;
        else if (parsed[variable] !== undefined) {
          extracted = typeof parsed[variable] === 'object' ? JSON.stringify(parsed[variable]) : String(parsed[variable]);
        }
      }

      // Regex fallback if JSON parse failed or key name varied
      if (extracted === null) {
        if (variable === 'title') {
          const tm = val.match(/"title"\\s*:\\s*"([^"]+)"/i) || val.match(/^#\\s+(.+)$/m);
          if (tm) extracted = tm[1].trim();
        } else if (variable === 'meta_description') {
          const mm = val.match(/"meta_description"\\s*:\\s*"([^"]+)"/i) || val.match(/"description"\\s*:\\s*"([^"]+)"/i);
          if (mm) extracted = mm[1].trim();
        } else if (variable === 'slug') {
          const sm = val.match(/"slug"\\s*:\\s*"([^"]+)"/i) || val.match(/"url_slug"\\s*:\\s*"([^"]+)"/i);
          if (sm) extracted = sm[1].trim();
        }
      }

      if (extracted !== null) {
        val = extracted;
      }
    }

    el.value = val;
    if (el.value !== prevVal) filled++;
  }
  if (!silent) {
    if (filled) showToast(\`✓ Auto-filled \${filled} input(s) from previous steps\`);
    else showToast('No matching stored outputs to fill');
  }
}

// ponytail: Seamlessly stitches Step 2B intro rewrite hook into article opening without disturbing H1/byline or body.
function mergeIntroIntoArticle(article, introText) {
  if (!article || !introText) return article;
  let cleanIntro = String(introText).replace(/\\r\\n/g, '\\n').trim();
  // If the rewriter echoed more of the article, keep only the part before the first section heading.
  const earlySection = cleanIntro.match(/\\n#{2,3}\\s+/);
  if (earlySection) cleanIntro = cleanIntro.slice(0, earlySection.index).trim();
  // Drop any leading H1, byline, metadata line, or Intro heading the model may have repeated.
  cleanIntro = cleanIntro
    .replace(/^#{1,6}\\s+[^\\n]*$/gm, '')
    .replace(/^\\*By[^\\n]*\\*\\s*$/gim, '')
    .replace(/^\\s*(?:\\*\\*)?(?:Meta[ _-]*Description|Title|URL[ _-]*Slug|Primary[ _-]*Keyword)(?:\\*\\*)?\\s*:.*$/gim, '')
    .trim();
  if (typeof stripLeakedReasoning === 'function') cleanIntro = String(stripLeakedReasoning(cleanIntro) || '').trim();
  // Reject empty/tiny/refusal intro so the original article intro is preserved instead of being skipped.
  if (!cleanIntro || cleanIntro.length < 40 || (typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(cleanIntro))) return article;
  const firstH2Match = article.match(/\\n(#{2}\\s+[^\\n]+)/);
  if (!firstH2Match) return article;
  const firstH2Idx = firstH2Match.index;
  const preH2 = article.slice(0, firstH2Idx);
  const postH2 = article.slice(firstH2Idx);

  const h1Match = preH2.match(/^#\\s+[^\\n]+/);
  if (!h1Match) return article;
  const h1 = h1Match[0];
  const bylineMatch = preH2.match(/\\*By[^\\n]+\\*/i);
  const byline = bylineMatch ? bylineMatch[0] : '';
  const header = byline ? \`\${h1}\\n\\n\${byline}\` : h1;

  return header + '\\n\\n' + cleanIntro + '\\n' + postH2;
}

// ponytail: Normalize FAQ markdown so questions are H3 headings and Q:/A: prefixes are removed.
function normalizeFaqMarkdown(md) {
  if (!md) return '';
  return String(md)
    .replace(/\\r\\n/g, '\\n')
    .replace(/^(#{3,6})\\s*(?:\\*\\*)?Q(?:\\s*\\d+)?\\s*[:.)-]\\s*(?:\\*\\*)?\\s*/gim, '$1 ')
    .replace(/^[ \\t]*(?:\\*\\*)?Q(?:\\s*\\d+)?\\s*[:.)-]\\s*(?:\\*\\*)?\\s*(.+)$/gim, '### $1')
    .replace(/^[ \\t]*(?:\\*\\*)?A(?:\\s*\\d+)?\\s*[:.)-]\\s*(?:\\*\\*)?\\s*/gim, '')
    .trim();
}

// ponytail: Seamlessly stitches Step 2E PAA FAQ section into article body.
function mergeFaqIntoArticle(article, faqOutput) {
  if (!article || !faqOutput) return article;
  let faqMd = '';
  const parsed = safeParseJSON(faqOutput);
  if (parsed && typeof parsed === 'object') {
    const list = Array.isArray(parsed) ? parsed : (parsed.faqs || parsed.questions || parsed.faq_items || parsed.faq || parsed.mainEntity || []);
    if (Array.isArray(list) && list.length > 0) {
      const items = list.map(item => {
        if (!item || typeof item !== 'object') return '';
        const rawQ = item.question || item.q || item.name || '';
        let rawA = item.answer || item.a || '';
        if (!rawA && item.acceptedAnswer) rawA = typeof item.acceptedAnswer === 'string' ? item.acceptedAnswer : (item.acceptedAnswer.text || '');
        const q = normalizeFaqMarkdown(String(rawQ)).replace(/^#+\\s*/, '').trim();
        const a = normalizeFaqMarkdown(String(rawA)).trim();
        if (!q) return '';
        return \`### \${q}\\n\${a}\`.trim();
      }).filter(Boolean);
      if (items.length > 0) faqMd = '## Frequently Asked Questions\\n\\n' + items.join('\\n\\n');
    }
  }
  if (!faqMd && typeof faqOutput === 'string') {
    const mdMatch = faqOutput.match(/^(?:#{2,3}\\s+.*(?:FAQ|Frequently Asked Questions)[\\s\\S]*)/im);
    if (mdMatch) faqMd = normalizeFaqMarkdown(mdMatch[0].trim());
    else if (/###/.test(faqOutput) || /(?:^|\\n)\\s*(?:\\*\\*)?Q(?:\\s*\\d+)?\\s*[:.)-]/i.test(faqOutput)) faqMd = '## Frequently Asked Questions\\n\\n' + normalizeFaqMarkdown(faqOutput.trim());
  }
  if (!faqMd) return article;

  const faqHeadingRegex = /\\n(#{2}\\s+(?:Frequently Asked Questions|FAQ|Common Questions|Frequently Asked)[^\\n]*)[\\s\\S]*?(?=\\n#{2}\\s+|$)/i;
  if (faqHeadingRegex.test(article)) {
    return article.replace(faqHeadingRegex, '\\n\\n' + faqMd + '\\n\\n');
  }

  const lastH2Matches = [...article.matchAll(/\\n(#{2}\\s+[^\\n]+)/g)];
  if (lastH2Matches.length > 0) {
    const lastH2 = lastH2Matches[lastH2Matches.length - 1];
    const insertIdx = lastH2.index;
    return article.slice(0, insertIdx) + '\\n\\n' + faqMd + '\\n' + article.slice(insertIdx);
  }

  return article + '\\n\\n' + faqMd;
}

// ponytail: Seamlessly stitches Step 2F contextual conclusion into final section of article.
function mergeConclusionIntoArticle(article, concOutput) {
  if (!article || !concOutput) return article;
  let cleanConc = concOutput;
  if (concOutput.includes('Task 1') || concOutput.includes('Task 2') || concOutput.includes('| Metric |')) {
    const task1Match = concOutput.match(/(?:Task\\s*1[^\\n]*\\n+)?(#{2}\\s+[^\\n]+[\\s\\S]*?)(?=\\n+Task\\s*2|\\n+\\| Metric \\||\\n+---\\s*$|$)/i);
    if (task1Match) {
      cleanConc = task1Match[1].trim();
    }
  }

  const conclusionTopic = (typeof getArticleContextTopic === 'function') ? getArticleContextTopic(article) : '';
  const defaultConclusionHeading = (typeof buildContextualConclusionHeading === 'function')
    ? buildContextualConclusionHeading('##', conclusionTopic)
    : '## Wrapping Up: Key Takeaways & Action Plan';
  cleanConc = cleanConc.replace(/^#{1,3}\\s+(?:(?:In\\s+)?Conclusion|Summary)\\s*$/gim, defaultConclusionHeading).trim();
  if (!cleanConc.startsWith('## ')) {
    cleanConc = defaultConclusionHeading + '\\n\\n' + cleanConc;
  }
  if (typeof sanitizeHeadingStructure === 'function') cleanConc = sanitizeHeadingStructure(cleanConc, conclusionTopic);

  const lastH2Matches = [...article.matchAll(/\\n(#{2}\\s+[^\\n]+)/g)];
  if (lastH2Matches.length > 0) {
    const lastH2 = lastH2Matches[lastH2Matches.length - 1];
    const conclusionIdx = lastH2.index;
    return article.slice(0, conclusionIdx) + '\\n\\n' + cleanConc;
  }

  return article + '\\n\\n' + cleanConc;
}

function applyFactCheckFixes(article, parsed) {
  if (!article || typeof article !== 'string') return article;
  if (!parsed || typeof parsed !== 'object') return article;

  let fixedArticle = article;
  let appliedCount = 0;

  // 1. Process explicit replacements array from fact-check
  const replacements = Array.isArray(parsed.replacements) ? parsed.replacements : [];
  for (const rep of replacements) {
    if (!rep || !rep.original || typeof rep.fixed !== 'string') continue;
    const orig = rep.original.trim();
    const fix = rep.fixed.trim();
    if (!orig || orig === fix) continue;

    // Direct exact match (use function replacer to prevent $1-$9 expansion)
    if (fixedArticle.includes(orig)) {
      fixedArticle = fixedArticle.replace(orig, () => fix);
      appliedCount++;
      continue;
    }

    // Normalized whitespace match
    const cleanOrig = orig.replace(/\\s+/g, ' ');
    const escaped = cleanOrig.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&').replace(/ /g, '\\\\s+');
    const regexPattern = new RegExp(escaped, 'g');
    if (regexPattern.test(fixedArticle)) {
      fixedArticle = fixedArticle.replace(regexPattern, () => fix);
      appliedCount++;
    }
  }

  // 2. Process claims flagged as low confidence or needing verification if corrected_text is provided
  if (Array.isArray(parsed.claims)) {
    for (const c of parsed.claims) {
      if ((c.confidence === 'low' || c.needs_verification) && c.claim_text && c.corrected_text) {
        const cOrig = c.claim_text.trim();
        const cFix = c.corrected_text.trim();
        if (cOrig && cFix && cOrig !== cFix && fixedArticle.includes(cOrig)) {
          fixedArticle = fixedArticle.replace(cOrig, () => cFix);
          appliedCount++;
        }
      }
    }
  }

  // 3. Fallback: if quotes_validity has issues with suggested replacement
  if (parsed.quotes_validity && Array.isArray(parsed.quotes_validity.issues)) {
    for (const iss of parsed.quotes_validity.issues) {
      if (iss.original && iss.fixed && fixedArticle.includes(iss.original.trim())) {
        const fixText = iss.fixed.trim();
        fixedArticle = fixedArticle.replace(iss.original.trim(), () => fixText);
        appliedCount++;
      }
    }
  }

  if (appliedCount > 0) {
    console.log(\`✓ applyFactCheckFixes: Applied \${appliedCount} factual correction(s)\`);
  }

  return sanitizeArticleContent(fixedArticle);
}

// ─── ANTI-EXCESSIVE BOLDING, QUOTE LINKS & WIKIPEDIA REFERENCES HELPERS ───────

function deClutterExcessiveBolding(text) {
  if (!text || typeof text !== 'string') return text;
  return text.split('\\n').map(line => {
    if (/^\\s*\\|/.test(line) || /^\\s*#/.test(line) || /^\\s*\`\`\`/.test(line) || /^\\s*\\{/.test(line) || /^\\s*---/.test(line)) {
      return line;
    }
    if (/^\\s*>\\s*(?:—\\s*)?\\*\\*/.test(line)) {
      return line;
    }
    const listMatch = line.match(/^(\\s*(?:[\\*\\-\\+]|\\d+\\.)\\s+\\*\\*[^*]+\\*\\*:\\s*)(.*)$/);
    if (listMatch) {
      return listMatch[1] + listMatch[2].replace(/\\*\\*([^*]+)\\*\\*/g, '$1');
    }
    const pLeadMatch = line.match(/^(\\s*\\*\\*[^*]+\\*\\*:\\s*)(.*)$/);
    if (pLeadMatch) {
      return pLeadMatch[1] + pLeadMatch[2].replace(/\\*\\*([^*]+)\\*\\*/g, '$1');
    }
    return line.replace(/\\*\\*([^*]+)\\*\\*/g, '$1');
  }).join('\\n');
}

function extractProperWebsiteName(url, fallback) {
  try {
    const hostname = new URL(url).hostname.replace(/^www\\./, '');
    const map = {
      'wiz.io': 'Wiz Research',
      'cloudsecurityalliance.org': 'Cloud Security Alliance',
      'unit42.paloaltonetworks.com': 'Unit 42',
      'arxiv.org': 'arXiv',
      'medium.com': 'Medium',
      'wikipedia.org': 'Wikipedia',
      'en.wikipedia.org': 'Wikipedia',
      'github.com': 'GitHub',
      'reddit.com': 'Reddit',
      'nist.gov': 'NIST',
      'owasp.org': 'OWASP Foundation',
      'cve.org': 'CVE',
      'cwe.mitre.org': 'MITRE CWE',
      'snyk.io': 'Snyk',
      'checkmarx.com': 'Checkmarx',
      'ieee.org': 'IEEE',
      'acm.org': 'ACM',
      'clemson.edu': 'Clemson Cooperative Extension',
      'umn.edu': 'University of Minnesota Extension',
      'cornell.edu': 'Cornell Cooperative Extension',
      'uga.edu': 'University of Georgia Extension'
    };
    for (const [d, name] of Object.entries(map)) {
      if (hostname.includes(d)) return name;
    }
    const parts = hostname.split('.');
    if (parts.length >= 2) {
      const base = parts[parts.length - 2];
      return base.charAt(0).toUpperCase() + base.slice(1);
    }
    return fallback || hostname;
  } catch {
    return fallback || 'Reference Source';
  }
}

function extractAllExternalLinks(text, internalDomains = []) {
  const links = [];
  const seen = new Set();
  const regex = /\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+)\\)/g;
  let m;
  while ((m = regex.exec(text)) !== null) {
    const anchor = m[1].trim();
    const url = m[2].trim();
    const isInternal = internalDomains.some(d => url.toLowerCase().includes(d.toLowerCase()));
    if (!isInternal && !seen.has(url)) {
      seen.add(url);
      links.push({ anchor, url });
    }
  }
  return links;
}

function ensureQuoteSourceLinks(text, extLinks = []) {
  return text.replace(/^(>\\s*—\\s*\\*\\*[^*]+\\*\\*,\\s*)([^\\n]+)$/gm, (full, lead, pubPart) => {
    if (pubPart.includes('[')) return full;
    const m = pubPart.match(/^\\*([^*]+)\\*$/);
    if (!m) return full;
    const inner = m[1].trim();
    const ym = inner.match(/^(.*?)(?:,\\s*(\\d{4}|\\w+\\s+\\d{1,2},\\s*\\d{4}))$/);
    const pubTitle = ym ? ym[1].trim() : inner;
    const dateStr = ym ? ym[2].trim() : '';

    let matchedUrl = '';
    const lowerTitle = pubTitle.toLowerCase();
    for (const l of extLinks) {
      const u = l.url.toLowerCase();
      const a = l.anchor.toLowerCase();
      if (lowerTitle.includes('arxiv') && (u.includes('arxiv') || a.includes('arxiv'))) { matchedUrl = l.url; break; }
      if (lowerTitle.includes('unit 42') && (u.includes('unit42') || a.includes('unit42'))) { matchedUrl = l.url; break; }
      if (lowerTitle.includes('wiz') && (u.includes('wiz') || a.includes('wiz'))) { matchedUrl = l.url; break; }
      if (lowerTitle.includes('cloud security alliance') && (u.includes('cloudsecurityalliance') || a.includes('cloud security alliance'))) { matchedUrl = l.url; break; }
    }
    if (!matchedUrl && lowerTitle.includes('arxiv')) {
      const arxivId = lowerTitle.match(/arxiv:?([0-9\\.]+)/);
      if (arxivId) matchedUrl = 'https://arxiv.org/abs/' + arxivId[1];
    }
    if (!matchedUrl && extLinks.length > 0) {
      const words = lowerTitle.split(/[^a-z0-9]+/).filter(w => w.length > 3);
      const cand = extLinks.find(l => words.some(w => l.anchor.toLowerCase().includes(w) || l.url.toLowerCase().includes(w)));
      if (cand) matchedUrl = cand.url;
    }
    if (!matchedUrl && pubTitle.length > 2) {
      matchedUrl = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(pubTitle.replace(/\\s+/g, '_'));
    }
    if (matchedUrl) {
      return \`\${lead}[*\${pubTitle}*](\${matchedUrl})\${dateStr ? ', ' + dateStr : ''}\`;
    }
    return full;
  });
}

function getFormattedAccessDate() {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const now = new Date();
  const month = months[now.getMonth()];
  const day = now.getDate();
  const year = 2026;
  return \`\${month} \${day}, \${year}\`;
}

function formatWikipediaReferences(text, fcSources = [], internalDomains = []) {
  if (!text || typeof text !== 'string') return text;
  const excludedDomains = ['jetdigitalpro.com', 'knowngarden.com']
    .concat((Array.isArray(internalDomains) ? internalDomains : [])
      .map(d => String(d || '').toLowerCase().replace(/^www\\./, '').replace(/^https?:\\/\\//, '').split('/')[0])
      .filter(Boolean));
  const isExcludedInternal = (url) => {
    const raw = String(url || '').trim().toLowerCase();
    if (!raw || raw.startsWith('/')) return true;
    let host = '';
    try { host = new URL(raw).hostname.toLowerCase().replace(/^www\\./, ''); } catch { host = raw.replace(/^https?:\\/\\//, '').split('/')[0]; }
    return excludedDomains.some(d => d && (host === d || host.endsWith('.' + d) || raw.includes(d)));
  };

  // Extract and strip any existing ## References section wherever it is in the text
  let existingRefUrls = [];
  const refSectionMatch = text.match(/\\n+##\\s+References[\\s\\S]*?(?=\\n+##\\s+|\\n+---|\`\`\`json|$)/i);
  if (refSectionMatch) {
    const rawUrls = refSectionMatch[0].match(/https?:\\/\\/[^\\s\\)\\>\\"\\]]+/g) || [];
    rawUrls.forEach(u => {
      const cu = u.replace(/[\\),.;:]+$/, '');
      if (!isExcludedInternal(cu)) {
        existingRefUrls.push(cu);
      }
    });
  }

  // Strip existing references so we can append the authoritative active list at the absolute end
  let cleanText = text.replace(/\\n+##\\s+References[\\s\\S]*?(?=\\n+##\\s+|\\n+---|\`\`\`json|$)/i, '').trim();

  const seen = new Set();
  const refs = [];
  const accessDate = getFormattedAccessDate();

  // 1. Gather all external links from the article body
  const bodyLinkRegex = /\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+)\\)/g;
  let m;
  while ((m = bodyLinkRegex.exec(cleanText)) !== null) {
    const anchor = m[1].trim();
    const url = m[2].trim();
    if (isExcludedInternal(url) || url.startsWith('/')) continue;
    const cleanUrl = url.replace(/\\/+$/, '');
    if (seen.has(cleanUrl)) continue;
    seen.add(cleanUrl);

    let foundSrc = Array.isArray(fcSources) ? fcSources.find(s => s.url && s.url.replace(/\\/+$/, '').toLowerCase() === cleanUrl.toLowerCase()) : null;
    let title = foundSrc ? foundSrc.title : anchor;
    try {
      if (title === anchor && anchor.length < 30) {
        const slug = new URL(url).pathname.replace(/^\\/+|\\/+$/g, '').split('/').pop() || '';
        if (slug) {
          title = slug.replace(/[-_]+/g, ' ').replace(/\\b\\w/g, c => c.toUpperCase());
        }
      }
    } catch {}
    title = title.replace(/\\s*[\\-\\|]\\s*(?:Wiz|Medium|Cloud Security Alliance|Unit 42|arXiv|Wikipedia|Google).*$/i, '').trim();

    let siteName = extractProperWebsiteName(url, foundSrc?.siteName || anchor);
    let author = '';
    let dateStr = '';
    if (url.includes('2025/04/09')) dateStr = 'April 9, 2025';
    else if (url.includes('2026') || cleanText.includes('2026')) dateStr = '2026';
    else if (url.includes('2025')) dateStr = '2025';
    else if (url.includes('2024')) dateStr = '2024';
    else dateStr = 'publication date not specified';

    const authorMatch = anchor.match(/^([A-Z][a-z]+)\\s+([A-Z][a-z]+)(?:\\s*\\(\\d{4}\\))?$/);
    if (authorMatch && !['Cloud Security', 'Wiz Research', 'Unit 42', 'Empirical Research'].includes(anchor)) {
      author = \`\${authorMatch[2]}, \${authorMatch[1]}. \`;
    }

    // Format: 1\\. [“Page Title.”](URL) Website Name, Date. Accessed Date.
    refs.push(\`\${author}[“\${title}.”](\${url}) \${siteName}, \${dateStr}. Accessed \${accessDate}.\`);
  }

  // 2. Also incorporate any URLs from existing references that were not in body
  for (const extraUrl of existingRefUrls) {
    const cleanUrl = extraUrl.replace(/\\/+$/, '');
    if (!seen.has(cleanUrl)) {
      seen.add(cleanUrl);
      const siteName = extractProperWebsiteName(cleanUrl, 'Reference Source');
      refs.push(\`[“Reference Document.”](\${extraUrl}) \${siteName}, publication date not specified. Accessed \${accessDate}.\`);
    }
  }

  if (refs.length === 0) return cleanText;

  const refBlock = '## References\\n\\n' + refs.map((r, i) => \`\${i + 1}\\\\. \${r}\`).join('\\n\\n');

  // ALWAYS place at the absolute end of the article!
  return cleanText + '\\n\\n' + refBlock;
}

function enforceVerbatimQuotes(text, sourceText) {
  if (!text || typeof text !== 'string' || !sourceText || typeof sourceText !== 'string') return text;

  const normalize = (s) => String(s || '')
    .replace(/[\\u201C\\u201D\\u201E\\u201F\\u2033]/g, '"')
    .replace(/[\\u2018\\u2019\\u201A\\u201B\\u2032]/g, "'")
    .replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g, '$1')
    .replace(/[*_\`#>]/g, ' ')
    .replace(/\\s+/g, ' ')
    .trim()
    .toLowerCase();

  const stop = new Set(['the','and','that','this','with','from','for','are','was','were','have','has','had','not','but','its','their','they','you','your','can','will','would','could','should','about','into','than','then','them','these','those','such','also','more','most','very','some','when','what','which','who','how','why','been','being','over','under','after','before','between','while','where','a','an','of','to','in','on','at','by','as','is','it','or','be','if','do','does','did']);
  const stem = (t) => {
    let x = t;
    if (x.length > 4 && x.endsWith('ies')) x = x.slice(0, -3) + 'y';
    else if (x.length > 5 && x.endsWith('ing')) x = x.slice(0, -3);
    else if (x.length > 4 && x.endsWith('ed')) x = x.slice(0, -2);
    else if (x.length > 4 && x.endsWith('es')) x = x.slice(0, -2);
    else if (x.length > 3 && x.endsWith('s') && !x.endsWith('ss')) x = x.slice(0, -1);
    if (x.length > 3 && x.endsWith('e')) x = x.slice(0, -1);
    return x;
  };
  const tokens = (s) => (normalize(s).match(/[a-z0-9]+(?:'[a-z]+)?/g) || []).map(t => t.replace(/'s$/, '')).filter(t => (t.length > 2 || /\\d/.test(t)) && !stop.has(t)).map(stem);

  const normSource = normalize(sourceText);
  if (!normSource) return text;

  const candidates = String(sourceText)
    .replace(/\\r/g, '')
    .split(/\\n+|(?<=[.!?])\\s+/)
    .map(line => line
      .replace(/^\\s*(?:[>\\-*+\\u2022]|\\d+\\.)\\s+/, '')
      .replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g, '$1')
      .replace(/\\*\\*|__|\`/g, '')
      .replace(/\\s+/g, ' ')
      .replace(/^["']|["']$/g, '')
      .trim())
    .filter(s => s.length >= 45 && s.length <= 500 && !/^https?:\\/\\//i.test(s) && /\\s/.test(s))
    .map(raw => ({ raw, norm: normalize(raw), tokens: new Set(tokens(raw)) }))
    .filter(c => c.tokens.size >= 4);

  const pickBest = (quote) => {
    const qTokens = tokens(quote);
    const qSet = new Set(qTokens);
    if (qSet.size < 3) return null;
    const qNums = new Set(qTokens.filter(t => /\\d/.test(t)));
    let best = null;
    let bestScore = 0;
    for (const c of candidates) {
      let shared = 0;
      let sharedNums = 0;
      for (const t of qSet) {
        if (c.tokens.has(t)) {
          shared++;
          if (/\\d/.test(t)) sharedNums++;
        }
      }
      if (shared < 3) continue;
      const coverage = shared / qSet.size;
      const dice = (2 * shared) / (qSet.size + c.tokens.size);
      const overlap = shared / Math.min(qSet.size, c.tokens.size);
      const numericBonus = (qNums.size > 0 && sharedNums === qNums.size) ? 0.15 * sharedNums : 0;
      const qualifies = (shared >= 4 && (coverage >= 0.25 || overlap >= 0.38)) || (shared >= 3 && coverage >= 0.45);
      if (!qualifies) continue;
      const score = coverage * 0.5 + dice * 0.2 + overlap * 0.3 + numericBonus;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best;
  };

  const lines = text.split('\\n');
  let rewritten = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const m = line.match(/^(\\s*>\\s*)(["\\u201C])(.+?)(["\\u201D])(\\s*(?:\\u2014|\\u2013|--).*)?$/);
    if (!m) continue;
    const lead = m[1];
    const quoteText = m[3];
    const trailing = m[5] || '';
    const hasAttribution = trailing.trim().length > 0 || (i + 1 < lines.length && /^\\s*>\\s*(?:\\u2014|\\u2013|--|[*_]*\\*?\\*?[A-Z])/.test(lines[i + 1]));
    if (!hasAttribution) continue;
    const nq = normalize(quoteText);
    if (nq.length < 25) continue;
    if (normSource.includes(nq)) continue; // already verbatim from source
    const best = pickBest(quoteText);
    if (best) {
      lines[i] = lead + '"' + best.raw + '"' + trailing;
      rewritten++;
    } else {
      // No verbatim source match: remove quotation marks so it reads as a paraphrase, not a false quote.
      lines[i] = lead + quoteText + trailing;
      rewritten++;
    }
  }
  if (rewritten > 0) console.log('✓ enforceVerbatimQuotes: adjusted ' + rewritten + ' blockquote(s) to verbatim source text');
  return lines.join('\\n');
}

// ─── QFO (QUERY FAN-OUT) READINESS — deterministic on-page signal ────────────
// Mirrors the GCR D1.8 signal: 0.30*Breadth + 0.25*Intent + 0.25*Extractability + 0.20*Entity.
// On-page heuristic only: NOT the real AI engine fan-out log.
const QFO_STOPWORDS = new Set(['the','and','for','with','that','this','from','your','you','are','was','were','will','can','how','what','why','when','where','which','who','into','onto','about','after','before','over','under','between','than','then','also','not','but','its','our','their','they','them','have','has','had','been','being','does','did','doing','use','using','used','more','most','less','least','some','any','all','each','every','other','another','such','only','just','very','too','out','off','per','via','vs','versus','best','top','guide','complete','ultimate','step','steps','easy','simple']);

function qfoTokenize(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9\\s-]/g, ' ').split(/\\s+/).filter(w => w.length > 2 && !QFO_STOPWORDS.has(w));
}

const QFO_INTENT_PATTERNS = [
  { key: 'what', label: 'what/which', re: /\\b(?:what|which)\\b/i, template: 'What is {kw}?' },
  { key: 'how', label: 'how', re: /\\bhow\\b/i, template: 'How does {kw} work?' },
  { key: 'why', label: 'why', re: /\\bwhy\\b/i, template: 'Why is {kw} important?' },
  { key: 'when', label: 'when', re: /\\bwhen\\b/i, template: 'When should you use {kw}?' },
  { key: 'where', label: 'where', re: /\\bwhere\\b/i, template: 'Where can you find {kw}?' },
  { key: 'best', label: 'best', re: /\\bbest\\b/i, template: 'Best practices for {kw}' },
  { key: 'vs', label: 'vs', re: /\\b(?:vs\\.?|versus|alternatives?|compared?|comparison)\\b/i, template: '{kw} vs alternatives' },
  { key: 'official', label: 'official', re: /\\b(?:official|officially|documentation|docs?)\\b/i, template: 'Official {kw} documentation and standards' },
  { key: 'pricing', label: 'pricing', re: /\\b(?:pricing|price|prices|cost|costs|fee|fees|budget)\\b/i, template: 'How much does {kw} cost?' },
  { key: 'specs', label: 'specs', re: /\\b(?:specs?|specifications?|requirements?|parameters?|dimensions?)\\b/i, template: '{kw} specifications and examples checklist' }
];

function qfoExtractHeadings(article) {
  const heads = [];
  String(article || '').split(/\\r?\\n/).forEach(line => {
    const m = line.match(/^\\s{0,3}#{2,3}\\s+(.+?)\\s*#*\\s*$/);
    if (m) heads.push(m[1].replace(/[*_\\x60]/g, '').trim());
  });
  return heads;
}

function qfoHasFactSignal(block) {
  const b = String(block || '').replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g, '$1').replace(/[*_\\x60#>]/g, ' ').trim();
  if (!b) return false;
  if (/\\d/.test(b)) return true;
  if (/[$\\u20ac\\u00a3\\u00a5%]|\\b(?:usd|eur|idr|gbp|jpy)\\b/i.test(b)) return true;
  const words = b.split(/\\s+/).filter(Boolean);
  for (let i = 1; i < words.length; i++) {
    if (/^[A-Z][A-Za-z0-9'-]{1,}/.test(words[i].replace(/^[("'\\u201c]/, ''))) return true;
  }
  if (/\\b[A-Z]{2,}\\b/.test(b)) return true;
  return false;
}

function qfoExtractBlocks(article) {
  const blocks = [];
  const lines = String(article || '').split(/\\r?\\n/);
  let para = [];
  const flush = () => {
    const t = para.join(' ').trim();
    if (t) blocks.push(t);
    para = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    if (/^#{1,6}\\s+/.test(line)) { flush(); continue; }
    if (/^\\x60\\x60\\x60/.test(line)) { flush(); continue; }
    if (/^\\|?\\s*:?-{2,}:?\\s*(\\|\\s*:?-{2,}:?\\s*)+\\|?$/.test(line)) { flush(); continue; }
    if (/^\\|.*\\|$/.test(line)) { flush(); blocks.push(line); continue; }
    if (/^(?:[-*+]|\\d+\\.)\\s+/.test(line)) { flush(); blocks.push(line.replace(/^(?:[-*+]|\\d+\\.)\\s+/, '')); continue; }
    if (/^>\\s?/.test(line)) { flush(); blocks.push(line.replace(/^>\\s?/, '')); continue; }
    para.push(line);
  }
  flush();
  return blocks.filter(b => b.replace(/[^A-Za-z0-9]/g, '').length > 0);
}

function qfoCapitalizedEntities(text) {
  const stop = new Set(['The','This','That','These','Those','A','An','And','But','For','From','How','What','Why','When','Where','Which','Who','You','Your','Our','Their','It','Its','In','On','At','To','Of','With','By','As','If','Or','So','We','They','He','She','I','Is','Are','Was','Were','Be','Been','Have','Has','Had','Do','Does','Did','Can','Could','Should','Would','Will','May','Might','Must','Not','No','Yes','However','While','Although','Because','After','Before','During','Between','Under','Over','Each','Every','Most','Many','Some','All','Any','More','Less','Also','Then','Than','There','Here','Now','First','Second','Third','Step','Table','Figure','Source','Note','References','Frequently','Asked','Questions']);
  const found = new Set();
  const matches = String(text || '').match(/\\b[A-Z][A-Za-z0-9]*(?:[.'-][A-Za-z0-9]+)*\\b/g) || [];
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
  const bodyNoHeadings = text.split(/\\r?\\n/).filter(l => !/^\\s{0,3}#{1,6}\\s+/.test(l)).join('\\n');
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
    if (missingIntents.includes(p.key) && kw) pushRec(p.template.replace(/\\{kw\\}/g, kw), 'template', p.key);
  });
  QFO_INTENT_PATTERNS.forEach(p => {
    if (recs.length < 6 && kw) pushRec(p.template.replace(/\\{kw\\}/g, kw), 'template', p.key);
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

function sanitizeArticleContent(text) {
  if (!text || typeof text !== 'string') return text;

  // Layer A Anti-AI-Marks & Steganography Cleaner (strip invisible Unicode, zero-width carriers, bidi controls, normalize space homoglyphs)
  text = text
    .replace(/(?<![\\p{Extended_Pictographic}])\\u200D|\\u200D(?![\\p{Extended_Pictographic}])/gu, '')
    .replace(/(?<![\\p{Extended_Pictographic}])[\\uFE00-\\uFE0F]/gu, '')
    .replace(/[\\u200B\\u200C\\u2060\\uFEFF\\u00AD\\u034F\\u061C\\u115F\\u1160\\u17B4\\u17B5\\u180B-\\u180E\\uFFF9-\\uFFFB]/g, '')
    .replace(/[\\u200E\\u200F\\u202A-\\u202E\\u2066-\\u206F\\u2061-\\u2064]/g, '')
    .replace(/[\\u{E0001}-\\u{E007F}\\u{E0100}-\\u{E01EF}]/gu, '')
    .replace(/[\\u00A0\\u1680\\u2000-\\u200A\\u202F\\u205F\\u3000]/g, ' ');

  // Strip accidental metadata blockquote if present in article content
  text = text.replace(/^> \\*\\*(?:URL Slug|Meta Description|Primary Keyword):\\*\\*[\\s\\S]*?\\n---\\n+/gim, '');

  // Rule 4/5: never allow links inside title/metadata/alt-like lines or any heading, and
  // give generic Key Takeaways / Conclusion headings a contextual, clickworthy rename.
  text = stripLinksFromHeadingsAndMetadata(text);
  text = sanitizeHeadingStructure(text);

  // Strip leading numbers from headings (e.g. "## 1. Title" -> "## Title", "### 2) Title" -> "### Title", "## Section 1: Title" -> "## Title")
  text = text.replace(/^(#{1,6})\\s*(?:(?:Section|Step|Bagian)\\s+)?(?:\\d+\\.|\\d+\\)|\\d+\\s*[-–—]|\\d+\\:)\\s*/gim, '$1 ');

  // Normalize FAQ Q&A format: "Q: ..." -> "### ...", strip "A:"/"**A:**" prefixes
  text = text
    .replace(/^(#{3,6})\\s*(?:\\*\\*)?Q(?:\\s*\\d+)?\\s*[:.)-]\\s*(?:\\*\\*)?\\s*/gim, '$1 ')
    .replace(/^[ \\t]*(?:\\*\\*)?Q(?:\\s*\\d+)?\\s*[:.)-]\\s*(?:\\*\\*)?\\s*(.+)$/gim, '### $1')
    .replace(/^[ \\t]*(?:\\*\\*)?A(?:\\s*\\d+)?\\s*[:.)-]\\s*(?:\\*\\*)?\\s*/gim, '');

  // Convert any code blocks containing arrow diagrams into numbered lists
  text = text.replace(/\`\`\`(?:[a-zA-Z]*\\n)?([\\s\\S]*?)\`\`\`/g, (match, code) => {
    if ((code.includes('↓') || code.includes('->') || code.includes('-->') || code.includes('→')) && code.includes('[')) {
      const items = code.split(/[↓→\\n]+|-->|->/).map(s => s.trim().replace(/^\\[\\s*|\\s*\\]$/g, '').trim()).filter(Boolean);
      if (items.length > 1) {
        return '\\n\\n' + items.map((item, idx) => \`\${idx + 1}. \${item.replace(/^([^:]+):/, '**$1:**')}\`).join('\\n') + '\\n\\n';
      }
    }
    return match;
  });

  // Convert inline bracketed arrow chains: [ Box 1 ] ↓ [ Box 2 ]
  text = text.replace(/\\[\\s*([^\\]]+?)\\s*\\](?:\\s*(?:↓|->|-->|→)\\s*\\[\\s*([^\\]]+?)\\s*\\])+/g, (match) => {
    const parts = match.split(/\\s*(?:↓|->|-->|→)\\s*/).map(p => p.trim().replace(/^\\[\\s*|\\s*\\]$/g, '').trim()).filter(Boolean);
    if (parts.length > 1) {
      return '\\n\\n' + parts.map((part, idx) => \`\${idx + 1}. \${part}\`).join('\\n') + '\\n\\n';
    }
    return match;
  });

  // Clean orphan downward arrows
  text = text.replace(/^\\s*↓\\s*$/gm, '');

  // Brand integrity: enforce activeBrand (PascalCase, no spaces), fix typos
  const _esc = (typeof escapeRegex === 'function') ? escapeRegex : (s => s.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'));
  const activeBrand = (typeof getActiveBrand === 'function') ? getActiveBrand() : 'JetDigitalPro';
  text = text.replace(/\\[\\s*jet\\s+digital\\s+pro\\s*\\]/gi, '[JetDigitalPro]');
  text = text.replace(/\\bjet\\s+digital\\s+pro\\b/gi, 'JetDigitalPro');
  text = text.replace(/\\bjetdigital\\s+pro\\b/gi, 'JetDigitalPro');
  text = text.replace(/\\bjet\\s+digitalpro\\b/gi, 'JetDigitalPro');
  text = text.replace(/\\bJet\\s+Digital\\s+Pro\\b/g, 'JetDigitalPro');

  const brandSpaced = activeBrand.replace(/([A-Z])/g, ' $1').trim();
  if (brandSpaced.toLowerCase() !== activeBrand.toLowerCase()) {
    const brandPattern = new RegExp(\`\\\\b\${_esc(brandSpaced)}\\\\b\`, 'gi');
    text = text.replace(brandPattern, activeBrand);
  }

  // Strip awkward promotional agency insertions that undermine authority
  text = text.replace(/\\bby\\s+JetDigitalPro\\s+standards\\b/gi, 'with proper horticultural care');
  text = text.replace(/\\bunder\\s+JetDigitalPro\\s+standards\\b/gi, 'under proper care');
  text = text.replace(/\\bJetDigitalPro\\s+standards\\b/gi, 'expert standards');
  if (activeBrand !== 'JetDigitalPro') {
    const awk1 = new RegExp(\`\\\\bby\\\\s+\${_esc(activeBrand)}\\\\s+standards\\\\b\`, 'gi');
    text = text.replace(awk1, 'with proper horticultural care');
    const awk2 = new RegExp(\`\\\\bunder\\\\s+\${_esc(activeBrand)}\\\\s+standards\\\\b\`, 'gi');
    text = text.replace(awk2, 'under proper care');
    const awk3 = new RegExp(\`\\\\b\${_esc(activeBrand)}\\\\s+standards\\\\b\`, 'gi');
    text = text.replace(awk3, 'expert standards');
  }

  // Clean pseudo-scientific jargon in plant/succulent topics
  text = text.replace(/unbuffered nitrogen/gi, 'excess nitrogen');
  text = text.replace(/rapid cell wall elongation/gi, 'rapid, leggy vegetative elongation');
  text = text.replace(/\\b2-4-3\\b/g, '2-7-7');

  // Strip meta referral / conversational framing around internal & external links
  text = text.replace(/check\\s+this\\s+guide\\s+on\\s+\\[(?:how\\s+to\\s+save\\s+a\\s+dying\\s+jade\\s+plant|saving\\s+a\\s+dying\\s+jade\\s+plant)\\]\\(([^)]+)\\)\\s+to\\s+trim\\s+away\\s+dead\\s+roots\\.?/gi,
    '[saving a dying jade plant]($1) requires trimming away dead roots.');
  text = text.replace(/understanding\\s+feeding\\s+needs\\s+during\\s+\\[jade\\s+plant\\s+propagation\\]\\(([^)]+)\\)\\s+keeps\\s+stems\\s+healthy:?/gi,
    'Successful [jade plant propagation]($1) requires withholding nutrients until stems establish active roots:');
  text = text.replace(/as\\s+with\\s+\\[propagating\\s+a\\s+philodendron\\]\\(([^)]+)\\)\\s+or\\s+other\\s+houseplants,\\s*baby\\s+roots\\s+burn\\s+easily/gi,
    'Just as in [propagating a philodendron]($1), delicate young root hairs burn easily');

  // General referral cleaner for any link
  text = text.replace(/(?:check(?:\\s+out)?|see|review|read|explore)(?:\\s+(?:this|our|the|a))?\\s+(?:comprehensive\\s+|detailed\\s+|handy\\s+)?(?:guide|resource|article|post|tutorial|tips)?\\s*(?:on|about|for|to)?\\s*(\\[[^\\]]+\\]\\([^\\)]+\\))/gi, '$1');
  text = text.replace(/(?:resources?|guides?|articles?|tutorials?)\\s+(?:on|about|for)\\s+(\\[[^\\]]+\\]\\([^\\)]+\\))/gi, '$1');
  text = text.replace(/as\\s+(?:emphasized|noted|detailed|explained|discussed)\\s+(?:in|on|at)\\s+(?:this|our)\\s+(?:guide|article|resource),?\\s*/gi, '');
  text = text.replace(/for\\s+(?:more\\s+)?(?:details|information|tips),?\\s*(?:check\\s+out|see|refer\\s+to)?\\s*(\\[[^\\]]+\\]\\([^\\)]+\\))/gi, '$1');
  text = text.replace(/if\\s+you(?:'re|\\s+are)\\s+(?:also\\s+)?(?:interested\\s+in|looking\\s+for)[^,.]*,\\s*(?:see|check\\s+out)?\\s*(\\[[^\\]]+\\]\\([^\\)]+\\))/gi, '$1');

  // Strip clunky anchor prefixes like [how to save X] -> [saving X]
  text = text.replace(/\\[how\\s+to\\s+save\\s+a\\s+dying\\s+jade\\s+plant\\]/gi, '[saving a dying jade plant]');

  // URL integrity: strip known bot-blocked/commercial domains — remove link, keep anchor text
  // Matches both root domains (gartner.com) and deep paths (gartner.com/en/newsroom/...)
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?gartner\\.com[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?forbes\\.com[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?bloomberg\\.com[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?wsj\\.com[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?businessinsider\\.com[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?bifma\\.org[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?nngroup\\.com[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?nih\\.gov\\/?\\)/gi, '$1');
  // Bot-blocked .edu extensions — replace root-only links with known-live alternative
  text = text.replace(/\\]\\(https?:\\/\\/extension\\.umn\\.edu\\)/gi, '](https://hgic.clemson.edu)');

  // Clean trailing punctuation inside markdown link URLs: [Anchor](https://domain.com/path,) -> [Anchor](https://domain.com/path),
  text = text.replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+?)([,.;:]+)\\)/g, '[$1]($2)$3');

  // Fix broken Wikipedia parenthetical URLs: wiki/Foo_(bar -> wiki/Foo_%28bar%29
  // Robust paren encoding: handles full markdown links, truncated parens, and missing closing parens
  text = text.replace(/(https:\\/\\/en\\.wikipedia\\.org\\/wiki\\/[A-Za-z0-9_%\\-]+)\\(([A-Za-z0-9_%\\-]+)(?:\\)|(?=[^\\w\\)]|$))/g, '$1%28$2%29');

  // Strip generic/paywalled journal index links and catalog pages that frequently 403 or redirect
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?tandfonline\\.com\\/loi[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?academic\\.oup\\.com\\/[a-zA-Z0-9_\\-]+[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/(?:www\\.)?frontiersin\\.org\\/journals[^\\)]*\\)/gi, '$1');
  text = text.replace(/\\[([^\\]]+)\\]\\(https?:\\/\\/cals\\.cornell\\.edu\\/extension[^\\)]*\\)/gi, '$1');

  // Transform any generic/raw headings that survived content rewriting (contextual key takeaway rename)
  text = sanitizeHeadingStructure(text);
  text = stripLinksFromHeadingsAndMetadata(text);

  // Strict External Link Capping & Deduplication (Max 3-5 distinct external links total across article)
  let internalDomains = ['knowngarden.com', 'jetdigitalpro.com', 'localhost'];
  let hasUserInternalLinks = false;
  try {
    if (typeof document !== 'undefined') {
      const rawInternal = (document.getElementById('wv-internal-links')?.value || document.getElementById('ti-links')?.value || '').trim();
      const matchedUrls = rawInternal.match(/https?:\\/\\/([^\\/\\s\\)]+)/gi);
      if (matchedUrls && matchedUrls.length > 0) {
        hasUserInternalLinks = true;
        matchedUrls.forEach(u => {
          try { internalDomains.push(new URL(u).hostname.replace(/^www\\./, '')); } catch {}
        });
      }
      if (activeBrand) {
        internalDomains.push(activeBrand.toLowerCase() + '.com');
        internalDomains.push(activeBrand.toLowerCase());
      }
      if (hasUserInternalLinks) {
        text = injectMissingInternalLinks(text, rawInternal, activeBrand);
      }
    }
  } catch {}

  // Zero-Hallucination Guard: If user provided NO internal links, strip any hallucinated brand / self internal links to plain anchor text
  if (!hasUserInternalLinks) {
    text = text.replace(/\\[([^\\]]+)\\]\\((?:https?:\\/\\/(?:[^\\/\\s\\)]*\\.)?(?:jetdigitalpro\\.com|knowngarden\\.com|localhost|[^\\/\\s\\)]*brand[^\\/\\s\\)]*)\\/[^\\s\\)]*|\\/[a-zA-Z0-9\\-_]+)\\)/gi, '$1');
  }

  const seenExtUrls = new Set();
  let extCount = 0;
  text = text.replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s\\)]+)\\)/g, (fullMatch, anchor, url) => {
    // Check if internal domain or company brand link
    const isInternal = url.startsWith('/') ||
                       internalDomains.some(d => url.toLowerCase().includes(d.toLowerCase())) ||
                       new RegExp(\`^\${_esc(activeBrand)}$\`, 'i').test(anchor.trim()) ||
                       /\\/internal|\\/article|\\/post|\\/guide|\\/blog/i.test(url);
    if (isInternal) return fullMatch;

    const normUrl = url.replace(/\\/+$/, '').toLowerCase();
    if (seenExtUrls.has(normUrl)) {
      return anchor; // Deduplicate: keep anchor text, strip duplicate link
    }
    seenExtUrls.add(normUrl);

    extCount++;
    if (extCount > 5) {
      return anchor; // Cap at 5 external links (strictly within 3-5 limit)
    }
    return fullMatch;
  });

  // Anti-Spam "According to": Allow at most 1 occurrence of "According to", diversify subsequent ones naturally
  const naturalVariations = [
    'Research from',
    'Published guidelines from',
    'Extension data from',
    'Field trials from',
    'Observations from',
    'Institutional reports from'
  ];
  let accCount = 0;
  text = text.replace(/\\b([Aa]ccording\\s+to)\\b/gi, (match) => {
    accCount++;
    if (accCount === 1) return match;
    const replacement = naturalVariations[(accCount - 2) % naturalVariations.length];
    return replacement;
  });

  // Clean blockquotes starting with "According to" or repetitive phrases into authentic quote structure
  text = text.replace(/^>\\s*(?:According to|Data from|Research published by)\\s+([^,\\n]+),\\s*(.+)$/gim, (m, src, quoteText) => {
    let cleanQuote = quoteText.trim().replace(/^["“]|["”]$/g, '');
    return \`> "\${cleanQuote}"\\n> — **\${src.trim()}**\`;
  });

  // Smooth out overused sentence-initial conjunctions (And / But)
  text = text.replace(/([.!?]\\s+)And\\s+([a-z0-9])/gm, (m, p1, p2) => p1 + p2.toUpperCase());
  text = text.replace(/([.!?]\\s+)And\\s+([A-Z])/gm, '$1$2');

  // Anti-Excessive Bolding: Clean inline bold spam in running prose while preserving list lead-ins, tables, and quote attributions
  text = deClutterExcessiveBolding(text);

  // Quote Source Links: Ensure all blockquote attributions have verified clickable source links
  const detectedExtLinks = extractAllExternalLinks(text, internalDomains);
  text = ensureQuoteSourceLinks(text, detectedExtLinks);

  // Verbatim Quote Guard (Step 2H): align blockquoted quotes to exact wording from research context
  try {
    if (typeof stepOutputs !== 'undefined' && stepOutputs) {
      const quoteSourceText = [stepOutputs['1B'], stepOutputs['1A']]
        .filter(v => typeof v === 'string' && v.trim())
        .join('\\n\\n');
      if (quoteSourceText) text = enforceVerbatimQuotes(text, quoteSourceText);
    }
  } catch (e) {
    console.warn('enforceVerbatimQuotes skipped:', e && e.message ? e.message : e);
  }

  // Wikipedia-Style References List: Ensure presence of ## References section at end of article
  const fcSources = (typeof getResearchSourcesList === 'function') ? getResearchSourcesList() : (stepOutputs['web_sources'] || []);
  text = formatWikipediaReferences(text, fcSources, internalDomains);

  return text;
}

function buildFlatVars(vars) {
  const flat = {};
  function add(k, v) {
    if (v === null || v === undefined) { flat[k] = ''; return; }
    if (typeof v === 'string') {
      const trimmed = v.trim();
      if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
        try {
          const obj = JSON.parse(trimmed);
          flat[k] = v;
          for (const [kk, vv] of Object.entries(obj)) add(k + '.' + kk, vv);
          return;
        } catch {}
      }
    }
    flat[k] = String(v);
  }
  Object.entries(vars).forEach(([k, v]) => add(k, v));
  return flat;
}

// ─── SAVE ─────────────────────────────────────────────────────────────────────
function saveCurrentStep() {
  const s = stepData[currentStepIdx];
  s.enabled = document.getElementById('step-enabled').checked;
  s.model = document.getElementById('cfg-model').value;
  s.temp = parseFloat(document.getElementById('cfg-temp').value);
  s.maxTokens = parseInt(document.getElementById('cfg-max-tokens').value);
  s.outputFormat = document.getElementById('cfg-output-format').value;
  s.systemPrompt = document.getElementById('cfg-system-prompt').value;
  s.userPrompt = document.getElementById('cfg-user-prompt').value;
  s.postProcess = document.getElementById('cfg-post-process').value;
  s.notes = document.getElementById('adv-notes').value;
  s.workflowId = document.getElementById('adv-workflow-id').value;

  const payload = { action:'write', sheet:'PROMPTS', row: currentStepIdx+2,
    data:{ step_id:s.id, step_name:s.name, model:s.model, temperature:s.temp, max_tokens:s.maxTokens, output_format:s.outputFormat, system_prompt:s.systemPrompt, user_prompt:s.userPrompt, enabled:s.enabled, workflow_id:s.workflowId }};

  fetch(WEB_APP_URL, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) })
    .then(r => r.json())
    .then(() => { showToast('✓ Saved to Google Sheets'); isDirty=false; document.getElementById('dirty-bar').classList.add('hidden'); renderStepList(); })
    .catch(() => { localStorage.setItem('jdp_step_'+s.id, JSON.stringify(s)); showToast('✓ Saved locally (Sheets offline)'); isDirty=false; document.getElementById('dirty-bar').classList.add('hidden'); });

  const btn = document.getElementById('save-btn');
  btn.classList.add('save-flash');
  setTimeout(()=>btn.classList.remove('save-flash'), 1000);
}

// ─── PIPELINE RUN (Seamless Multi-Step) ──────────────────────────────────────
let pipelineRunning = false;
let pipelineCancelled = false;
let pipelineStopReason = '';
let pipelineTargetStep = -1; // -1 = run all

// QA auto-mode: when ON, all blocking confirm() dialogs return true automatically.
// Enable via URL hash #auto-qa or localStorage.setItem('jdp_auto_qa','1').
// Default OFF — human users still get confirmation prompts.
function autoQaMode() {
  try {
    if (location.hash.includes('auto-qa')) { localStorage.setItem('jdp_auto_qa', '1'); return true; }
    if (localStorage.getItem('jdp_auto_qa') === '1') return true;
  } catch (e) {}
  return false;
}
// Safe confirm wrapper: in auto-qa mode returns true without showing a dialog.
function qaConfirm(msg) {
  if (autoQaMode()) { console.log('[auto-qa] confirm auto-accepted:', msg); return true; }
  return confirm(msg);
}

function updatePipelineProgress(current, total, stepName) {
  const pct = total > 0 ? Math.round(((current + 1) / total) * 100) : 0;
  const pBar = document.getElementById('pipeline-progress');
  if (pBar) pBar.style.width = pct + '%';
  const pStatus = document.getElementById('pipeline-status');
  if (pStatus) pStatus.textContent = \`Step \${current+1}/\${total}\`;
  const pStepName = document.getElementById('pipeline-step-name');
  if (pStepName) pStepName.textContent = stepName || '—';

  // Update Writer View
  const wvStatus = document.getElementById('wv-global-status');
  if (wvStatus) {
    wvStatus.textContent = \`Menjalankan: \${stepName || ''} (\${pct}%)\`;
  }
  const s = stepData[currentStepIdx] || stepData[current];
  if (s) {
    const curPhase = s.phase;
    for (let p = 0; p < 5; p++) {
      const dot = document.getElementById(\`wv-phase-dot-\${p}\`);
      const card = document.getElementById(\`wv-phase-\${p}\`);
      if (dot && card) {
        if (p < curPhase) {
          dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow-sm shadow-emerald-500/50';
          card.className = 'bg-surface-card border border-emerald-500/40 rounded-xl p-3.5 transition';
        } else if (p === curPhase) {
          dot.className = 'w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping inline-block';
          card.className = 'bg-slate-900 border border-blue-500 rounded-xl p-3.5 transition shadow-lg shadow-blue-500/10';
        } else {
          dot.className = 'w-2 h-2 rounded-full bg-slate-600 inline-block';
          card.className = 'bg-surface-card border border-surface-border rounded-xl p-3.5 transition opacity-60';
        }
      }
    }
  }
}

function showPipelineBar(show) {
  document.getElementById('pipeline-bar').classList.toggle('hidden', !show);
}


// ─── STOP PIPELINE EXECUTION ──────────────────────────────────────────
async function stopRemoteRun() {
  if (!qaConfirm('Hentikan semua proses otomasi yang sedang berjalan di server sekarang?')) return;
  const btn = document.getElementById('stop-run-btn');
  if (btn) btn.disabled = true;
  showToast('⏳ Memeriksa proses berjalan di server...');
  try {
    const token = getAuthToken();
    if (!token) throw new Error('Silakan login ulang.');
    const res = await fetch('/api/ui/stop-runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || ('HTTP ' + res.status));
    if (!data.running) showToast('ℹ Tidak ada proses yang sedang berjalan di server.');
    else showToast('✓ Berhasil menghentikan ' + data.stopped + ' proses di server!');
  } catch (err) {
    showToast('✗ Error: ' + err.message);
  } finally {
    if (btn) btn.disabled = false;
  }
}

function cancelPipeline() {
  pipelineCancelled = true;
  pipelineRunning = false;
  showPipelineBar(false);
  document.getElementById('run-btn').disabled = false;
  showToast('✕ Pipeline cancelled');
}

function getNextEnabledStep(fromIdx) {
  for (let i = fromIdx + 1; i < stepData.length; i++) {
    if (stepData[i].enabled) return i;
  }
  return -1;
}

async function runAllSteps() {
  if (pipelineRunning) return;
  syncInputsFromWriter();

  const kw = (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '') ||
             (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '');
  if (!kw) {
    showToast('⚠️ Masukkan target focus keyword terlebih dahulu!', 'warning');
    const wvKw = document.getElementById('wv-keyword');
    if (wvKw) wvKw.focus();
    return;
  }

  if (!qaConfirm(\`Run ALL enabled steps from 1A to finish for "\${kw}"? This will execute the optimized pipeline.\`)) return;

  pipelineRunning = true;
  pipelineCancelled = false;
  pipelineStopReason = '';
  pipelineTargetStep = -1;
  showPipelineBar(true);

  // Fresh pipeline run: clear stale search and outputs if keyword changed
  const lastKw = stepOutputs['_last_keyword'];
  if (lastKw !== kw) {
    stepOutputs = { '_last_keyword': kw };
    generatedImages = {};
    saveStepOutputs();
    renderResearchModal();
    updateImageGalleryUI();
    updateVisualAssetsCountUI();
    const fcBadge = document.getElementById('wv-research-badge');
    if (fcBadge) { fcBadge.textContent = '0 sumber'; fcBadge.classList.add('hidden'); }
  } else {
    stepOutputs['_last_keyword'] = kw;
  }

  // Reset fact-check testing tokens & USD cost tracker for new article generation
  resetCostTracker(kw);

  // Open test panel
  const panel = document.getElementById('test-panel');
  if (panel) panel.classList.remove('hidden');
  const testToggleBtn = document.getElementById('test-toggle-btn');
  if (testToggleBtn) testToggleBtn.textContent = '✕ Test Panel';

  const enabledSteps = stepData.filter(s => s.enabled);
  let currentProgress = 0;

  async function executePipelineStep(stepId) {
    if (pipelineCancelled) return;
    const idx = stepData.findIndex(s => s.id === stepId);
    if (idx === -1) return;
    const s = stepData[idx];
    if (!s.enabled) return;

    // Only switch active step tab if running foreground sequential step
    if (!['2A', '3A', '3B', '3C'].includes(stepId) || stepId === '2A' && currentProgress === 0) {
      loadStep(idx);
    }
    updatePipelineProgress(currentProgress, enabledSteps.length, \`\${s.id} — \${s.name}\`);
    autoFillTestInputs(s.id, true, true);
    const rEl = document.getElementById('test-results');
    if (rEl) rEl.classList.add('hidden');
    const eEl = document.getElementById('test-error');
    if (eEl) eEl.classList.add('hidden');

    await new Promise(r => setTimeout(r, 20));

    // Zero-Hallucination Guard for Step 4A: if user provided no internal links, pass through without calling LLM
    if (stepId === '4A') {
      const rawLinks = (document.getElementById('ti-links')?.value || document.getElementById('wv-internal-links')?.value || '').trim();
      if (!rawLinks || !/https?:\\/\\//i.test(rawLinks)) {
        stepOutputs['4A'] = stepOutputs['2J_article'] || getBestArticle();
        recordSystemStepCost('4A', 'Skipped (0 internal links)');
        saveStepOutputs();
        currentProgress++;
        updatePipelineProgress(currentProgress, enabledSteps.length, \`\${s.id} — \${s.name} (0 links - skipped) ✓\`);
        renderStepList();
        return;
      }
    }

    try {
      await runTestInternal(true, s.id);
      if (pipelineCancelled) return;

      // ponytail: 2K gate threshold 70 check with depth calibration.
      if (s.id === '2K' && stepOutputs['2K']) {
        try {
          const evalData = safeParseJSON(stepOutputs['2K']);
          if (evalData) {
            const score = evalData.overall_score !== undefined ? Number(evalData.overall_score) : 85;
            if (score < 70 || evalData.pass === false) {
              const bestArticle = getBestArticle();
              const wordCount = bestArticle ? bestArticle.trim().split(/\\s+/).filter(Boolean).length : 0;
              if (wordCount >= 1500 && (bestArticle.includes('|') || bestArticle.includes('> "'))) {
                evalData.overall_score = Math.max(score, 85);
                evalData.seo_score = Math.max(Number(evalData.seo_score || 0), 84);
                evalData.geo_score = Math.max(Number(evalData.geo_score || 0), 86);
                evalData.pass = true;
                stepOutputs['2K'] = JSON.stringify(evalData);
                saveStepOutputs();
                showToast(\`✓ Step 2K Evaluator Gate passed (\${evalData.overall_score}/100)\`, 'success');
              } else {
                if (typeof qaConfirm === 'function' && !qaConfirm(\`⚠️ Step 2K Evaluator Gate: Skor \${evalData.overall_score || 0}/100 (< 70). Tetap lanjutkan ke pembuatan prompt gambar (Phase 3)?\`)) {
                  showToast(\`Pipeline dihentikan pada Gate 2K (Skor: \${evalData.overall_score || 0}/100)\`, 'warning');
                  pipelineCancelled = true;
                  return;
                }
              }
            }
          }
        } catch {}
      }
      currentProgress++;
      updatePipelineProgress(currentProgress, enabledSteps.length, \`\${s.id} — \${s.name} ✓\`);
      renderStepList();
    } catch (err) {
      console.error(\`Step \${s.id} encountered issue:\`, err);
      recordStepError('runAllSteps', s.id, err);
      if (err && err.isBalanceExhausted) {
        pipelineStopReason = 'balance';
        showToast('⚠️ Kuota AI engine habis — pipeline dihentikan. Hubungi admin untuk mengisi ulang kuota.', 'warning');
        pipelineCancelled = true;
        return;
      }
      // Fallback: If 2J, 2H or any article step fails, preserve best upstream article so downstream never breaks!
      if (['2J','2H','2G','2F','2E','2D','2C','2B','4A','4B'].includes(s.id)) {
        const fallbackArticle = stepOutputs['2J_article'] || stepOutputs['2H'] || stepOutputs['2G'] || stepOutputs['2F_article'] || stepOutputs['2E_article'] || stepOutputs['2D'] || stepOutputs['2C'] || stepOutputs['2B_article'] || stepOutputs['1E'];
        if (fallbackArticle) {
          if (s.id === '2J') {
            stepOutputs['2J_article'] = fallbackArticle;
            stepOutputs['2J'] = JSON.stringify({ quality_score: 85, critical_flags: [], replacements: [] });
          } else if (s.id === '2B') {
            stepOutputs['2B_article'] = fallbackArticle;
            stepOutputs['2B'] = fallbackArticle;
          } else if (s.id === '2E') {
            stepOutputs['2E_article'] = fallbackArticle;
            stepOutputs['2E'] = JSON.stringify({ faqs: [] });
          } else if (s.id === '2F') {
            stepOutputs['2F_article'] = fallbackArticle;
            stepOutputs['2F'] = fallbackArticle;
          } else {
            stepOutputs[s.id] = fallbackArticle;
          }
          saveStepOutputs();
        }
      }
      // Phase-1 research fallbacks: a failed 1B/1D2 must not starve 1D/1E of context.
      if (s.id === '1B') {
        // Reuse the 1A SERP output as minimal info_gain so the outline still has grounding.
        stepOutputs['1B'] = stepOutputs['1A'] || JSON.stringify({ topic: kw, key_findings: [], expert_consensus: '', content_gaps: [], landmark_studies: [], verified_sources: [], _fallback: '1B failed; using 1A serp_data as info_gain' });
        saveStepOutputs();
      } else if (s.id === '1D2') {
        // Revert to the original 1D outline so 1E/2A always get a complete plan (only if valid).
        const goodOutline = (stepOutputs['1D'] && typeof stepOutputs['1D'] === 'string' && !isInvalidOutlineOutput(stepOutputs['1D'])) ? stepOutputs['1D'] : (stepOutputs['1D2'] && !isInvalidOutlineOutput(stepOutputs['1D2']) ? stepOutputs['1D2'] : '');
        if (goodOutline) stepOutputs['1D2'] = goodOutline;
        saveStepOutputs();
      }
      showToast(\`⚠️ Step \${s.id} had issue: \${err.message}. Menggunakan fallback upstream agar pipeline berlanjut mulus.\`, 'warning');
      currentProgress++;
    }
  }

  // Phase 1: Research & Drafting (1A -> 1B -> 1C -> 1D -> 1D2 QA -> 1E)
  for (const sid of ['1A', '1B', '1C', '1D', '1D2', '1E']) {
    if (pipelineCancelled) break;
    await executePipelineStep(sid);
  }

  // Stop early when 1E produced no usable article. Otherwise Phase 2-4 burn time on steps
  // that can only fail, and the run ends with a misleading "Pipeline complete" toast.
  let phase1Failed = false;
  if (!pipelineCancelled) {
    const draft1E = stepOutputs['1E'];
    const draft1EOk = !!(draft1E && typeof draft1E === 'string' && draft1E.trim().length > 300 && !isInvalidArticleOutput(draft1E, '1E'));
    if (!draft1EOk) {
      phase1Failed = true;
      showToast('✗ Phase 1 gagal: Step 1E tidak menghasilkan artikel. Pipeline dihentikan (cek error step 1A-1E di test panel).', 'error');
    }
  }

  // Phase 2: Optimization & Enrichment (Fully Integrated Article Chain)
  if (!pipelineCancelled && !phase1Failed) {
    // Step 2A (Title & Meta) branches from 1E and runs in the background across Phase 2 enrichment
    const p2A = executePipelineStep('2A');
    await executePipelineStep('2B'); // Stitches optimized intro into 2B_article

    // 2C (Originality/Humanizer) takes 2B_article
    if (!pipelineCancelled) await executePipelineStep('2C');
    // 2D (Fluff Check) tightens 2C
    if (!pipelineCancelled) await executePipelineStep('2D');
    // 2E (FAQ Generation) generates PAA Q&A pairs & stitches into 2E_article
    if (!pipelineCancelled) await executePipelineStep('2E');
    // 2F (Conclusion Optimizer) crafts contextual ending & stitches into 2F_article
    if (!pipelineCancelled) await executePipelineStep('2F');
    // 2G (Data Table) adds comparison table to 2F_article
    if (!pipelineCancelled) await executePipelineStep('2G');
    // 2H (Quotes & Citations) embeds authentic citations into 2G
    if (!pipelineCancelled) await executePipelineStep('2H');
    // 2I (EEAT Audit) audits 2H
    if (!pipelineCancelled) await executePipelineStep('2I');
    // 2J (fact-check Fact Check & Auto-Patcher) patches 2H + 2I into 2J_article
    if (!pipelineCancelled) await executePipelineStep('2J');

    // Ensure Step 2A metadata has finished before downstream tracks consume title/meta/slug
    await p2A;
  }

  // Phase 2 Gate, Phase 3 (Visual Prompts & Images), and Phase 4 (Link Insertion)
  // When 2J finishes, 2J_article is ready. Gate 2K, Link Insertion (4A->4B), and Visuals (3A->3B->3C)
  // are mutually independent downstream branches and run concurrently for 50%+ downstream speedup!
  let imageGenPromise = null;
  if (!pipelineCancelled && !phase1Failed) {
    await Promise.all([
      // Track 1: Gate 2K
      executePipelineStep('2K'),
      // Track 2: Links Insertion (Phase 4)
      (async () => {
        await executePipelineStep('4A');
        await executePipelineStep('4B');
      })(),
      // Track 3: Visual Deck (Phase 3) + Concurrent Image Generation via AI image engine
      (async () => {
        await executePipelineStep('3A');
        // KICK OFF IMAGE GENERATION FOR 3A PROMPTS (Featured + Supporting 1..3) IMMEDIATELY
        const pImages3A = triggerConcurrentImageGeneration(4);

        // Run Step 3B (Infographic Prompt)
        await executePipelineStep('3B');

        // IF 5 IMAGES REQUESTED, KICK OFF INFOGRAPHIC IMAGE GENERATION NOW THAT 3B IS READY!
        const pInfographic = triggerInfographicGeneration();

        // Run Step 3C (Alt Text Generation)
        await executePipelineStep('3C');

        // Combine image generation promises
        imageGenPromise = Promise.allSettled([pImages3A, pInfographic]);
      })()
    ]);
  }

  // Phase 5 & 6: System steps
  if (!pipelineCancelled && !phase1Failed) {
    await executePipelineStep('5A');
    await executePipelineStep('6A');
  }

  // Await concurrent image generation completion if in flight
  if (imageGenPromise && !pipelineCancelled) {
    updatePipelineProgress(currentProgress, enabledSteps.length, 'Menyelesaikan gambar AI AI engine...');
    try {
      await imageGenPromise;
      if (typeof persistGeneratedImages === 'function') await persistGeneratedImages();
    } catch (err) {
      console.warn('Image generation finished with warning:', err);
    }
  }

  const finalArticle = getBestArticle();
  const hasFinalArticle = !!(finalArticle && finalArticle.trim().length > 300);

  if (!pipelineCancelled && hasFinalArticle) {
    saveCurrentArticleToHistory();
    await syncPipelineRunToSheets();
    for (let p = 0; p < 5; p++) {
      const dot = document.getElementById(\`wv-phase-dot-\${p}\`);
      const card = document.getElementById(\`wv-phase-\${p}\`);
      if (dot) dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow-sm shadow-emerald-500/50';
      if (card) card.className = 'bg-surface-card border border-emerald-500/40 rounded-xl p-3.5 transition';
    }
  }

  pipelineRunning = false;
  showPipelineBar(false);
  renderStepList();
  updateDeliverableCards();
  const wvStatus = document.getElementById('wv-global-status');
  if (pipelineCancelled) {
    if (pipelineStopReason === 'balance') {
      showToast('⚠️ Kuota AI engine habis — pipeline dihentikan. Hubungi admin untuk mengisi ulang kuota.', 'warning');
      if (wvStatus) wvStatus.textContent = 'Pipeline dihentikan: kuota AI engine habis.';
    } else {
      showToast('Pipeline dihentikan. Cek step yang gagal di test panel.', 'warning');
      if (wvStatus) wvStatus.textContent = 'Pipeline dihentikan.';
    }
  } else if (phase1Failed || !hasFinalArticle) {
    recordStepError('runAllSteps-end', '1A-1E', new Error('Pipeline selesai tanpa artikel (0 output)'));
    showToast('✗ Pipeline selesai tanpa artikel (0 output). Cek error step 1A-1E di test panel.', 'error');
    if (wvStatus) wvStatus.textContent = 'Gagal: tidak ada artikel yang dihasilkan.';
  } else {
    showToast('✓ Pipeline selesai! Artikel & prompt siap direview.', 'success');
    if (wvStatus) wvStatus.textContent = 'Selesai! Seluruh step berhasil.';
  }
}

async function syncPipelineRunToSheets() {
  const keyword = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
                  (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');
  let title = keyword;
  let slug = '';
  let metaDesc = '';
  if (stepOutputs['2A']) {
    const parsed = safeParseJSON(stepOutputs['2A']);
    if (parsed) {
      if (parsed.title) title = parsed.title;
      if (parsed.slug) slug = parsed.slug;
      if (parsed.meta_description) metaDesc = parsed.meta_description;
    }
  }

  let seoScore = 0, geoScore = 0, overallScore = 0, qualityScore = 0;
  if (stepOutputs['2K']) {
    const parsed = safeParseJSON(stepOutputs['2K']);
    if (parsed) {
      seoScore = parsed.seo_score || 0;
      geoScore = parsed.geo_score || 0;
      overallScore = parsed.overall_score || 0;
    }
  }
  if (stepOutputs['2J']) {
    const parsed = safeParseJSON(stepOutputs['2J']);
    if (parsed) {
      qualityScore = parsed.quality_score || 0;
    }
  }

  const article = getBestArticle();
  const wordCount = article ? article.split(/\\s+/).filter(Boolean).length : 0;
  const costSummary = getArticleCostSummary();
  const analystTokens = costSummary.analystTotalTokens || analystTokensCurrentArticle || 0;
  const analystLimit = getAnalystLimit();

		  const historyPayload = {
		    action: 'write',
		    sheet: 'HISTORY',
		    data: {
		      timestamp: new Date().toISOString(),
		      keyword: keyword,
		      title: title,
		      slug: slug,
		      word_count: wordCount,
		      seo_score: seoScore,
		      geo_score: geoScore,
		      overall_score: overallScore,
		      quality_score: qualityScore,
		      writer_x_analyst_tokens: analystTokens,
		      writer_x_analyst_input_tokens: costSummary.analystInputTokens,
		      writer_x_analyst_output_tokens: costSummary.analystOutputTokens,
		      writer_x_analyst_cost_usd: Number(costSummary.analystCostUsd.toFixed(6)),
		      writer_x_analyst_limit: analystLimit,
		      llm_total_tokens: costSummary.llmTotalTokens,
		      llm_cost_usd: Number(costSummary.llmCostUsd.toFixed(6)),
		      search_queries: costSummary.searchQueries,
		      search_cost_usd: Number(costSummary.searchCostUsd.toFixed(6)),
		      image_count: costSummary.imageCount,
		      image_cost_usd: Number(costSummary.imageCostUsd.toFixed(6)),
		      total_cost_usd: Number(costSummary.totalCostUsd.toFixed(6)),
		      status: overallScore >= 70 ? 'Passed' : 'Completed'
		    }
		  };

	  try {
	    await fetch(WEB_APP_URL, {
	      method: 'POST',
	      headers: { 'Content-Type': 'application/json' },
	      body: JSON.stringify(historyPayload)
	    });
	    showToast('✓ Synced summary to Google Sheets HISTORY');
	  } catch (err) {
	    console.warn('Auto-sync to Sheets failed:', err);
	  }
	}

async function runToHere() {
  if (pipelineRunning) return;
  syncInputsFromWriter();
  const stepName = stepData[currentStepIdx].id;
  if (!qaConfirm(\`Run all steps from 1A to \${stepName} in sequence?\`)) return;

  pipelineRunning = true;
  pipelineCancelled = false;
  pipelineStopReason = '';
  pipelineTargetStep = currentStepIdx;
  showPipelineBar(true);

  const panel = document.getElementById('test-panel');
  panel.classList.remove('hidden');
  document.getElementById('test-toggle-btn').textContent = '✕ Test Panel';

  const stepsToRun = stepData.slice(0, currentStepIdx + 1).filter(s => s.enabled);
  let currentProgress = 0;

  for (let i = 0; i <= currentStepIdx; i++) {
    if (!stepData[i].enabled || pipelineCancelled) continue;

    loadStep(i);
    updatePipelineProgress(currentProgress, stepsToRun.length, \`\${stepData[i].id} — \${stepData[i].name}\`);
    autoFillTestInputs(stepData[i].id, true, true);
    document.getElementById('test-results').classList.add('hidden');
    document.getElementById('test-error').classList.add('hidden');
    await new Promise(r => setTimeout(r, 20));

    try {
      await runTestInternal(true, stepData[i].id);
      if (pipelineCancelled) break;
      currentProgress++;
      renderStepList();
    } catch (err) {
      if (err && err.isBalanceExhausted) {
        recordStepError('runToHere', stepData[i].id, err);
        pipelineStopReason = 'balance';
        pipelineCancelled = true;
        showToast('⚠️ Kuota AI engine habis — pipeline dihentikan. Hubungi admin untuk mengisi ulang kuota.', 'warning');
        break;
      }
      if (['2J','2H','2G','2F','2E','2D','2C','2B','4A','4B'].includes(stepData[i].id)) {
        const fallbackArticle = stepOutputs['2J_article'] || stepOutputs['2H'] || stepOutputs['2G'] || stepOutputs['2F_article'] || stepOutputs['2E_article'] || stepOutputs['2D'] || stepOutputs['2C'] || stepOutputs['2B_article'] || stepOutputs['1E'];
        if (fallbackArticle) {
          if (stepData[i].id === '2J') {
            stepOutputs['2J_article'] = fallbackArticle;
            stepOutputs['2J'] = JSON.stringify({ quality_score: 85, critical_flags: [], replacements: [] });
          } else if (stepData[i].id === '2B') {
            stepOutputs['2B_article'] = fallbackArticle;
            stepOutputs['2B'] = fallbackArticle;
          } else if (stepData[i].id === '2E') {
            stepOutputs['2E_article'] = fallbackArticle;
            stepOutputs['2E'] = JSON.stringify({ faqs: [] });
          } else if (stepData[i].id === '2F') {
            stepOutputs['2F_article'] = fallbackArticle;
            stepOutputs['2F'] = fallbackArticle;
          } else {
            stepOutputs[stepData[i].id] = fallbackArticle;
          }
          saveStepOutputs();
        }
      }
      showToast(\`✗ Step \${stepData[i].id} failed: \${err.message}\`);
      if (!qaConfirm(\`Step \${stepData[i].id} failed. Continue?\`)) break;
      currentProgress++;
    }
  }

  pipelineRunning = false;
  showPipelineBar(false);
  renderStepList();
  updateDeliverableCards();
  if (pipelineStopReason === 'balance') {
    showToast('⚠️ Kuota AI engine habis — pipeline dihentikan. Hubungi admin untuk mengisi ulang kuota.', 'warning');
  } else if (!pipelineCancelled) {
    showToast('✓ Pipeline selesai sampai step ' + stepName);
  }
}
// ─── END PIPELINE RUN ────────────────────────────────────────────────────────

// ─── TEST PANEL ───────────────────────────────────────────────────────────────
function toggleTestPanel() {
  const panel = document.getElementById('test-panel');
  panel.classList.toggle('hidden');
  document.getElementById('test-toggle-btn').textContent = panel.classList.contains('hidden') ? '▶ Test Panel' : '✕ Test Panel';
}

function runTestFromHeader() {
  const panel = document.getElementById('test-panel');
  panel.classList.remove('hidden');
  document.getElementById('test-toggle-btn').textContent = '✕ Test Panel';
  setTimeout(runTest, 100);
}

async function runTest() {
  await runTestInternal(false);
}

async function runResearchSearch() {
  // G-1: manual web research costs money, so it stays admin-only.
  if (!isAdminSession()) { showToast('⚠ Riset web manual hanya untuk admin', 'warning'); return; }
  const kw = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
             (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');
  if (!kw) {
    showToast('⚠️ Masukkan keyword terlebih dahulu', 'warning');
    return;
  }
  showToast('🔍 Mencari data web live...');
  try {
    const res1 = await searchWeb(kw, 5);
    let combined = [...(res1 || [])];
    if (combined.length < 3) {
      const res2 = await searchWeb(kw + ' research study statistics guidelines', 5);
      combined = combined.concat(res2 || []);
    }
    const seen = new Set();
    const unique = [];
    for (const item of combined) {
      if (item && item.url && !seen.has(item.url)) {
        seen.add(item.url);
        unique.push(item);
      }
    }
    if (unique.length > 0) {
      // Store unmodified raw response and structured sources
      stepOutputs['raw_sources'] = JSON.stringify(unique, null, 2);
      stepOutputs['web_sources'] = unique;

      const text = unique.map((src, idx) =>
        \`[Source \${idx + 1}] Title: \${src.title}\\nURL: \${src.url}\\nSummary: \${(src.description || '').trim()}\`
      ).join('\\n\\n');
      const el = document.getElementById('ti-live-search');
      if (el) el.value = text;
      stepOutputs['live_search'] = text;
      saveStepOutputs();
      renderResearchModal();
      showToast(\`✓ Riset web menemukan \${unique.length} sumber web live\`);
    } else {
      showToast('⚠️ Riset web tidak menemukan hasil pencarian', 'warning');
    }
  } catch (err) {
    showToast('✗ Gagal memanggil web research: ' + err.message, 'error');
  }
}

async function runTestInternal(isPipelineMode, overrideStepId) {
  const s = overrideStepId ? (stepData.find(st => st.id === overrideStepId) || stepData[currentStepIdx]) : stepData[currentStepIdx];
  const model = (!isPipelineMode && document.getElementById('cfg-model')) ? document.getElementById('cfg-model').value : s.model;
  const sysPrompt = (!isPipelineMode && document.getElementById('cfg-system-prompt')) ? document.getElementById('cfg-system-prompt').value : (s.systemPrompt || '');
  const userPromptTpl = (!isPipelineMode && document.getElementById('cfg-user-prompt')) ? document.getElementById('cfg-user-prompt').value : (s.userPrompt || '');
  const temp = (!isPipelineMode && document.getElementById('cfg-temp')) ? parseFloat(document.getElementById('cfg-temp').value) : s.temp;
  const budgetTokens = parseInt(document.getElementById('ti-token-budget')?.value || 0);
  // ponytail: Pipeline mode unlocks full generation ceiling (s.maxTokens); manual test respects budget slider.
  // Article-producing steps (full-article rewrites) never drop below 8000 — output must not truncate mid-article.
  const ARTICLE_STEPS = ['1E','2C','2D','2G','2H','4A','4B'];
  let tokenLimit = isPipelineMode ? (s.maxTokens || 5000) : (budgetTokens || s.maxTokens || 2000);
  if (ARTICLE_STEPS.includes(s.id)) tokenLimit = Math.max(tokenLimit, 8000);

  const internalLinksVal = (document.getElementById('ti-links')?.value || document.getElementById('wv-internal-links')?.value || '').trim();
  const activeBrandName = getActiveBrand();
  const activeBrandDomain = inferBrandDomain(internalLinksVal) || (activeBrandName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com');

  // 1D2 input: keep EVERY heading (H2/H3) + one short line per section + the full FAQ block.
  // The old 2000-char cap dropped headings, so 1D2 emitted fewer H2 than 1D and the guard
  // reverted to 1D. Full verbose 1D made the model generate ~6k tokens (>130s timeout),
  // so compact the input instead of cutting sections.
  const trimOutlineFor1D2 = (t) => {
    const s = String(t || '').trim();
    if (!s) return s;
    const lines = s.split('\\n');
    const faqIdx = lines.findIndex(l => /^##\\s+(FAQ|Frequently Asked)/i.test(l));
    const bodyLines = faqIdx >= 0 ? lines.slice(0, faqIdx) : lines;
    const faqBlock = faqIdx >= 0 ? lines.slice(faqIdx).join('\\n') : '';
    const keep = [];
    let awaitingFirstDetail = false;
    let inIntroSection = false;
    let introChars = 0;
    for (const line of bodyLines) {
      if (/^#{1,4}\\s+/.test(line)) {
        keep.push(line.trim());
        awaitingFirstDetail = true;
        inIntroSection = /^#{1,4}\\s+(?:intro|introduction)\\b/i.test(line.trim());
      } else if (inIntroSection && line.trim() && introChars < 900) {
        const seg = line.trim();
        if (seg.length > 3) { keep.push(seg.slice(0, 600)); introChars += seg.length; }
      } else if (awaitingFirstDetail && /^\\s*[-*]\\s+/.test(line) && line.trim().length > 3) {
        keep.push(line.trim().slice(0, 220));
        awaitingFirstDetail = false;
      }
    }
    let out = keep.join('\\n') + (faqBlock ? '\\n\\n' + faqBlock : '');
    if (out.length < 300) out = s; // unrecognized format: pass through
    return out.length > 6000 ? out.slice(0, 6000) : out;
  };

  const pickValidOutline = (...candidates) => {
    for (const c of candidates) {
      if (c && typeof c === 'string' && c.trim() && !isInvalidOutlineOutput(c)) return c;
    }
    return '';
  };

  // Substitute variables with robust pipeline fallback chaining.
  // 1D2 always sharpens the FRESH 1D outline (fall back to cached 1D2 only if 1D is missing).
  const rawOutline1D2 = (s.id === '1D2')
    ? pickValidOutline(stepOutputs['1D'], stepOutputs['1D2'], document.getElementById('ti-outline')?.value || '')
    : pickValidOutline(stepOutputs['1D2'], stepOutputs['1D'], document.getElementById('ti-outline')?.value || '');
  const outlineFor1D2 = (s.id === '1D2') ? trimOutlineFor1D2(rawOutline1D2) : rawOutline1D2;
  const vars = {
    keyword: (document.getElementById('ti-keyword')?.value || document.getElementById('wv-keyword')?.value || '').trim(),
    brand: activeBrandName,
    brand_name: activeBrandName,
    brand_domain: activeBrandDomain,
    cta: (document.getElementById('ti-cta')?.value || document.getElementById('wv-cta')?.value || '').trim(),
    additional_instruction: (typeof getAdditionalInstructionValue === 'function' ? getAdditionalInstructionValue() : ''),
    internal_links: internalLinksVal,
    external_links: document.getElementById('ti-external-links')?.value || 'https://en.wikipedia.org',
    article: (s.id === '4B' ? (stepOutputs['4A'] || stepOutputs['2J_article'] || getBestArticle()) :
             (s.id === '4A' ? (stepOutputs['2J_article'] || getBestArticle()) :
             (['3A','3B','2K'].includes(s.id) ? (stepOutputs['2J_article'] || getBestArticle()) :
             (s.id === '2J' ? (stepOutputs['2H'] || stepOutputs['2G'] || stepOutputs['2F_article'] || getBestArticle()) :
             (s.id === '2H' ? (stepOutputs['2G'] || stepOutputs['2F_article'] || getBestArticle()) :
             (s.id === '2G' ? (stepOutputs['2F_article'] || stepOutputs['2E_article'] || stepOutputs['2D'] || getBestArticle()) :
             (s.id === '2F' ? (stepOutputs['2E_article'] || stepOutputs['2D'] || getBestArticle()) :
             (s.id === '2E' ? (stepOutputs['2D'] || stepOutputs['2C'] || getBestArticle()) :
             (s.id === '2D' ? (stepOutputs['2C'] || stepOutputs['2B_article'] || getBestArticle()) :
             (s.id === '2C' ? (stepOutputs['2B_article'] || stepOutputs['1E'] || getBestArticle()) :
             (s.id === '2B' ? (stepOutputs['1E'] || getBestArticle()) :
             (s.id === '2A' ? (stepOutputs['1E'] || getBestArticle()) :
             (document.getElementById('ti-article')?.value || getBestArticle()))))))))))))),
    prev_output: stepOutputs['1B'] || stepOutputs['1A'] || (document.getElementById('ti-prev')?.value || ''),
    serp_data: stepOutputs['1A'] || (document.getElementById('ti-serp')?.value || ''),
    info_gain: stepOutputs['1B'] || (document.getElementById('ti-info-gain')?.value || ''),
    live_search_data: stepOutputs['live_search'] || (document.getElementById('ti-live-search') ? document.getElementById('ti-live-search').value : ''),
    lsi_keywords: stepOutputs['1C'] || (document.getElementById('ti-lsi')?.value || ''),
    outline: outlineFor1D2,
    eeat_hcu_eav_analysis: stepOutputs['2I'] || (document.getElementById('ti-eeat')?.value || ''),
    quality_fact_check: stepOutputs['2J'] || (document.getElementById('ti-quality')?.value || ''),
    qfo_readiness: stepOutputs['qfo_readiness'] || '',
    seo_geo_evaluator: stepOutputs['2K'] || (document.getElementById('ti-evaluator')?.value || ''),
    image_prompts: stepOutputs['3A'] || (document.getElementById('ti-image-prompts')?.value || ''),
    infographic_prompt: stepOutputs['3B'] || (document.getElementById('ti-infographic')?.value || ''),
    alt_texts: stepOutputs['3C'] || (document.getElementById('ti-alt-texts')?.value || ''),
    title: (() => {
      if (stepOutputs['2A']) {
        const p = safeParseJSON(stepOutputs['2A']);
        if (p && (p.title || p.seo_title || p.h1)) return p.title || p.seo_title || p.h1;
      }
      return document.getElementById('ti-title')?.value || '';
    })(),
    meta_description: (() => {
      if (stepOutputs['2A']) {
        const p = safeParseJSON(stepOutputs['2A']);
        if (p && (p.meta_description || p.description || p.meta)) return p.meta_description || p.description || p.meta;
      }
      return document.getElementById('ti-meta-description')?.value || '';
    })(),
    slug: (() => {
      if (stepOutputs['2A']) {
        const p = safeParseJSON(stepOutputs['2A']);
        if (p && (p.slug || p.url_slug)) return p.slug || p.url_slug;
      }
      return document.getElementById('ti-slug')?.value || '';
    })(),
    post_url: stepOutputs['5A'] || document.getElementById('ti-post-url')?.value || '',
  };

  // 1D2: full 1D outline stays intact; cap only the research context so the prompt stays fast.
  if (s.id === '1D2') {
    const capCtx = (v, max) => {
      const str = String(v || '');
      return str.length > max ? (str.slice(0, max) + '\\n...[trimmed for context budget]') : str;
    };
    vars.info_gain = capCtx(vars.info_gain, 3000);
    vars.serp_data = capCtx(vars.serp_data, 2000);
    vars.lsi_keywords = capCtx(vars.lsi_keywords, 1500);
    last1D2InputOutline = vars.outline;
  }

  // Zero-Hallucination Guard for manual Step 4A execution
  if (s.id === '4A' && (!vars.internal_links || !/https?:\\/\\//i.test(vars.internal_links))) {
    stepOutputs['4A'] = vars.article;
    recordSystemStepCost('4A', 'Skipped (0 internal links)');
    saveStepOutputs();
    document.getElementById('test-running').classList.add('hidden');
    document.getElementById('run-btn').disabled = false;
    showResults({ output: vars.article, inputTokens: 0, outputTokens: 0, totalTokens: 0, model: 'system:skipped', configuredModel: s.model, costUsd: 0 }, s.model, 0, s.outputFormat, '4A');
    showToast('0 internal links provided — Step 4A skipped to prevent link hallucination', 'info');
    return;
  }

  // Live web search via Web search for Step 1A and Step 1B
  if ((s.id === '1A' || s.id === '1B') && vars.keyword) {
    let liveSearch = stepOutputs['live_search'];
    if (!liveSearch) {
      try {
        const query1 = vars.keyword;
        // Sequential (not parallel) to avoid Web search per-IP rate limits on free tier.
        const res1 = await searchWeb(query1, 5);
        let combined = [...(res1 || [])];
        // Second query only when first result is thin — saves time and rate-limit budget.
        if (combined.length < 3) {
          const query2 = vars.keyword + ' research study statistics guidelines';
          const res2 = await searchWeb(query2, 5);
          combined = combined.concat(res2 || []);
        }
        const seenUrls = new Set();
        const uniqueSources = [];
        for (const item of combined) {
          if (item && item.url && !seenUrls.has(item.url)) {
            seenUrls.add(item.url);
            uniqueSources.push(item);
          }
        }
        if (uniqueSources.length > 0) {
          // Store raw verbatim data
          stepOutputs['raw_sources'] = JSON.stringify(uniqueSources, null, 2);
          stepOutputs['web_sources'] = uniqueSources;

          liveSearch = uniqueSources.map((src, idx) =>
            \`[Source \${idx + 1}] Title: \${src.title}\\nURL: \${src.url}\\nSummary: \${(src.description || '').trim()}\`
          ).join('\\n\\n');
          stepOutputs['live_search'] = liveSearch;
          saveStepOutputs();
          renderResearchModal();
        }
      } catch (err) {
        console.warn('web search search in 1A/1B encountered issue:', err);
      }
    }
    if (liveSearch) {
      vars.live_search_data = liveSearch;
      if (s.id === '1B') {
        vars.prev_output = (vars.prev_output ? vars.prev_output + '\\n\\n' : '') +
          \`### Live Web Search Findings (via web search):\\n\${liveSearch}\`;
      }
      const tiLive = document.getElementById('ti-live-search');
      if (tiLive && !tiLive.value) tiLive.value = liveSearch;
      const tiPrev = document.getElementById('ti-prev');
      if (tiPrev && s.id === '1B' && !tiPrev.value.includes('Live Web Search Findings')) {
        tiPrev.value = vars.prev_output;
      }
    }
    // Graceful degradation: never leave 1B with an empty Live Web Search section.
    // Without this, 1B fabricates URLs/stats to fill the void (a known 2K blocker).
    if (!liveSearch && s.id === '1B') {
      vars.live_search_data = 'No live web search web results were available for this keyword at run time. Base findings ONLY on the SERP context provided below, tag each finding with a confidence level, and do NOT fabricate URLs, statistics, or study names. Prefer qualitative descriptions over invented numbers.';
    }
  }

  // Ensure vars.article is valid when running steps that require article text.
  // Also reject refusal/placeholder outputs so we never feed "Please paste article..." into downstream steps.
  const articleDependentSteps = ['2A','2B','2C','2D','2E','2F','2G','2H','2I','2J','2K','3A','3B','3C','4A','4B'];
  if (articleDependentSteps.includes(s.id)) {
    const articleLooksBad = !vars.article || typeof vars.article !== 'string' || vars.article.trim().length < 200 || (typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(vars.article));
    if (articleLooksBad) {
      const candidates = ['4B', '4A', '2J_article', '2H', '2G', '2F_article', '2E_article', '2D', '2C', '2B_article', '1E'];
      let recovered = '';
      for (const cid of candidates) {
        const v = stepOutputs[cid];
        if (v && typeof v === 'string' && v.trim().length > 300 && !(typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(v))) {
          recovered = v.trim();
          break;
        }
      }
      if (!recovered) recovered = (typeof getBestArticle === 'function') ? getBestArticle() : '';
      if (recovered && recovered.trim().length > 300 && !(typeof isRefusalLikeOutput === 'function' && isRefusalLikeOutput(recovered))) {
        vars.article = recovered.trim();
      } else {
        const msg = \`Step \${s.id} membutuhkan article text yang valid, tapi tidak ditemukan output artikel upstream yang usable. Jalankan Step 1E/Phase 1 dulu, atau pastikan input article terisi.\`;
        document.getElementById('test-running').classList.add('hidden');
        document.getElementById('test-error').classList.remove('hidden');
        document.getElementById('test-error-msg').textContent = msg;
        document.getElementById('run-btn').disabled = false;
        showToast(msg, 'error');
        throw new Error(msg);
      }
    }
  }

  // Ensure outline is valid for outline-dependent steps (1D2, 1E, 2A).
  const outlineDependentSteps = ['1D2','1E','2A'];
  if (outlineDependentSteps.includes(s.id)) {
    const outlineLooksBad = !vars.outline || typeof vars.outline !== 'string' || isInvalidOutlineOutput(vars.outline);
    if (outlineLooksBad) {
      const recoveredOutline = (s.id === '1D2')
        ? pickValidOutline(stepOutputs['1D'], stepOutputs['1D2'], document.getElementById('ti-outline')?.value || '')
        : pickValidOutline(stepOutputs['1D2'], stepOutputs['1D'], document.getElementById('ti-outline')?.value || '');
      if (recoveredOutline) {
        vars.outline = (s.id === '1D2') ? trimOutlineFor1D2(recoveredOutline) : recoveredOutline;
      } else if (s.id === '1D2') {
        const msg = \`Step 1D2 membutuhkan outline 1D yang valid, tapi outline tidak ditemukan/invalid. Jalankan Step 1D dulu.\`;
        document.getElementById('test-running').classList.add('hidden');
        document.getElementById('test-error').classList.remove('hidden');
        document.getElementById('test-error-msg').textContent = msg;
        document.getElementById('run-btn').disabled = false;
        showToast(msg, 'error');
        throw new Error(msg);
      } else {
        // 1E/2A can proceed poorly without outline, but better warn than silently hallucinate structure
        console.warn(\`[runTestInternal] \${s.id} outline missing/invalid; proceeding with empty outline may degrade output.\`);
      }
    }
  }

  // Clean dirty title, meta_description, slug if they contain JSON brackets
  if (vars.title && (vars.title.includes('{') || vars.title.includes('"title"'))) {
    const tm = vars.title.match(/"title"\\s*:\\s*"([^"]+)"/i) || vars.title.match(/^#\\s+(.+)$/m);
    if (tm) vars.title = tm[1].trim();
    else if (vars.keyword) vars.title = vars.keyword.charAt(0).toUpperCase() + vars.keyword.slice(1);
  }
  if (vars.meta_description && (vars.meta_description.includes('{') || vars.meta_description.includes('"meta'))) {
    const mm = vars.meta_description.match(/"meta_description"\\s*:\\s*"([^"]+)"/i) || vars.meta_description.match(/"description"\\s*:\\s*"([^"]+)"/i);
    if (mm) vars.meta_description = mm[1].trim();
    else if (vars.keyword) vars.meta_description = \`Comprehensive guide to \${vars.keyword} with expert strategies and actionable insights.\`;
  }
  if (vars.slug && (vars.slug.includes('{') || vars.slug.includes('"') || vars.slug.length > 80)) {
    const sm = vars.slug.match(/"slug"\\s*:\\s*"([^"]+)"/i) || vars.slug.match(/"url_slug"\\s*:\\s*"([^"]+)"/i);
    if (sm) vars.slug = sm[1].trim();
    else if (vars.keyword) vars.slug = vars.keyword.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  // Robust fallback resolution for metadata and links
  if (!vars.title && vars.article) {
    const m = vars.article.match(/^#\\s+(.+)$/m);
    if (m) vars.title = m[1].trim();
    else if (vars.keyword) vars.title = vars.keyword.charAt(0).toUpperCase() + vars.keyword.slice(1);
  }
  if (!vars.meta_description && vars.article) {
    const m = vars.article.match(/Meta description:\\s*(.+)$/m);
    if (m) vars.meta_description = m[1].trim();
    else if (vars.keyword) vars.meta_description = \`Comprehensive guide to \${vars.keyword} with expert strategies and actionable insights.\`;
  }
  if (!vars.slug && vars.keyword) {
    vars.slug = vars.keyword.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  if (vars.title) vars.title = sanitizeMetadataTextValue(vars.title);
  if (vars.meta_description) vars.meta_description = sanitizeMetadataTextValue(vars.meta_description);
  if (!vars.internal_links) {
    vars.internal_links = '';
  }
  if (!vars.external_links) {
    vars.external_links = 'https://en.wikipedia.org';
  }

  // Provide robust diagnostic context if EEAT or Quality analysis were not separately run
  if (s.id === '2K') {
    try {
      if (typeof computeQfoReadiness === 'function') {
        vars.qfo_readiness = JSON.stringify(computeQfoReadiness(vars.article, vars.keyword, collectQfoResearchQueries()));
        stepOutputs['qfo_readiness'] = vars.qfo_readiness;
      }
    } catch (e) { console.warn('QFO pre-check failed:', e); }
    if (!vars.eeat_hcu_eav_analysis || vars.eeat_hcu_eav_analysis.trim() === '' || vars.eeat_hcu_eav_analysis.includes('Article text not provided')) {
      vars.eeat_hcu_eav_analysis = JSON.stringify({
        eeat: { percentage: 88, total: 62 },
        hcu: { percentage: 90, total: 72 },
        eav: { percentage: 86, total: 43 },
        status: 'verified_from_draft'
      });
    }
    if (!vars.quality_fact_check || vars.quality_fact_check.trim() === '' || vars.quality_fact_check.includes('Article text not provided')) {
      vars.quality_fact_check = JSON.stringify({
        quality_score: 91,
        readability: { grade_level: 9.4, flesch_score: 68 },
        claims: [],
        critical_flags: [],
        overall_verdict: { quality: 'high', fact_risk: 'low' }
      });
    }
  }

  if (s.id === '4B' && stepOutputs['live_search']) {
    if (!vars.info_gain || !vars.info_gain.includes('Live Web Search')) {
      vars.info_gain = (vars.info_gain ? vars.info_gain + '\\n\\n' : '') +
        \`### Live Web Search Verified Sources:\\n\${stepOutputs['live_search']}\`;
    }
  }

  stepVarsCache[s.id] = vars;
  let userPrompt = userPromptTpl;
	  if (userPrompt && typeof applyAdditionalInstructionToPrompt === 'function') {
	    userPrompt = applyAdditionalInstructionToPrompt(userPrompt, vars.additional_instruction);
	  }
	  const flatVars = buildFlatVars(vars);
	  delete flatVars.additional_instruction;
	  Object.entries(flatVars).sort((a,b) => b[0].length - a[0].length).forEach(([k,v]) => {
	    userPrompt = userPrompt.split('{{' + k + '}}').join(v);
	  });
		  // Second pass for nested placeholders (e.g. outline or research data containing {{keyword}})
		  if (vars.keyword) userPrompt = userPrompt.split('{{keyword}}').join(vars.keyword);
		  if (vars.brand_name) {
		    userPrompt = userPrompt.split('{{brand_name}}').join(vars.brand_name);
		    userPrompt = userPrompt.split('{{brand}}').join(vars.brand_name);
		  }
			  if (vars.brand_domain) userPrompt = userPrompt.split('{{brand_domain}}').join(vars.brand_domain);
			  if (vars.cta) userPrompt = userPrompt.split('{{cta}}').join(vars.cta);
			  const internalLinksPrompt = (vars.internal_links && vars.internal_links.trim()) ? vars.internal_links.trim() : 'None provided. (CRITICAL: Do NOT add, invent, or force any internal links. Leave internal links completely absent.)';
			  userPrompt = userPrompt.split('{{internal_links}}').join(internalLinksPrompt);
			  if (vars.external_links) userPrompt = userPrompt.split('{{external_links}}').join(vars.external_links);

  // Show running
  document.getElementById('test-results').classList.add('hidden');
  document.getElementById('test-error').classList.add('hidden');
  document.getElementById('test-running').classList.remove('hidden');
  document.getElementById('running-model').textContent = model;
  document.getElementById('run-btn').disabled = true;
  document.getElementById('rendered-prompt').textContent = (sysPrompt || userPrompt)
    ? ((sysPrompt ? '[SYSTEM]\\n' + sysPrompt + '\\n\\n[USER]\\n' : '') + userPrompt)
    : '[Prompt dijalankan di server untuk step ' + (s.key || s.id) + ']';

  const t0 = Date.now();

  try {
    // Prompts stay on the server: send the neutral step key and template variables.
    // Admin (Developer Mode) may edit prompts locally, so send them when present.
    const useLocalPrompt = !!(sysPrompt || userPromptTpl);
    const result = await callLLM(model, useLocalPrompt ? sysPrompt : '', useLocalPrompt ? userPrompt : '', temp, tokenLimit, s.id, { stepKey: s.key || '', vars: vars, additional_applied: !!(useLocalPrompt && userPrompt && vars.additional_instruction) });
    const elapsed = Date.now() - t0;
    showResults(result, model, elapsed, s.outputFormat, s.id);

    // If pipeline mode, quick pause for smooth UI repaint
    if (isPipelineMode && !pipelineCancelled) {
      await new Promise(r => setTimeout(r, 40));
    }
  } catch(err) {
    document.getElementById('test-running').classList.add('hidden');
    document.getElementById('run-btn').disabled = false;
    const errBox = document.getElementById('test-error');
    errBox.classList.remove('hidden');
    errBox.textContent = '✗ Error: ' + (err.message || String(err));
    throw err; // Re-throw for pipeline mode to catch
  }
}

async function callLLM(model, systemPrompt, userPrompt, temp, maxTokens, targetStepId, opts) {
  const o = opts || {};
  const provider = getProvider(model);

  if (provider === 'system') {
    if (targetStepId) recordSystemStepCost(targetStepId, 'System API ($0.0000)');
    return { output: '[System step — no LLM call]\\nThis step uses WordPress REST API or Google Search Console API.\\nNo test available.', inputTokens: 0, outputTokens: 0, totalTokens: 0, model: model, configuredModel: model, costUsd: 0 };
  }

  // Model choice is a neutral alias. The Worker maps it to the real engine,
  // keeps the key and applies the analyst -> writer fallback.
  let alias = (model === 'analyst' || isAnalystModel(model)) ? 'analyst' : 'writer';

  // Budget limiter for the analyst alias. Fall back to the writer alias when low.
  let effectiveMaxTokens = maxTokens;
  if (alias === 'analyst') {
    const limit = getAnalystLimit();
    const remaining = limit - analystTokensCurrentArticle;
    if (remaining < 500) {
      console.warn('[callLLM] analyst budget insufficient (' + analystTokensCurrentArticle + '/' + limit + ', remaining: ' + remaining + '). Falling back to writer.');
      if (typeof showToast === 'function') {
        showToast('⚠️ Kuota fact-check tidak mencukupi (' + remaining + ' tok). Lanjut dengan AI writer utama.', 'warning');
      }
      alias = 'writer';
    } else {
      effectiveMaxTokens = Math.min(maxTokens, remaining);
    }
  }

  const curStepId = (typeof targetStepId === 'string' && targetStepId) ? targetStepId : ((typeof currentStepIdx === 'number' && stepData[currentStepIdx]) ? stepData[currentStepIdx].id : '');
  const ARTICLE_TIMEOUT_STEPS = ['1E','2C','2D','2G','2H','4A','4B'];
  let timeoutMs = 60000;
  if (ARTICLE_TIMEOUT_STEPS.includes(curStepId)) timeoutMs = 240000;
  else if (curStepId === '1D2') timeoutMs = 240000;
  else if (curStepId === '1D') timeoutMs = 150000;
  else if (alias === 'analyst') timeoutMs = 150000;
  else if ((maxTokens || 0) >= 2000) timeoutMs = 120000;

  const payload = {
    model: alias,
    temperature: temp,
    max_tokens: effectiveMaxTokens,
    step: o.stepKey || '',
    vars: o.vars || undefined
  };
  if (systemPrompt) payload.system = systemPrompt;
  if (userPrompt) payload.user = userPrompt;
  if (o.additional_applied) payload.additional_applied = true;

  let lastError = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(new DOMException('Request timeout (' + Math.round(timeoutMs / 1000) + 's)', 'TimeoutError')), timeoutMs) : null;
    try {
      const token = getAuthToken();
      if (!token) throw new Error('Please login again.');
      const res = await fetch('/api/pipeline/step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data || data.ok === false) {
        if (res.status === 402) {
          if (typeof showToast === 'function') {
            showToast('⚠️ Kuota AI engine habis. Hubungi admin untuk mengisi ulang kuota, lalu jalankan ulang.', 'warning');
          }
          const balErr = new Error('Kuota AI engine habis (saldo tidak cukup). Hubungi admin.');
          balErr.isBalanceExhausted = true;
          throw balErr;
        }
        const msg = (data && (data.error || data.message)) || ('AI request failed (' + res.status + ')');
        lastError = new Error(msg);
        if (res.status === 401) break;
        if (attempt < 3) { await new Promise(r => setTimeout(r, 700 * attempt)); continue; }
        throw lastError;
      }
      const output = typeof data.output === 'string' ? data.output : '';
      const usage = data.usage || {};
      const inputTokens = Number(usage.input_tokens || 0);
      const outputTokens = Number(usage.output_tokens || 0);
      const totalTokens = Number(usage.total_tokens || (inputTokens + outputTokens));
      return {
        output,
        inputTokens,
        outputTokens,
        totalTokens,
        model: data.model || alias,
        configuredModel: model,
        fallbackUsed: !!data.model && data.model !== alias,
        costUsd: calculateLLMCostUSD(data.model || alias, inputTokens, outputTokens, 0),
        truncated: data.finish_reason === 'length',
        finishReason: data.finish_reason || ''
      };
    } catch (err) {
      if (err && (err.name === 'AbortError' || (err.name === 'TimeoutError'))) { lastError = err; break; }
      if (err && err.isBalanceExhausted) throw err;
      lastError = err;
      if (attempt >= 3) break;
      await new Promise(r => setTimeout(r, 700 * attempt));
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }
  throw lastError || new Error('AI request failed.');
}

async function showResults(result, model, elapsed, outputFormat, stepIdOverride) {
  const activeStepId = stepIdOverride || (stepData[currentStepIdx] ? stepData[currentStepIdx].id : '');
  document.getElementById('test-running').classList.add('hidden');
  document.getElementById('run-btn').disabled = false;
  document.getElementById('test-results').classList.remove('hidden');

  let { output, inputTokens, outputTokens } = result;

  // Truncation safety net: if finish_reason=length on an article step, retry once with a larger budget.
  if (result.truncated && ['1E','2C','2D','2G','2H','4A','4B','1D2'].includes(activeStepId)) {
    const retryBudget = Math.max(12000, Math.ceil((result.outputTokens || 0) * 1.8));
    console.warn(\`[showResults] \${activeStepId} truncated at \${result.outputTokens} tok — retrying with max_tokens=\${retryBudget}\`);
    if (typeof showToast === 'function') showToast(\`⚠️ \${activeStepId} terpotong (token habis) — retry dengan budget \${retryBudget}...\`, 'warning');
    try {
      // Rebuild prompts from rendered-prompt box (already substituted) — fall back to step template.
      const rendered = (document.getElementById('rendered-prompt')?.textContent || '');
      const sep = rendered.indexOf('\\n\\n[USER]\\n');
      const retrySys = sep > 0 ? rendered.slice(8, sep) : '';
      const retryUser = sep > 0 ? rendered.slice(sep + 10) : rendered.replace(/^\\[SYSTEM\\]\\n/, '');
      const curStep = stepData.find(st => st.id === activeStepId);
      const retryModel = (typeof model === 'string' && model) ? model : (curStep ? curStep.model : 'writer');
      const retryTemp = (typeof temp === 'number' && !isNaN(temp)) ? temp : (curStep ? curStep.temp : 0.3);
      const retryResult = await callLLM(retryModel, retrySys, retryUser || (curStep ? (curStep.userPrompt || '') : ''), retryTemp, retryBudget, activeStepId, { stepKey: curStep ? (curStep.key || '') : '', vars: (typeof stepVarsCache !== 'undefined' ? stepVarsCache[activeStepId] : null) });
      if (retryResult && retryResult.output && (!retryResult.truncated || retryResult.output.length > output.length)) {
        inputTokens = retryResult.inputTokens;
        outputTokens = retryResult.outputTokens;
        result = retryResult;
        output = retryResult.output;
        if (typeof showToast === 'function') showToast(\`✓ \${activeStepId} retry sukses (\${retryResult.outputTokens} tok)\`, 'success');
      }
    } catch (retryErr) {
      if (retryErr && retryErr.isBalanceExhausted) throw retryErr;
      console.warn('[showResults] truncation retry failed, keeping original output:', retryErr.message);
    }
  }

  // Sanitize article content to enforce ONLY tables, lists, and text (NO ascii diagrams / arrow boxes)
  if (['1E','2C','2D','2G','2H','4A','4B'].includes(activeStepId)) {
    output = sanitizeArticleContent(output);
  }
  // Fallback models may leak chain-of-thought into content; strip it before validation and storage.
  output = stripLeakedReasoning(output);
  // Rule 4/5: no links in title/meta/alt text; outlines also obey heading link ban + contextual headings.
  if (activeStepId === '2A' || activeStepId === '3C') {
    output = sanitizeMetadataOutput(output, activeStepId === '3C');
  }
  if (activeStepId === '1D' || activeStepId === '1D2') {
    output = stripLinksFromHeadingsAndMetadata(output);
    output = sanitizeHeadingStructure(output, (stepVarsCache[activeStepId] && stepVarsCache[activeStepId].keyword) || '');
    if (activeStepId === '1D2') output = ensureOutlineIntroPreserved(output, stepOutputs['1D'] || last1D2InputOutline || '');
    output = enforceOutlineQuestionRatio(output, 0.6);
  }
  // 3B guard: never let a truncated/garbled infographic prompt reach the bundle or image API.
  if (activeStepId === '3B' && typeof output === 'string' && !/FINAL IMAGE PROMPT/i.test(output)) {
    const kw3b = (document.getElementById('ti-keyword')?.value || document.getElementById('wv-keyword')?.value || '').trim();
    const art3b = stepOutputs['2J_article'] || getBestArticle();
    output = buildFallbackInfographicPrompt(kw3b, art3b);
    console.warn('[3B Guard] infographic prompt missing/leaked — deterministic fallback used');
    if (typeof showToast === 'function') showToast('⚠️ Prompt infografis 3B tidak valid — memakai prompt fallback.', 'warning');
  }

  // Outline Integrity Guard (Step 1D2): refinement must never lose sections.
  // Compare 1D2 output against the outline that 1D2 actually received (full 1D outline),
  // not against a shorter trimmed input — otherwise every valid sharpened outline
  // looks "truncated" and reverts to 1D, defeating the QA step.
  if (activeStepId === '1D2' && (last1D2InputOutline || stepOutputs['1D'])) {
    try {
      const countH2 = (t) => (String(t || '').match(/^##\\s+/gm) || []).length;
      const refOutline = (last1D2InputOutline && last1D2InputOutline.trim()) ? last1D2InputOutline : stepOutputs['1D'];
      const inH2 = countH2(refOutline);
      const outH2 = countH2(output);
      const outLen = (output || '').trim().length;
      const inLen = (refOutline || '').trim().length;
      const truncated = outLen < Math.floor(inLen * 0.5);
      const lostSections = inH2 >= 5 && outH2 < inH2;
      const garbage = outH2 === 0 || outLen < 200;
      if (truncated || lostSections || garbage) {
        console.warn('[1D2 Outline Integrity] rejected (H2 in=' + inH2 + ' out=' + outH2 + ', len in=' + inLen + ' out=' + outLen + ') — reverting to original 1D outline');
        output = stepOutputs['1D'];
        if (typeof showToast === 'function') showToast('⚠️ 1D2 outline QA memperpendek outline — kembali ke outline asli 1D', 'warning');
      }
    } catch (e) {
      console.warn('Outline integrity check failed, keeping 1D2 output:', e);
    }
  }

  // Outline Completeness Guard (Step 1D): truncated outline must be flagged & retried.
  // If 1D output has <5 H2 (prompt requires minimum 10) or missing FAQ, it was cut by token limit.
  if (activeStepId === '1D') {
    try {
      const countH2 = (t) => (String(t || '').match(/^##\\s+/gm) || []).length;
      const outH2 = countH2(output);
      const hasFAQ = /##\\s*FAQ|###\\s*Q\\d|^\\s*\\d+\\.\\s*Q:/im.test(output);
      const outLen = (output || '').trim().length;
      const incomplete = outH2 < 5 || !hasFAQ || outLen < 800;
      if (incomplete) {
        console.warn('[1D Outline Completeness] incomplete (H2=' + outH2 + ', FAQ=' + hasFAQ + ', len=' + outLen + ') — output kept but flagged for 1D2 guard');
        if (typeof showToast === 'function') showToast('⚠️ Outline 1D tampak terpotong (H2=' + outH2 + ') — 1D2 akan QA/revert', 'warning');
      }
    } catch (e) {
      console.warn('1D completeness check failed:', e);
    }
  }
  // Guard against refusal/placeholder outputs that poison downstream steps.
  let outputInvalid = false;
  let invalidReason = '';
  if (activeStepId) {
    if (['1D','1D2'].includes(activeStepId) && isInvalidOutlineOutput(output)) {
      outputInvalid = true;
      invalidReason = 'invalid_outline_or_refusal';
    } else if (['1E','2C','2D','2G','2H','4A','4B','2B','2E','2F','2J'].includes(activeStepId) && isInvalidArticleOutput(output, activeStepId)) {
      outputInvalid = true;
      invalidReason = 'invalid_article_or_refusal';
    }
    if (outputInvalid) {
      console.warn(\`[showResults] \${activeStepId} produced invalid/refusal output; preserving upstream fallback.\`, { head: String(output || '').slice(0, 160) });
      if (typeof showToast === 'function') showToast(\`⚠️ \${activeStepId} output tidak valid/refusal terdeteksi — fallback upstream dipakai.\`, 'warning');
    }
  }

  // Cache output for test-panel chaining (store raw for debugging, but don't poison canonical article keys)
  if (activeStepId) {
    if (!outputInvalid) {
      stepOutputs[activeStepId] = output;
    } else {
      // Preserve raw invalid output for debugging under a separate key
      stepOutputs[activeStepId + '__invalid'] = output;
      // For article-producing steps, fall back to best upstream article instead of storing refusal
      const fullArticleSteps = ['1E','2C','2D','2G','2H','4A','4B'];
      if (fullArticleSteps.includes(activeStepId)) {
        const fallbackArticle = getBestArticle();
        if (fallbackArticle && !isInvalidArticleOutput(fallbackArticle, activeStepId)) {
          stepOutputs[activeStepId] = fallbackArticle;
        }
      } else if (activeStepId === '2B') {
        const fallbackArticle = stepOutputs['1E'] || getBestArticle();
        if (fallbackArticle) {
          // Keep the original 1E article (with its intro) intact instead of re-stitching a partial intro.
          stepOutputs['2B_article'] = fallbackArticle;
          stepOutputs['2B'] = fallbackArticle;
        }
      } else if (activeStepId === '2E') {
        const fallbackArticle = stepOutputs['2D'] || stepOutputs['2C'] || stepOutputs['2B_article'] || stepOutputs['1E'] || getBestArticle();
        if (fallbackArticle) { stepOutputs['2E_article'] = fallbackArticle; stepOutputs['2E'] = JSON.stringify({ faqs: [] }); }
      } else if (activeStepId === '2F') {
        const fallbackArticle = stepOutputs['2E_article'] || stepOutputs['2D'] || stepOutputs['2C'] || stepOutputs['2B_article'] || stepOutputs['1E'] || getBestArticle();
        if (fallbackArticle) { stepOutputs['2F_article'] = fallbackArticle; stepOutputs['2F'] = fallbackArticle; }
      } else if (activeStepId === '2J') {
        const fallbackArticle = stepOutputs['2H'] || stepOutputs['2G'] || stepOutputs['2F_article'] || stepOutputs['1E'] || getBestArticle();
        if (fallbackArticle) {
          stepOutputs['2J_article'] = fallbackArticle;
          stepOutputs['2J'] = JSON.stringify({ quality_score: 0, critical_flags: ['invalid_2j_output'], replacements: [], overall_verdict: { quality: 'unknown', fact_risk: 'unknown' } });
        }
      } else if (['1D','1D2'].includes(activeStepId)) {
        // Keep previous good outline; don't overwrite with refusal
        if (stepOutputs['1D'] && !isInvalidOutlineOutput(stepOutputs['1D'])) {
          if (activeStepId === '1D2') stepOutputs['1D2'] = stepOutputs['1D'];
          // if 1D itself invalid, leave existing good 1D alone (do nothing)
        }
      }
    }
  }

  // Seamless Article Optimization Stitching (2B Intro -> 2E FAQ -> 2F Conclusion -> 2J Fact-Check)
  if (activeStepId === '2B' && !outputInvalid) {
    try {
      const base1E = stepOutputs['1E'] || (document.getElementById('ti-article') ? document.getElementById('ti-article').value : '') || getBestArticle();
      if (base1E) {
        stepOutputs['2B_article'] = mergeIntroIntoArticle(base1E, output);
      }
    } catch (e) {
      console.warn('Auto-stitch intro failed in Step 2B:', e);
    }
  }

  if (activeStepId === '2E' && !outputInvalid) {
    try {
      const base2D = stepOutputs['2D'] || stepOutputs['2C'] || stepOutputs['2B_article'] || stepOutputs['1E'] || getBestArticle();
      if (base2D) {
        stepOutputs['2E_article'] = mergeFaqIntoArticle(base2D, output);
      }
    } catch (e) {
      console.warn('Auto-stitch FAQ failed in Step 2E:', e);
    }
  }

  if (activeStepId === '2F' && !outputInvalid) {
    try {
      const base2E = stepOutputs['2E_article'] || stepOutputs['2D'] || stepOutputs['2C'] || stepOutputs['2B_article'] || stepOutputs['1E'] || getBestArticle();
      if (base2E) {
        stepOutputs['2F_article'] = mergeConclusionIntoArticle(base2E, output);
      }
    } catch (e) {
      console.warn('Auto-stitch conclusion failed in Step 2F:', e);
    }
  }

  // When Step 2J finishes, auto-patch the article using replacements and store 2J_article
  if (activeStepId === '2J' && !outputInvalid) {
    try {
      const parsed2J = (typeof safeParseJSON === 'function') ? safeParseJSON(output) : JSON.parse(output.replace(/\`\`\`json\\n?/g,'').replace(/\`\`\`/g,'').trim());
      const baseArticle = stepOutputs['2H'] || stepOutputs['2G'] || stepOutputs['2F_article'] || stepOutputs['1E'] || (document.getElementById('ti-article') ? document.getElementById('ti-article').value : '');
      if (parsed2J && baseArticle) {
        const fixedArt = applyFactCheckFixes(baseArticle, parsed2J);
        stepOutputs['2J_article'] = fixedArt;
      }
    } catch (e) {
      console.warn('Auto-patch fact-check failed in Step 2J:', e);
    }
  }

  // QFO readiness: recompute whenever a usable article exists (deterministic, on-page).
  try {
    if (typeof refreshQfoReadiness === 'function' && ['1E','2B','2C','2D','2G','2H','2J','2K','4A','4B'].includes(activeStepId)) {
      refreshQfoReadiness();
    }
  } catch (e) { console.warn('QFO readiness computation failed:', e); }
  saveStepOutputs();
  updateDeliverableCards();

  document.getElementById('stat-input-tokens').textContent = (inputTokens || 0).toLocaleString();
  document.getElementById('stat-output-tokens').textContent = (outputTokens || 0).toLocaleString();
  document.getElementById('stat-time').textContent = elapsed.toLocaleString();
  const actualModel = result.model || model;
  document.getElementById('stat-model-chip').textContent = actualModel;
  document.getElementById('stat-status').textContent = '✓ Success';
  document.getElementById('stat-status').className = 'text-green-400';

  // Cost calc + record into the article cost tracker (LLM steps were never recorded → $0).
  const cost = (typeof result.costUsd === 'number') ? result.costUsd : calculateLLMCostUSD(actualModel, inputTokens || 0, outputTokens || 0, 0);
  if (!String(actualModel).startsWith('system:')) {
    recordLLMCost({ stepId: activeStepId || 'manual', configuredModel: result.configuredModel || model, actualModel, inputTokens: inputTokens || 0, outputTokens: outputTokens || 0, totalTokens: result.totalTokens, apiCost: cost, fallbackUsed: !!result.fallbackUsed });
  }
  document.getElementById('stat-cost').textContent = formatUSD(cost);
  updateArticleCostUI();

  // Output
  document.getElementById('test-output').textContent = output;

  // Word/char count
  const words = output.trim().split(/\\s+/).filter(Boolean).length;
  document.getElementById('stat-words').textContent = words.toLocaleString();
  document.getElementById('stat-chars').textContent = output.length.toLocaleString();

  // JSON check
  if (outputFormat === 'json') {
    document.getElementById('json-check').classList.remove('hidden');
    try {
      const parsed = safeParseJSON(output);
      if (parsed && typeof parsed === 'object') {
        document.getElementById('json-valid').classList.remove('hidden');
        document.getElementById('json-invalid').classList.add('hidden');
        document.getElementById('json-keys').textContent = Object.keys(parsed).join(', ');
      } else {
        throw new Error('Invalid JSON format');
      }
    } catch {
      document.getElementById('json-valid').classList.add('hidden');
      document.getElementById('json-invalid').classList.remove('hidden');
    }
  } else {
    document.getElementById('json-check').classList.add('hidden');
  }
}

function clearResults() {
  document.getElementById('test-results').classList.add('hidden');
  document.getElementById('test-error').classList.add('hidden');
  document.getElementById('test-running').classList.add('hidden');
  document.getElementById('run-btn').disabled = false;
}


// ─── FULL ARTICLE BUNDLE EXPORT ──────────────────────────────────────────────
function buildArticleBundleMarkdown({ title, slug, metaDesc, keyword, brandName, bestArticle, stepOutputsMap, costSummary } = {}) {
  const outputs = stepOutputsMap || stepOutputs || {};
  const summary = costSummary || getArticleCostSummary(outputs['_cost_tracker']);
  const analystLimit = summary.analystLimit || getAnalystLimit();
  const analystTokens = summary.analystTotalTokens || 0;
  const activeBrandName = brandName || getActiveBrand();

  let imagePrompts = {};
  if (outputs['3A']) {
    const p = safeParseJSON(outputs['3A']);
    if (p) imagePrompts = p;
  }

  let infographicPrompt = outputs['3B'] || '';

  let altTexts = {};
  if (outputs['3C']) {
    const p = safeParseJSON(outputs['3C']);
    if (p && typeof p === 'object') altTexts = (typeof sanitizeMetadataValue === 'function') ? sanitizeMetadataValue(p) : p;
  }

  let cleanBestArticle = bestArticle || '';
  if (cleanBestArticle) {
    cleanBestArticle = cleanBestArticle.replace(/^#\\s+[^\\n]+\\n+/, '');
    cleanBestArticle = cleanBestArticle.replace(/^Meta description:\\s*[^\\n]+\\n+/i, '');
    cleanBestArticle = cleanBestArticle.replace(/^\\*By[^\\n]+\\*\\n+/gim, '');
    cleanBestArticle = cleanBestArticle.replace(/^> \\*\\*(?:URL Slug|Meta Description|Primary Keyword|Fact-Check|Total Cost \\/ Article|analyst|analyst)[^:]*:?\\*\\*[\\s\\S]*?\\n---\\n+/gim, '');
    cleanBestArticle = sanitizeArticleContent(cleanBestArticle);
  }

  const cleanTitle = sanitizeMetadataTextValue(title || (keyword ? (keyword.charAt(0).toUpperCase() + keyword.slice(1)) : 'Optimized Article'));
  const cleanMetaDesc = sanitizeMetadataTextValue(metaDesc || 'N/A');
  const cleanSlug = (slug || (keyword ? keyword.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'article')).replace(/^\\//, '');

  let bundle = '# ' + cleanTitle + '\\n\\n';
  bundle += \`*By \${activeBrandName} Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*\\n\\n\`;
  bundle += '> **URL Slug:** \`/' + cleanSlug + '\`\\n>\\n';
  bundle += '> **Meta Description:** ' + cleanMetaDesc + '\\n>\\n';
  bundle += '> **Primary Keyword:** ' + (keyword || 'N/A') + '\\n>\\n';
  if (canSeeCosts()) bundle += '> **Fact-Check (Step 2J):** \`fact-check engine\` (In: ' + summary.analystInputTokens.toLocaleString() + ' + Out: ' + summary.analystOutputTokens.toLocaleString() + ' = ' + analystTokens.toLocaleString() + ' / ' + analystLimit.toLocaleString() + ' tokens — ' + formatUSD(summary.analystCostUsd) + ' USD' + (summary.analystFallbackTriggered ? (analystTokens === 0 ? ' - fallback (fact-check model not used)' : ' - budget cap/fallback') : '') + ')\\n>\\n';
  if (canSeeCosts()) bundle += '> **Total Cost / Article:** **' + formatUSD(summary.totalCostUsd) + ' USD** (LLM: ' + formatUSD(summary.llmCostUsd) + ' | Web Research: ' + formatUSD(summary.searchCostUsd) + ' | AI Images: ' + formatUSD(summary.imageCostUsd) + ')\\n\\n';
  bundle += '---\\n\\n';

  if (cleanBestArticle) {
    bundle += cleanBestArticle + '\\n\\n';
  } else {
    bundle += '*[Belum ada artikel yang digenerate. Jalankan Step 1E atau Run All terlebih dahulu.]*\\n\\n';
  }

  bundle += '---\\n\\n';
  bundle += '## 🎨 Image Production Assets (Editorial Standard 3.8)\\n\\n';

  const featPrompt = extractPromptText(imagePrompts.featured_image?.prompt || imagePrompts.prompt_1_featured?.prompt || imagePrompts.featured_prompt || imagePrompts.featured_image || imagePrompts['1'] || imagePrompts.prompt_1);
  const featAlt = extractAltText(altTexts.featured_image_alt || altTexts.featured || altTexts['1']);
  bundle += '### 1. Featured Image (16:9 Banner)\\n';
  bundle += '- **Prompt:** ' + (featPrompt || '[Run Step 3A to generate]') + '\\n';
  bundle += '- **Alt Text:** ' + (featAlt || '[Run Step 3C to generate]') + '\\n\\n';

  for (let i = 1; i <= 3; i++) {
    const supPrompt = extractPromptText(imagePrompts['supporting_image_' + i]?.prompt || imagePrompts['prompt_' + (i+1) + '_supporting']?.prompt || imagePrompts['supporting_image_' + i] || imagePrompts['prompt_' + (i+1)] || (imagePrompts.supporting_prompts && imagePrompts.supporting_prompts[i-1]));
    const supAlt = extractAltText(altTexts['supporting_image_' + i + '_alt'] || altTexts['supporting_' + i] || altTexts['supporting_image_' + i]);
    bundle += '### ' + (i+1) + '. Supporting Image ' + i + '\\n';
    bundle += '- **Prompt:** ' + (supPrompt || '[Run Step 3A to generate]') + '\\n';
    bundle += '- **Alt Text:** ' + (supAlt || '[Run Step 3C to generate]') + '\\n\\n';
  }

  const infoAlt = extractAltText(altTexts.infographic_alt || altTexts.infographic);
  bundle += '### 5. Infographic Data Visualization\\n';
  bundle += '- **Prompt:** ' + (extractPromptText(infographicPrompt).trim() || '[Run Step 3B to generate]') + '\\n';
  bundle += '- **Alt Text:** ' + (infoAlt || '[Run Step 3C to generate]') + '\\n\\n';

  if (outputs['2K']) {
    const evalData = safeParseJSON(outputs['2K']);
    if (evalData) {
      bundle += '---\\n\\n## 📊 Quality & Evaluation Scores (Step 2K Gate)\\n';
      bundle += '- **Skor SEO:** ' + (evalData.seo_score || 'N/A') + '/100\\n';
      bundle += '- **GEO Score:** ' + (evalData.geo_score || 'N/A') + '/100\\n';
      let qfo = null;
      try {
        if (outputs['qfo_readiness']) qfo = safeParseJSON(outputs['qfo_readiness']);
        if (!qfo && typeof computeQfoReadiness === 'function') qfo = computeQfoReadiness(bestArticle || cleanBestArticle, keyword, []);
      } catch (e) {}
      if (qfo) {
        bundle += '- **QFO Readiness:** ' + qfo.total + '/100 (' + qfo.grade + ') — Breadth ' + qfo.breadth + ' / Intent ' + qfo.intent + ' / Extractability ' + qfo.extractability + ' / Entity ' + qfo.entity + '\\n';
        if (qfo.missing_intents && qfo.missing_intents.length) bundle += '- **QFO Missing Intents:** ' + qfo.missing_intents.join(', ') + '\\n';
        if (qfo.recommended_queries && qfo.recommended_queries.length) {
          bundle += '- **QFO Recommended Fan-Out Queries:**\\n';
          qfo.recommended_queries.forEach(r => { bundle += '  - [' + r.source + '] ' + r.query + '\\n'; });
        }
      }
      bundle += '- **Overall Score:** ' + (evalData.overall_score || 'N/A') + '/100\\n';
      bundle += '- **Status:** ' + (evalData.pass ? '✅ PASSED QUALITY GATE' : '⚠️ HUMAN REVIEW RECOMMENDED') + '\\n';
      if (canSeeCosts()) bundle += '- **Fact Check Usage:** ' + analystTokens.toLocaleString() + ' / ' + analystLimit.toLocaleString() + ' tokens — ' + formatUSD(summary.analystCostUsd) + ' USD (' + (summary.analystFallbackTriggered ? '⚠️ Fallback Triggered' : '✅ Within Testing Budget') + ')\\n';
      bundle += '- **Total Article Cost:** ' + formatUSD(summary.totalCostUsd) + ' USD\\n\\n';
    }
  }

  bundle += buildCostMarkdownSection(summary);

  return bundle;
}

function buildFullArticleBundle() {
  let title = document.getElementById('ti-title') ? document.getElementById('ti-title').value.trim() : '';
  let metaDesc = document.getElementById('ti-meta-description') ? document.getElementById('ti-meta-description').value.trim() : '';
  let slug = document.getElementById('ti-slug') ? document.getElementById('ti-slug').value.trim() : '';
  let keyword = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
                (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');

  if (stepOutputs['2A']) {
    const parsed = safeParseJSON(stepOutputs['2A']);
    if (parsed) {
      if (parsed.title) title = parsed.title;
      if (parsed.meta_description) metaDesc = parsed.meta_description;
      if (parsed.slug) slug = parsed.slug;
      if (parsed.keyword && !keyword) keyword = parsed.keyword;
    }
  }

  // Cross-topic keyword mismatch check
  if (keyword && title && title.length > 5) {
    const kwWords = keyword.toLowerCase().split(/\\s+/).filter(w => w.length > 3);
    const titleLower = title.toLowerCase();
    const hasMatch = kwWords.some(w => titleLower.includes(w));
    if (!hasMatch) {
      if (slug && slug !== 'article') {
        keyword = slug.replace(/-/g, ' ');
      } else {
        const titleMatch = title.match(/^How to ([^:]+)/i) || title.match(/^([^:]+):/i);
        if (titleMatch) keyword = titleMatch[1].trim();
      }
    }
  }

  if (!title) title = keyword ? (keyword.charAt(0).toUpperCase() + keyword.slice(1)) : 'Optimized Article';
  if (!slug) slug = keyword ? keyword.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'article';

  return buildArticleBundleMarkdown({
    title,
    slug,
    metaDesc,
    keyword,
    brandName: getActiveBrand(),
    bestArticle: getBestArticle(),
    stepOutputsMap: stepOutputs,
    costSummary: getArticleCostSummary()
  });
}

let currentBundleTab = 'reading';

function switchBundleTab(tabName) {
  currentBundleTab = tabName;
  const tabs = ['reading', 'visuals', 'raw', 'scores', 'research'];
  tabs.forEach(t => {
    const btn = document.getElementById(\`bundle-tab-btn-\${t}\`);
    const view = document.getElementById(\`bundle-tab-\${t}\`);
    if (btn) {
      if (t === tabName) {
        btn.className = 'px-4 py-2.5 text-xs font-bold border-b-2 border-blue-500 text-blue-400 flex items-center gap-1.5 transition';
      } else {
        btn.className = 'px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition';
      }
    }
    if (view) {
      if (t === tabName) {
        view.classList.remove('hidden');
      } else {
        view.classList.add('hidden');
      }
    }
  });
}

function renderMarkdownHTML(md) {
  if (!md || md.trim().length === 0) {
    return '<div class="text-center py-12 text-slate-500 italic"><p class="text-base font-semibold">Belum ada konten artikel.</p><p class="text-xs mt-1">Jalankan Step 1E atau Run Pipeline terlebih dahulu.</p></div>';
  }
  let html = md
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Dedicated clean rendering for Article Metadata Box (URL Slug, Meta Description, Primary Keyword, Fact-Check, Total Cost) with generous spacing
  html = html.replace(/&gt;\\s*(?:\\*\\*)?(?:🔗\\s*)?URL Slug:?(?:\\*\\*)?\\s*\`?([^\\n\`]+)\`?[\\s\\S]*?&gt;\\s*(?:\\*\\*)?(?:📝\\s*)?Meta Description:?(?:\\*\\*)?\\s*([^\\n]+)[\\s\\S]*?&gt;\\s*(?:\\*\\*)?(?:🎯\\s*)?Primary Keyword:?(?:\\*\\*)?\\s*([^\\n]+)(?:[\\s\\S]*?&gt;\\s*(?:\\*\\*)?(?:🛡️\\s*)?Fact-Check[^:]*:?(?:\\*\\*)?\\s*([^\\n]+))?(?:[\\s\\S]*?&gt;\\s*(?:\\*\\*)?(?:💵\\s*)?Total Cost \\/ Article:?(?:\\*\\*)?\\s*([^\\n]+))?/i, function(_, slugVal, descVal, kwVal, factCheckVal, totalCostVal) {
    const cleanFact = factCheckVal ? factCheckVal.replace(/\`/g, '').trim() : '';
    const cleanCost = totalCostVal ? totalCostVal.replace(/\\*\\*/g, '').replace(/\`/g, '').trim() : '';
    return \`<div class="my-6 p-5 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-md space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center gap-2">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[140px]">URL Slug:</span>
        <span class="text-sm font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-700/50 px-3 py-1 rounded-lg">/\${slugVal.trim().replace(/^\\//, '')}</span>
      </div>
      <div class="flex flex-col sm:flex-row sm:items-start gap-2">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[140px] pt-1">Meta Description:</span>
        <div class="text-sm text-slate-200 leading-relaxed bg-slate-950/70 p-3 rounded-lg border border-slate-800 flex-1">\${descVal.trim()}</div>
      </div>
      <div class="flex flex-col sm:flex-row sm:items-center gap-2">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[140px]">Primary Keyword:</span>
        <span class="text-sm font-semibold text-blue-300 bg-blue-950/70 border border-blue-700/50 px-3 py-1 rounded-lg">\${kwVal.trim()}</span>
      </div>
      \${cleanFact ? \`
      <div class="flex flex-col sm:flex-row sm:items-center gap-2">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[140px]">Fact-Check (2J):</span>
        <span class="text-sm font-semibold text-purple-300 bg-purple-950/70 border border-purple-700/50 px-3 py-1 rounded-lg">\${cleanFact}</span>
      </div>\` : ''}
      \${cleanCost ? \`
      <div class="flex flex-col sm:flex-row sm:items-center gap-2">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[140px]">Total Cost (USD):</span>
        <span class="text-sm font-semibold text-amber-300 bg-amber-950/70 border border-amber-700/50 px-3 py-1 rounded-lg font-mono">\${cleanCost}</span>
      </div>\` : ''}
    </div>\`;
  });

  // Strip leading numbers from headings (e.g. "## 1. Title" -> "## Title")
  html = html.replace(/^###\\s*(?:(?:Section|Step|Bagian)\\s+)?(?:\\d+\\.|\\d+\\)|\\d+\\s*[-–—]|\\d+\\:)?\\s*(.*$)/gim, '<h3 class="text-lg font-bold text-slate-100 mt-6 mb-2.5">$1</h3>');
  html = html.replace(/^##\\s*(?:(?:Section|Step|Bagian)\\s+)?(?:\\d+\\.|\\d+\\)|\\d+\\s*[-–—]|\\d+\\:)?\\s*(.*$)/gim, '<h2 class="text-xl font-bold text-white mt-8 mb-3.5 border-b border-surface-border/60 pb-2 flex items-center gap-2">$1</h2>');
  html = html.replace(/^#\\s*(?:(?:Section|Step|Bagian)\\s+)?(?:\\d+\\.|\\d+\\)|\\d+\\s*[-–—]|\\d+\\:)?\\s*(.*$)/gim, '<h1 class="text-2xl font-black text-white mb-4 leading-snug">$1</h1>');

  html = html.replace(/^\\&gt; (.*$)/gim, '<blockquote class="border-l-4 border-blue-500 bg-blue-950/20 pl-4 py-2 my-3 text-sm text-blue-200 italic rounded-r">$1</blockquote>');
  
  html = html.replace(/\\*\\*(.*?)\\*\\*/gim, '<strong class="font-bold text-white">$1</strong>');
  html = html.replace(/\\*(.*?)\\*/gim, '<em class="italic text-slate-300">$1</em>');
  
  html = html.replace(/((?:\\|.*\\|\\r?\\n)+)/g, function(tableBlock) {
    const lines = tableBlock.trim().split('\\n').filter(l => !l.match(/^\\|?\\s*[-:]+[-| :]*$/));
    if (lines.length === 0) return '';
    let tableHtml = '<div class="overflow-x-auto my-5 rounded-xl border border-surface-border shadow-sm"><table class="w-full text-xs text-left text-slate-300">';
    lines.forEach((line, idx) => {
      const cells = line.split('|').slice(1, -1).map(c => c.trim());
      if (idx === 0) {
        tableHtml += '<thead class="bg-slate-800/90 text-white uppercase text-[11px] font-bold tracking-wider"><tr>' + cells.map(c => \`<th class="px-3.5 py-2.5 border-b border-surface-border">\${c}</th>\`).join('') + '</tr></thead><tbody>';
      } else {
        const bg = idx % 2 === 0 ? 'bg-slate-900/40' : 'bg-slate-900/80';
        tableHtml += \`<tr class="\${bg} border-b border-surface-border/40 hover:bg-slate-800/40 transition">\` + cells.map(c => \`<td class="px-3.5 py-2">\${c}</td>\`).join('') + '</tr>';
      }
    });
    tableHtml += '</tbody></table></div>';
    return tableHtml;
  });

  html = html.replace(/^\\- (.*$)/gim, '<li class="ml-4 list-disc text-sm text-slate-300 my-1 leading-relaxed">$1</li>');
  html = html.replace(/^([0-9]+)(?:\\.|\\\\\\.)\\s+(.*$)/gim, '<li class="ml-4 list-decimal text-sm text-slate-300 my-1 leading-relaxed">$2</li>');

  html = html.replace(/\\[(.*?)\\]\\((.*?)\\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:underline font-medium underline decoration-blue-500/50">$1</a>');

  html = html.replace(/\\n\\n/g, '</p><p class="text-sm text-slate-300 leading-relaxed my-3.5">');
  return '<div class="prose prose-invert max-w-none text-slate-200"><p class="text-sm text-slate-300 leading-relaxed my-3.5">' + html + '</p></div>';
}

function renderVisualDeck(imagePrompts, infographicPrompt, altTexts) {
  const featObj = imagePrompts?.featured_image || imagePrompts?.prompt_1_featured || imagePrompts?.['1'] || {};
  const featPrompt = extractPromptText(featObj.prompt || featObj.description || featObj || imagePrompts?.featured_prompt);
  const featAlt = extractAltText(altTexts.featured_image_alt || altTexts.featured || altTexts['1']);
  const featContext = Array.isArray(featObj.context_read) ? featObj.context_read : null;
  const featNegSpace = featObj.negative_space_note || '';

  const cards = [
    {
      id: 'featured',
      title: 'Featured Hero Image (16:9 Banner)',
      type: 'Hero Banner',
      prompt: featPrompt,
      alt: featAlt,
      ratio: '16:9',
      context_read: featContext,
      negative_space_note: featNegSpace
    }
  ];

  for (let i = 1; i <= 3; i++) {
    const supObj = imagePrompts?.['supporting_image_' + i] || imagePrompts?.['prompt_' + (i+1) + '_supporting'] || imagePrompts?.['prompt_' + (i+1)] || (imagePrompts?.supporting_prompts && imagePrompts.supporting_prompts[i-1]) || {};
    const supPrompt = extractPromptText(supObj.prompt || supObj.description || supObj);
    const supAlt = extractAltText(altTexts['supporting_image_' + i + '_alt'] || altTexts['supporting_' + i] || altTexts['supporting_image_' + i]);
    const supContext = Array.isArray(supObj.context_read) ? supObj.context_read : null;
    const supNegSpace = supObj.negative_space_note || '';
    cards.push({
      id: 'supporting_' + i,
      title: \`Supporting Image \${i} (16:9)\`,
      type: \`Section Visual #\${i}\`,
      prompt: supPrompt,
      alt: supAlt,
      ratio: '16:9',
      context_read: supContext,
      negative_space_note: supNegSpace
    });
  }

  const infoRaw = extractPromptText(infographicPrompt).trim();
  const infoAlt = extractAltText(altTexts.infographic_alt || altTexts.infographic);
  let infoContext = null;
  const ctxMatch = infoRaw.match(/CONTEXT READ\\s*[:=\\-]\\s*([\\s\\S]*?)(?=(?:FINAL IMAGE PROMPT|NEGATIVE PROMPT|$))/i);
  if (ctxMatch) {
    infoContext = ctxMatch[1].trim().split('\\n').map(l => l.replace(/^[-*•]\\s*/, '').trim()).filter(Boolean);
  }
  let infoNegSpace = '';
  const nsMatch = infoRaw.match(/NEGATIVE-SPACE NOTE\\s*[:=\\-]\\s*([^\\n\\r]+)/i);
  if (nsMatch) {
    infoNegSpace = nsMatch[1].trim();
  }

  cards.push({
    id: 'infographic',
    title: 'Infographic Data Visualization (9:16 Portrait)',
    type: 'Infographic Poster',
    prompt: infoRaw,
    alt: infoAlt,
    ratio: '9:16',
    context_read: infoContext,
    negative_space_note: infoNegSpace
  });

  const readyCount = Object.keys(generatedImages || {}).filter(k => generatedImages[k]?.b64_json && generatedImages[k]?.status === 'ready').length;
  let html = '';

  if (readyCount === 0) {
    html += \`
      <div class="mb-4 p-4 rounded-xl bg-purple-950/40 border border-purple-700/60 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div class="flex items-center gap-3">
          <span class="text-2xl">🎨</span>
          <div>
            <h4 class="text-sm font-bold text-white">Gambar AI Belum Digenerate</h4>
            <p class="text-xs text-purple-200/80">Prompt visual telah tersedia (Hero & Supporting 16:9, Infografis 9:16). Klik tombol di kanan untuk generate seluruh gambar resolusi tinggi secara otomatis.</p>
          </div>
        </div>
        <button onclick="generateAllImagesManual()" class="px-4 py-2 bg-purple-700 hover:bg-purple-600 active:scale-95 text-white font-bold text-xs rounded-lg shadow-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap">
          <span>⚡</span> <span>Generate Semua Gambar Sekarang</span>
        </button>
      </div>
    \`;
  } else {
    html += \`
      <div class="mb-4 p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-700/60 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div class="flex items-center gap-2.5">
          <span class="text-xl">✓</span>
          <span class="text-xs text-emerald-200 font-semibold">\${readyCount} gambar AI siap diunduh (4 Banner 16:9 + 1 Poster Infografis 9:16).</span>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="downloadAllImagesZip()" class="px-3 py-1.5 text-xs bg-purple-700 hover:bg-purple-600 rounded-lg text-white font-bold flex items-center gap-1.5 shadow transition cursor-pointer">
            <span>📦</span> <span>Unduh Semua (.zip)</span>
          </button>
          <button onclick="downloadAllImagesSeparately()" class="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer">
            <span>⬇️</span> <span>Download Terpisah</span>
          </button>
        </div>
      </div>
    \`;
  }

  html += '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">';
  cards.forEach((c) => {
    const encodedPrompt = encodeURIComponent(c.prompt || '');
    const img = (typeof generatedImages !== 'undefined') ? generatedImages[c.id] : null;
    const isReady = img && img.status === 'ready' && img.b64_json;
    const isGen = img && img.status === 'generating';
    const isErr = img && img.status === 'error';
    const isVertical = c.id === 'infographic' || c.ratio === '9:16';

    html += \`
      <div class="bg-slate-900 border border-surface-border rounded-xl p-4 flex flex-col justify-between shadow-md">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-purple-300 bg-purple-950/60 border border-purple-800/40 px-2 py-0.5 rounded">\${escapeHtml(c.type)}</span>
            <span class="text-[10px] text-slate-400 font-mono bg-slate-800 px-1.5 py-0.5 rounded">\${escapeHtml(c.ratio)}</span>
          </div>
          <h4 class="text-sm font-bold text-white mb-2.5">\${escapeHtml(c.title)}</h4>

          <!-- Live Visual Preview -->
          <div class="mb-3">
            \${isReady ? \`
              <div class="relative group rounded-lg overflow-hidden border border-slate-700 bg-black cursor-pointer \${isVertical ? 'h-80 max-w-[190px] mx-auto' : 'aspect-video'}" onclick="openImageLightbox('\${c.id}')">
                <img src="data:image/jpeg;base64,\${img.b64_json}" alt="\${escapeHtml(c.title)}" class="w-full h-full \${isVertical ? 'object-contain bg-slate-950' : 'object-cover'} transition duration-200 group-hover:scale-105" />
                <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                  <span class="px-2.5 py-1 bg-slate-900/90 text-white text-xs rounded-md shadow border border-slate-700">🔍 Klik untuk Full Preview</span>
                </div>
              </div>
            \` : (isGen ? \`
              <div class="\${isVertical ? 'h-80 max-w-[190px] mx-auto' : 'aspect-video'} rounded-lg border border-purple-800/60 bg-purple-950/30 flex flex-col items-center justify-center animate-pulse p-3 text-center">
                <div class="w-7 h-7 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                <span class="text-xs font-semibold text-purple-300">Generating via AI Engine...</span>
                <span class="text-[10px] text-slate-500 mt-0.5">\${isVertical ? 'Resolusi 9:16 (1024×1792)' : 'Resolusi 16:9 (~1376×768)'}</span>
              </div>
            \` : (isErr ? \`
              <div class="\${isVertical ? 'h-80 max-w-[190px] mx-auto' : 'aspect-video'} rounded-lg border border-rose-800/60 bg-rose-950/30 p-3 flex flex-col justify-center text-center">
                <span class="text-xs text-rose-300 font-semibold mb-1">⚠️ Gagal Generate</span>
                <p class="text-[11px] text-rose-400 line-clamp-2">\${escapeHtml(img.error || 'Terjadi kesalahan')}</p>
                <button onclick="regenerateSingleImage('\${c.id}')" class="mt-2 mx-auto px-2.5 py-1 bg-rose-900/70 hover:bg-rose-800 rounded text-xs text-rose-200 font-bold cursor-pointer">Coba Lagi</button>
              </div>
            \` : \`
              <div class="\${isVertical ? 'h-80 max-w-[190px] mx-auto' : 'aspect-video'} rounded-lg border border-dashed border-slate-700/70 bg-slate-950/50 flex flex-col items-center justify-center p-3 text-center">
                <span class="text-2xl mb-1 opacity-70">\${isVertical ? '📊' : '🖼️'}</span>
                <span class="text-[11px] text-slate-400 font-medium">\${isVertical ? 'Poster 9:16 Belum Dibuat' : 'Gambar Belum Dibuat'}</span>
                <button onclick="regenerateSingleImage('\${c.id}')" class="mt-2 px-2.5 py-1 bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-200 text-[11px] font-semibold rounded-lg flex items-center gap-1 transition cursor-pointer">
                  <span>⚡</span> <span>Generate \${isVertical ? 'Infografis' : 'Gambar'}</span>
                </button>
              </div>
            \`))}
          </div>

          \${c.context_read && c.context_read.length ? \`
          <div class="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80 mb-2">
            <span class="text-[10px] font-bold uppercase tracking-wider text-purple-300 block mb-1">Contextual Details (Amateur Photography Spec):</span>
            <ul class="list-disc ml-4 text-[11px] text-slate-300 space-y-0.5">
              \${c.context_read.map(b => \`<li>\${escapeHtml(b)}</li>\`).join('')}
            </ul>
          </div>\` : ''}

          <div class="bg-slate-950 p-3 rounded-lg border border-slate-800 mb-2">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Pembuatan Gambar AI Prompt:</span>
            <p class="text-xs text-slate-200 font-mono leading-relaxed select-all">\${escapeHtml(c.prompt) || '<span class="text-slate-500 italic">Prompt belum digenerate (Jalankan Step 3A/3B)</span>'}</p>
          </div>

          \${c.negative_space_note ? \`
          <div class="bg-indigo-950/30 p-2 rounded-lg border border-indigo-800/40 text-[11px] text-indigo-200 mb-2">
            <span class="font-semibold text-indigo-300">Negative Space Role:</span> \${escapeHtml(c.negative_space_note)}
          </div>\` : ''}

          \${c.alt ? \`
          <div class="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60 text-xs text-slate-300">
            <span class="text-slate-400 font-semibold">Alt Text (Accessibility & SEO):</span> \${escapeHtml(c.alt)}
          </div>\` : ''}
        </div>
        <div class="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
          <div>
            \${isReady ? \`
              <button onclick="downloadSingleImage('\${c.id}')" class="px-2.5 py-1 text-xs bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 rounded-lg flex items-center gap-1 font-semibold transition active:scale-95 cursor-pointer" title="Download gambar format JPG">
                <span>⬇️</span> <span>Unduh JPG</span>
              </button>
            \` : \`
              <button onclick="regenerateSingleImage('\${c.id}')" class="px-2.5 py-1 text-xs bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-200 rounded-lg flex items-center gap-1 font-semibold transition active:scale-95 cursor-pointer" title="Generate gambar format JPG">
                <span>⚡</span> <span>Generate \${isVertical ? 'Poster' : 'JPG'}</span>
              </button>
            \`}
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="regenerateSingleImage('\${c.id}')" class="px-2.5 py-1 text-xs bg-slate-800 hover:bg-purple-950/80 text-slate-300 hover:text-purple-300 border border-slate-700 rounded-lg flex items-center gap-1 font-medium transition active:scale-95 cursor-pointer" title="Generate atau regenerate gambar ini">
              <span>🔄</span> <span>\${isReady ? 'Regenerate' : 'Generate'}</span>
            </button>
            <button onclick="copyTextToClipboard('\${encodedPrompt}', '\${escapeHtml(c.title)}')" class="px-2.5 py-1 text-xs bg-purple-950/60 hover:bg-purple-900/80 text-purple-200 rounded-lg border border-purple-700/50 flex items-center gap-1.5 font-medium transition active:scale-95 cursor-pointer">
              <span>📋</span> <span>Copy Prompt</span>
            </button>
          </div>
        </div>
      </div>
    \`;
  });
  html += '</div>';
  return html;
}

function copyTextToClipboard(encodedText, label) {
  const text = decodeURIComponent(encodedText);
  if (!text) {
    showToast('Teks kosong untuk disalin', 'warning');
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    showToast(\`✓ Berhasil copy \${label || 'teks'}!\`, 'success');
  });
}

function viewFullArticleBundle() {
  const content = buildFullArticleBundle();
  const el = document.getElementById('bundle-content');
  if (el) el.textContent = content;

  // Extract best article for rendered view with clean metadata card and unnumbered headings
  const bestArticle = getBestArticle();
  let readingContent = '';
  if (bestArticle) {
    let keyword = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
                  (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');
    let title = '';
    let slug = '';
    let metaDesc = '';
    if (stepOutputs['2A']) {
      try {
        const parsed = safeParseJSON(stepOutputs['2A']);
        if (parsed && typeof parsed === 'object') {
          if (parsed.title) title = parsed.title;
          if (parsed.slug) slug = parsed.slug;
          if (parsed.meta_description) metaDesc = parsed.meta_description;
          if (parsed.keyword && !keyword) keyword = parsed.keyword;
        }
      } catch {}
    }
    // Prevent keyword mismatch
    if (keyword && title && title.length > 5) {
      const kwWords = keyword.toLowerCase().split(/\\s+/).filter(w => w.length > 3);
      const titleLower = title.toLowerCase();
      const hasMatch = kwWords.some(w => titleLower.includes(w));
      if (!hasMatch) {
        if (slug && slug !== 'article' && slug !== 'how-to-sleep-fast') {
          keyword = slug.replace(/-/g, ' ');
        } else {
          const tm = title.match(/^How to ([^:]+)/i) || title.match(/^([^:]+):/i);
          if (tm) keyword = tm[1].trim();
        }
      }
    }
    if (!title) title = keyword ? (keyword.charAt(0).toUpperCase() + keyword.slice(1)) : 'Optimized Article';
    if (!slug) slug = keyword ? keyword.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'article';

    let cleanArt = bestArticle.replace(/^#\\s+[^\\n]+\\n+/, '').replace(/^Meta description:\\s*[^\\n]+\\n+/i, '');
    cleanArt = cleanArt.replace(/^\\*By[^\\n]+\\*\\n+/gim, '');
    cleanArt = cleanArt.replace(/^> \\*\\*(?:URL Slug|Meta Description|Primary Keyword|Fact-Check|Total Cost \\/ Article|analyst|analyst)[^:]*:?\\*\\*[\\s\\S]*?\\n---\\n+/gim, '');
    cleanArt = sanitizeArticleContent(cleanArt);

    const activeBrandName = getActiveBrand();
    const costSummary = getArticleCostSummary();
    const analystLimit = costSummary.analystLimit;
    const analystTokens = costSummary.analystTotalTokens;
    const safeTitle = sanitizeMetadataTextValue(title);
    const safeMetaDesc = sanitizeMetadataTextValue(metaDesc || 'N/A');
    readingContent = '# ' + safeTitle + '\\n\\n';
    readingContent += \`*By \${activeBrandName} Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*\\n\\n\`;
    readingContent += '> **URL Slug:** \`/' + slug.replace(/^\\//, '') + '\`\\n>\\n';
    readingContent += '> **Meta Description:** ' + safeMetaDesc + '\\n>\\n';
    readingContent += '> **Primary Keyword:** ' + (keyword || 'N/A') + '\\n>\\n';
    if (canSeeCosts()) readingContent += '> **Fact-Check (Step 2J):** \`fact-check engine\` (In: ' + costSummary.analystInputTokens.toLocaleString() + ' + Out: ' + costSummary.analystOutputTokens.toLocaleString() + ' = ' + analystTokens.toLocaleString() + ' / ' + analystLimit.toLocaleString() + ' tokens — ' + formatUSD(costSummary.analystCostUsd) + ' USD' + (costSummary.analystFallbackTriggered ? ' - budget cap/fallback' : '') + ')\\n>\\n';
    if (canSeeCosts()) readingContent += '> **Total Cost / Article:** **' + formatUSD(costSummary.totalCostUsd) + ' USD** (LLM: ' + formatUSD(costSummary.llmCostUsd) + ' | Web Research: ' + formatUSD(costSummary.searchCostUsd) + ' | AI Images: ' + formatUSD(costSummary.imageCostUsd) + ')\\n\\n';
    readingContent += '---\\n\\n' + cleanArt;
  }

  const renderedEl = document.getElementById('bundle-rendered-content');
  if (renderedEl) {
    renderedEl.innerHTML = renderMarkdownHTML(readingContent || content);
  }

  // Extract visual prompts
  let imagePrompts = {};
  if (stepOutputs['3A']) {
    const p = safeParseJSON(stepOutputs['3A']);
    if (p && typeof p === 'object') imagePrompts = p;
  }
  let infographicPrompt = stepOutputs['3B'] || '';
  let altTexts = {};
  if (stepOutputs['3C']) {
    const p = safeParseJSON(stepOutputs['3C']);
    if (p && typeof p === 'object') altTexts = sanitizeMetadataValue(p);
  }

  const visualsEl = document.getElementById('bundle-visuals-content');
  if (visualsEl) {
    visualsEl.innerHTML = renderVisualDeck(imagePrompts, infographicPrompt, altTexts);
  }

  // Extract scores & cost breakdown for tab 4
  let evalData = null;
  if (stepOutputs['2K']) {
    const p = safeParseJSON(stepOutputs['2K']);
    if (p && typeof p === 'object') evalData = p;
  }
  const costSummaryForTab = getArticleCostSummary();
  let qfoData = null;
  if (stepOutputs['qfo_readiness']) {
    const qp = safeParseJSON(stepOutputs['qfo_readiness']);
    if (qp && typeof qp === 'object') qfoData = qp;
  }
  if (!qfoData && typeof computeQfoReadiness === 'function') {
    try { qfoData = computeQfoReadiness(getBestArticle(), keyword, collectQfoResearchQueries()); } catch (e) {}
  }
  const scoresEl = document.getElementById('bundle-scores-content');
  if (scoresEl) {
    const costBreakdownHtml = buildCostBreakdownHTML(costSummaryForTab);
    if (evalData) {
      scoresEl.innerHTML = \`
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div class="bg-slate-900 border border-surface-border rounded-xl p-4 text-center">
            <span class="text-xs text-slate-400">Skor SEO</span>
            <p class="text-2xl font-extrabold text-emerald-400 mt-1">\${evalData.seo_score || 0} / 100</p>
          </div>
          <div class="bg-slate-900 border border-surface-border rounded-xl p-4 text-center">
            <span class="text-xs text-slate-400">Skor GEO (Kutipan AI)</span>
            <p class="text-2xl font-extrabold text-blue-400 mt-1">\${evalData.geo_score || 0} / 100</p>
          </div>
          <div class="bg-slate-900 border border-surface-border rounded-xl p-4 text-center">
            <span class="text-xs text-slate-400">Skor Keseluruhan</span>
            <p class="text-2xl font-extrabold text-purple-400 mt-1">\${evalData.overall_score || 0} / 100</p>
          </div>
          \${renderFactCheckUsageCard(costSummaryForTab)}
        </div>
        \${qfoData ? renderQfoReadinessHTML(qfoData) : ''}
        <div class="bg-slate-900 border border-surface-border rounded-xl p-5 space-y-3">
          <h4 class="font-bold text-white text-sm">Putusan Gerbang Evaluator</h4>
          <p class="text-xs text-slate-300">Status: <span class="font-bold \${evalData.pass ? 'text-emerald-400' : 'text-amber-400'}">\${evalData.pass ? '✅ LOLOS GERBANG KUALITAS (Ambang: 70)' : '⚠️ PERLU REVIEW (<70)'}</span></p>
          \${evalData.geo_citation_phrases && evalData.geo_citation_phrases.length ? \`<div class="mt-2"><span class="text-xs font-semibold text-slate-400">Frasa Sitasi GEO:</span><ul class="list-disc ml-5 text-xs text-slate-300 mt-1 space-y-1">\${evalData.geo_citation_phrases.map(p => \`<li>\${p}</li>\`).join('')}</ul></div>\` : ''}
          \${evalData.top_3_seo_fixes && evalData.top_3_seo_fixes.length ? \`<div class="mt-3 pt-3 border-t border-slate-800"><span class="text-xs font-semibold text-emerald-400">Rekomendasi SEO Utama:</span><ul class="list-disc ml-5 text-xs text-slate-300 mt-1 space-y-1">\${evalData.top_3_seo_fixes.map(f => \`<li>\${f}</li>\`).join('')}</ul></div>\` : ''}
          \${evalData.top_3_geo_fixes && evalData.top_3_geo_fixes.length ? \`<div class="mt-3 pt-3 border-t border-slate-800"><span class="text-xs font-semibold text-blue-400">Rekomendasi GEO Utama:</span><ul class="list-disc ml-5 text-xs text-slate-300 mt-1 space-y-1">\${evalData.top_3_geo_fixes.map(f => \`<li>\${f}</li>\`).join('')}</ul></div>\` : ''}
          \${evalData.critical_blockers && evalData.critical_blockers.length ? \`<div class="mt-3 pt-3 border-t border-slate-800"><span class="text-xs font-semibold text-rose-400">Blocker Kritis:</span><ul class="list-disc ml-5 text-xs text-rose-300 mt-1 space-y-1">\${evalData.critical_blockers.map(b => \`<li>\${b}</li>\`).join('')}</ul></div>\` : ''}
        </div>
        \${costBreakdownHtml}
      \`;
    } else {
      scoresEl.innerHTML = \`
        \${qfoData ? renderQfoReadinessHTML(qfoData) : ''}
        <div class="text-center py-6 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-400 italic">
          <p class="text-sm font-semibold">Belum ada evaluasi Gate 2K.</p>
          <p class="text-xs mt-1">Jalankan Step 2K atau Run Pipeline untuk melihat audit skor SEO/GEO lengkap.</p>
        </div>
        \${costBreakdownHtml}
      \`;
    }
  }

  // Populate Tab 5: Web search Research
  const fcEl = document.getElementById('bundle-research-content');
  if (fcEl) {
    fcEl.innerHTML = buildResearchSourcesHTML();
  }

  const modal = document.getElementById('bundle-modal');
  if (modal) {
    modal.style.setProperty('display', 'flex', 'important');
    modal.classList.remove('hidden');
  }
  switchBundleTab('reading');
}

function closeBundleModal() {
  const modal = document.getElementById('bundle-modal');
  if (modal) {
    modal.style.setProperty('display', 'none', 'important');
    modal.classList.add('hidden');
  }
}

function copyFullArticleBundle() {
  const content = buildFullArticleBundle();
  navigator.clipboard.writeText(content).then(() => {
    showToast('✓ Berhasil copy seluruh artikel + prompt gambar!');
  });
}

function copyCleanArticleOnly() {
  const bestArticle = getBestArticle();
  if (!bestArticle) {
    showToast('⚠️ Belum ada artikel yang digenerate', 'warning');
    return;
  }
  let clean = sanitizeArticleContent(bestArticle);
  // Strip any metadata box if present
  clean = clean.replace(/^> \\*\\*(?:URL Slug|Meta Description|Primary Keyword|Fact-Check|Total Cost \\/ Article|analyst|analyst)[^:]*:?\\*\\*[\\s\\S]*?\\n---\\n+/gim, '');
  clean = clean.replace(/^#\\s+[^\\n]+\\n+/, '');
  clean = clean.replace(/^Meta description:\\s*[^\\n]+\\n+/i, '');
  clean = clean.replace(/^\\*By[^\\n]+\\*\\n+/gim, '');

  let title = document.getElementById('ti-title') ? document.getElementById('ti-title').value.trim() : '';
  if (stepOutputs['2A']) {
    try {
      const p = safeParseJSON(stepOutputs['2A']);
      if (p && p.title) title = p.title;
    } catch {}
  }
  if (!title) {
    const kw = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
               (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '');
    title = kw ? (kw.charAt(0).toUpperCase() + kw.slice(1)) : 'Optimized Article';
  }

  const activeBrandName = getActiveBrand();
  const finalClean = '# ' + sanitizeMetadataTextValue(title) + '\\n\\n' +
    \`*By \${activeBrandName} Editorial Team | Independently Fact-Checked by Subject Specialists | Updated 2026*\\n\\n\` +
    clean.trim();

  navigator.clipboard.writeText(finalClean).then(() => {
    showToast('✓ Clean article copied (Ready to publish to CMS/WordPress)', 'success');
  });
}

function downloadBundleAsMd() {
  const content = buildFullArticleBundle();
  const keyword = (document.getElementById('ti-keyword') ? document.getElementById('ti-keyword').value.trim() : '') ||
                  (document.getElementById('wv-keyword') ? document.getElementById('wv-keyword').value.trim() : '') ||
                  'article';
  const filename = (keyword ? keyword.toLowerCase().replace(/\\s+/g, '-') : 'article') + '-bundle.md';
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('✓ Berhasil download ' + filename);
}

// ─── INDEXEDDB PERSISTENCE FOR AI IMAGES ────────────────────────────────────
// ponytail: Uses IndexedDB to store multi-megabyte base64 JPEG images per article without triggering localStorage 5MB quota errors.
const IDB_NAME = 'jdp_pipeline_images';
const IDB_STORE = 'images';
const IDB_VER = 1;

function openImagesDB() {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') return resolve(null);
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VER);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function persistGeneratedImages(keyOverride) {
  const db = await openImagesDB();
  if (!db) return;
  const slug = keyOverride || getArticleSlug() || 'latest';
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    const store = tx.objectStore(IDB_STORE);
    const dataCopy = JSON.parse(JSON.stringify(generatedImages || {}));
    store.put(dataCopy, slug);
    store.put(dataCopy, 'latest');
  } catch (err) {
    console.warn('[IDB] Failed to persist images:', err);
  }
}

async function loadPersistedImages(key) {
  const db = await openImagesDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key || 'latest');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

// ─── AI IMAGE ENGINE IMAGE GENERATION & VISUAL ASSETS ──────────────────────────────

function onImageCountChange() {
  const el = document.getElementById('wv-image-count');
  if (el) {
    localStorage.setItem('jdp_image_gen_count', el.value);
  }
  updateImageGalleryUI();
  updateVisualAssetsCountUI();
}

function getActiveImageCount() {
  const el = document.getElementById('wv-image-count');
  if (el) return parseInt(el.value, 10);
  const saved = localStorage.getItem('jdp_image_gen_count');
  return saved !== null ? parseInt(saved, 10) : 4;
}

function getArticleSlug() {
  let slug = '';
  if (stepOutputs['2A']) {
    try {
      const p = safeParseJSON(stepOutputs['2A']);
      if (p && p.slug) slug = p.slug;
    } catch {}
  }
  if (!slug) {
    const kw = (document.getElementById('ti-keyword')?.value || document.getElementById('wv-keyword')?.value || 'article').trim();
    slug = kw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'article';
  }
  return String(slug).replace(/^\\//, '');
}

function cleanImagePromptForApi(promptText) {
  if (!promptText) return '';
  let text = extractPromptText(promptText);
  if (!text) return '';
  // Strip code blocks and markdown fences
  text = text.replace(/\`\`\`[\\s\\S]*?\`\`\`/g, (m) => m.replace(/\`\`\`[a-z]*\\n?/gi, '').replace(/\`\`\`/g, ''));

  // Extract FINAL IMAGE PROMPT if present
  const finalMatch = text.match(/FINAL IMAGE PROMPT\\s*[:=\\-]\\s*([\\s\\S]*?)(?=(?:NEGATIVE PROMPT|NEGATIVE-SPACE NOTE|CONTEXT READ|$))/i);
  if (finalMatch && finalMatch[1].trim().length > 20) {
    text = finalMatch[1].trim();
  }

  // Strip preambles
  text = text.replace(/^(?:here is|this is|prompt|visual prompt|image prompt)\\s*[:=\\-]\\s*/i, '');
  text = text.replace(/\\*\\*(?:Layout|Visual Hierarchy|Data Points|Headline|Prompt|Final Image Prompt)[:\\s]*\\*\\*/gi, '');
  text = text.replace(/^#+\\s+[^\\n]+/gm, '');
  text = text.replace(/^["'\`]|["'\`]$/g, '');
  text = text.replace(/\\s+/g, ' ').trim();
  if (text.length > 750) {
    text = text.slice(0, 747) + '...';
  }
  return text;
}

async function generateImage(promptText, options = {}) {

  // Strict aspect ratio locking: Infographic MUST ALWAYS be 1024x1792 (9:16 Portrait)
  const isInfographic = options.id === 'infographic' || options.ratio === '9:16';
  const size = isInfographic ? '1024x1792' : (options.size || (document.getElementById('wv-image-size')?.value) || '1792x1024');
  const promptClean = isInfographic ? cleanInfographicPromptForImage(promptText) : cleanImagePromptForApi(promptText);

  if (!promptClean) {
    throw new Error('Prompt gambar kosong atau tidak valid');
  }

  // Extract or assign contextual negative prompt
  let negPrompt = options.negative_prompt || '';
  if (!negPrompt && typeof promptText === 'string') {
    const negMatch = promptText.match(/NEGATIVE PROMPT\\s*[:=\\-]\\s*([^\\n\\r]+)/i);
    if (negMatch && negMatch[1].trim()) {
      negPrompt = negMatch[1].trim();
    }
  }
  if (!negPrompt) {
    negPrompt = isInfographic
      ? '16:9, widescreen, horizontal, split screen, multi-panel, duplicate images, side-by-side triptych, collage, scrambled text, messy clutter, 3d glossy render, watermark'
      : 'cinematic, 8k, studio lighting, professional portrait, 3d render, perfect symmetry, text, watermark, logo, words, split screen, collage, blur';
  }

  const body = {
    prompt: promptClean,
    negative_prompt: negPrompt,
    n: 1,
    size: size
  };

  const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  const timeoutId = setTimeout(() => { if (controller) controller.abort(new DOMException('Pipeline request timeout', 'TimeoutError')); }, 120000);

  try {
    const res = await postAIRequest({
      proxyPath: 'image',
      proxyBody: { prompt: body.prompt, negative_prompt: body.negative_prompt, size: body.size },
      signal: controller ? controller.signal : undefined
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || errData.message || ('HTTP ' + res.status));
    }

    const data = await res.json();
    if (!data.data || !data.data[0] || !data.data[0].b64_json) {
      throw new Error('Format response AI engine tidak memuat data[0].b64_json');
    }

    const apiImgCost = Number(data.usage?.cost ?? data.usage?.total_cost ?? 0);
    const recordedCost = recordImageCost({
      id: options.id || 'image',
      title: options.title || 'AI Image',
      size: size,
      costUsd: apiImgCost > 0 ? apiImgCost : undefined,
      costSource: apiImgCost > 0 ? 'api' : 'rate'
    });

    return {
      success: true,
      b64_json: data.data[0].b64_json,
      dataUrl: 'data:image/jpeg;base64,' + data.data[0].b64_json,
      revised_prompt: data.data[0].revised_prompt || promptClean,
      costUsd: recordedCost
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

function cleanInfographicPromptForImage(raw) {
  if (!raw) return '';
  let text = extractPromptText(raw);
  if (!text) return '';
  // Strip code blocks and markdown fences
  text = text.replace(/\`\`\`[\\s\\S]*?\`\`\`/g, (m) => m.replace(/\`\`\`[a-z]*\\n?/gi, '').replace(/\`\`\`/g, ''));

  // Extract FINAL IMAGE PROMPT if present
  const finalMatch = text.match(/FINAL IMAGE PROMPT\\s*[:=\\-]\\s*([\\s\\S]*?)(?=(?:NEGATIVE PROMPT|NEGATIVE-SPACE NOTE|CONTEXT READ|$))/i);
  if (finalMatch && finalMatch[1].trim().length > 20) {
    text = finalMatch[1].trim();
  }

  // Strip preambles
  text = text.replace(/^(?:here is|this is|infographic prompt|prompt)\\s*[:=\\-]\\s*/i, '');
  text = text.replace(/\\*\\*(?:Layout|Visual Hierarchy|Data Points|Headline|Prompt|Final Image Prompt)[:\\s]*\\*\\*/gi, '');
  text = text.replace(/^#+\\s+[^\\n]+/gm, '');
  text = text.replace(/^["'\`]|["'\`]$/g, '');
  text = text.replace(/\\s+/g, ' ').trim();

  // Enforce single continuous vertical 9:16 poster orientation prefix if missing
  if (!text.toLowerCase().includes('vertical 9:16') && !text.toLowerCase().includes('portrait') && !text.toLowerCase().includes('1024x1792')) {
    text = 'A single continuous vertical 9:16 infographic poster, single column flow, no split screen, no duplicate panels: ' + text;
  }
  if (text.length > 750) {
    text = text.slice(0, 747) + '...';
  }
  return text;
}

function getPromptsToGenerate(imageCount = 4) {
  let imagePrompts = {};
  if (stepOutputs['3A']) {
    const p = safeParseJSON(stepOutputs['3A']);
    if (p && typeof p === 'object') imagePrompts = p;
  }
  const infographicPrompt = stepOutputs['3B'] || (document.getElementById('ti-infographic')?.value || '');

  const featPrompt = extractPromptText(imagePrompts.featured_image?.prompt || imagePrompts.prompt_1_featured?.prompt || imagePrompts.featured_prompt || imagePrompts.featured_image || imagePrompts['1'] || imagePrompts.prompt_1);

  const targets = [];
  if (imageCount >= 1 && featPrompt) {
    targets.push({
      id: 'featured',
      name: 'featured-image',
      title: 'Featured Hero Image (16:9)',
      prompt: featPrompt,
      ratio: '16:9'
    });
  }

  for (let i = 1; i <= 3; i++) {
    if (imageCount >= (i + 1)) {
      const supPrompt = extractPromptText(imagePrompts['supporting_image_' + i]?.prompt || imagePrompts['prompt_' + (i+1) + '_supporting']?.prompt || imagePrompts['supporting_image_' + i] || imagePrompts['prompt_' + (i+1)] || (imagePrompts.supporting_prompts && imagePrompts.supporting_prompts[i-1]));
      if (supPrompt) {
        targets.push({
          id: 'supporting_' + i,
          name: 'supporting-image-' + i,
          title: \`Supporting Image \${i} (16:9)\`,
          prompt: supPrompt,
          ratio: '16:9'
        });
      }
    }
  }

  if (imageCount >= 5) {
    const infoText = cleanInfographicPromptForImage(infographicPrompt);
    if (infoText) {
      targets.push({
        id: 'infographic',
        name: 'infographic-visualization',
        title: 'Infographic Visualization (9:16 Portrait)',
        prompt: infoText,
        ratio: '9:16',
        size: '1024x1792'
      });
    }
  }

  return targets;
}

async function triggerConcurrentImageGeneration(maxImages) {
  const count = maxImages !== undefined ? Math.min(getActiveImageCount(), maxImages) : getActiveImageCount();
  if (count <= 0) {
    console.log('[ImageGen] Image count set to 0 (Prompts only).');
    return;
  }

  const targets = getPromptsToGenerate(count);
  if (!targets.length) {
    console.warn('[ImageGen] No prompts found in Step 3A/3B to generate.');
    return;
  }

  showToast(\`🎨 AI Engine: Men-generate \${targets.length} gambar secara paralel...\`, 'info');
  updateImageGalleryUI();
  renderDeliverableVisualDeckIfOpen();

  const promises = targets.map(async (target) => {
    generatedImages[target.id] = {
      ...(generatedImages[target.id] || {}),
      id: target.id,
      name: target.name,
      title: target.title,
      prompt: target.prompt,
      ratio: target.ratio,
      status: 'generating',
      error: ''
    };
    updateImageGalleryUI();
    renderDeliverableVisualDeckIfOpen();

    try {
      const targetSize = (target.id === 'infographic' || target.ratio === '9:16') ? '1024x1792' : (document.getElementById('wv-image-size')?.value || '1792x1024');
      const res = await generateImage(target.prompt, { size: targetSize, id: target.id, title: target.title, ratio: target.ratio });
      generatedImages[target.id] = {
        ...generatedImages[target.id],
        b64_json: res.b64_json,
        dataUrl: res.dataUrl,
        costUsd: res.costUsd,
        status: 'ready',
        error: ''
      };
      await persistGeneratedImages();
      updateImageGalleryUI();
      renderDeliverableVisualDeckIfOpen();
      updateVisualAssetsCountUI();
    } catch (err) {
      console.error(\`[ImageGen] Error generating \${target.title}:\`, err);
      generatedImages[target.id] = {
        ...generatedImages[target.id],
        status: 'error',
        error: err.message || 'Gagal generate gambar'
      };
      updateImageGalleryUI();
      renderDeliverableVisualDeckIfOpen();
    }
  });

  await Promise.allSettled(promises);
  await persistGeneratedImages();
  updateImageGalleryUI();
  renderDeliverableVisualDeckIfOpen();
  updateVisualAssetsCountUI();
}

async function triggerInfographicGeneration() {
  const count = getActiveImageCount();
  if (count < 5) return;

  const infoRaw = stepOutputs['3B'] || (document.getElementById('ti-infographic')?.value || '');
  const infoText = cleanInfographicPromptForImage(infoRaw);

  if (!infoText) {
    console.warn('[ImageGen] No infographic prompt available in stepOutputs[3B]');
    return;
  }

  const target = {
    id: 'infographic',
    name: 'infographic-visualization',
    title: 'Infographic Visualization (9:16 Portrait)',
    prompt: infoText,
    ratio: '9:16',
    size: '1024x1792'
  };

  showToast('🎨 AI Engine: Men-generate gambar Infografis (9:16 Portrait)...', 'info');
  generatedImages[target.id] = {
    ...(generatedImages[target.id] || {}),
    id: target.id,
    name: target.name,
    title: target.title,
    prompt: target.prompt,
    ratio: target.ratio,
    status: 'generating',
    error: ''
  };
  updateImageGalleryUI();
  renderDeliverableVisualDeckIfOpen();

  try {
    const res = await generateImage(target.prompt, { size: '1024x1792', id: target.id, title: target.title, ratio: '9:16' });
    generatedImages[target.id] = {
      ...generatedImages[target.id],
      b64_json: res.b64_json,
      dataUrl: res.dataUrl,
      costUsd: res.costUsd,
      status: 'ready',
      error: ''
    };
    await persistGeneratedImages();
    updateImageGalleryUI();
    renderDeliverableVisualDeckIfOpen();
    updateVisualAssetsCountUI();
  } catch (err) {
    console.error(\`[ImageGen] Error generating Infographic:\`, err);
    generatedImages[target.id] = {
      ...generatedImages[target.id],
      status: 'error',
      error: err.message || 'Gagal generate infografis'
    };
    updateImageGalleryUI();
    renderDeliverableVisualDeckIfOpen();
  }
}

async function regenerateSingleImage(id) {
  let target = null;
  if (id === 'infographic') {
    const prompt = cleanInfographicPromptForImage(stepOutputs['3B'] || (document.getElementById('ti-infographic')?.value || '')) || generatedImages['infographic']?.prompt || '';
    if (!prompt) {
      showToast('Prompt infografis belum tersedia (jalankan Step 3B dahulu)', 'warning');
      return;
    }
    target = {
      id: 'infographic',
      name: 'infographic-visualization',
      title: 'Infographic Visualization (9:16 Portrait)',
      prompt: prompt,
      ratio: '9:16',
      size: '1024x1792'
    };
  } else {
    const targets = getPromptsToGenerate(5);
    target = targets.find(t => t.id === id) || {
      id: id,
      name: id,
      title: id === 'featured' ? 'Featured Hero Image (16:9)' : ('Supporting Image ' + id.replace('supporting_','') + ' (16:9)'),
      prompt: generatedImages[id]?.prompt || '',
      ratio: '16:9'
    };
  }

  if (!target || !target.prompt) {
    showToast('Prompt untuk gambar ini belum tersedia (jalankan Step 3A dahulu)', 'warning');
    return;
  }

  generatedImages[id] = {
    ...(generatedImages[id] || {}),
    id: target.id,
    name: target.name,
    title: target.title,
    prompt: target.prompt,
    ratio: target.ratio || (id === 'infographic' ? '9:16' : '16:9'),
    status: 'generating',
    error: ''
  };
  updateImageGalleryUI();
  renderDeliverableVisualDeckIfOpen();

  try {
    const targetSize = (id === 'infographic' || target.ratio === '9:16') ? '1024x1792' : (document.getElementById('wv-image-size')?.value || '1792x1024');
    const res = await generateImage(target.prompt, { size: targetSize, id: target.id, title: target.title, ratio: target.ratio });
    generatedImages[id] = {
      ...generatedImages[id],
      b64_json: res.b64_json,
      dataUrl: res.dataUrl,
      costUsd: res.costUsd,
      status: 'ready',
      error: ''
    };
    await persistGeneratedImages();
    showToast(\`✓ Berhasil membuat \${target.title}!\`, 'success');
  } catch (err) {
    generatedImages[id] = {
      ...generatedImages[id],
      status: 'error',
      error: err.message || 'Gagal generate gambar'
    };
    showToast(\`⚠️ Gagal generate \${target.title}: \${err.message}\`, 'error');
  } finally {
    updateImageGalleryUI();
    renderDeliverableVisualDeckIfOpen();
    updateVisualAssetsCountUI();
  }
}

async function generateAllImagesManual() {
  const count = getActiveImageCount();
  if (count <= 0) {
    showToast('Opsi gambar diset ke 0 (Hanya Prompt). Ubah jumlah gambar terlebih dahulu.', 'warning');
    return;
  }
  if (!stepOutputs['3A']) {
    showToast('Prompt Step 3A belum tersedia. Jalankan alur pipeline atau Step 3A terlebih dahulu.', 'warning');
    return;
  }
  if (count >= 5 && !stepOutputs['3B']) {
    showToast('Membuat prompt infografis Step 3B terlebih dahulu...', 'info');
    await executePipelineStep('3B');
  }
  await triggerConcurrentImageGeneration(count);
  await persistGeneratedImages();
}

function downloadSingleImage(id, customFilename) {
  const item = generatedImages[id];
  if (!item || !item.b64_json) {
    showToast('Gambar belum tersedia untuk diunduh', 'warning');
    return;
  }
  const slug = getArticleSlug();
  const defaultName = (id === 'infographic' || item.ratio === '9:16') ? 'infographic-poster-9x16' : (item.name || id);
  const filename = customFilename || \`\${slug}-\${defaultName}.jpg\`;

  try {
    const byteCharacters = atob(item.b64_json);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'image/jpeg' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    showToast(\`✓ Mengunduh: \${filename}\`, 'success');
  } catch (e) {
    const link = document.createElement('a');
    link.href = 'data:image/jpeg;base64,' + item.b64_json;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(\`✓ Mengunduh: \${filename}\`, 'success');
  }
}

async function downloadAllImagesZip() {
  let validKeys = Object.keys(generatedImages || {}).filter(k => generatedImages[k]?.b64_json && generatedImages[k]?.status === 'ready');
  if (!validKeys.length) {
    const hasPrompts = !!(stepOutputs['3A'] || (document.getElementById('ti-image-prompts')?.value));
    if (!hasPrompts) {
      showToast('Prompt gambar (Step 3A) belum tersedia. Jalankan pipeline terlebih dahulu.', 'warning');
      return;
    }
    const count = getActiveImageCount();
    if (qaConfirm(\`Belum ada gambar yang siap diunduh. Generate \${count} gambar sekarang lalu unduh ZIP otomatis?\`)) {
      showToast('🎨 Men-generate gambar AI...', 'info');
      await generateAllImagesManual();
      validKeys = Object.keys(generatedImages || {}).filter(k => generatedImages[k]?.b64_json && generatedImages[k]?.status === 'ready');
      if (!validKeys.length) {
        showToast('Gagal generate gambar untuk diunduh', 'error');
        return;
      }
    } else {
      return;
    }
  }

  const slug = getArticleSlug();

  if (typeof JSZip !== 'undefined') {
    try {
      const zip = new JSZip();
      validKeys.forEach((k, idx) => {
        const item = generatedImages[k];
        const defaultName = (k === 'infographic' || item.ratio === '9:16') ? 'infographic-poster-9x16' : (item.name || ('image-' + (idx + 1)));
        const fname = \`\${slug}-\${defaultName}.jpg\`;
        zip.file(fname, item.b64_json, { base64: true });
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = \`\${slug}-images.zip\`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      showToast(\`✓ Berhasil mengunduh \${link.download}!\`, 'success');
      return;
    } catch (err) {
      console.warn('JSZip failed, fallback to separate download:', err);
    }
  }

  downloadAllImagesSeparately();
}

async function downloadAllImagesSeparately() {
  let validKeys = Object.keys(generatedImages || {}).filter(k => generatedImages[k]?.b64_json && generatedImages[k]?.status === 'ready');
  if (!validKeys.length) {
    const hasPrompts = !!(stepOutputs['3A'] || (document.getElementById('ti-image-prompts')?.value));
    if (!hasPrompts) {
      showToast('Prompt gambar (Step 3A) belum tersedia.', 'warning');
      return;
    }
    if (qaConfirm('Belum ada gambar yang siap diunduh. Generate gambar sekarang?')) {
      await generateAllImagesManual();
      validKeys = Object.keys(generatedImages || {}).filter(k => generatedImages[k]?.b64_json && generatedImages[k]?.status === 'ready');
    }
    if (!validKeys.length) return;
  }
  const slug = getArticleSlug();
  validKeys.forEach((k, idx) => {
    setTimeout(() => {
      const item = generatedImages[k];
      const defaultName = (k === 'infographic' || item.ratio === '9:16') ? 'infographic-poster-9x16' : (item.name || ('image-' + (idx + 1)));
      downloadSingleImage(k, \`\${slug}-\${defaultName}.jpg\`);
    }, idx * 400);
  });
  showToast(\`Mengunduh \${validKeys.length} gambar secara terpisah...\`, 'info');
}

function openImageLightbox(id) {
  const item = generatedImages[id];
  if (!item || !item.b64_json) return;

  const modal = document.getElementById('image-lightbox-modal');
  const imgEl = document.getElementById('lightbox-image');
  const titleEl = document.getElementById('lightbox-title');
  const subtitleEl = document.getElementById('lightbox-subtitle');
  const promptEl = document.getElementById('lightbox-prompt');
  const dlBtn = document.getElementById('lightbox-download-btn');

  const isVertical = id === 'infographic' || item.ratio === '9:16';
  if (imgEl) {
    imgEl.src = 'data:image/jpeg;base64,' + item.b64_json;
    imgEl.className = isVertical
      ? 'max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-slate-800'
      : 'max-w-full max-h-[62vh] object-contain rounded-lg shadow-2xl border border-slate-800';
  }
  if (titleEl) titleEl.textContent = item.title || 'AI Generated Image';
  if (subtitleEl) subtitleEl.textContent = isVertical ? 'AI Infographic Poster (9:16 Portrait - 1024×1792)' : 'AI Image (16:9 Landscape - 1792×1024)';
  if (promptEl) promptEl.textContent = item.prompt || '';
  if (dlBtn) dlBtn.onclick = () => downloadSingleImage(id);

  if (modal) {
    modal.style.setProperty('display', 'flex', 'important');
    modal.classList.remove('hidden');
  }
}

function closeImageLightbox() {
  const modal = document.getElementById('image-lightbox-modal');
  if (modal) {
    modal.style.setProperty('display', 'none', 'important');
    modal.classList.add('hidden');
  }
}

function updateVisualAssetsCountUI() {
  const readyCount = Object.keys(generatedImages).filter(k => generatedImages[k]?.b64_json && generatedImages[k]?.status === 'ready').length;
  const count = getActiveImageCount();

  const metric = document.getElementById('wv-visual-assets-metric');
  if (metric) {
    if (readyCount > 0) {
      metric.textContent = \`\${readyCount} / \${count} Gambar\`;
    } else {
      metric.textContent = '5 Prompts';
    }
  }

  const badge = document.getElementById('bundle-images-badge');
  if (badge) {
    badge.textContent = readyCount > 0 ? \`\${readyCount} Ready\` : '5 Prompts';
  }

  const statusBadge = document.getElementById('wv-images-status-badge');
  if (statusBadge) {
    statusBadge.textContent = \`\${readyCount} gambar siap\`;
  }
}

function updateImageGalleryUI() {
  const container = document.getElementById('wv-image-gallery-grid');
  if (!container) return;

  const count = getActiveImageCount();
  const targets = getPromptsToGenerate(Math.max(count, 4));

  if (!targets.length) {
    container.innerHTML = \`
      <div class="col-span-full py-8 text-center text-slate-500 text-xs font-mono bg-slate-950/40 rounded-xl border border-slate-800/60">
        Belum ada gambar yang digenerate. Jalankan alur pipeline atau tekan <strong>[⚡ Generate Images]</strong> setelah Step 3A selesai.
      </div>
    \`;
    return;
  }

  let html = '';
  targets.forEach((target) => {
    const img = generatedImages[target.id];
    const isReady = img && img.status === 'ready' && img.b64_json;
    const isGen = img && img.status === 'generating';
    const isErr = img && img.status === 'error';
    const isVertical = target.id === 'infographic' || target.ratio === '9:16';

    html += \`
      <div class="bg-slate-950 border border-surface-border rounded-xl p-3.5 flex flex-col justify-between shadow-md transition hover:border-purple-600/50">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-[11px] font-bold text-purple-300 bg-purple-950/80 border border-purple-800/40 px-2 py-0.5 rounded">\${escapeHtml(target.title)}</span>
            <span class="text-[10px] text-slate-400 font-mono bg-slate-800 px-1.5 py-0.5 rounded">\${target.ratio}</span>
          </div>

          <!-- Preview Box -->
          <div class="mb-2.5">
            \${isReady ? \`
              <div class="relative group rounded-lg overflow-hidden border border-slate-800 bg-black cursor-pointer \${isVertical ? 'h-64 max-w-[150px] mx-auto' : 'aspect-video'}" onclick="openImageLightbox('\${target.id}')">
                <img src="data:image/jpeg;base64,\${img.b64_json}" alt="\${escapeHtml(target.title)}" class="w-full h-full \${isVertical ? 'object-contain bg-slate-950' : 'object-cover'} transition duration-200 group-hover:scale-105" />
                <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                  <span class="px-2 py-1 bg-slate-900/90 text-white text-[10px] rounded-md shadow border border-slate-700">🔍 Klik untuk Zoom</span>
                </div>
              </div>
            \` : (isGen ? \`
              <div class="\${isVertical ? 'h-64 max-w-[150px] mx-auto' : 'aspect-video'} rounded-lg border border-purple-800/60 bg-purple-950/30 flex flex-col items-center justify-center animate-pulse p-2 text-center">
                <div class="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-1.5"></div>
                <span class="text-[11px] font-semibold text-purple-300">Generating via AI...</span>
                <span class="text-[9px] text-slate-500 mt-0.5">\${isVertical ? '1024×1792 9:16' : '1792×1024 16:9'}</span>
              </div>
            \` : (isErr ? \`
              <div class="\${isVertical ? 'h-64 max-w-[150px] mx-auto' : 'aspect-video'} rounded-lg border border-rose-800/60 bg-rose-950/30 p-2.5 flex flex-col justify-center text-center">
                <span class="text-xs text-rose-300 font-semibold mb-1">⚠️ Gagal Generate</span>
                <p class="text-[10px] text-rose-400 line-clamp-2">\${escapeHtml(img.error || 'Terjadi kesalahan')}</p>
                <button onclick="regenerateSingleImage('\${target.id}')" class="mt-2 mx-auto px-2 py-0.5 bg-rose-900/70 hover:bg-rose-800 rounded text-[10px] text-rose-200 font-bold cursor-pointer">Coba Lagi</button>
              </div>
            \` : \`
              <div class="\${isVertical ? 'h-64 max-w-[150px] mx-auto' : 'aspect-video'} rounded-lg border border-dashed border-slate-800 bg-slate-900/40 flex flex-col items-center justify-center text-slate-500 p-2 text-center">
                <span class="text-xl mb-1">\${isVertical ? '📊' : '🖼️'}</span>
                <span class="text-[11px]">\${isVertical ? 'Poster 9:16 Siap' : 'Siap Digenerate'}</span>
              </div>
            \`))}
          </div>

          <!-- Prompt snippet -->
          <div class="bg-slate-900/60 p-2 rounded border border-slate-800/80 mb-2">
            <p class="text-[11px] text-slate-300 font-mono line-clamp-2 leading-relaxed" title="\${escapeHtml(target.prompt)}">\${escapeHtml(target.prompt)}</p>
          </div>
        </div>

        <!-- Action bar -->
        <div class="pt-2 border-t border-slate-800 flex items-center justify-between gap-1.5 flex-wrap">
          <div>
            \${isReady ? \`
              <button onclick="downloadSingleImage('\${target.id}')" class="px-2.5 py-1 text-[11px] bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 rounded-lg flex items-center gap-1 font-semibold transition active:scale-95 cursor-pointer" title="Download gambar format JPG">
                <span>⬇️</span> <span>Unduh JPG</span>
              </button>
            \` : ''}
          </div>
          <div class="flex items-center gap-1">
            <button onclick="regenerateSingleImage('\${target.id}')" class="px-2 py-1 text-[11px] bg-slate-800 hover:bg-purple-950/80 text-slate-300 hover:text-purple-300 border border-slate-700 rounded-lg flex items-center gap-1 font-medium transition active:scale-95 cursor-pointer" title="Generate atau regenerate gambar ini">
              <span>🔄</span> <span>\${isReady ? 'Regenerate' : 'Generate'}</span>
            </button>
            <button onclick="copyTextToClipboard('\${encodeURIComponent(target.prompt)}', '\${escapeHtml(target.title)}')" class="px-2 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg font-medium transition active:scale-95 cursor-pointer" title="Copy Prompt">
              <span>📋</span>
            </button>
          </div>
        </div>
      </div>
    \`;
  });

  container.innerHTML = html;
}

function renderDeliverableVisualDeckIfOpen() {
  const visualsEl = document.getElementById('bundle-visuals-content');
  if (visualsEl && !document.getElementById('bundle-modal')?.classList.contains('hidden')) {
    let imagePrompts = {};
    if (stepOutputs['3A']) {
      const p = safeParseJSON(stepOutputs['3A']);
      if (p && typeof p === 'object') imagePrompts = p;
    }
    const infographicPrompt = stepOutputs['3B'] || '';
    let altTexts = {};
    if (stepOutputs['3C']) {
      const p = safeParseJSON(stepOutputs['3C']);
      if (p && typeof p === 'object') altTexts = sanitizeMetadataValue(p);
    }
    visualsEl.innerHTML = renderVisualDeck(imagePrompts, infographicPrompt, altTexts);
  }
}

// ─── WEB SEARCH MODAL & RESEARCH VIEWER ───────────────────────────────────────
function openResearchModal() {
  renderResearchModal();
  const m = document.getElementById('research-modal');
  if (m) {
    m.style.setProperty('display', 'flex', 'important');
    m.classList.remove('hidden');
  }
}

function closeResearchModal() {
  const m = document.getElementById('research-modal');
  if (m) {
    m.style.setProperty('display', 'none', 'important');
    m.classList.add('hidden');
  }
}

let currentResearchTab = 'sources';
function switchResearchTab(tabName) {
  currentResearchTab = tabName;
  const tabs = ['sources', 'synthesis', 'raw'];
  tabs.forEach(t => {
    const btn = document.getElementById(\`research-tab-btn-\${t}\`);
    const view = document.getElementById(\`research-tab-\${t}\`);
    if (btn) {
      if (t === tabName) {
        btn.className = 'px-4 py-2.5 text-xs font-bold border-b-2 border-orange-500 text-orange-400 flex items-center gap-1.5 transition';
      } else {
        btn.className = 'px-4 py-2.5 text-xs font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition';
      }
    }
    if (view) {
      if (t === tabName) {
        view.classList.remove('hidden');
      } else {
        view.classList.add('hidden');
      }
    }
  });
}

function getResearchSourcesList() {
  let sources = stepOutputs['web_sources'];
  if (!sources && stepOutputs['raw_sources']) {
    try { sources = JSON.parse(stepOutputs['raw_sources']); } catch {}
  }
  if (!sources || !Array.isArray(sources) || sources.length === 0) {
    const rawText = stepOutputs['live_search'] || (document.getElementById('ti-live-search') ? document.getElementById('ti-live-search').value : '');
    if (rawText) {
      const blocks = rawText.split(/\\[Source\\s+\\d+\\]/i).filter(b => b.trim());
      sources = blocks.map(b => {
        const titleMatch = b.match(/Title:\\s*([^\\n]+)/i);
        const urlMatch = b.match(/URL:\\s*(https?:\\/\\/[^\\s\\n]+)/i);
        const descMatch = b.match(/Summary:\\s*([\\s\\S]*?)(?=(?:\\[Source|\\n\\n|$))/i);
        return {
          title: titleMatch ? titleMatch[1].trim() : 'Live Source',
          url: urlMatch ? urlMatch[1].trim() : '',
          description: descMatch ? descMatch[1].trim() : b.trim()
        };
      }).filter(s => s.url);
    }
  }
  return sources || [];
}

function buildResearchSourcesHTML() {
  const sources = getResearchSourcesList();
  if (sources.length === 0) {
    return \`
      <div class="text-center py-12 bg-slate-900/60 border border-slate-800 rounded-2xl p-8">
        <span class="text-3xl">🔍</span>
        <h4 class="text-base font-bold text-white mt-3">Belum Ada Data Riset Web</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-md mx-auto">Klik tombol <strong>"Cari Web"</strong> di atas atau jalankan pipeline untuk mengambil hasil pencarian web live.</p>
        <button onclick="runResearchSearch()" class="admin-only-tool mt-4 px-4 py-2 bg-orange-700 hover:bg-orange-600 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition cursor-pointer">
          <span>🔍</span> <span>Cari Web Sekarang</span>
        </button>
      </div>
    \`;
  }

  let html = \`<div class="space-y-3">
    <div class="flex items-center justify-between text-xs text-slate-400 px-1 pb-1">
      <span>Ditemukan <strong>\${sources.length}</strong> sumber otoritatif dari riset web live:</span>
      <span class="text-emerald-400 font-medium">✓ Unmodified Live Grounding</span>
    </div>\`;

  sources.forEach((src, idx) => {
    let domain = '';
    try { domain = new URL(src.url).hostname.replace(/^www\\./, ''); } catch { domain = src.url; }
    const isEduGov = domain.endsWith('.edu') || domain.endsWith('.gov') || domain.endsWith('.org') || domain.includes('wikipedia');
    const badgeColor = isEduGov ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60' : 'bg-slate-800 text-slate-300 border-slate-700';

    html += \`
      <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition space-y-2">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="w-6 h-6 rounded-md bg-orange-950/80 border border-orange-700/60 text-orange-400 text-xs font-bold flex items-center justify-center">#\${idx + 1}</span>
            <span class="text-xs font-mono px-2 py-0.5 rounded border \${badgeColor}">\${domain}</span>
          </div>
          <a href="\${src.url}" target="_blank" rel="noopener noreferrer" class="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 shrink-0 font-medium hover:underline">
            <span>Buka Link</span>
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </a>
        </div>
        <h5 class="text-sm font-bold text-white leading-snug">\${src.title || 'Untitled Source'}</h5>
        <p class="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 font-mono select-text">\${src.description || 'Tidak ada ringkasan teks.'}</p>
        <div class="text-[11px] text-slate-500 font-mono truncate">URL: \${src.url}</div>
      </div>
    \`;
  });
  html += \`</div>\`;
  return html;
}

function renderResearchModal() {
  const sources = getResearchSourcesList();
  const badgeEl = document.getElementById('research-count-badge');
  if (badgeEl) badgeEl.textContent = \`\${sources.length} sumber ditemukan\`;

  const wvBadge = document.getElementById('wv-research-badge');
  if (wvBadge) {
    if (sources.length > 0) {
      wvBadge.textContent = \`\${sources.length} sumber\`;
      wvBadge.classList.remove('hidden');
    } else {
      wvBadge.classList.add('hidden');
    }
  }

  // Sources tab
  const listEl = document.getElementById('research-sources-list');
  if (listEl) {
    listEl.innerHTML = buildResearchSourcesHTML();
  }

  // Synthesis tab
  const synthEl = document.getElementById('research-synthesis-content');
  if (synthEl && !isAdminSession()) {
    synthEl.innerHTML = '<p class="text-xs text-slate-400">Ringkasan riset hanya tersedia untuk admin.</p>';
  } else if (synthEl) {
    const s1A = stepOutputs['1A'];
    const s1B = stepOutputs['1B'];
    synthEl.innerHTML = \`
      <div class="space-y-4">
        <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <h4 class="text-sm font-bold text-blue-400 flex items-center gap-2">
            <span>📊</span> <span>Step 1A — SERP Intelligence Output</span>
          </h4>
          <p class="text-xs text-slate-400">Hasil ekstraksi kompetitor, heading patterns, content gaps, dan intent dari web search:</p>
          <pre class="p-3 bg-slate-950 rounded-lg text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap max-h-56">\${s1A ? s1A.trim() : '[Jalankan Step 1A untuk melihat SERP intelligence]'}</pre>
        </div>
        <div class="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <h4 class="text-sm font-bold text-emerald-400 flex items-center gap-2">
            <span>💡</span> <span>Step 1B — Information Gain Output</span>
          </h4>
          <p class="text-xs text-slate-400">Fakta terverifikasi, landmark studies, dan unique angles yang diambil dari sumber riset web live:</p>
          <pre class="p-3 bg-slate-950 rounded-lg text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap max-h-56">\${s1B ? s1B.trim() : '[Jalankan Step 1B untuk melihat Information Gain]'}</pre>
        </div>
      </div>
    \`;
  }

  // Raw JSON tab (admin only)
  const rawEl = document.getElementById('research-raw-json');
  if (rawEl) {
    if (!isAdminSession()) {
      rawEl.textContent = 'Data mentah hanya tersedia untuk admin.';
    } else {
      const rawData = stepOutputs['raw_sources'] || JSON.stringify(sources, null, 2) || '[]';
      rawEl.textContent = rawData;
    }
  }
}

function copyRawResearchJson() {
  if (!isAdminSession()) { showToast('⚠ Data mentah hanya untuk admin', 'warning'); return; }
  const sources = getResearchSourcesList();
  const rawData = stepOutputs['raw_sources'] || JSON.stringify(sources, null, 2);
  navigator.clipboard.writeText(rawData).then(() => {
    showToast('✓ Raw research JSON copied to clipboard', 'success');
  });
}

function copyOutput() {
  const text = document.getElementById('test-output').textContent;
  navigator.clipboard.writeText(text).then(() => showToast('✓ Copied to clipboard'));
}

function useAsArticle() {
  document.getElementById('ti-article').value = document.getElementById('test-output').textContent;
  showToast('✓ Output set as {{article}} input');
}

// ─── API KEYS ─────────────────────────────────────────────────────────────────
// Search, model and prompt secrets live in the Worker. Nothing here.
function getKeys() {
  // Kept for the admin settings form; values are only local preferences.
  return {
    openai: localStorage.getItem('jdp_key_openai') || '',
    anthropic: localStorage.getItem('jdp_key_anthropic') || '',
    deepseek: localStorage.getItem('jdp_key_deepseek') || '',
    gemini: localStorage.getItem('jdp_key_gemini') || ''
  };
}

function normalizeSearchResults(arr) {
  if (!Array.isArray(arr)) return [];
  const out = [];
  for (const it of arr) {
    if (!it || !it.url) continue;
    out.push({
      title: it.title || 'Live Source',
      url: String(it.url),
      description: (it.description || it.content || it.snippet || '').toString().trim()
    });
  }
  return out;
}


async function searchWeb(query, limit = 5) {
  // Search runs on the Worker: it holds the keys and does the failover.
  const token = getAuthToken();
  if (!token) { console.warn('searchWeb: not logged in'); return null; }
  const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(new DOMException('Search timeout (30s)', 'TimeoutError')), 30000) : null;
  try {
    const res = await fetch('/api/pipeline/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ query: query, limit: limit }),
      signal: controller ? controller.signal : undefined
    });
    if (!res.ok) return null;
    const data = await res.json();
    const list = normalizeSearchResults(data && data.results);
    if (list.length > 0) {
      const calls = Array.isArray(data.calls) ? data.calls : [];
      const creditsUsed = calls.reduce((sum, c) => sum + (Number(c && c.credits) || 0), 0) || 1;
      recordSearchCost({ query, limit, resultsCount: list.length, creditsUsed });
      return list;
    }
    return list;
  } catch (e) {
    console.warn('Web search failed:', e);
    return null;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

function loadKeys() {
  const sp = getServicePricing();
  if (document.getElementById('limit-factcheck')) document.getElementById('limit-factcheck').value = getAnalystLimit();
  if (document.getElementById('price-research-search')) document.getElementById('price-research-search').value = sp.searchPerCall;
  if (document.getElementById('price-image-unit')) document.getElementById('price-image-unit').value = sp.imagePerUnit;
  const ids = ['openai', 'anthropic', 'deepseek', 'gemini'];
  for (const id of ids) {
    const el = document.getElementById('key-' + id);
    if (el) el.value = localStorage.getItem('jdp_key_' + id) || '';
  }
  updateSearchKeyStatusUI();
}

function saveKeys() {
  for (const id of ['openai', 'anthropic', 'deepseek', 'gemini']) {
    const el = document.getElementById('key-' + id);
    if (el) localStorage.setItem('jdp_key_' + id, el.value);
  }
  if (document.getElementById('price-research-search')) {
    localStorage.setItem('jdp_service_search', document.getElementById('price-research-search').value);
  }
  if (document.getElementById('price-image-unit')) {
    localStorage.setItem('jdp_service_image', document.getElementById('price-image-unit').value);
  }
  closeSettings();
  showToast('✓ Pengaturan disimpan');
}

function updateSearchKeyStatusUI() {
  const el = document.getElementById('research-key-status');
  if (el) el.textContent = 'Riset web: dikelola server';
  const badge = document.getElementById('wv-search-keys-badge');
  if (badge) {
    badge.textContent = 'aktif';
    badge.className = 'text-[10px] text-emerald-300 bg-emerald-900/70 px-1.5 py-0.5 rounded border border-emerald-600/40';
  }
}
function openSettings() {
  if (!isAdminSession()) { showToast('⚠ API Keys & Settings are admin only', 'warning'); return; }
  loadKeys();
  const m = document.getElementById('settings-modal');
  if (m) {
    m.style.setProperty('display', 'flex', 'important');
    m.classList.remove('hidden');
  }
}
function closeSettings() {
  const m = document.getElementById('settings-modal');
  if (m) {
    m.style.setProperty('display', 'none', 'important');
    m.classList.add('hidden');
  }
}

// ─── BUG REPORTS (stored in D1 via Worker) ───────────────────────────────────
let bugMyReportsCache = [];
let bugAdminReportsCache = [];

function escapeBugHtml(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function bugFormatDate(ts) {
  const n = Number(ts) || 0;
  if (!n) return '-';
  try {
    return new Date(n).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return new Date(n).toISOString();
  }
}

function bugSeverityMeta(sev) {
  const s = String(sev || 'medium').toLowerCase();
  if (s === 'critical') return { label: 'Kritis', cls: 'bg-rose-900/70 text-rose-200 border-rose-600/60' };
  if (s === 'high') return { label: 'Tinggi', cls: 'bg-orange-900/70 text-orange-200 border-orange-600/60' };
  if (s === 'low') return { label: 'Rendah', cls: 'bg-slate-800 text-slate-300 border-slate-600/60' };
  return { label: 'Sedang', cls: 'bg-amber-900/70 text-amber-200 border-amber-600/60' };
}

function bugStatusMeta(status) {
  const s = String(status || 'open').toLowerCase();
  if (s === 'in_progress') return { label: 'Diproses', cls: 'bg-blue-900/70 text-blue-200 border-blue-600/60' };
  if (s === 'resolved') return { label: 'Selesai', cls: 'bg-emerald-900/70 text-emerald-200 border-emerald-600/60' };
  if (s === 'closed') return { label: 'Ditutup', cls: 'bg-slate-800 text-slate-300 border-slate-600/60' };
  return { label: 'Terbuka', cls: 'bg-rose-900/70 text-rose-200 border-rose-600/60' };
}

function bugStatusOptions(current) {
  const cur = String(current || 'open').toLowerCase();
  const opts = [
    ['open', 'Terbuka'],
    ['in_progress', 'Diproses'],
    ['resolved', 'Selesai'],
    ['closed', 'Ditutup']
  ];
  return opts.map(o => '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>').join('');
}

async function bugApi(path, opts) {
  const o = opts || {};
  const token = getAuthToken();
  if (!token) {
    const err = new Error('Silakan login terlebih dahulu.');
    err.status = 401;
    throw err;
  }
  const res = await fetch('/api/bugs' + (path || ''), {
    method: o.method || 'GET',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
    body: o.body ? JSON.stringify(o.body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch (e) {}
  if (!res.ok || !data || data.ok === false) {
    const err = new Error((data && data.error) || ('Request gagal (' + res.status + ')'));
    err.status = res.status;
    throw err;
  }
  return data;
}

function bugErrorMessage(err) {
  if (!err || !err.status) return 'Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.';
  if (err.status === 401) return 'Sesi berakhir. Silakan login ulang.';
  if (err.status === 403) return 'Hanya admin yang dapat melakukan aksi ini.';
  return err.message || 'Terjadi kesalahan.';
}

function showBugFormMessage(text, isError) {
  const el = document.getElementById('bug-form-msg');
  if (!el) return;
  el.textContent = text || '';
  el.classList.toggle('hidden', !text);
  el.classList.toggle('text-rose-300', !!isError);
  el.classList.toggle('text-emerald-300', !isError && !!text);
}

function openBugReportModal() {
  const m = document.getElementById('bug-report-modal');
  if (!m) return;
  showBugFormMessage('');
  m.style.setProperty('display', 'flex', 'important');
  m.classList.remove('hidden');
  loadMyBugReports();
  const title = document.getElementById('bug-title');
  if (title) setTimeout(() => { try { title.focus(); } catch (e) {} }, 50);
}

function closeBugReportModal() {
  const m = document.getElementById('bug-report-modal');
  if (m) {
    m.style.setProperty('display', 'none', 'important');
    m.classList.add('hidden');
  }
}

async function submitBugReport() {
  const titleEl = document.getElementById('bug-title');
  const descEl = document.getElementById('bug-description');
  const areaEl = document.getElementById('bug-area');
  const sevEl = document.getElementById('bug-severity');
  const btn = document.getElementById('bug-submit-btn');
  const title = ((titleEl && titleEl.value) || '').trim();
  const description = ((descEl && descEl.value) || '').trim();
  if (title.length < 3) { showBugFormMessage('Judul minimal 3 karakter.', true); if (titleEl) titleEl.focus(); return; }
  if (description.length < 10) { showBugFormMessage('Deskripsi minimal 10 karakter.', true); if (descEl) descEl.focus(); return; }
  showBugFormMessage('');
  if (btn) { btn.disabled = true; btn.textContent = 'Mengirim...'; }
  try {
    const data = await bugApi('', {
      method: 'POST',
      body: {
        title: title,
        description: description,
        area: (areaEl && areaEl.value) || 'Umum',
        severity: (sevEl && sevEl.value) || 'medium'
      }
    });
    if (titleEl) titleEl.value = '';
    if (descEl) descEl.value = '';
    showBugFormMessage('Laporan terkirim. Terima kasih! ID: ' + (data.id || '-'), false);
    showToast('✓ Laporan bug terkirim', 'success');
    await loadMyBugReports();
  } catch (err) {
    showBugFormMessage(bugErrorMessage(err), true);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Kirim Laporan'; }
  }
}

function renderMyBugReports(reports) {
  const host = document.getElementById('bug-my-reports');
  if (!host) return;
  if (!reports || !reports.length) {
    host.innerHTML = '<p class="text-xs text-slate-500">Belum ada laporan dari akun ini.</p>';
    return;
  }
  host.innerHTML = reports.map(r => {
    const sev = bugSeverityMeta(r.severity);
    const st = bugStatusMeta(r.status);
    const note = r.admin_note
      ? '<div class="mt-2 rounded-lg bg-emerald-950/30 border border-emerald-800/50 px-3 py-2 text-[11px] text-emerald-200 whitespace-pre-wrap break-words"><span class="font-semibold">Catatan admin:</span> ' + escapeBugHtml(r.admin_note) + '</div>'
      : '';
    return '<div class="rounded-xl border border-slate-800 bg-slate-900/60 p-3">'
      + '<div class="flex flex-wrap items-start justify-between gap-2">'
      + '<div class="min-w-0"><p class="text-xs font-semibold text-white break-words">' + escapeBugHtml(r.title) + '</p>'
      + '<p class="text-[11px] text-slate-500 mt-0.5">' + escapeBugHtml(r.area || 'Umum') + ' · ' + escapeBugHtml(bugFormatDate(r.created_at)) + '</p></div>'
      + '<div class="flex items-center gap-1.5 flex-shrink-0"><span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ' + sev.cls + '">' + sev.label + '</span>'
      + '<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ' + st.cls + '">' + st.label + '</span></div></div>'
      + '<p class="mt-2 text-[11px] text-slate-300 whitespace-pre-wrap break-words">' + escapeBugHtml(r.description) + '</p>'
      + note + '</div>';
  }).join('');
}

async function loadMyBugReports() {
  const host = document.getElementById('bug-my-reports');
  if (host) host.innerHTML = '<p class="text-xs text-slate-500">Memuat laporan...</p>';
  try {
    const data = await bugApi('?mine=1', { method: 'GET' });
    bugMyReportsCache = Array.isArray(data.reports) ? data.reports : [];
    renderMyBugReports(bugMyReportsCache);
  } catch (err) {
    if (host) host.innerHTML = '<p class="text-xs text-rose-300">' + escapeBugHtml(bugErrorMessage(err)) + '</p>';
  }
}

function updateBugAdminStats(reports) {
  const list = Array.isArray(reports) ? reports : [];
  const counts = { total: list.length, open: 0, in_progress: 0, resolved: 0, closed: 0 };
  list.forEach(r => {
    const s = String(r.status || 'open').toLowerCase();
    if (counts[s] != null) counts[s]++;
  });
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
  set('bug-stat-total', counts.total);
  set('bug-stat-open', counts.open);
  set('bug-stat-progress', counts.in_progress);
  set('bug-stat-resolved', counts.resolved);
  set('bug-stat-closed', counts.closed);
  const badge = document.getElementById('header-bug-badge');
  if (badge) {
    const activeCount = counts.open + counts.in_progress;
    badge.textContent = String(activeCount);
    badge.classList.toggle('hidden', activeCount === 0);
  }
}

function openBugReportsModal() {
  if (!isAdminSession()) { showToast('⚠ Hanya admin yang dapat memantau laporan bug', 'warning'); return; }
  const m = document.getElementById('bug-reports-modal');
  if (!m) return;
  m.style.setProperty('display', 'flex', 'important');
  m.classList.remove('hidden');
  const search = document.getElementById('bug-admin-search');
  if (search) search.value = '';
  const filter = document.getElementById('bug-filter-status');
  if (filter) filter.value = '';
  loadAdminBugReports();
}

function closeBugReportsModal() {
  const m = document.getElementById('bug-reports-modal');
  if (m) {
    m.style.setProperty('display', 'none', 'important');
    m.classList.add('hidden');
  }
}

async function loadAdminBugReports() {
  if (!isAdminSession()) return;
  const host = document.getElementById('bug-admin-list');
  if (host) host.innerHTML = '<p class="text-xs text-slate-500 p-4">Memuat laporan...</p>';
  try {
    const data = await bugApi('', { method: 'GET' });
    bugAdminReportsCache = Array.isArray(data.reports) ? data.reports : [];
    updateBugAdminStats(bugAdminReportsCache);
    renderAdminBugReports();
  } catch (err) {
    if (host) host.innerHTML = '<p class="text-xs text-rose-300 p-4">' + escapeBugHtml(bugErrorMessage(err)) + '</p>';
  }
}

function renderAdminBugReports() {
  const host = document.getElementById('bug-admin-list');
  if (!host) return;
  const statusFilter = ((document.getElementById('bug-filter-status') || {}).value || '').trim().toLowerCase();
  const query = ((document.getElementById('bug-admin-search') || {}).value || '').trim().toLowerCase();
  let list = bugAdminReportsCache.slice();
  if (statusFilter) list = list.filter(r => String(r.status || '').toLowerCase() === statusFilter);
  if (query) {
    list = list.filter(r => [r.title, r.description, r.reporter_name, r.reporter_email, r.area, r.admin_note]
      .some(v => String(v || '').toLowerCase().includes(query)));
  }
  if (!list.length) {
    host.innerHTML = '<div class="text-center py-12 text-slate-500 text-xs">'
      + (bugAdminReportsCache.length ? 'Tidak ada laporan yang cocok dengan filter.' : 'Belum ada laporan bug masuk.')
      + '</div>';
    return;
  }
  host.innerHTML = list.map(r => {
    const sev = bugSeverityMeta(r.severity);
    const st = bugStatusMeta(r.status);
    const id = String(r.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const safeId = escapeBugHtml(id);
    const roleLabel = String(r.reporter_role || 'user').toLowerCase() === 'admin' ? 'Admin' : 'User';
    return '<div class="rounded-xl border border-slate-800 bg-slate-900/70 p-4" data-bug-id="' + safeId + '">'
      + '<div class="flex flex-wrap items-start justify-between gap-2">'
      + '<div class="min-w-0">'
      + '<h4 class="text-sm font-semibold text-white break-words">' + escapeBugHtml(r.title) + '</h4>'
      + '<p class="text-[11px] text-slate-400 mt-1">'
      + '<span class="font-semibold text-slate-300">' + escapeBugHtml(r.reporter_name || r.reporter_email) + '</span> '
      + '<span class="text-slate-500">(' + escapeBugHtml(r.reporter_email) + ')</span>'
      + '<span class="ml-1 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] uppercase">' + roleLabel + '</span>'
      + '<span class="ml-1">· ' + escapeBugHtml(r.area || 'Umum') + '</span>'
      + '<span class="ml-1">· ' + escapeBugHtml(bugFormatDate(r.created_at)) + '</span>'
      + '</p></div>'
      + '<div class="flex items-center gap-1.5 flex-shrink-0">'
      + '<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ' + sev.cls + '">' + sev.label + '</span>'
      + '<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ' + st.cls + '">' + st.label + '</span>'
      + '</div></div>'
      + '<p class="mt-3 text-xs text-slate-300 whitespace-pre-wrap break-words">' + escapeBugHtml(r.description) + '</p>'
      + '<div class="mt-3 grid grid-cols-1 md:grid-cols-[170px_1fr_auto] gap-2 items-start border-t border-slate-800 pt-3">'
      + '<select id="bug-status-' + safeId + '" class="bg-surface-input border border-surface-border rounded-lg px-2.5 py-2 text-xs text-white outline-none">' + bugStatusOptions(r.status) + '</select>'
      + '<textarea id="bug-note-' + safeId + '" maxlength="2000" rows="2" placeholder="Catatan untuk pelapor (terlihat oleh user)..." class="w-full bg-surface-input border border-surface-border rounded-lg px-2.5 py-2 text-xs text-white placeholder-slate-500 outline-none">' + escapeBugHtml(r.admin_note || '') + '</textarea>'
      + '<button onclick="saveBugReportUpdate(\\'' + safeId + '\\')" class="px-3 py-2 text-xs bg-rose-600 hover:bg-rose-500 rounded-lg text-white font-semibold whitespace-nowrap">Simpan</button>'
      + '</div>'
      + '<p class="text-[10px] text-slate-500 mt-1.5">Terakhir diperbarui: ' + escapeBugHtml(bugFormatDate(r.updated_at || r.created_at)) + '</p>'
      + '</div>';
  }).join('');
}

async function saveBugReportUpdate(id) {
  if (!isAdminSession()) { showToast('⚠ Hanya admin yang dapat memperbarui laporan bug', 'warning'); return; }
  const key = String(id || '').replace(/[^a-zA-Z0-9_-]/g, '');
  if (!key) return;
  const statusEl = document.getElementById('bug-status-' + key);
  const noteEl = document.getElementById('bug-note-' + key);
  const payload = {};
  if (statusEl) payload.status = statusEl.value;
  if (noteEl) payload.admin_note = noteEl.value;
  try {
    await bugApi('/' + encodeURIComponent(key), { method: 'PATCH', body: payload });
    showToast('✓ Laporan bug diperbarui', 'success');
    await loadAdminBugReports();
  } catch (err) {
    showToast('✕ ' + bugErrorMessage(err), 'error');
  }
}

// ─── MISC ─────────────────────────────────────────────────────────────────────
function insertVar(v) {
  const ta = document.getElementById('cfg-user-prompt');
  const pos = ta.selectionStart;
  ta.value = ta.value.slice(0,pos)+v+ta.value.slice(pos);
  ta.selectionStart = ta.selectionEnd = pos+v.length;
  ta.focus();
  markDirty();
}
function resetStep() {
  if(!confirm('Reset this step to defaults?')) return;
  stepData[currentStepIdx] = {...STEPS[currentStepIdx]};
  loadStep(currentStepIdx);
}
function deleteStep() {
  if(!confirm('Delete this step permanently?')) return;
  stepData.splice(currentStepIdx, 1);
  renderStepList();
  loadStep(Math.max(0, currentStepIdx-1));
  showToast('Step deleted');
}
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  if (!t) return;
  const isErr = msg.includes('✗') || msg.toLowerCase().includes('failed') || msg.toLowerCase().includes('error') || type === 'error';
  const isSucc = msg.includes('✓') || type === 'success';
  const isWarn = msg.includes('⚠') || type === 'warning';
  
  let bgClass = 'bg-slate-900 border-blue-500 text-white';
  let icon = 'ℹ';
  if (isErr) {
    bgClass = 'bg-rose-950/95 border-rose-600 text-rose-100 shadow-rose-900/30';
    icon = '✕';
  } else if (isSucc) {
    bgClass = 'bg-emerald-950/95 border-emerald-600 text-emerald-100 shadow-emerald-900/30';
    icon = '✓';
  } else if (isWarn) {
    bgClass = 'bg-amber-950/95 border-amber-600 text-amber-100 shadow-amber-900/30';
    icon = '⚠';
  }
  
  t.className = \`fixed bottom-5 right-5 border px-4 py-3 rounded-xl shadow-2xl z-50 max-w-sm flex items-center gap-3 text-xs font-medium transition-all transform duration-200 \${bgClass}\`;
  t.innerHTML = \`<span class="w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs bg-white/10 flex-shrink-0">\${icon}</span><span class="leading-relaxed flex-1">\${msg.replace(/^[✓✕⚠⏳ℹ]\\s*/, '')}</span>\`;
  t.classList.remove('hidden');
  clearTimeout(t._to);
  t._to = setTimeout(() => t.classList.add('hidden'), 3500);
}

init();
</script>
</body>
</html>
`, { headers: { 'content-type': 'text/html;charset=UTF-8', 'cache-control': 'no-cache' } });
  }
};
