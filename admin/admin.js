/* Espace d'administration du portfolio.
   Connexion « avec GitHub » via le fournisseur OAuth du projet Netlify, puis lecture et
   écriture des fichiers data/*.json du dépôt GitHub par l'API GitHub. */
(() => {
  'use strict';

  const CFG = {
    repo: 'hazharul/portfolio',
    branch: 'main',
    site: 'https://hazharul.github.io/portfolio/',
    netlifySite: 'portfolio-vs3w.netlify.app',
    authBase: 'https://api.netlify.com',
    api: 'https://api.github.com'
  };
  const TOKEN_KEY = 'portfolio-admin-token';
  const app = document.getElementById('app');

  /* ---------- Icônes ---------- */
  const IC = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-8"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21a3 3 0 0 1 0-6h2a3 3 0 0 0 3-3"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
    upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    pdf: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M14 4c3-1 6 0 6 0s1 3 0 6l-7 7-6-6Z"/><circle cx="15" cy="9" r="1.5"/>'
  };
  const GH = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
  const icon = n => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n] || ''}</svg>`;

  /* ---------- Petits outils DOM ---------- */
  function h(tag, props = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'value') el.value = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    return el;
  }
  const iconBtn = (name, title, onclick, cls = '') => h('button', { type: 'button', class: 'icon-btn ' + cls, title, 'aria-label': title, html: icon(name), onclick });

  function toast(msg, ms = 4000, html = false) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = h('div', { class: 'toast' });
    if (html) t.innerHTML = msg; else t.textContent = msg;
    document.body.append(t);
    setTimeout(() => t.remove(), ms);
  }

  /* ---------- État ---------- */
  const S = {
    token: null, user: null, lang: 'fr',
    files: {},            // nom -> { data, sha }
    dirty: new Set(),     // fichiers modifiés
    uploads: new Map(),   // chemin -> base64 (fichiers à envoyer)
    previews: new Map(),  // chemin -> dataURL (aperçu avant publication)
    open: new WeakSet(),  // éléments dépliés
    view: 'accueil'
  };
  try { S.token = localStorage.getItem(TOKEN_KEY); } catch (e) {}

  /* ---------- Textes bilingues ---------- */
  const isT = v => v && typeof v === 'object' && !Array.isArray(v);
  const T = v => isT(v) ? (v[S.lang] || v.fr || v.en || '') : (v ?? '');
  const getV = (obj, k, t) => {
    const v = obj[k];
    if (!t) return isT(v) ? (v.fr || '') : (v ?? '');
    return isT(v) ? (v[S.lang] || '') : (S.lang === 'fr' ? (v ?? '') : '');
  };
  const frOf = v => isT(v) ? (v.fr || '') : (v ?? '');
  const setV = (obj, k, t, val) => {
    if (!t) { obj[k] = val; return; }
    if (!isT(obj[k])) obj[k] = { fr: obj[k] ?? '', en: '' };
    obj[k][S.lang] = val;
  };

  /* ---------- Schéma des formulaires ---------- */
  const HEAD = [
    { k: 'titre', l: 'Titre de la section', t: 1 },
    { k: 'sous_titre', l: 'Sous-titre', t: 1 }
  ];
  const range = (a, b) => [a, b].filter(Boolean).join(' – ');
  const SECTION_NAMES = { chiffres: 'Chiffres clés', experiences: 'Expériences', projets: 'Projets', competences: 'Compétences', formations: 'Formation', certifications: 'Certifications, langues, intérêts', contact: 'Contact' };

  const SECTIONS = [
    { id: 'accueil', label: 'Tableau de bord', icon: 'home' },
    { grp: 'Contenu' },
    {
      id: 'profil', label: 'Profil et coordonnées', icon: 'user', desc: 'Nom, présentation, photo, CV et moyens de contact.',
      fields: [
        { k: 'prenom', l: 'Prénom' },
        { k: 'nom', l: 'Nom' },
        { k: 'badge', l: 'Badge au-dessus du nom', t: 1, full: 1, ph: 'Ex. : Apprenti ingénieur · ESIEE Paris – UGE' },
        { k: 'titre', l: 'Titre (affiché dans l’onglet du navigateur)', t: 1, full: 1 },
        { k: 'accroche', l: 'Présentation', type: 'textarea', t: 1, full: 1, hint: 'Entourez des mots de **deux étoiles** pour les écrire en gras.' },
        { k: 'photo', l: 'Photo', type: 'image' },
        { k: 'cv_pdf', l: 'CV à télécharger (PDF)', type: 'file', accept: 'application/pdf', t: 1, hint: 'Version anglaise vide = le CV français est proposé.' },
        { k: 'ville', l: 'Ville', t: 1 },
        { k: 'disponibilite', l: 'Disponibilité', t: 1, ph: 'Ex. : Apprentissage 2026 – 2029' },
        { k: 'permis', l: 'Permis', t: 1 },
        { k: 'email', l: 'E-mail', type: 'email' },
        { k: 'telephone', l: 'Téléphone', ph: '+33 7 00 00 00 00', hint: 'Laissez vide pour ne pas l’afficher.' },
        { k: 'linkedin', l: 'Lien LinkedIn', type: 'url' },
        {
          k: 'autres_liens', l: 'Autres liens (GitHub, site web…)', type: 'list', add: 'Ajouter un lien', empty: 'Aucun lien pour le moment.',
          sum: i => [T(i.libelle) || 'Nouveau lien', i.url],
          fields: [{ k: 'libelle', l: 'Texte du bouton', t: 1 }, { k: 'url', l: 'Adresse (https://…)', type: 'url' }]
        }
      ]
    },
    {
      id: 'chiffres', label: 'Chiffres clés', icon: 'chart', desc: 'Les encadrés affichés sous la présentation.',
      fields: [{
        k: 'items', l: 'Chiffres clés', type: 'list', add: 'Ajouter un chiffre clé', empty: 'Aucun chiffre clé : l’encadré est masqué sur le site.',
        sum: i => [T(i.valeur) || 'Nouveau chiffre', T(i.libelle)],
        fields: [{ k: 'valeur', l: 'Valeur (en grand)', t: 1, ph: 'Ex. : 2 ans' }, { k: 'libelle', l: 'Texte en dessous', t: 1, ph: 'Ex. : d’apprentissage chez L’Oréal' }]
      }]
    },
    {
      id: 'experiences', label: 'Expériences', icon: 'brief', desc: 'Postes, stages et emplois, avec vos missions.',
      fields: [...HEAD, {
        k: 'items', l: 'Expériences', type: 'list', add: 'Ajouter une expérience',
        sum: i => [T(i.poste) || 'Nouvelle expérience', [T(i.entreprise), range(T(i.debut), T(i.fin))].filter(Boolean).join(' · ')],
        fields: [
          { k: 'poste', l: 'Poste', t: 1 },
          { k: 'entreprise', l: 'Entreprise', t: 1 },
          { k: 'lieu', l: 'Ville' },
          { k: 'type', l: 'Type de contrat', t: 1, ph: 'Ex. : Apprentissage, Stage, CDD' },
          { k: 'debut', l: 'Début', t: 1, ph: 'Ex. : Sept. 2024' },
          { k: 'fin', l: 'Fin', t: 1, ph: 'Ex. : Août 2026 ou Aujourd’hui' },
          { k: 'missions', l: 'Missions et réalisations', type: 'strings', t: 1, full: 1, add: 'Ajouter une mission' }
        ]
      }]
    },
    {
      id: 'projets', label: 'Projets', icon: 'tool', desc: 'Vos réalisations et projets industriels.',
      fields: [...HEAD, {
        k: 'items', l: 'Projets', type: 'list', add: 'Ajouter un projet',
        sum: i => [T(i.titre) || 'Nouveau projet', T(i.annee)],
        fields: [
          { k: 'titre', l: 'Titre du projet', t: 1, full: 1 },
          { k: 'annee', l: 'Année' },
          {
            k: 'icone', l: 'Icône', type: 'select', options: [
              ['engrenage', 'Engrenage'], ['convoyeur', 'Convoyeur'], ['camera', 'Caméra'], ['graphique', 'Graphique'],
              ['outil', 'Outil'], ['usine', 'Usine'], ['logistique', 'Logistique'], ['ampoule', 'Idée']]
          },
          { k: 'description', l: 'Description courte', type: 'textarea', t: 1, full: 1 },
          { k: 'image', l: 'Image (remplace l’icône)', type: 'image', full: 1 },
          { k: 'points', l: 'Points clés', type: 'strings', t: 1, full: 1, add: 'Ajouter un point clé' }
        ]
      }]
    },
    {
      id: 'competences', label: 'Compétences', icon: 'star', desc: 'Compétences techniques, outils et savoir-être.',
      fields: [...HEAD, {
        k: 'groupes', l: 'Catégories de compétences', type: 'list', add: 'Ajouter une catégorie',
        sum: i => [T(i.titre) || 'Nouvelle catégorie', (i.items || []).length + ' compétence(s)'],
        fields: [
          { k: 'titre', l: 'Nom de la catégorie', t: 1, full: 1 },
          { k: 'items', l: 'Compétences', type: 'strings', t: 1, full: 1, add: 'Ajouter une compétence' }
        ]
      }]
    },
    {
      id: 'formations', label: 'Formation', icon: 'cap', desc: 'Diplômes, écoles et formations.',
      fields: [...HEAD, {
        k: 'items', l: 'Diplômes et formations', type: 'list', add: 'Ajouter une formation',
        sum: i => [T(i.diplome) || 'Nouvelle formation', [T(i.etablissement), range(T(i.debut), T(i.fin))].filter(Boolean).join(' · ')],
        fields: [
          { k: 'diplome', l: 'Diplôme / formation', t: 1, full: 1 },
          { k: 'etablissement', l: 'Établissement' },
          { k: 'lieu', l: 'Ville' },
          { k: 'debut', l: 'Début', ph: 'Ex. : 2024' },
          { k: 'fin', l: 'Fin', ph: 'Ex. : 2026' },
          { k: 'badge', l: 'Étiquette', t: 1, ph: 'Ex. : Obtenu, Mention Très Bien, En cours' },
          { k: 'obtenu', l: 'Étiquette en vert (diplôme obtenu)', type: 'toggle' },
          { k: 'details', l: 'Détails', t: 1, full: 1 }
        ]
      }]
    },
    {
      id: 'certifications', label: 'Certifications et langues', icon: 'award', desc: 'Certifications, langues et centres d’intérêt.',
      fields: [...HEAD,
        {
          k: 'items', l: 'Certifications', type: 'list', add: 'Ajouter une certification',
          sum: i => [T(i.titre) || 'Nouvelle certification', [T(i.annee), T(i.organisme)].filter(Boolean).join(' · ')],
          fields: [{ k: 'titre', l: 'Intitulé', t: 1, full: 1 }, { k: 'annee', l: 'Année' }, { k: 'organisme', l: 'Organisme', t: 1 }]
        },
        {
          k: 'langues', l: 'Langues', type: 'list', add: 'Ajouter une langue',
          sum: i => [T(i.langue) || 'Nouvelle langue', T(i.niveau)],
          fields: [{ k: 'langue', l: 'Langue', t: 1 }, { k: 'niveau', l: 'Niveau', t: 1 }]
        },
        { k: 'interets', l: 'Centres d’intérêt', type: 'strings', t: 1, add: 'Ajouter un centre d’intérêt', panel: 1 }
      ]
    },
    {
      id: 'contact', label: 'Bloc contact', icon: 'mail', desc: 'Le bloc d’appel au contact en bas de page.',
      fields: [{ k: 'titre', l: 'Titre', t: 1, full: 1 }, { k: 'texte', l: 'Texte', type: 'textarea', t: 1, full: 1 }]
    },
    { grp: 'Apparence' },
    {
      id: 'mise_en_page', label: 'Mise en page et style', icon: 'palette', desc: 'Ordre des sections, thème, couleurs, police.',
      fields: [
        {
          k: 'sections', l: 'Ordre et affichage des sections', type: 'list', add: 'Ajouter une section', noDup: 1,
          hint: 'Utilisez les flèches pour changer l’ordre. Décochez « Afficher » pour masquer une section.',
          sum: i => [SECTION_NAMES[i.section] || i.section || 'Section', i.visible === false ? 'Masquée' : 'Affichée'],
          hidden: i => i.visible === false,
          fields: [
            { k: 'section', l: 'Section', type: 'select', options: Object.entries(SECTION_NAMES) },
            { k: 'visible', l: 'Afficher sur le site', type: 'toggle', def: true }
          ]
        },
        { k: 'theme', l: 'Thème', type: 'select', options: [['auto', 'Automatique (suit l’appareil)'], ['clair', 'Clair'], ['sombre', 'Sombre']] },
        { k: 'police', l: 'Police', type: 'select', options: ['Inter', 'Poppins', 'Montserrat', 'Roboto', 'Lato', 'Open Sans', 'Source Sans 3', 'Nunito', 'Merriweather', 'Playfair Display'].map(x => [x, x]) },
        { k: 'couleur_principale', l: 'Couleur principale', type: 'color' },
        { k: 'couleur_secondaire', l: 'Couleur secondaire', type: 'color' },
        { k: 'taille_texte', l: 'Taille du texte (px)', type: 'number', min: 13, max: 20 },
        { k: 'arrondi', l: 'Arrondi des cartes (px)', type: 'number', min: 0, max: 30 },
        { k: 'largeur', l: 'Largeur maximale de la page (px)', type: 'number', min: 700, max: 1400, step: 20 },
        { k: 'espacement', l: 'Espace entre les sections (px)', type: 'number', min: 12, max: 120, step: 4 },
        { k: 'forme_photo', l: 'Forme de la photo', type: 'select', options: [['ronde', 'Ronde'], ['arrondie', 'Carré arrondi'], ['carree', 'Carrée']] }
      ]
    }
  ];
  const SEC = Object.fromEntries(SECTIONS.filter(s => s.id).map(s => [s.id, s]));
  const FILES = SECTIONS.filter(s => s.fields).map(s => s.id);

  /* ---------- API GitHub ---------- */
  async function gh(path, opts = {}) {
    const res = await fetch(CFG.api + path, {
      ...opts,
      headers: { Authorization: 'Bearer ' + S.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'X-GitHub-Api-Version': '2022-11-28' },
      cache: 'no-store'
    });
    if (!res.ok) {
      let m = ''; try { m = (await res.json()).message; } catch (e) {}
      const err = new Error(res.status + (m ? ' – ' + m : '')); err.status = res.status; throw err;
    }
    return res.status === 204 ? null : res.json();
  }
  const b64ToText = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\n/g, '')), c => c.charCodeAt(0)));
  function textToB64(str) {
    const bytes = new TextEncoder().encode(str); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  const contentsPath = p => `/repos/${CFG.repo}/contents/${p.split('/').map(encodeURIComponent).join('/')}`;

  async function loadAll() {
    await Promise.all(FILES.map(async f => {
      try {
        const r = await gh(contentsPath(`data/${f}.json`) + `?ref=${CFG.branch}`);
        S.files[f] = { data: JSON.parse(b64ToText(r.content)), sha: r.sha };
      } catch (e) {
        if (e.status === 404) S.files[f] = { data: {}, sha: undefined };
        else throw e;
      }
    }));
  }

  async function putFile(path, b64, message, sha) {
    if (sha === undefined) {
      try { sha = (await gh(contentsPath(path) + `?ref=${CFG.branch}`)).sha; } catch (e) { if (e.status !== 404) throw e; }
    }
    const r = await gh(contentsPath(path), { method: 'PUT', body: JSON.stringify({ message, content: b64, branch: CFG.branch, sha }) });
    return r.content.sha;
  }

  /* ---------- Connexion (GitHub via Netlify) ---------- */
  function startLogin(errEl) {
    const url = `${CFG.authBase}/auth?provider=github&site_id=${encodeURIComponent(CFG.netlifySite)}&scope=repo`;
    const w = 620, hh = 720;
    const left = window.screenX + (window.outerWidth - w) / 2, top = window.screenY + (window.outerHeight - hh) / 2;
    const popup = window.open(url, 'Netlify Authorization', `width=${w},height=${hh},left=${left},top=${top}`);
    if (!popup) { errEl.textContent = 'La fenêtre de connexion a été bloquée. Autorisez les fenêtres pop-up pour ce site.'; return; }
    errEl.textContent = '';
    let done = false;
    const hint = 'Si la petite fenêtre reste bloquée sur « Authorized », fermez-la puis cliquez à nouveau sur « Se connecter avec GitHub » : le deuxième essai passe directement.';
    const slow = setTimeout(() => { if (!done) errEl.textContent = hint; }, 9000);
    const watch = setInterval(() => {
      if (done) { clearInterval(watch); return; }
      if (popup.closed) { clearInterval(watch); clearTimeout(slow); errEl.textContent = 'Connexion non terminée. Cliquez à nouveau sur « Se connecter avec GitHub ».'; }
    }, 700);
    const onMsg = e => {
      if (e.origin !== CFG.authBase || typeof e.data !== 'string') return;
      if (e.data === 'authorizing:github') { popup.postMessage(e.data, e.origin); return; }
      const m = e.data.match(/^authorization:github:(success|error):(.+)$/s);
      if (!m) return;
      window.removeEventListener('message', onMsg);
      done = true; clearTimeout(slow); clearInterval(watch);
      try { popup.close(); } catch (er) {}
      let d = {}; try { d = JSON.parse(m[2]); } catch (er) {}
      if (m[1] === 'success' && d.token) {
        S.token = d.token;
        try { localStorage.setItem(TOKEN_KEY, d.token); } catch (er) {}
        boot();
      } else {
        errEl.textContent = 'Connexion refusée : ' + (d.message || d.error || 'erreur inconnue');
      }
    };
    window.addEventListener('message', onMsg);
  }

  function logout() {
    if (S.dirty.size && !confirm('Des modifications ne sont pas publiées. Se déconnecter quand même ?')) return;
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
    S.token = null; S.user = null; S.dirty.clear(); S.uploads.clear();
    showLogin();
  }

  function showLogin(msg = '') {
    const err = h('div', { class: 'login-err' }, msg);
    app.replaceChildren(h('div', { class: 'login' },
      h('div', { class: 'login-card' },
        h('img', { class: 'logo', src: '../assets/uploads/photo.jpg', alt: '', onerror: e => e.target.remove() }),
        h('h1', {}, 'Administration du portfolio'),
        h('p', {}, 'Connectez-vous avec votre compte GitHub pour modifier votre portfolio.'),
        h('button', { class: 'btn-gh', type: 'button', html: GH + '<span>Se connecter avec GitHub</span>', onclick: () => startLogin(err) }),
        err,
        h('div', { class: 'login-foot' }, h('a', { href: '../' }, '← Retour au site')))));
  }

  /* ---------- Démarrage ---------- */
  async function boot() {
    if (!S.token) { showLogin(); return; }
    app.replaceChildren(h('div', { class: 'boot' }, 'Chargement de vos données…'));
    try {
      S.user = await gh('/user');
      const repo = await gh(`/repos/${CFG.repo}`);
      if (repo.permissions && repo.permissions.push === false) throw Object.assign(new Error('Ce compte GitHub ne peut pas modifier le dépôt.'), { status: 403 });
      await loadAll();
    } catch (e) {
      if (e.status === 401) { try { localStorage.removeItem(TOKEN_KEY); } catch (er) {} S.token = null; showLogin('Votre session a expiré. Reconnectez-vous.'); return; }
      showLogin('Impossible de charger les données : ' + e.message);
      return;
    }
    const hv = location.hash.replace('#/', '');
    S.view = SEC[hv] ? hv : 'accueil';
    renderShell();
  }

  /* ---------- Interface ---------- */
  let els = {};
  function renderShell() {
    const nav = h('nav', { class: 'side-nav' });
    for (const s of SECTIONS) {
      if (s.grp) { nav.append(h('div', { class: 'grp' }, s.grp)); continue; }
      nav.append(h('button', { type: 'button', 'data-id': s.id, html: icon(s.icon) + `<span>${s.label}</span>`, onclick: () => go(s.id) }));
    }
    const P = (S.files.profil || {}).data || {};
    const side = h('aside', { class: 'side' },
      h('div', { class: 'side-head' },
        h('img', { src: photoSrc(P.photo), alt: '', onerror: e => { e.target.style.visibility = 'hidden'; } }),
        h('div', {}, h('b', {}, [P.prenom, P.nom].filter(Boolean).join(' ') || 'Portfolio'), h('small', {}, 'Administration'))),
      nav,
      h('div', { class: 'side-foot' },
        h('img', { src: S.user.avatar_url, alt: '' }),
        h('span', {}, S.user.name || S.user.login),
        h('button', { type: 'button', onclick: logout }, 'Déconnexion')));

    const status = h('span', { class: 'status' }, h('i'), 'Tout est publié');
    const pub = h('button', { class: 'btn pri', type: 'button', html: icon('rocket') + '<span>Publier</span>', onclick: publish, disabled: true });
    const langBox = h('div', { class: 'lang', role: 'group', 'aria-label': 'Langue modifiée' },
      ...['fr', 'en'].map(l => h('button', { type: 'button', 'data-l': l, class: S.lang === l ? 'on' : '', onclick: () => setLang(l), html: (l === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN') })));
    const title = h('h1');
    const top = h('header', { class: 'top' },
      h('button', { class: 'icon-btn menu-btn', type: 'button', html: icon('menu'), 'aria-label': 'Menu', onclick: () => side.classList.toggle('open') }),
      title, status, langBox,
      h('a', { class: 'btn', href: CFG.site, target: '_blank', rel: 'noopener', html: icon('ext') + '<span>Voir le site</span>', onclick: e => { e.currentTarget.href = CFG.site + '?lang=' + S.lang; } }),
      pub);
    const content = h('div', { class: 'content' });
    app.replaceChildren(h('div', { class: 'layout' }, side, h('main', { class: 'main' }, top, content)));
    els = { side, nav, status, pub, title, content, langBox };
    side.addEventListener('click', e => { if (e.target.closest('.side-nav button')) side.classList.remove('open'); });
    renderView();
  }

  function go(id) {
    S.view = id;
    history.replaceState(null, '', '#/' + id);
    renderView();
    window.scrollTo(0, 0);
  }

  function setLang(l) {
    S.lang = l;
    els.langBox.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
    const y = window.scrollY; renderView(); window.scrollTo(0, y);
  }

  function updateStatus() {
    const n = S.dirty.size + S.uploads.size;
    els.status.className = 'status' + (n ? ' dirty' : '');
    els.status.lastChild.textContent = n ? 'Modifications non publiées' : 'Tout est publié';
    els.pub.disabled = !n;
    els.nav.querySelectorAll('button').forEach(b => {
      b.classList.toggle('on', b.dataset.id === S.view);
      const has = S.dirty.has(b.dataset.id);
      const d = b.querySelector('.dot');
      if (has && !d) b.append(h('span', { class: 'dot', title: 'Modifié' }));
      if (!has && d) d.remove();
    });
  }
  function touch(file) { S.dirty.add(file); updateStatus(); }

  function photoSrc(p) {
    if (!p) return '';
    return S.previews.get(p) || (/^https?:/i.test(p) ? p : '../' + p);
  }

  function renderView() {
    const sec = SEC[S.view];
    els.title.innerHTML = icon(sec.icon) + '<span></span>';
    els.title.lastChild.textContent = sec.label;
    els.content.replaceChildren(S.view === 'accueil' ? dashboard() : sectionForm(sec));
    updateStatus();
  }

  function dashboard() {
    const P = (S.files.profil || {}).data || {};
    const wrap = h('div');
    wrap.append(h('div', { class: 'welcome' },
      P.photo ? h('img', { src: photoSrc(P.photo), alt: '' }) : null,
      h('div', {}, h('h2', {}, 'Bonjour ' + (P.prenom || S.user.login) + ' 👋'),
        h('p', {}, 'Choisissez une rubrique à modifier. Vos changements ne sont visibles sur le site qu’après avoir cliqué sur « Publier ».'))));
    const cards = h('div', { class: 'cards' });
    for (const s of SECTIONS) {
      if (!s.fields) continue;
      cards.append(h('button', { type: 'button', class: 'qcard', onclick: () => go(s.id) },
        h('span', { class: 'ic', html: icon(s.icon) }),
        h('span', {}, h('b', {}, s.label), h('small', {}, s.desc))));
    }
    wrap.append(cards);
    return wrap;
  }

  function sectionForm(sec) {
    const file = sec.id;
    const data = S.files[file].data;
    const wrap = h('div');
    const hasT = JSON.stringify(sec.fields).includes('"t":1');
    if (hasT) {
      wrap.append(h('div', { class: 'lang-note', html: icon('globe') + `<span>Vous modifiez la version <b>${S.lang === 'fr' ? 'française' : 'anglaise'}</b>. Les champs marqués <b>${S.lang.toUpperCase()}</b> changent selon la langue ; les autres sont communs. Changez de langue en haut à droite.</span>` }));
    }
    const simple = sec.fields.filter(f => f.type !== 'list' && !f.panel);
    const blocks = sec.fields.filter(f => f.type === 'list' || f.panel);
    if (simple.length) {
      const grid = h('div', { class: 'grid' }, simple.map(f => field(f, data, file)));
      wrap.append(h('section', { class: 'panel' },
        h('div', { class: 'panel-h' }, h('h2', {}, sec.id === 'mise_en_page' ? 'Style' : (blocks.length ? 'Informations générales' : sec.label))),
        h('div', { class: 'panel-b' }, grid)));
    }
    for (const f of blocks) {
      if (!Array.isArray(data[f.k])) data[f.k] = [];
      const count = h('small');
      const body = f.type === 'list' ? listField(f, data[f.k], file, () => { count.textContent = data[f.k].length + ' élément(s)'; }) : stringsField(f, data, file);
      if (f.type === 'list') count.textContent = data[f.k].length + ' élément(s)';
      wrap.append(h('section', { class: 'panel' },
        h('div', { class: 'panel-h' }, h('h2', {}, f.l), count),
        h('div', { class: 'panel-b' }, f.hint ? h('p', { class: 'hint', style: 'margin:0 0 14px;color:var(--muted)' }, f.hint) : null, body)));
    }
    return wrap;
  }

  /* ---------- Champs ---------- */
  function field(f, obj, file, onChange = () => {}) {
    const id = 'f' + Math.random().toString(36).slice(2, 9);
    const lab = h('label', { for: id }, f.l, f.t ? h('span', { class: 't' }, S.lang.toUpperCase()) : null);
    const wrapF = (ctrl, extra) => h('div', { class: 'f' + (f.full ? ' full' : '') }, lab, ctrl, extra || null, f.hint && f.type !== 'list' ? h('div', { class: 'hint' }, f.hint) : null);
    const changed = () => { touch(file); onChange(); };
    const ph = f.t && S.lang === 'en' && frOf(obj[f.k]) ? 'FR : ' + frOf(obj[f.k]) : (f.ph || '');

    switch (f.type) {
      case 'textarea': {
        const ta = h('textarea', { id, class: 'inp', placeholder: ph, rows: 4 });
        ta.value = getV(obj, f.k, f.t);
        ta.addEventListener('input', () => { setV(obj, f.k, f.t, ta.value); changed(); });
        return wrapF(ta);
      }
      case 'select': {
        const sel = h('select', { id, class: 'inp' }, f.options.map(([v, l]) => h('option', { value: v }, l)));
        sel.value = obj[f.k] ?? f.options[0][0];
        if (obj[f.k] === undefined) obj[f.k] = sel.value;
        sel.addEventListener('change', () => { obj[f.k] = sel.value; changed(); });
        return wrapF(sel);
      }
      case 'toggle': {
        if (obj[f.k] === undefined && f.def !== undefined) obj[f.k] = f.def;
        const cb = h('input', { type: 'checkbox', id });
        cb.checked = !!obj[f.k];
        cb.addEventListener('change', () => { obj[f.k] = cb.checked; changed(); });
        return h('div', { class: 'f' + (f.full ? ' full' : '') }, h('label', {}, f.l), h('label', { class: 'switch' }, cb, h('span', { class: 'tr' }), h('span', {}, 'Oui')));
      }
      case 'color': {
        const c = h('input', { type: 'color', id });
        const tx = h('input', { class: 'inp', value: obj[f.k] || '#1f4fd1', style: 'max-width:140px' });
        c.value = /^#[0-9a-f]{6}$/i.test(obj[f.k]) ? obj[f.k] : '#1f4fd1';
        c.addEventListener('input', () => { obj[f.k] = c.value; tx.value = c.value; changed(); });
        tx.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(tx.value)) { obj[f.k] = tx.value; c.value = tx.value; changed(); } });
        return wrapF(h('div', { class: 'color' }, c, tx));
      }
      case 'number': {
        const n = h('input', { type: 'number', id, class: 'inp', min: f.min, max: f.max, step: f.step || 1 });
        n.value = obj[f.k] ?? '';
        n.addEventListener('input', () => { obj[f.k] = n.value === '' ? undefined : Number(n.value); changed(); });
        return wrapF(n);
      }
      case 'image': case 'file':
        return wrapF(fileCtrl(f, obj, file, changed));
      default: {
        const inp = h('input', { id, class: 'inp', type: f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text', placeholder: ph });
        inp.value = getV(obj, f.k, f.t);
        inp.addEventListener('input', () => { setV(obj, f.k, f.t, inp.value); changed(); });
        return wrapF(inp);
      }
    }
  }

  function fileCtrl(f, obj, file, changed) {
    const isImg = f.type === 'image';
    const box = h('div', { class: 'file' });
    const draw = () => {
      const val = getV(obj, f.k, f.t);
      const thumb = h('div', { class: 'thumb' });
      if (val && isImg) thumb.append(h('img', { src: photoSrc(val), alt: '' })); else thumb.innerHTML = icon(isImg ? 'upload' : 'pdf');
      const fallback = f.t && S.lang === 'en' && !val && frOf(obj[f.k]) ? 'Le fichier français sera utilisé.' : 'Aucun fichier';
      const meta = h('div', { class: 'meta' }, h('b', {}, val ? val.split('/').pop() : fallback), val ? (S.uploads.has(val) ? 'Nouveau fichier : envoyé à la publication' : 'Fichier en ligne') : (isImg ? 'JPG, PNG ou WebP' : 'PDF'));
      const input = h('input', { type: 'file', accept: f.accept || (isImg ? 'image/jpeg,image/png,image/webp' : '*/*'), style: 'display:none' });
      input.addEventListener('change', async () => {
        const fl = input.files[0]; if (!fl) return;
        if (fl.size > 15 * 1024 * 1024) { toast('Fichier trop lourd (15 Mo maximum).'); return; }
        const dataUrl = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(fl); });
        const safe = fl.name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9._-]+/g, '-').toLowerCase();
        const path = `assets/uploads/${Date.now()}-${safe}`;
        S.uploads.set(path, String(dataUrl).split(',')[1]);
        S.previews.set(path, dataUrl);
        setV(obj, f.k, f.t, path);
        changed(); updateStatus(); draw();
      });
      box.replaceChildren(thumb, meta,
        h('button', { type: 'button', class: 'btn sm', html: icon('upload') + '<span>' + (val ? 'Remplacer' : 'Choisir') + '</span>', onclick: () => input.click() }),
        val ? iconBtn('trash', 'Retirer', () => { setV(obj, f.k, f.t, ''); changed(); draw(); }, 'del') : null,
        input);
    };
    draw();
    return box;
  }

  function stringsField(f, obj, file) {
    if (!Array.isArray(obj[f.k])) obj[f.k] = [];
    const arr = obj[f.k];
    const box = h('div', { class: 'strings' });
    const draw = (focusIdx) => {
      box.replaceChildren();
      arr.forEach((v, i) => {
        const inp = h('input', { class: 'inp', placeholder: f.t && S.lang === 'en' && frOf(v) ? 'FR : ' + frOf(v) : '' });
        inp.value = f.t ? (isT(v) ? (v[S.lang] || '') : (S.lang === 'fr' ? v : '')) : frOf(v);
        inp.addEventListener('input', () => {
          if (f.t) { if (!isT(arr[i])) arr[i] = { fr: arr[i] || '', en: '' }; arr[i][S.lang] = inp.value; } else arr[i] = inp.value;
          touch(file);
        });
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); arr.splice(i + 1, 0, f.t ? { fr: '', en: '' } : ''); touch(file); draw(i + 1); } });
        box.append(h('div', { class: 'srow' }, inp,
          h('div', { class: 'ord' },
            iconBtn('up', 'Monter', () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; touch(file); draw(); }),
            iconBtn('down', 'Descendre', () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; touch(file); draw(); })),
          iconBtn('trash', 'Supprimer', () => { arr.splice(i, 1); touch(file); draw(); }, 'del')));
        const [u, d] = box.lastChild.querySelectorAll('.ord .icon-btn');
        u.disabled = i === 0; d.disabled = i === arr.length - 1;
        if (focusIdx === i) setTimeout(() => inp.focus(), 0);
      });
      box.append(h('button', { type: 'button', class: 'btn add sm', html: icon('plus') + '<span>' + (f.add || 'Ajouter') + '</span>', onclick: () => { arr.push(f.t ? { fr: '', en: '' } : ''); touch(file); draw(arr.length - 1); } }));
    };
    draw();
    return f.panel ? box : h('div', { class: 'f full' }, h('label', {}, f.l, f.t ? h('span', { class: 't' }, S.lang.toUpperCase()) : null), box, h('div', { class: 'hint' }, 'Astuce : appuyez sur Entrée pour ajouter une ligne.'));
  }

  function newItem(f) {
    const o = {};
    for (const sf of f.fields) {
      if (sf.type === 'strings') o[sf.k] = [];
      else if (sf.type === 'toggle') o[sf.k] = sf.def ?? false;
      else if (sf.type === 'select') o[sf.k] = sf.options[0][0];
      else o[sf.k] = sf.t ? { fr: '', en: '' } : '';
    }
    return o;
  }

  function listField(f, arr, file, onCount) {
    const box = h('div', { class: 'items' });
    const draw = (focusItem) => {
      box.replaceChildren();
      if (!arr.length && f.empty) box.append(h('p', { style: 'color:var(--muted);margin:0 0 4px' }, f.empty));
      arr.forEach((it, i) => {
        if (!it || typeof it !== 'object') return;
        const [a, b] = f.sum(it);
        const sumB = h('b', {}, a), sumS = h('small', {}, b || '');
        const refreshSum = () => { const [x, y] = f.sum(it); sumB.textContent = x; sumS.textContent = y || ''; card.classList.toggle('hidden-item', !!(f.hidden && f.hidden(it))); };
        const body = h('div', { class: 'item-b' }, h('div', { class: 'grid' }, f.fields.map(sf => sf.type === 'strings' ? stringsField(sf, it, file) : field(sf, it, file, refreshSum))));
        const editBtn = h('button', { type: 'button', class: 'btn sm', html: icon('edit') + '<span>' + (S.open.has(it) ? 'Fermer' : 'Modifier') + '</span>' });
        const toggle = () => {
          const o = card.classList.toggle('open');
          if (o) S.open.add(it); else S.open.delete(it);
          editBtn.lastChild.textContent = o ? 'Fermer' : 'Modifier';
        };
        editBtn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
        const stop = fn => e => { e.stopPropagation(); fn(); };
        const up = iconBtn('up', 'Monter', stop(() => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; touch(file); draw(); }));
        const down = iconBtn('down', 'Descendre', stop(() => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; touch(file); draw(); }));
        up.disabled = i === 0; down.disabled = i === arr.length - 1;
        const card = h('div', { class: 'item' + (S.open.has(it) ? ' open' : '') + (f.hidden && f.hidden(it) ? ' hidden-item' : '') },
          h('div', { class: 'item-h', onclick: toggle },
            h('span', { class: 'num' }, i + 1),
            h('div', { class: 'sum' }, sumB, sumS),
            h('div', { class: 'acts' },
              editBtn, up, down,
              f.noDup ? null : iconBtn('copy', 'Dupliquer', stop(() => { const c = JSON.parse(JSON.stringify(it)); arr.splice(i + 1, 0, c); S.open.add(c); touch(file); draw(c); onCount(); })),
              iconBtn('trash', 'Supprimer', stop(() => { if (confirm('Supprimer « ' + (f.sum(it)[0] || 'cet élément') + ' » ?')) { arr.splice(i, 1); touch(file); draw(); onCount(); } }), 'del'))),
          body);
        box.append(card);
        if (focusItem === it) setTimeout(() => { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); const fi = card.querySelector('.item-b input, .item-b textarea'); if (fi) fi.focus({ preventScroll: true }); }, 30);
      });
      box.append(h('button', { type: 'button', class: 'btn add', html: icon('plus') + '<span>' + (f.add || 'Ajouter') + '</span>', onclick: () => { const it = newItem(f); arr.push(it); S.open.add(it); touch(file); draw(it); onCount(); } }));
    };
    draw();
    return box;
  }

  /* ---------- Publication ---------- */
  async function publish() {
    const btn = els.pub;
    btn.disabled = true;
    const lbl = btn.querySelector('span');
    try {
      const ups = [...S.uploads.entries()];
      let n = 0;
      for (const [path, b64] of ups) {
        lbl.textContent = `Envoi des fichiers (${++n}/${ups.length})…`;
        await putFile(path, b64, 'Ajout du fichier ' + path.split('/').pop());
        S.uploads.delete(path);
      }
      for (const f of [...S.dirty]) {
        lbl.textContent = 'Publication…';
        const json = JSON.stringify(S.files[f].data, (k, v) => v === undefined ? undefined : v, 2) + '\n';
        try {
          S.files[f].sha = await putFile(`data/${f}.json`, textToB64(json), 'Mise à jour : ' + SEC[f].label, S.files[f].sha);
        } catch (e) {
          if (e.status === 409) { // le fichier a changé ailleurs : on reprend la version actuelle du sha
            S.files[f].sha = await putFile(`data/${f}.json`, textToB64(json), 'Mise à jour : ' + SEC[f].label);
          } else throw e;
        }
        S.dirty.delete(f);
      }
      updateStatus();
      els.status.className = 'status ok'; els.status.lastChild.textContent = 'Publié';
      toast(`✅ Publié ! Le site sera à jour d’ici 1 à 3 minutes. <a href="${CFG.site}?lang=${S.lang}" target="_blank" rel="noopener">Voir le site</a>`, 7000, true);
    } catch (e) {
      if (e.status === 401) { toast('Session expirée : reconnectez-vous puis publiez à nouveau.', 7000); }
      else toast('❌ La publication a échoué : ' + e.message, 8000);
      updateStatus();
    } finally {
      lbl.textContent = 'Publier';
      btn.disabled = !(S.dirty.size + S.uploads.size);
    }
  }

  window.addEventListener('beforeunload', e => { if (S.dirty.size || S.uploads.size) { e.preventDefault(); e.returnValue = ''; } });
  boot();
})();
