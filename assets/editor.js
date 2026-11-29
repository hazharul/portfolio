/* Éditeur du portfolio : connexion GitHub, édition en place, styles, publication.
   Le jeton GitHub reste uniquement dans le navigateur de la personne connectée. */
(() => {
  'use strict';
  const REPO = 'hazharul/portfolio';
  const BRANCH = 'main';
  const API = 'https://api.github.com';
  const LS_KEY = 'portfolio-gh-token';
  const PAGE_PATH = 'index.html';
  const PHOTO_PATH = 'assets/photo.jpg';
  const CV_PATH = 'assets/CV-Azharul-HOQUE.pdf';
  const EDITABLE = 'nav .brand, nav ul, .hero-grid > div:last-child, .stats, main, footer';
  const BLOCKS = '.btn, .chip, .cert, .stat, li, .project, .card, .item, main > section, .stats, .meta > span';
  const FONTS = ['Inter', 'Poppins', 'Montserrat', 'Roboto', 'Lato', 'Open Sans', 'Source Sans 3', 'Nunito', 'Merriweather', 'Playfair Display'];

  const root = document.documentElement;
  const loginBtn = document.getElementById('login-btn');
  if (!loginBtn) return;

  const store = {
    get() { try { return localStorage.getItem(LS_KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(LS_KEY, v); } catch (e) {} },
    del() { try { localStorage.removeItem(LS_KEY); } catch (e) {} }
  };

  let token = store.get();
  let editing = false;
  let selected = null;
  let dirty = false;
  const pendingFiles = {}; // chemin -> { b64, label }

  const el = (tag, attrs = {}, html = '') => {
    const n = document.createElement(tag);
    n.setAttribute('data-editor-ui', '');
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (html) n.innerHTML = html;
    return n;
  };

  /* ---------- Styles de l'interface d'édition ---------- */
  document.head.appendChild(el('style', {}, `
  .ed-ui{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.4;color:#141a2b}
  .ed-ui *{box-sizing:border-box}
  .ed-ui button,.ed-ui select,.ed-ui input{font:inherit}
  .ed-btn{border:1px solid #d5dae6;background:#fff;color:#141a2b;border-radius:8px;padding:7px 11px;cursor:pointer;font-weight:600;white-space:nowrap}
  .ed-btn:hover{background:#f1f4fb}
  .ed-btn.pri{background:#1f4fd1;border-color:#1f4fd1;color:#fff}
  .ed-btn.pri:hover{background:#1a43b3}
  .ed-btn.danger{color:#c62828}
  .ed-btn:disabled{opacity:.5;cursor:default}
  .ed-overlay{position:fixed;inset:0;background:rgba(10,14,30,.55);z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px}
  .ed-modal{background:#fff;border-radius:16px;max-width:520px;width:100%;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.3);max-height:90vh;overflow:auto}
  .ed-modal h3{margin:0 0 8px;font-size:20px}
  .ed-modal p,.ed-modal li{color:#4a5368}
  .ed-modal ol{padding-left:20px;margin:10px 0}
  .ed-modal input[type=password]{width:100%;padding:10px 12px;border:1px solid #cdd3e1;border-radius:8px;margin:10px 0}
  .ed-modal .row{display:flex;gap:8px;justify-content:flex-end;margin-top:8px;flex-wrap:wrap}
  .ed-msg{font-size:13px;margin-top:6px;min-height:18px}
  .ed-msg.err{color:#c62828}.ed-msg.ok{color:#1b7f4b}
  .ed-bar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:900;background:#fff;border:1px solid #d5dae6;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 24px)}
  .ed-bar .lbl{font-weight:700;padding:0 6px;color:#1f4fd1}
  .ed-bar .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#bbb;margin-right:6px}
  .ed-bar .dot.on{background:#e8a317}
  .ed-blockbar{position:absolute;z-index:901;display:flex;gap:4px;background:#141a2b;padding:4px;border-radius:9px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
  .ed-blockbar button{background:transparent;border:0;color:#fff;padding:5px 8px;border-radius:6px;cursor:pointer;font-size:13px;white-space:nowrap}
  .ed-blockbar button:hover{background:rgba(255,255,255,.15)}
  .ed-blockbar .tag{color:#9fb3ff;font-size:12px;padding:5px 6px;font-weight:600}
  .ed-panel{position:fixed;top:72px;right:12px;z-index:950;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - 160px);overflow:auto;background:#fff;border:1px solid #d5dae6;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:16px}
  .ed-panel h4{margin:0 0 12px;font-size:16px;display:flex;justify-content:space-between;align-items:center}
  .ed-field{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:10px 0}
  .ed-field label{font-weight:500;color:#333}
  .ed-field select,.ed-field input[type=range]{width:160px}
  .ed-field select{padding:6px;border:1px solid #cdd3e1;border-radius:8px;background:#fff}
  .ed-field input[type=color]{width:46px;height:30px;border:1px solid #cdd3e1;border-radius:6px;padding:2px;background:#fff}
  .ed-field .val{font-size:12px;color:#777;min-width:42px;text-align:right}
  .ed-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:1100;background:#141a2b;color:#fff;padding:10px 16px;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.25);max-width:calc(100vw - 24px)}
  body.is-editing [contenteditable="true"]{outline:none}
  body.is-editing [contenteditable="true"] *:hover{outline:1px dashed rgba(31,79,209,.45);outline-offset:2px}
  body.is-editing .ed-selected{outline:2px solid #1f4fd1 !important;outline-offset:3px}
  body.is-editing .avatar{cursor:pointer;position:relative}
  body.is-editing{padding-bottom:90px}
  `));

  /* ---------- Outils ---------- */
  function toast(msg, ms = 3500) {
    const t = el('div', { class: 'ed-ui ed-toast' });
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  function b64FromText(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  function readFileB64(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve({ dataUrl: r.result, b64: String(r.result).split(',')[1] });
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  function pickFile(accept) {
    return new Promise(resolve => {
      const i = el('input', { type: 'file', accept });
      i.style.display = 'none';
      i.addEventListener('change', () => { resolve(i.files[0] || null); i.remove(); });
      document.body.appendChild(i);
      i.click();
    });
  }

  async function gh(path, opts = {}) {
    const res = await fetch(API + path, {
      ...opts,
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28'
      }
    });
    if (!res.ok) {
      let msg = res.status + '';
      try { msg += ' – ' + (await res.json()).message; } catch (e) {}
      const err = new Error(msg); err.status = res.status; throw err;
    }
    return res.status === 204 ? null : res.json();
  }

  async function putFile(path, b64, message) {
    let sha;
    try { sha = (await gh(`/repos/${REPO}/contents/${encodeURI(path)}?ref=${BRANCH}`)).sha; }
    catch (e) { if (e.status !== 404) throw e; }
    await gh(`/repos/${REPO}/contents/${encodeURI(path)}`, {
      method: 'PUT',
      body: JSON.stringify({ message, content: b64, branch: BRANCH, sha })
    });
  }

  function markDirty() {
    dirty = true;
    const s = document.querySelector('.ed-bar .state');
    if (s) s.innerHTML = '<span class="dot on"></span>Modifications non publiées';
    requestAnimationFrame(positionBlockbar);
  }

  /* ---------- Connexion ---------- */
  function updateLoginBtn() {
    loginBtn.textContent = editing ? 'Quitter l’édition' : (token ? 'Modifier' : 'Se connecter');
  }

  function openLogin() {
    const ov = el('div', { class: 'ed-ui ed-overlay' });
    ov.innerHTML = `
      <div class="ed-modal" role="dialog" aria-modal="true">
        <h3>Se connecter pour modifier</h3>
        <p>La connexion se fait avec une <b>clé d'accès GitHub</b> qui ne peut modifier que ce portfolio. Elle reste enregistrée uniquement dans ce navigateur.</p>
        <details>
          <summary style="cursor:pointer;font-weight:600;color:#1f4fd1">Comment obtenir ma clé (une seule fois)</summary>
          <ol>
            <li>Ouvrez <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a></li>
            <li><b>Token name</b> : « Portfolio » · <b>Expiration</b> : la durée de votre choix</li>
            <li><b>Repository access</b> : <i>Only select repositories</i> → <b>portfolio</b></li>
            <li><b>Permissions</b> → <i>Repository permissions</i> → <b>Contents</b> : <i>Read and write</i></li>
            <li>Cliquez sur <b>Generate token</b>, copiez la clé et collez-la ci-dessous.</li>
          </ol>
        </details>
        <input type="password" placeholder="github_pat_…" autocomplete="off" spellcheck="false">
        <div class="ed-msg"></div>
        <div class="row">
          <button class="ed-btn" data-act="cancel">Annuler</button>
          <button class="ed-btn pri" data-act="ok">Se connecter</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
    const input = ov.querySelector('input');
    const msg = ov.querySelector('.ed-msg');
    input.focus();
    const close = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    ov.querySelector('[data-act=cancel]').onclick = close;
    const submit = async () => {
      const t = input.value.trim();
      if (!t) { msg.className = 'ed-msg err'; msg.textContent = 'Collez votre clé GitHub.'; return; }
      msg.className = 'ed-msg'; msg.textContent = 'Vérification…';
      token = t;
      try {
        await gh(`/repos/${REPO}/contents/${PAGE_PATH}?ref=${BRANCH}`);
        store.set(t);
        close();
        toast('Connecté. Mode édition activé.');
        enterEdit();
      } catch (e) {
        token = null;
        msg.className = 'ed-msg err';
        msg.textContent = e.status === 401 ? 'Clé invalide ou expirée.' :
          e.status === 404 ? 'Cette clé n’a pas accès au dépôt « portfolio ».' : 'Erreur : ' + e.message;
      }
    };
    ov.querySelector('[data-act=ok]').onclick = submit;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  }

  function logout() {
    if (dirty && !confirm('Des modifications ne sont pas publiées. Se déconnecter quand même ?')) return;
    store.del(); token = null;
    exitEdit(true);
    toast('Déconnecté.');
  }

  loginBtn.addEventListener('click', () => {
    if (editing) exitEdit();
    else if (token) enterEdit();
    else openLogin();
  });

  /* ---------- Mode édition ---------- */
  let bar, blockbar, panel;

  function enterEdit() {
    editing = true;
    document.body.classList.add('is-editing');
    document.querySelectorAll(EDITABLE).forEach(n => {
      n.setAttribute('contenteditable', 'true');
      n.setAttribute('spellcheck', 'true');
    });
    buildBar();
    document.addEventListener('click', onClick, true);
    document.addEventListener('input', markDirty, true);
    window.addEventListener('resize', positionBlockbar);
    updateLoginBtn();
  }

  function exitEdit(force) {
    if (!force && dirty && !confirm('Des modifications ne sont pas publiées. Quitter et les perdre ?')) return;
    if (dirty) { dirty = false; location.reload(); return; }
    editing = false;
    document.body.classList.remove('is-editing');
    document.querySelectorAll('[contenteditable]').forEach(n => { n.removeAttribute('contenteditable'); n.removeAttribute('spellcheck'); });
    select(null);
    bar && bar.remove(); bar = null;
    panel && panel.remove(); panel = null;
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('input', markDirty, true);
    window.removeEventListener('resize', positionBlockbar);
    updateLoginBtn();
  }

  function buildBar() {
    bar = el('div', { class: 'ed-ui ed-bar' });
    bar.innerHTML = `
      <span class="lbl">✏️ Édition</span>
      <span class="state" style="font-size:12px;color:#666;padding:0 4px"><span class="dot"></span>Aucune modification</span>
      <button class="ed-btn" data-act="styles">🎨 Styles</button>
      <button class="ed-btn" data-act="cv">📄 Remplacer le CV</button>
      <button class="ed-btn pri" data-act="publish">🚀 Publier</button>
      <button class="ed-btn" data-act="discard">↺ Annuler</button>
      <button class="ed-btn" data-act="logout">Déconnexion</button>`;
    bar.querySelector('.state').innerHTML = '<span class="dot"></span>Aucune modification';
    bar.addEventListener('mousedown', e => e.preventDefault());
    bar.addEventListener('click', e => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'styles') toggleStyles();
      if (act === 'cv') replaceCV();
      if (act === 'publish') publish();
      if (act === 'discard') { if (!dirty || confirm('Annuler toutes les modifications non publiées ?')) { dirty = false; location.reload(); } }
      if (act === 'logout') logout();
    });
    document.body.appendChild(bar);
    toast('Cliquez sur un texte pour l’écrire, ou sur un bloc pour le déplacer, dupliquer ou supprimer.', 6000);
  }

  /* ---------- Sélection de blocs ---------- */
  function onClick(e) {
    if (e.target.closest('[data-editor-ui]')) return;
    if (e.target.closest('#login-btn')) return;
    const link = e.target.closest('a');
    if (link) e.preventDefault();
    if (e.target.closest('.avatar')) { e.preventDefault(); replacePhoto(); return; }
    const block = e.target.closest(BLOCKS);
    select(block && block.closest('nav, header, main, footer, .stats') ? block : null);
  }

  function select(node) {
    if (selected) selected.classList.remove('ed-selected');
    selected = node;
    if (blockbar) { blockbar.remove(); blockbar = null; }
    if (!node) return;
    node.classList.add('ed-selected');
    blockbar = el('div', { class: 'ed-ui ed-blockbar' });
    const isLink = node.tagName === 'A';
    const parent = node.parentElement && node.parentElement.closest(BLOCKS);
    blockbar.innerHTML = `
      <span class="tag">${blockName(node)}</span>
      <button data-act="up" title="Monter / vers la gauche">↑</button>
      <button data-act="down" title="Descendre / vers la droite">↓</button>
      <button data-act="dup" title="Dupliquer">⧉ Dupliquer</button>
      ${isLink ? '<button data-act="link" title="Modifier l’adresse du lien">🔗 Lien</button>' : ''}
      ${parent ? '<button data-act="parent" title="Sélectionner le bloc qui le contient">⤴ Bloc parent</button>' : ''}
      <button data-act="del" title="Supprimer">🗑</button>`;
    blockbar.addEventListener('mousedown', ev => ev.preventDefault());
    blockbar.addEventListener('click', ev => {
      const act = ev.target.closest('[data-act]')?.dataset.act;
      if (!act || !selected) return;
      const n = selected;
      if (act === 'up' && n.previousElementSibling) { n.parentNode.insertBefore(n, n.previousElementSibling); markDirty(); }
      if (act === 'down' && n.nextElementSibling) { n.parentNode.insertBefore(n.nextElementSibling, n); markDirty(); }
      if (act === 'dup') {
        const c = n.cloneNode(true);
        c.classList.remove('ed-selected');
        c.removeAttribute('id');
        c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
        n.after(c); markDirty(); select(c); return;
      }
      if (act === 'link') {
        const url = prompt('Adresse du lien (https://…, mailto:…, #section)', n.getAttribute('href') || '');
        if (url !== null) { n.setAttribute('href', url.trim()); markDirty(); }
      }
      if (act === 'parent') { select(parent); return; }
      if (act === 'del') {
        if (confirm('Supprimer ce bloc « ' + blockName(n) + ' » ?')) { select(null); n.remove(); markDirty(); return; }
      }
      positionBlockbar();
      n.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      [100, 400, 800].forEach(ms => setTimeout(positionBlockbar, ms));
    });
    document.body.appendChild(blockbar);
    positionBlockbar();
  }

  function blockName(n) {
    if (n.matches('main > section')) return 'Section';
    if (n.matches('.btn')) return 'Bouton';
    if (n.matches('.chip')) return 'Compétence';
    if (n.matches('.cert')) return 'Certification';
    if (n.matches('.stats')) return 'Chiffres clés';
    if (n.matches('.stat')) return 'Chiffre clé';
    if (n.matches('li')) return 'Ligne';
    if (n.matches('.item')) return 'Élément';
    if (n.matches('.project')) return 'Projet';
    if (n.matches('.card')) return 'Carte';
    if (n.matches('.meta > span')) return 'Info';
    return 'Bloc';
  }

  function positionBlockbar() {
    if (!blockbar || !selected) return;
    const r = selected.getBoundingClientRect();
    const top = r.top + window.scrollY - blockbar.offsetHeight - 8;
    const maxLeft = document.documentElement.clientWidth - blockbar.offsetWidth - 8;
    blockbar.style.top = Math.max(window.scrollY + 64, top) + 'px';
    blockbar.style.left = Math.max(8, Math.min(r.left + window.scrollX, maxLeft)) + 'px';
  }

  /* ---------- Fichiers : photo et CV ---------- */
  async function replacePhoto() {
    const f = await pickFile('image/jpeg,image/png,image/webp');
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) { toast('Image trop lourde (5 Mo maximum).'); return; }
    const { dataUrl, b64 } = await readFileB64(f);
    document.querySelectorAll('.avatar img').forEach(i => i.src = dataUrl);
    pendingFiles[PHOTO_PATH] = { b64, label: 'photo' };
    markDirty();
    toast('Nouvelle photo prête. Cliquez sur « Publier » pour l’enregistrer.');
  }

  async function replaceCV() {
    const f = await pickFile('application/pdf');
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { toast('PDF trop lourd (20 Mo maximum).'); return; }
    const { b64 } = await readFileB64(f);
    pendingFiles[CV_PATH] = { b64, label: 'CV' };
    markDirty();
    toast('Nouveau CV « ' + f.name + ' » prêt. Cliquez sur « Publier ».');
  }

  /* ---------- Panneau de styles ---------- */
  const cssVar = name => getComputedStyle(root).getPropertyValue(name).trim();
  const setVar = (name, val) => { root.style.setProperty(name, val); markDirty(); };

  function toggleStyles() {
    if (panel) { panel.remove(); panel = null; return; }
    panel = el('div', { class: 'ed-ui ed-panel' });
    const fontNow = (cssVar('--font') || 'Inter').replace(/['"]/g, '');
    const num = (v, d) => parseFloat(v) || d;
    panel.innerHTML = `
      <h4>🎨 Styles <button class="ed-btn" data-act="close" style="padding:3px 9px">✕</button></h4>
      <div class="ed-field"><label>Thème</label>
        <select data-k="theme">
          <option value="">Automatique</option><option value="light">Clair</option><option value="dark">Sombre</option>
        </select></div>
      <div class="ed-field"><label>Couleur principale</label><input type="color" data-k="--accent-l" value="${toHex(cssVar('--accent-l'))}"></div>
      <div class="ed-field"><label>Couleur secondaire</label><input type="color" data-k="--accent-2-l" value="${toHex(cssVar('--accent-2-l'))}"></div>
      <div class="ed-field"><label>Police</label>
        <select data-k="font">${FONTS.map(f => `<option${f === fontNow ? ' selected' : ''}>${f}</option>`).join('')}</select></div>
      <div class="ed-field"><label>Taille du texte</label><input type="range" min="14" max="19" step="0.5" data-k="--fs" data-u="px" value="${num(cssVar('--fs'), 16)}"><span class="val"></span></div>
      <div class="ed-field"><label>Arrondi des cartes</label><input type="range" min="0" max="28" step="1" data-k="--radius" data-u="px" value="${num(cssVar('--radius'), 16)}"><span class="val"></span></div>
      <div class="ed-field"><label>Largeur de page</label><input type="range" min="760" max="1320" step="20" data-k="--maxw" data-u="px" value="${num(cssVar('--maxw'), 1040)}"><span class="val"></span></div>
      <div class="ed-field"><label>Espace entre sections</label><input type="range" min="16" max="96" step="4" data-k="--space" data-u="px" value="${num(cssVar('--space'), 48)}"><span class="val"></span></div>
      <div class="ed-field"><label>Forme de la photo</label>
        <select data-k="--avatar-radius">
          <option value="50%">Ronde</option><option value="24px">Carré arrondi</option><option value="6px">Carrée</option>
        </select></div>
      <div class="row" style="display:flex;justify-content:space-between;margin-top:14px">
        <button class="ed-btn danger" data-act="reset">Styles par défaut</button>
        <button class="ed-btn" data-act="close">Fermer</button>
      </div>
      <p style="font-size:12px;color:#777;margin:12px 0 0">Les changements s’affichent tout de suite. Pensez à cliquer sur « Publier ».</p>`;
    panel.querySelector('[data-k=theme]').value = root.dataset.theme || '';
    panel.querySelector('[data-k="--avatar-radius"]').value = cssVar('--avatar-radius') || '50%';
    const showVal = r => { const v = r.parentElement.querySelector('.val'); if (v) v.textContent = r.value + (r.dataset.u || ''); };
    panel.querySelectorAll('input[type=range]').forEach(showVal);
    panel.addEventListener('input', e => {
      const t = e.target, k = t.dataset.k;
      if (!k) return;
      if (k === 'theme') { if (t.value) root.dataset.theme = t.value; else delete root.dataset.theme; markDirty(); return; }
      if (k === 'font') { setFont(t.value); return; }
      setVar(k, t.value + (t.dataset.u || ''));
      if (t.type === 'range') showVal(t);
    });
    panel.addEventListener('change', e => { if (e.target.tagName === 'SELECT') e.target.dispatchEvent(new Event('input', { bubbles: true })); });
    panel.addEventListener('click', e => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'close') toggleStyles();
      if (act === 'reset' && confirm('Revenir aux styles d’origine ?')) {
        root.removeAttribute('style'); delete root.dataset.theme; setFont('Inter'); markDirty();
        toggleStyles(); toggleStyles();
      }
    });
    document.body.appendChild(panel);
  }

  function setFont(name) {
    const link = document.getElementById('font-link');
    if (link) link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(name).replace(/%20/g, '+') + ':wght@400;500;600;700;800&display=swap';
    if (name === 'Inter') root.style.removeProperty('--font');
    else root.style.setProperty('--font', "'" + name + "'");
    markDirty();
  }

  function toHex(c) {
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const d = document.createElement('div'); d.style.color = c; document.body.appendChild(d);
    const m = getComputedStyle(d).color.match(/\d+/g); d.remove();
    if (!m) return '#1f4fd1';
    return '#' + m.slice(0, 3).map(x => (+x).toString(16).padStart(2, '0')).join('');
  }

  /* ---------- Publication ---------- */
  function cleanHTML() {
    const clone = root.cloneNode(true);
    clone.querySelectorAll('[data-editor-ui]').forEach(n => n.remove());
    clone.querySelectorAll('[contenteditable]').forEach(n => n.removeAttribute('contenteditable'));
    clone.querySelectorAll('[spellcheck]').forEach(n => n.removeAttribute('spellcheck'));
    clone.querySelectorAll('.ed-selected').forEach(n => n.classList.remove('ed-selected'));
    clone.querySelector('body').classList.remove('is-editing');
    clone.querySelectorAll('[class=""]').forEach(n => n.removeAttribute('class'));
    if (!clone.getAttribute('style')) clone.removeAttribute('style');
    const btn = clone.querySelector('#login-btn'); if (btn) btn.textContent = 'Se connecter';
    if (pendingFiles[PHOTO_PATH]) clone.querySelectorAll('.avatar img').forEach(i => i.setAttribute('src', PHOTO_PATH + '?v=' + Date.now()));
    else clone.querySelectorAll('.avatar img').forEach(i => { if (i.getAttribute('src').startsWith('data:')) i.setAttribute('src', PHOTO_PATH); });
    return '<!doctype html>\n' + clone.outerHTML + '\n';
  }

  async function publish() {
    if (!dirty) { toast('Rien à publier pour l’instant.'); return; }
    const btn = bar.querySelector('[data-act=publish]');
    btn.disabled = true; btn.textContent = 'Publication…';
    select(null);
    try {
      for (const [path, f] of Object.entries(pendingFiles)) {
        await putFile(path, f.b64, 'Mise à jour : ' + f.label);
        delete pendingFiles[path];
      }
      await putFile(PAGE_PATH, b64FromText(cleanHTML()), 'Mise à jour du portfolio depuis l’éditeur');
      dirty = false;
      bar.querySelector('.state').innerHTML = '<span class="dot"></span>Publié';
      toast('✅ Publié ! Le site public sera à jour d’ici 1 à 3 minutes.', 6000);
    } catch (e) {
      if (e.status === 401) { store.del(); toast('Votre clé a expiré ou a été révoquée. Reconnectez-vous.', 7000); }
      else toast('❌ Échec de la publication : ' + e.message, 8000);
    } finally {
      btn.disabled = false; btn.textContent = '🚀 Publier';
    }
  }

  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  updateLoginBtn();
})();
