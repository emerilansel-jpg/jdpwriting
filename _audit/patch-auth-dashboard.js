#!/usr/bin/env node
// Patch admin-ui.html: add login + signup dashboard (user signup, admin default login only)
const fs = require('fs');

const FILE = 'admin-ui.html';
let html = fs.readFileSync(FILE, 'utf8');

const authMarkup = `<!-- AUTH DASHBOARD: LOGIN / SIGNUP -->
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
        <!-- Role Tabs -->
        <div class="grid grid-cols-2 gap-1 bg-slate-900/90 border border-surface-border rounded-lg p-1 mb-5 text-xs">
          <button id="auth-role-user-btn" type="button" onclick="switchAuthRole('user')" class="px-3 py-2 rounded-md font-semibold transition-all bg-blue-600 text-white">User</button>
          <button id="auth-role-admin-btn" type="button" onclick="switchAuthRole('admin')" class="px-3 py-2 rounded-md font-semibold transition-all text-slate-400 hover:text-slate-200">Admin</button>
        </div>

        <!-- USER PANEL -->
        <div id="auth-panel-user">
          <div class="grid grid-cols-2 gap-1 bg-slate-900/70 border border-surface-border rounded-lg p-1 mb-4 text-xs">
            <button id="auth-user-login-tab" type="button" onclick="switchAuthMode('login')" class="px-3 py-1.5 rounded-md font-semibold transition-all bg-slate-700 text-white">Login</button>
            <button id="auth-user-signup-tab" type="button" onclick="switchAuthMode('signup')" class="px-3 py-1.5 rounded-md font-semibold transition-all text-slate-400 hover:text-slate-200">Sign Up</button>
          </div>

          <!-- User Login -->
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

          <!-- User Signup -->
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

        <!-- ADMIN PANEL (login only, default admin already exists) -->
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
      <p class="text-center text-[11px] text-slate-500 mt-4">Accounts are stored in this browser (localStorage).</p>
    </div>
  </div>
</div>

`;

// Replace login modal block
const modalStart = html.indexOf('<!-- LOGIN MODAL -->');
const topBar = html.indexOf('<!-- TOP BAR -->');
if (modalStart < 0 || topBar < 0 || topBar <= modalStart) {
  console.error('ERROR: login modal markers not found');
  process.exit(1);
}
html = html.slice(0, modalStart) + authMarkup + html.slice(topBar);

// Add user badge in header before logout button
const logoutBtnMarker = '<button onclick="doLogout()" class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" title="Lock session">';
const userBadge = `<!-- Signed-in user badge -->
    <span id="user-badge" class="hidden items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/70 border border-surface-border text-xs text-slate-300" title="Signed in"></span>
    `;
if (!html.includes(logoutBtnMarker)) {
  console.error('ERROR: logout button marker not found');
  process.exit(1);
}
html = html.replace(logoutBtnMarker, userBadge + logoutBtnMarker);

// Replace auth JS block
const authJs = `// ─── AUTH (LOGIN + SIGNUP DASHBOARD: USER & ADMIN) ──────────────────────────
// Default admin account (admin signup not allowed). Keep legacy passwords valid.
const VALID_PASSWORDS = ['ansel+123', 'jdp+123', 'jdp123', 'ansel123', 'jdp', 'ansel'];
const DEFAULT_ADMIN_EMAIL = 'admin@jdpwriter.com';
const DEFAULT_ADMIN_NAME = 'Admin';
const AUTH_KEY = 'jdp_admin_auth'; // legacy flag
const SESSION_KEY = 'jdp_auth_session_v1';
const USERS_KEY = 'jdp_users_v1';
const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.role && s.email) return s;
    }
  } catch {}
  if (localStorage.getItem(AUTH_KEY) === '1') {
    return { role: 'admin', email: DEFAULT_ADMIN_EMAIL, name: DEFAULT_ADMIN_NAME };
  }
  return null;
}

function isAdminSession() {
  const s = getSession();
  return !!(s && s.role === 'admin');
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch { return []; }
}

function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

async function hashPassword(email, password) {
  const data = (String(email || '').trim().toLowerCase()) + ':' + String(password || '');
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {}
  // Fallback for non-secure contexts (file://)
  let h = 5381;
  for (let i = 0; i < data.length; i++) h = ((h << 5) + h + data.charCodeAt(i)) >>> 0;
  return 'fallback:' + h.toString(16);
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
  document.body.dataset.role = session ? session.role : '';
  const devBtn = document.getElementById('mode-dev-btn');
  if (devBtn) devBtn.style.display = isAdmin ? '' : 'none';
  document.querySelectorAll('button[onclick="openSettings()"]').forEach(btn => {
    btn.style.display = isAdmin ? '' : 'none';
  });
}

function checkAuth() {
  const session = getSession();
  if (session) {
    applyAuthUI(session);
    hideAuthScreen();
    return true;
  }
  applyAuthUI(null);
  showAuthScreen();
  return false;
}

async function doLogin() {
  const adminPanelVisible = !document.getElementById('auth-panel-admin')?.classList.contains('hidden');
  const role = adminPanelVisible ? 'admin' : 'user';
  showAuthMessage('');

  if (role === 'admin') {
    const email = (document.getElementById('admin-email')?.value || '').trim().toLowerCase();
    const pass = (document.getElementById('admin-password')?.value || '').trim().toLowerCase();
    if (email !== DEFAULT_ADMIN_EMAIL) {
      showAuthMessage('Admin email must be ' + DEFAULT_ADMIN_EMAIL + '. Admin sign up is disabled.', true);
      return;
    }
    if (!VALID_PASSWORDS.includes(pass)) {
      showAuthMessage('Incorrect admin password. Please try again.', true);
      const p = document.getElementById('admin-password');
      if (p) { p.value = ''; p.focus(); }
      return;
    }
    const session = { role: 'admin', email: DEFAULT_ADMIN_EMAIL, name: DEFAULT_ADMIN_NAME };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    localStorage.removeItem(AUTH_KEY);
    finishLogin(session);
    return;
  }

  const email = (document.getElementById('user-login-email')?.value || '').trim().toLowerCase();
  const password = document.getElementById('user-login-password')?.value || '';
  if (!email || !password) { showAuthMessage('Enter your email and password.', true); return; }
  const user = loadUsers().find(u => u.email === email);
  const hash = await hashPassword(email, password);
  if (!user || user.passwordHash !== hash) {
    showAuthMessage('Incorrect email or password.', true);
    const p = document.getElementById('user-login-password');
    if (p) { p.value = ''; p.focus(); }
    return;
  }
  const session = { role: 'user', email: user.email, name: user.name };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  finishLogin(session);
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

  const users = loadUsers();
  if (users.some(u => u.email === email)) {
    showAuthMessage('Email is already registered. Please login.', true);
    return;
  }
  const passwordHash = await hashPassword(email, password);
  users.push({ name, email, passwordHash, role: 'user', createdAt: new Date().toISOString() });
  try {
    saveUsers(users);
  } catch {
    showAuthMessage('Could not save account in this browser.', true);
    return;
  }
  const session = { role: 'user', email, name };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  finishLogin(session);
  showToast('✓ Account created. Welcome, ' + name + '!', 'success');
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
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(AUTH_KEY);
  applyAuthUI(null);
  showAuthScreen();
  switchAuthRole('user');
  switchAuthMode('login');
  showToast('✓ Logged out');
}

`;

const authStart = html.indexOf('// ─── AUTH ───');
const nextSection = html.indexOf('// ─── UI MODE & WRITER/DEV SYNC');
if (authStart < 0 || nextSection < 0 || nextSection <= authStart) {
  console.error('ERROR: auth JS markers not found');
  process.exit(1);
}
html = html.slice(0, authStart) + authJs + html.slice(nextSection);

// Guard developer mode for non-admin
const switchModeGuard = 'function switchUIMode(mode) {\n  currentUIMode = mode;';
const switchModeGuardCRLF = 'function switchUIMode(mode) {\r\n  currentUIMode = mode;';
const guardCode = (eol) => 'function switchUIMode(mode) {' + eol + '  if (mode === \'developer\' && !isAdminSession()) { showToast(\'⚠ Developer Mode is admin only\', \'warning\'); mode = \'writer\'; }' + eol + '  currentUIMode = mode;';
if (html.includes(switchModeGuard)) {
  html = html.replace(switchModeGuard, guardCode('\n'));
} else if (html.includes(switchModeGuardCRLF)) {
  html = html.replace(switchModeGuardCRLF, guardCode('\r\n'));
} else {
  console.error('ERROR: switchUIMode marker not found');
  process.exit(1);
}

// Guard settings for non-admin
const settingsMarker = 'function openSettings() {\n  loadKeys();';
const settingsMarkerCRLF = 'function openSettings() {\r\n  loadKeys();';
const settingsGuard = (eol) => 'function openSettings() {' + eol + '  if (!isAdminSession()) { showToast(\'⚠ API Keys & Settings are admin only\', \'warning\'); return; }' + eol + '  loadKeys();';
if (html.includes(settingsMarker)) {
  html = html.replace(settingsMarker, settingsGuard('\n'));
} else if (html.includes(settingsMarkerCRLF)) {
  html = html.replace(settingsMarkerCRLF, settingsGuard('\r\n'));
} else {
  console.error('ERROR: openSettings marker not found');
  process.exit(1);
}

fs.writeFileSync(FILE, html, 'utf8');
console.log('Patched', FILE, '->', html.length, 'chars');
