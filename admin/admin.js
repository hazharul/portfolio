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
  const BUILD = '29/11 18h41';
  const BASE = window.PORTFOLIO_BASE || '../';
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else start();
  function start() {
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
    sort: '<path d="M3 6h13M3 12h9M3 18h5"/><path d="m17 15 3 3 3-3M20 18V6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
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
    view: 'accueil',
    badges: new Set(),    // étiquettes de traduction à rafraîchir
    newIds: new Set()     // identifiants créés et pas encore publiés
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
    afterTextEdit(obj, k);
  };
  /* Après une saisie : en français -> traduction anglaise automatique ; en anglais -> le texte devient « manuel » */
  function afterTextEdit(obj, k) {
    const v = obj[k];
    if (!isT(v)) return;
    if (S.lang === 'en') { delete v.auto; delete v.stale; refreshTrCount(); return; }
    if (!v.fr || !v.fr.trim()) { if (v.auto) { v.en = ''; } delete v.stale; refreshTrCount(); return; }
    if (!v.en || v.auto) { v.auto = true; scheduleTr(obj, k); }
    else v.stale = true;           /* anglais écrit à la main : on le signale « à mettre à jour » */
    refreshTrCount();
  }

  /* ---------- Schéma des formulaires ---------- */
  const C = window.CATALOG;
  const HEAD = [
    { k: 'titre', l: 'Titre de la section', t: 1 },
    { k: 'sous_titre', l: 'Sous-titre', t: 1 }
  ];
  const rangeOf = it => C.fmtRange(it.debut, it.fin, it.en_cours, S.lang);
  const contractOf = it => it.contrat && it.contrat !== 'autre' ? C.contrats[it.contrat][S.lang] : '';
  /* Liaisons entre formations, expériences et projets */
  const itemsOf = f => (((S.files[f] || {}).data || {}).items) || [];
  const LINK = {
    formations: { label: it => T(it.diplome) || 'Formation sans titre', icon: '🎓', prefix: 'f-' },
    experiences: { label: it => (T(it.poste) || 'Expérience') + (T(it.entreprise) ? ' — ' + T(it.entreprise) : ''), icon: '💼', prefix: 'e-' },
    projets: { label: it => T(it.titre) || 'Projet sans titre', icon: '🛠️', prefix: 'p-' },
    certifications: { label: it => T(it.titre) || 'Certification sans titre', icon: '📜', prefix: 'c-' }
  };
  const byId = (f, id) => id ? itemsOf(f).find(x => x.id === id) : null;
  const formationOf = it => { const fo = byId('formations', it.formation_id); return fo ? '🎓 ' + LINK.formations.label(fo) : 'Sans formation liée'; };
  const countLinks = (it, src, key, word) => { const n = itemsOf(src).filter(x => it.id && x[key] === it.id).length; return n ? n + ' ' + word + (n > 1 ? 's' : '') : ''; };
  const expCount = it => {
    const x = [countLinks(it, 'experiences', 'formation_id', 'expérience'), countLinks(it, 'projets', 'formation_id', 'projet'), countLinks(it, 'certifications', 'formation_id', 'certification')].filter(Boolean);
    return x.length ? '🔗 ' + x.join(', ') : 'Aucune liaison';
  };
  const certState = it => {
    if (C.isExpired(it.expiration)) return '⛔ Expirée (masquée sur le site)';
    const e = C.fmtDate(it.expiration, S.lang);
    return e ? '⏳ Valable jusqu’à ' + e : '';
  };
  const certLinks = it => [byId('experiences', it.experience_id) && '💼 ' + T(byId('experiences', it.experience_id).poste), byId('formations', it.formation_id) && '🎓 ' + T(byId('formations', it.formation_id).diplome)].filter(Boolean).join(' · ');
  const projLinks = it => {
    const x = [it.entreprise && '🏢 ' + it.entreprise, byId('experiences', it.experience_id) && '💼 ' + T(byId('experiences', it.experience_id).poste), byId('formations', it.formation_id) && '🎓 ' + T(byId('formations', it.formation_id).diplome)].filter(Boolean);
    return x.length ? x.join(' · ') : 'Aucune liaison';
  };
  const SECTION_NAMES = {
    recherche: 'Ce que je recherche', chiffres: 'Chiffres clés', experiences: 'Expériences', projets: 'Projets',
    competences: 'Compétences', formations: 'Formation', certifications: 'Certifications, langues, intérêts',
    libres: 'Sections libres', contact: 'Contact'
  };
  const YEARS = { min: 1990, max: 2045 };

  const SECTIONS = [
    { id: 'accueil', label: 'Tableau de bord', icon: 'home' },
    { id: 'assistant', label: 'Assistant IA', icon: 'spark', desc: 'Demandez une modification en langage naturel : l’IA la prépare, vous validez.' },
    { grp: 'Contenu' },
    {
      id: 'profil', label: 'Profil et coordonnées', icon: 'user', desc: 'Nom, présentation, photo, CV, contact et ce que vous recherchez.',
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
        { k: 'telephone', l: 'Téléphone', type: 'tel', ph: '06 12 34 56 78', hint: 'Tapez votre numéro comme vous voulez : il est mis au bon format automatiquement. Laissez vide pour ne pas l’afficher.' },
        { k: 'linkedin', l: 'Lien LinkedIn', type: 'url', ph: 'https://www.linkedin.com/in/…' },
        {
          k: 'recherche', l: 'Ce que je recherche (encart pour les recruteurs)', type: 'group',
          hint: 'Un encart bien visible en haut de votre page qui dit aux recruteurs ce que vous cherchez. C’est l’un des éléments qui fait le plus la différence.',
          fields: [
            { k: 'afficher', l: 'Afficher cet encart', type: 'toggle', def: true, full: 1 },
            { k: 'poste', l: 'Poste ou contrat recherché', t: 1, full: 1, ph: 'Ex. : Contrat d’apprentissage – Ingénieur Génie Industriel' },
            { k: 'duree', l: 'Durée et dates', t: 1, ph: 'Ex. : 36 mois · 2026 – 2029' },
            { k: 'rythme', l: 'Rythme école / entreprise', t: 1, ph: 'Ex. : 3 semaines entreprise / 1 semaine école' },
            { k: 'domaines', l: 'Domaines qui m’intéressent', t: 1, full: 1, ph: 'Ex. : Maintenance, amélioration continue, supply chain' },
            { k: 'zone', l: 'Zone géographique', t: 1, ph: 'Ex. : Île-de-France' }
          ]
        },
        {
          k: 'autres_liens', l: 'Autres liens (GitHub, site web…)', type: 'list', add: 'Ajouter un lien', empty: 'Aucun autre lien pour le moment.',
          sum: i => [T(i.libelle) || (C.liens[i.type] || C.liens.autre)[S.lang], i.url],
          fields: [
            { k: 'type', l: 'Type de lien', type: 'select', options: Object.entries(C.liens).map(([k, v]) => [k, v.fr]) },
            { k: 'url', l: 'Adresse (https://…)', type: 'url' },
            { k: 'libelle', l: 'Texte du bouton (facultatif)', t: 1, full: 1, hint: 'Vide = le nom du type de lien.' }
          ]
        }
      ]
    },
    {
      id: 'chiffres', label: 'Chiffres clés', icon: 'chart', desc: 'Les petits encadrés « chiffre + texte » sous votre présentation.',
      explain: 1,
      fields: [{
        k: 'items', l: 'Encadrés', type: 'list', add: 'Ajouter un encadré', empty: 'Aucun encadré : rien ne s’affiche sur le site.',
        sum: i => [T(i.valeur) || 'Nouvel encadré', T(i.libelle)],
        fields: [{ k: 'valeur', l: 'Ce qui s’écrit en grand', t: 1, ph: 'Ex. : 2 ans' }, { k: 'libelle', l: 'Le petit texte en dessous', t: 1, ph: 'Ex. : d’apprentissage chez L’Oréal' }]
      }]
    },
    {
      id: 'experiences', label: 'Expériences', icon: 'brief', desc: 'Postes, stages, alternances et jobs, avec vos missions.',
      fields: [...HEAD, {
        k: 'items', l: 'Expériences', type: 'list', add: 'Ajouter une expérience', auto: ['debut', 'fin'], hideable: 1, idPrefix: 'e-',
        sum: i => [T(i.poste) || 'Nouvelle expérience', [T(i.entreprise), contractOf(i), rangeOf(i), formationOf(i)].filter(Boolean).join(' · ')],
        fields: [
          { k: 'poste', l: 'Poste', t: 1, ph: 'Ex. : Technicien de maintenance' },
          { k: 'entreprise', l: 'Entreprise', t: 1 },
          { k: 'contrat', l: 'Type de contrat', type: 'contract' },
          { k: 'precision', l: 'Précision (facultatif)', t: 1, ph: 'Ex. : BTS MS, 2 mois…' },
          { k: 'lieu', l: 'Ville' },
          { k: 'formation_id', l: 'Formation liée (alternance, stage…)', type: 'link', target: 'formations', hint: 'La formation suivie pendant cette expérience. Elle s’affiche aussi sur la fiche de la formation.' },
          { k: 'en_cours', l: 'J’occupe ce poste actuellement', type: 'toggle', def: false, redraw: 1 },
          { k: 'debut', l: 'Date de début', type: 'monthyear' },
          { k: 'fin', l: 'Date de fin', type: 'monthyear', showIf: it => !it.en_cours },
          { k: '_projets', l: 'Projets menés pendant cette expérience', type: 'backlinks', source: 'projets', key: 'experience_id', full: 1 },
          { k: '_certifs', l: 'Certifications liées à cette expérience', type: 'backlinks', source: 'certifications', key: 'experience_id', full: 1 },
          { k: 'missions', l: 'Missions et réalisations', type: 'strings', t: 1, full: 1, add: 'Ajouter une mission', hint: 'Conseil : commencez par un verbe d’action et donnez un résultat chiffré si possible (ex. « Réduit de 20 % les arrêts de la ligne 3 »).' }
        ]
      }]
    },
    {
      id: 'projets', label: 'Projets', icon: 'tool', desc: 'Vos réalisations et projets industriels.',
      fields: [...HEAD, {
        k: 'items', l: 'Projets', type: 'list', add: 'Ajouter un projet', hideable: 1, idPrefix: 'p-',
        sum: i => [T(i.titre) || 'Nouveau projet', [i.annee, projLinks(i)].filter(Boolean).join(' · ')],
        fields: [
          { k: 'titre', l: 'Titre du projet', t: 1, full: 1 },
          { k: 'annee', l: 'Année', type: 'year' },
          {
            k: 'icone', l: 'Icône', type: 'select', options: [
              ['engrenage', 'Engrenage'], ['convoyeur', 'Convoyeur'], ['camera', 'Caméra'], ['graphique', 'Graphique'],
              ['outil', 'Outil'], ['usine', 'Usine'], ['logistique', 'Logistique'], ['ampoule', 'Idée']]
          },
          { k: 'entreprise', l: 'Entreprise', type: 'company', ph: 'Ex. : L’Oréal', hint: 'Choisissez une entreprise de vos expériences ou tapez-en une autre.' },
          { k: 'experience_id', l: 'Expérience professionnelle liée', type: 'link', target: 'experiences', empty: '— Aucune expérience liée —' },
          { k: 'formation_id', l: 'Formation / études liées', type: 'link', target: 'formations', full: 1 },
          { k: 'description', l: 'Contexte (facultatif)', type: 'textarea', t: 1, full: 1, ph: 'Le problème de départ, en une ou deux phrases.' },
          { k: 'points', l: 'Ce que j’ai fait', type: 'strings', t: 1, full: 1, add: 'Ajouter une action' },
          { k: 'resultat', l: 'Résultat / impact (facultatif)', t: 1, full: 1, ph: 'Ex. : –30 % d’erreurs de contrôle, poste accessible à 4 opérateurs' },
          { k: 'image', l: 'Image (remplace l’icône)', type: 'image', full: 1 }
        ]
      }]
    },
    {
      id: 'competences', label: 'Compétences', icon: 'star', desc: 'Compétences techniques, outils et savoir-être.',
      fields: [...HEAD, {
        k: 'groupes', l: 'Catégories de compétences', type: 'list', add: 'Ajouter une catégorie',
        sum: i => [T(i.titre) || 'Nouvelle catégorie', (i.items || []).length + ' compétence(s)'],
        fields: [
          { k: 'titre', l: 'Nom de la catégorie', t: 1, full: 1, ph: 'Ex. : Techniques, Outils, Savoir-être' },
          { k: 'items', l: 'Compétences', type: 'skills', full: 1 }
        ]
      }]
    },
    {
      id: 'formations', label: 'Formation', icon: 'cap', desc: 'Diplômes, écoles et formations.',
      fields: [...HEAD, {
        k: 'items', l: 'Diplômes et formations', type: 'list', add: 'Ajouter une formation', auto: ['debut', 'fin'], hideable: 1, idPrefix: 'f-',
        sum: i => [T(i.diplome) || 'Nouvelle formation', [T(i.etablissement), i.apprentissage ? C.contrats.apprentissage[S.lang] : '', rangeOf(i), expCount(i)].filter(Boolean).join(' · ')],
        fields: [
          { k: 'diplome', l: 'Diplôme / formation', t: 1, full: 1 },
          { k: 'etablissement', l: 'Établissement' },
          { k: 'lieu', l: 'Ville' },
          { k: 'apprentissage', l: 'En apprentissage (alternance)', type: 'toggle', def: false },
          { k: 'en_cours', l: 'Formation en cours', type: 'toggle', def: false },
          { k: 'debut', l: 'Date de début', type: 'monthyear' },
          { k: 'fin', l: 'Date de fin (ou fin prévue)', type: 'monthyear' },
          { k: 'obtenu', l: 'Diplôme obtenu', type: 'toggle', def: false },
          { k: 'badge', l: 'Mention ou étiquette (facultatif)', t: 1, ph: 'Ex. : Mention Très Bien' },
          { k: 'details', l: 'Détails', t: 1, full: 1, ph: 'Ex. : Spécialité Supply Chain et Numérique' },
          { k: '_liens', l: 'Expériences liées à cette formation', type: 'backlinks', source: 'experiences', key: 'formation_id', full: 1, hint: 'Le lien est le même que celui choisi dans la fiche de l’expérience : modifier l’un modifie l’autre.' },
          { k: '_projets', l: 'Projets liés à cette formation', type: 'backlinks', source: 'projets', key: 'formation_id', full: 1 },
          { k: '_certifs', l: 'Certifications liées à cette formation', type: 'backlinks', source: 'certifications', key: 'formation_id', full: 1 }
        ]
      }]
    },
    {
      id: 'certifications', label: 'Certifications et langues', icon: 'award', desc: 'Certifications, langues et centres d’intérêt.',
      fields: [...HEAD,
        {
          k: 'items', l: 'Certifications', type: 'list', add: 'Ajouter une certification', auto: ['date', 'date'], hideable: 1, idPrefix: 'c-',
          sum: i => [T(i.titre) || 'Nouvelle certification', [C.fmtDate(i.date, S.lang), T(i.organisme), certState(i), certLinks(i)].filter(Boolean).join(' · ')],
          hidden: i => C.isExpired(i.expiration),
          fields: [
            { k: 'titre', l: 'Intitulé', t: 1, full: 1 },
            { k: 'organisme', l: 'Organisme de formation', t: 1, full: 1 },
            { k: 'date', l: 'Date d’obtention', type: 'monthyear', hint: 'Le mois est facultatif.' },
            { k: 'expiration', l: 'Date d’expiration (facultatif)', type: 'monthyear', hint: 'Laissez vide si elle n’expire pas. Une fois la date passée, la certification n’apparaît plus sur le site.' },
            { k: 'experience_id', l: 'Expérience liée', type: 'link', target: 'experiences', empty: '— Aucune expérience liée —' },
            { k: 'formation_id', l: 'Formation liée', type: 'link', target: 'formations' },
            { k: 'description', l: 'Description (facultatif)', type: 'textarea', t: 1, full: 1 }
          ]
        },
        {
          k: 'langues', l: 'Langues', type: 'list', add: 'Ajouter une langue',
          sum: i => [T(i.langue) || 'Nouvelle langue', T(i.niveau)],
          fields: [{ k: 'langue', l: 'Langue', t: 1 }, { k: 'niveau', l: 'Niveau', t: 1, ph: 'Ex. : B2, courant, langue maternelle' }]
        },
        { k: 'interets', l: 'Centres d’intérêt', type: 'strings', t: 1, add: 'Ajouter un centre d’intérêt', panel: 1 }
      ]
    },
    {
      id: 'libres', label: 'Sections libres', icon: 'plus', desc: 'Créez vos propres rubriques : bénévolat, associations, sport, prix…',
      fields: [{
        k: 'sections', l: 'Mes sections', type: 'list', add: 'Créer une section', hideable: 1, empty: 'Aucune section libre. Cliquez sur « Créer une section » pour en ajouter une.',
        sum: i => [T(i.titre) || 'Nouvelle section', (i.elements || []).length + ' élément(s)'],
        fields: [
          { k: 'titre', l: 'Titre de la section', t: 1, ph: 'Ex. : Engagements associatifs' },
          { k: 'sous_titre', l: 'Sous-titre (facultatif)', t: 1 },
          {
            k: 'elements', l: 'Éléments', type: 'list', add: 'Ajouter un élément', full: 1,
            sum: i => [T(i.titre) || 'Nouvel élément', T(i.date)],
            fields: [
              { k: 'titre', l: 'Titre', t: 1 },
              { k: 'date', l: 'Date ou période', t: 1, ph: 'Ex. : 2024 – 2025' },
              { k: 'sous_titre', l: 'Lieu / organisme', t: 1, full: 1 },
              { k: 'description', l: 'Description', type: 'textarea', t: 1, full: 1 }
            ]
          }
        ]
      }]
    },
    {
      id: 'contact', label: 'Bloc contact', icon: 'mail', desc: 'Le bloc d’appel au contact en bas de page.',
      fields: [{ k: 'titre', l: 'Titre', t: 1, full: 1 }, { k: 'texte', l: 'Texte', type: 'textarea', t: 1, full: 1 }]
    },
    { grp: 'Organisation' },
    { id: 'liaisons', label: 'Liaisons', icon: 'link', desc: 'Schéma visuel des liens entre formations, expériences et projets.' },
    { grp: 'Apparence' },
    {
      id: 'mise_en_page', label: 'Mise en page et style', icon: 'palette', desc: 'Ordre des sections, thème, couleurs, police.',
      fields: [
        {
          k: 'sections', l: 'Ordre et affichage des sections', type: 'list', add: 'Ajouter une section', noDup: 1,
          hint: 'Utilisez les flèches pour changer l’ordre des sections sur la page. Cliquez sur l’œil pour masquer ou afficher une section.',
          sum: i => [SECTION_NAMES[i.section] || i.section || 'Section', i.visible === false ? 'Masquée' : 'Affichée'],
          hidden: i => i.visible === false, eyeKey: 'visible',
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
  const newId = p => p + Math.random().toString(16).slice(2, 8);
  function unlinkAll(id) {
    for (const [src, keys] of [['experiences', ['formation_id']], ['projets', ['formation_id', 'experience_id']], ['certifications', ['formation_id', 'experience_id']]])
      for (const x of itemsOf(src)) for (const k of keys) if (x[k] === id) { x[k] = ''; touch(src); }
  }
  function ensureId(item, prefix) { if (item && !item.id) { item.id = newId(prefix); S.newIds.add(item.id); } return item && item.id; }
  const FILES = SECTIONS.filter(s => s.fields).map(s => s.id);

  /* ---------- Traduction automatique FR -> EN ----------
     1) Claude (qualité professionnelle) si une clé Claude est enregistrée sur cet appareil ;
     2) sinon, une traduction automatique de base. Aucun serveur n'est nécessaire. */
  const CLAUDE_KEY = 'portfolio-claude-key';
  const getClaudeKey = () => { try { return localStorage.getItem(CLAUDE_KEY) || ''; } catch (e) { return ''; } };
  const TR = { busy: 0, warned: false };
  const TR_SYSTEM = `You are a professional translator who specialises in CVs, LinkedIn profiles and portfolios for engineering students.
You translate French text from the personal portfolio website of a French industrial-engineering apprentice into natural, fluent English that a native-speaking recruiter would find polished and idiomatic.
Rules:
- Write the way a native English speaker writes a CV: concise, active, professional. Never translate word for word; never sound machine-translated.
- Keep the same meaning, tone and level of detail. Do not add or remove information.
- CV bullet points stay bullet-style phrases, without a full stop unless the source has one.
- Keep proper nouns, company and school names, brand and product names and acronyms (L'Oréal, ESIEE Paris, Université Gustave Eiffel, 5S, Lean, SST, PIX...). Translate GMAO as CMMS.
- French qualifications: keep the French name and add a short English gloss only where a recruiter would not understand it, e.g. "BTS (2-year technical degree)".
- Dates: English month abbreviations (Jan, Feb, Mar...).
- Keep **double-asterisk** markers around the same words and keep line breaks.
- If a text is already English, a number, or untranslatable, return it unchanged.
- Return exactly one translation per input text, in the same order.`;
  async function claudeTranslate(texts, key) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-beta': 'server-side-fallback-2026-07-01',
        'anthropic-dangerous-direct-browser-access': 'true',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-opus-5-5',
        max_tokens: 16000,
        fallbacks: 'default',
        system: TR_SYSTEM,
        output_config: {
          effort: 'low',
          format: { type: 'json_schema', schema: { type: 'object', properties: { translations: { type: 'array', items: { type: 'string' } } }, required: ['translations'], additionalProperties: false } }
        },
        messages: [{ role: 'user', content: `Translate each French text in this JSON array into English. Answer with {"translations": [...]} containing exactly ${texts.length} strings in the same order.\n\n${JSON.stringify(texts)}` }]
      })
    });
    if (!res.ok) {
      let m = ''; try { m = (await res.json()).error.message; } catch (e) {}
      throw Object.assign(new Error('Claude ' + res.status + (m ? ' – ' + m : '')), { status: res.status });
    }
    const r = await res.json();
    if (r.stop_reason === 'refusal') throw new Error('Claude a refusé cette traduction');
    const out = JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join('')).translations;
    if (!Array.isArray(out) || out.length !== texts.length) throw new Error('réponse Claude incomplète');
    return out;
  }
  async function basicTranslate(text) {
    const prot = text.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const res = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=en&dt=t&q=' + encodeURIComponent(prot));
    if (!res.ok) throw new Error('traduction de base ' + res.status);
    const j = await res.json();
    return (j[0] || []).map(x => x[0]).join('').replace(/<\s*b\s*>\s*/gi, '**').replace(/\s*<\s*\/\s*b\s*>/gi, '**');
  }
  /* Fournisseurs d'IA : Gemini (clé gratuite Google) ou Claude (payant), clés gardées dans ce navigateur */
  const GEMINI_KEY = 'portfolio-gemini-key';
  const getGeminiKey = () => { try { return localStorage.getItem(GEMINI_KEY) || ''; } catch (e) { return ''; } };
  const aiProvider = () => getClaudeKey() ? 'claude' : getGeminiKey() ? 'gemini' : null;
  const GEMINI_MODELS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.0-flash'];
  let geminiModel = null;
  async function geminiJSON(system, msgs, key) {
    const models = geminiModel ? [geminiModel] : GEMINI_MODELS;
    let lastErr;
    for (const m of models) {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: msgs.map(x => ({ role: x.role === 'assistant' ? 'model' : 'user', parts: [{ text: x.text }] })),
          generationConfig: { responseMimeType: 'application/json', temperature: 0.3 }
        })
      });
      if (res.status === 404) { lastErr = new Error('modèle ' + m + ' indisponible'); continue; }
      if (!res.ok) {
        let msg = ''; try { msg = (await res.json()).error.message; } catch (e) {}
        throw Object.assign(new Error('Gemini ' + res.status + (msg ? ' – ' + msg : '')), { status: res.status });
      }
      geminiModel = m;
      const r = await res.json();
      const txt = (((r.candidates || [])[0] || {}).content || {}).parts?.map(p => p.text || '').join('') || '';
      if (!txt) throw new Error('réponse Gemini vide');
      return JSON.parse(txt.replace(/^```(?:json)?\s*|\s*```$/g, ''));
    }
    throw lastErr || new Error('aucun modèle Gemini disponible');
  }
  async function claudeJSON(system, msgs, key, schema) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'anthropic-dangerous-direct-browser-access': 'true', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-opus-5-5', max_tokens: 16000, fallbacks: 'default', system,
        output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
        messages: msgs.map(x => ({ role: x.role, content: x.text }))
      })
    });
    if (!res.ok) { let m = ''; try { m = (await res.json()).error.message; } catch (e) {} throw Object.assign(new Error('Claude ' + res.status + (m ? ' – ' + m : '')), { status: res.status }); }
    const r = await res.json();
    if (r.stop_reason === 'refusal') throw new Error('Claude a refusé cette demande');
    return JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
  }
  async function geminiTranslate(texts, key) {
    const r = await geminiJSON(TR_SYSTEM + '\nAnswer only with JSON: {"translations": ["...", ...]}.', [{ role: 'user', text: `Translate each French text in this JSON array into English. Return exactly ${texts.length} strings in the same order.\n\n${JSON.stringify(texts)}` }], key);
    if (!Array.isArray(r.translations) || r.translations.length !== texts.length) throw new Error('réponse Gemini incomplète');
    return r.translations;
  }
  /* Traducteur intégré à Chrome : gratuit, sur l'appareil, sans clé */
  let chromeTr = null;
  async function chromeTranslate(texts) {
    if (!('Translator' in self)) throw new Error('traducteur Chrome absent');
    if (!chromeTr) {
      const av = await self.Translator.availability({ sourceLanguage: 'fr', targetLanguage: 'en' });
      if (av === 'unavailable') throw new Error('traducteur Chrome indisponible');
      chromeTr = await self.Translator.create({ sourceLanguage: 'fr', targetLanguage: 'en' });
    }
    const out = [];
    for (const t of texts) out.push(await chromeTr.translate(t));
    return out;
  }
  async function translateTexts(texts) {
    const ck = getClaudeKey(), gk = getGeminiKey();
    const chunks = async fn => { const out = []; for (let i = 0; i < texts.length; i += 60) out.push(...await fn(texts.slice(i, i + 60))); return out; };
    if (ck) { try { return await chunks(t => claudeTranslate(t, ck)); } catch (e) { toast('Claude indisponible (' + e.message + ') : autre traducteur utilisé.', 6000); } }
    if (gk) { try { return await chunks(t => geminiTranslate(t, gk)); } catch (e) { toast('Gemini indisponible (' + e.message + ') : autre traducteur utilisé.', 6000); } }
    try { return await chromeTranslate(texts); } catch (e) { /* on passe à la traduction de base */ }
    if (!TR.warned) { TR.warned = true; toast('Traduction de base utilisée. Pour un meilleur anglais, ajoutez une clé Gemini gratuite dans « Réglages IA » (tableau de bord).', 7000); }
    const out = new Array(texts.length);
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(4, texts.length) }, async () => {
      while (next < texts.length) { const i = next++; out[i] = await basicTranslate(texts[i]); }
    }));
    return out;
  }
  const needsTr = v => isT(v) && typeof v.fr === 'string' && v.fr.trim() && (!v.en || v.auto);
  const isStale = v => isT(v) && typeof v.fr === 'string' && v.fr.trim() && (!v.en || v.stale);
  function allTexts() { const jobs = []; for (const f of FILES) if (f !== 'mise_en_page' && S.files[f]) collectTexts(S.files[f].data, f, jobs); return jobs; }
  function refreshTrCount() {
    if (!els.trBtn) return;
    const n = allTexts().filter(j => isStale(j.obj[j.k])).length;
    els.trBtn.querySelector('.count').textContent = n || '';
    els.trBtn.classList.toggle('has', n > 0);
    els.trBtn.title = n ? n + ' texte(s) anglais à traduire ou à mettre à jour' : 'Tout est traduit en anglais';
  }
  const trTimers = new WeakMap();
  function scheduleTr(obj, k) {
    const file = S.view;
    let m = trTimers.get(obj); if (!m) { m = new Map(); trTimers.set(obj, m); }
    clearTimeout(m.get(k));
    m.set(k, setTimeout(() => runTr([{ obj, k, file }]), 1300));
  }
  async function runTr(jobs) {
    jobs = jobs.filter(j => needsTr(j.obj[j.k]));
    if (!jobs.length) return 0;
    const src = jobs.map(j => j.obj[j.k].fr);
    TR.busy++; updateStatus();
    let done = 0;
    try {
      const out = await translateTexts(src);
      jobs.forEach((j, i) => {
        const v = j.obj[j.k];
        if (!isT(v) || v.fr !== src[i] || (v.en && !v.auto) || !out[i]) return;
        v.en = out[i]; v.auto = true; delete v.stale; done++;
        S.dirty.add(j.file);
      });
    } catch (e) {
      toast('La traduction automatique n’a pas fonctionné (' + e.message + '). Réessayez avec le bouton « Traduire en anglais ».', 7000);
    } finally {
      TR.busy--; updateStatus(); refreshTrCount(); S.badges.forEach(fn => fn());
      if (done && S.lang === 'en' && !document.activeElement?.matches('.inp')) { const y = window.scrollY; renderView(); window.scrollTo(0, y); }
    }
    return done;
  }
  function collectTexts(node, file, out) {
    if (Array.isArray(node)) node.forEach((v, i) => { if (isT(v) && 'fr' in v) out.push({ obj: node, k: i, file }); else if (v && typeof v === 'object') collectTexts(v, file, out); });
    else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) { if (isT(v) && 'fr' in v) out.push({ obj: node, k, file }); else if (v && typeof v === 'object') collectTexts(v, file, out); }
    return out;
  }
  async function translateAll(btn) {
    const jobs = allTexts();
    const stale = jobs.filter(j => { const v = j.obj[j.k]; return isT(v) && v.stale && v.en && v.fr && v.fr.trim(); });
    if (stale.length && confirm(stale.length + ' texte(s) anglais écrits à la main ne correspondent plus au français.\n\nOK = les retraduire automatiquement\nAnnuler = les garder (ils resteront signalés « à mettre à jour »)')) {
      stale.forEach(j => { j.obj[j.k].auto = true; });
    }
    const todo = jobs.filter(j => needsTr(j.obj[j.k]));
    if (!todo.length) { toast(stale.length ? 'Rien à traduire automatiquement. Les textes signalés sont à corriger à la main en EN.' : 'Tout est déjà traduit en anglais ✅'); refreshTrCount(); return; }
    btn.disabled = true; const lbl = btn.querySelector('span'); const old = lbl.textContent;
    lbl.textContent = `Traduction de ${todo.length} texte(s)…`;
    const n = await runTr(todo);
    btn.disabled = false; lbl.textContent = old;
    if (n) { toast(`🌐 ${n} texte(s) traduit(s) en anglais. Vérifiez en passant en EN, puis cliquez sur « Publier ».`, 7000); const y = window.scrollY; renderView(); window.scrollTo(0, y); }
  }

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

  /* ---------- Connexion (GitHub via Netlify) ----------
     La page de connexion de GitHub coupe parfois le lien entre la petite fenêtre et cette page.
     Dans ce cas, la connexion GitHub est faite mais ne revient pas : on propose alors
     « Terminer la connexion », qui rouvre la fenêtre ; GitHub étant déjà connecté, elle aboutit tout de suite. */
  let authPopup = null, authUI = null, authDone = false;
  window.addEventListener('message', e => {
    if (e.origin !== CFG.authBase || typeof e.data !== 'string') return;
    if (e.data === 'authorizing:github') { try { (e.source || authPopup).postMessage(e.data, e.origin); } catch (er) {} return; }
    const m = e.data.match(/^authorization:github:(success|error):(.+)$/s);
    if (!m || authDone) return;
    let d = {}; try { d = JSON.parse(m[2]); } catch (er) {}
    try { (e.source || authPopup).close(); } catch (er) {}
    if (m[1] === 'success' && d.token) {
      authDone = true;
      S.token = d.token;
      try { localStorage.setItem(TOKEN_KEY, d.token); } catch (er) {}
      boot();
    } else if (authUI) {
      authUI.err.textContent = 'Connexion refusée : ' + (d.message || d.error || 'erreur inconnue');
    }
  });

  function startLogin(ui) {
    authUI = ui; authDone = false;
    const url = `${CFG.authBase}/auth?provider=github&site_id=${encodeURIComponent(CFG.netlifySite)}&scope=repo`;
    const w = 620, hh = 720;
    const left = window.screenX + (window.outerWidth - w) / 2, top = window.screenY + (window.outerHeight - hh) / 2;
    authPopup = window.open(url, 'gh-auth-' + Date.now(), `width=${w},height=${hh},left=${left},top=${top}`);
    if (!authPopup) { ui.err.textContent = 'La fenêtre de connexion a été bloquée. Autorisez les fenêtres pop-up pour ce site, puis réessayez.'; return; }
    ui.err.textContent = '';
    ui.step2.hidden = true;
    const started = Date.now();
    const showStep2 = () => { if (!authDone) { ui.step2.hidden = false; ui.main.hidden = true; } };
    const timer = setTimeout(showStep2, 12000);
    const watch = setInterval(() => {
      if (authDone) { clearInterval(watch); clearTimeout(timer); return; }
      if (authPopup.closed) { clearInterval(watch); clearTimeout(timer); showStep2(); }
    }, 600);
    void started;
  }

  function logout() {
    if (S.dirty.size && !confirm('Des modifications ne sont pas publiées. Se déconnecter quand même ?')) return;
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
    S.token = null; S.user = null; S.dirty.clear(); S.uploads.clear();
    showLogin();
  }

  const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=public_repo&description=' + encodeURIComponent('Administration portfolio');
  function showLogin(msg = '') {
    const err = h('div', { class: 'login-err' }, msg);
    const inp = h('input', { class: 'inp', type: 'password', placeholder: 'Collez votre clé ici (ghp_…)', autocomplete: 'off', spellcheck: 'false' });
    const go = async () => {
      const v = inp.value.trim();
      if (!v) { err.textContent = 'Collez d’abord votre clé GitHub.'; return; }
      err.textContent = 'Vérification…';
      S.token = v;
      try {
        await gh('/user');
        try { localStorage.setItem(TOKEN_KEY, v); } catch (e) {}
        boot();
      } catch (e) {
        S.token = null;
        err.textContent = e.status === 401 ? 'Clé refusée par GitHub : vérifiez que vous l’avez copiée en entier.' : 'Erreur : ' + e.message;
      }
    };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    app.replaceChildren(h('div', { class: 'login' },
      h('div', { class: 'login-card' },
        h('img', { class: 'logo', src: BASE + 'assets/uploads/photo.jpg', alt: '', onerror: e => e.target.remove() }),
        h('h1', {}, 'Administration du portfolio'),
        h('p', {}, 'Une seule fois par appareil : créez votre clé GitHub, collez-la, et ce navigateur s’en souviendra. Rien à retenir.'),
        h('ol', { class: 'login-steps' },
          h('li', {}, h('a', { href: TOKEN_URL, target: '_blank', rel: 'noopener', class: 'btn-gh', html: GH + '<span>1. Créer ma clé sur GitHub</span>' }),
            h('small', {}, 'Tout est déjà rempli : descendez et cliquez sur « Generate token » (vous pouvez choisir « No expiration »), puis copiez la clé.')),
          h('li', {}, inp, h('button', { class: 'btn pri', type: 'button', onclick: go }, '2. Se connecter'))),
        err,
        h('div', { class: 'login-foot' }, 'La clé reste uniquement dans ce navigateur. ', h('a', { href: '../' }, '← Retour au site')))));
    setTimeout(() => inp.focus(), 50);
  }

  /* ---------- Assistant IA ----------
     L'IA reçoit vos données (data/*.json) et votre demande, et renvoie une réponse + une liste
     d'opérations. Rien n'est modifié tant que vous n'avez pas cliqué sur « Appliquer » ;
     rien n'est en ligne tant que vous n'avez pas cliqué sur « Publier ». */
  S.chat = S.chat || [];
  const AGENT_SCHEMA = {
    type: 'object', additionalProperties: false, required: ['reply', 'operations'],
    properties: {
      reply: { type: 'string' },
      operations: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['file', 'op', 'path', 'value_json', 'summary'],
        properties: { file: { type: 'string' }, op: { type: 'string', enum: ['set', 'append', 'insert', 'remove'] }, path: { type: 'array', items: { type: 'string' } }, value_json: { type: 'string' }, summary: { type: 'string' } } } }
    }
  };
  function agentSystem() {
    const data = {};
    for (const f of FILES) if (S.files[f]) data[f] = S.files[f].data;
    const today = new Date().toISOString().slice(0, 10);
    return `Tu es l'assistant de l'espace d'administration du portfolio professionnel bilingue (FR/EN) d'un apprenti ingénieur en génie industriel. Date du jour : ${today}.
Tu réponds toujours en français, de façon brève et claire. Tu peux : modifier les données à la demande, et donner des conseils pour rendre le portfolio plus convaincant pour les recruteurs.

DONNÉES ACTUELLES (un objet JSON par fichier) :
${JSON.stringify(data)}

FORMAT DES DONNÉES :
- Textes bilingues : {"fr": "...", "en": "..."}. Quand tu écris ou modifies un texte, remplis TOUJOURS fr ET en (anglais naturel et professionnel de CV, pas mot à mot) et ajoute "auto": true.
- Dates : {"mois": 1-12 ou "", "annee": "2025"}. "en_cours": true pour un poste ou une formation en cours.
- Identifiants : les éléments de experiences, formations, projets et certifications ont un "id" (préfixes e-, f-, p-, c-). Un nouvel élément doit avoir un id nouveau et unique avec le bon préfixe (ex. "c-" suivi de 6 caractères hexadécimaux).
- Liens : experiences[].formation_id ; projets[].experience_id, projets[].formation_id, projets[].entreprise (texte) ; certifications[].experience_id, certifications[].formation_id, certifications[].expiration (date, facultative).
- Contrats (experiences[].contrat) : ${Object.keys(C.contrats).join(', ')}.
- Un nouvel élément doit avoir les mêmes champs que les éléments existants du même fichier, avec "masque": false.

OPÉRATIONS (champ "operations") :
- {"file": nom du fichier, "op": "set" | "append" | "insert" | "remove", "path": chemin depuis la racine du fichier (clés et indices, ex. ["items", 0, "poste"]), "value_json": la valeur encodée en chaîne JSON ("" pour remove), "summary": une phrase en français qui décrit le changement}.
- set : remplace la valeur au chemin. append : ajoute value à la fin du tableau situé au chemin. insert : insère value à l'indice indiqué par le dernier élément du chemin. remove : supprime l'élément au chemin.
- Ne touche qu'à ce qui est demandé. Si la demande est ambiguë ou qu'il manque une information essentielle, n'invente pas : pose la question dans "reply" et renvoie "operations": [].
- Pour un simple conseil ou une question, renvoie "operations": [].

Réponds uniquement avec un objet JSON : {"reply": "...", "operations": [...]}.`;
  }
  async function askAgent(text) {
    const p = aiProvider();
    if (!p) throw new Error('Ajoutez d’abord une clé IA (Gemini gratuite) dans le tableau de bord, partie « Réglages IA ».');
    const history = S.chat.filter(m => m.role === 'user' || m.role === 'assistant').slice(-10).map(m => ({ role: m.role, text: m.role === 'assistant' ? JSON.stringify({ reply: m.text, operations: (m.ops || []).map(o => ({ summary: o.summary })) }) : m.text }));
    const msgs = [...history, { role: 'user', text }];
    const r = p === 'claude' ? await claudeJSON(agentSystem(), msgs, getClaudeKey(), AGENT_SCHEMA) : await geminiJSON(agentSystem(), msgs, getGeminiKey());
    return { reply: String(r.reply || ''), ops: Array.isArray(r.operations) ? r.operations : [] };
  }
  function applyOps(ops) {
    const snapshot = {};
    const touched = new Set();
    for (const o of ops) {
      if (!FILES.includes(o.file) || !S.files[o.file]) throw new Error('fichier inconnu : ' + o.file);
      if (!snapshot[o.file]) snapshot[o.file] = JSON.stringify(S.files[o.file].data);
    }
    try {
      for (const o of ops) {
        const path = Array.isArray(o.path) ? o.path : [];
        let val; if (o.op !== 'remove') { try { val = JSON.parse(o.value_json); } catch (e) { throw new Error('valeur illisible pour « ' + o.summary + ' »'); } }
        let node = S.files[o.file].data;
        const walk = o.op === 'append' ? path : path.slice(0, -1);
        walk.forEach((k0, i) => {
          const k = Array.isArray(node) ? Number(k0) : k0;
          if (node[k] === undefined || node[k] === null) node[k] = (o.op === 'append' && i === walk.length - 1) ? [] : {};
          node = node[k];
        });
        const last0 = o.op === 'append' ? null : path[path.length - 1];
        const last = Array.isArray(node) ? Number(last0) : last0;
        if (o.op === 'set') { if (val && typeof val === 'object' && isT(val) && 'fr' in val && !('auto' in val)) val.auto = true; node[last] = val; }
        else if (o.op === 'append') { if (!Array.isArray(node)) throw new Error('« ' + o.summary + ' » : la cible n’est pas une liste'); node.push(val); }
        else if (o.op === 'insert') { if (!Array.isArray(node)) throw new Error('« ' + o.summary + ' » : la cible n’est pas une liste'); node.splice(Number(last), 0, val); }
        else if (o.op === 'remove') { const gone = node[last]; if (Array.isArray(node)) node.splice(last, 1); else delete node[last]; if (gone && typeof gone === 'object' && gone.id) unlinkAll(gone.id); }
        if (val && typeof val === 'object' && !Array.isArray(val) && LINK[o.file] && !val.id && (o.op === 'append' || o.op === 'insert')) ensureId(val, LINK[o.file].prefix);
        touched.add(o.file);
      }
    } catch (e) {
      for (const [f, js] of Object.entries(snapshot)) S.files[f].data = JSON.parse(js);
      throw e;
    }
    touched.forEach(f => touch(f));
    refreshTrCount();
    return snapshot;
  }
  function assistantView() {
    const wrap = h('div', { class: 'chat-page' });
    const p = aiProvider();
    if (!p) wrap.append(h('div', { class: 'lang-note', html: icon('spark') + '<span>Pour activer l’assistant, ajoutez une <b>clé Gemini gratuite</b> dans le tableau de bord (partie « Réglages IA ») : <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> → « Create API key ».</span>' }));
    const log = h('div', { class: 'chat-log' });
    const drawLog = () => {
      log.replaceChildren();
      if (!S.chat.length) log.append(h('div', { class: 'chat-empty' },
        h('b', {}, 'Que voulez-vous modifier ?'),
        h('p', {}, 'L’assistant prépare les changements en français et en anglais. Vous les vérifiez, puis vous cliquez sur « Appliquer » et « Publier ».'),
        h('div', { class: 'chat-ex' }, [
          'Ajoute une certification SST obtenue en mars 2025, valable 2 ans, liée au BTS',
          'Reformule les missions de mon apprentissage d’ingénieur pour qu’elles soient plus percutantes',
          'Ajoute la compétence « AMDEC » dans la catégorie Techniques',
          'Que devrais-je améliorer pour décrocher une alternance ?'
        ].map(x => h('button', { type: 'button', class: 'chip-ex', onclick: () => { ta.value = x; ta.focus(); } }, x)))));
      for (const m of S.chat) {
        const b = h('div', { class: 'msg ' + m.role });
        b.append(h('div', { class: 'bubble' }, m.text));
        if (m.ops && m.ops.length) {
          const st = m.state || 'pending';
          b.append(h('div', { class: 'ops' },
            h('div', { class: 'ops-h' }, st === 'applied' ? '✅ Modifications appliquées (pensez à « Publier »)' : st === 'undone' ? '↩️ Modifications annulées' : st === 'error' ? '❌ ' + m.err : '📝 Modifications proposées :'),
            h('ul', {}, m.ops.map(o => h('li', {}, o.summary || (o.op + ' ' + o.file)))),
            st === 'pending' ? h('div', { class: 'ops-act' },
              h('button', { class: 'btn pri sm', type: 'button', onclick: () => { try { m.snapshot = applyOps(m.ops); m.state = 'applied'; } catch (e) { m.state = 'error'; m.err = e.message; } drawLog(); } }, 'Appliquer'),
              h('button', { class: 'btn sm', type: 'button', onclick: () => { m.state = 'undone'; drawLog(); } }, 'Ignorer')) : null,
            st === 'applied' ? h('div', { class: 'ops-act' },
              h('button', { class: 'btn sm', type: 'button', html: icon('undo') + '<span>Annuler ces modifications</span>', onclick: () => { for (const [f, js] of Object.entries(m.snapshot || {})) { S.files[f].data = JSON.parse(js); touch(f); } m.state = 'undone'; refreshTrCount(); drawLog(); } })) : null));
        }
        log.append(b);
      }
      log.scrollTop = log.scrollHeight;
    };
    const ta = h('textarea', { class: 'inp chat-in', rows: 2, placeholder: p ? 'Écrivez votre demande… (Entrée pour envoyer, Maj+Entrée pour aller à la ligne)' : 'Ajoutez d’abord une clé IA dans le tableau de bord', disabled: !p });
    const sendBtn = h('button', { class: 'btn pri', type: 'button', html: icon('send') + '<span>Envoyer</span>', disabled: !p });
    const send = async () => {
      const text = ta.value.trim(); if (!text) return;
      ta.value = ''; S.chat.push({ role: 'user', text });
      const wait = { role: 'assistant', text: '…', thinking: true }; S.chat.push(wait); drawLog();
      sendBtn.disabled = true;
      try { const r = await askAgent(text); Object.assign(wait, { text: r.reply || 'C’est prêt.', ops: r.ops, thinking: false }); }
      catch (e) { Object.assign(wait, { text: '❌ ' + e.message, thinking: false, role: 'assistant' }); }
      sendBtn.disabled = false; drawLog(); ta.focus();
    };
    sendBtn.addEventListener('click', send);
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    drawLog();
    wrap.append(h('div', { class: 'chat' }, log, h('div', { class: 'chat-bar' }, ta, sendBtn),
      h('div', { class: 'hint', style: 'margin-top:6px' }, 'IA : ' + (p === 'claude' ? 'Claude' : p === 'gemini' ? 'Google Gemini (gratuit)' : 'aucune') + '. Vérifiez toujours les modifications proposées avant de les appliquer.')));
    if (p) setTimeout(() => ta.focus(), 50);
    return wrap;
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
        h('div', {}, h('b', {}, [P.prenom, P.nom].filter(Boolean).join(' ') || 'Portfolio'), h('small', {}, 'Administration · version ' + BUILD))),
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
      (els.trBtn = h('button', { class: 'btn tr-btn', type: 'button', html: icon('globe') + '<span>Traduire en anglais</span><b class="count"></b>', onclick: e => translateAll(e.currentTarget) })),
      h('a', { class: 'btn', href: CFG.site, target: '_blank', rel: 'noopener', html: icon('ext') + '<span>Voir le site</span>', onclick: e => { e.currentTarget.href = CFG.site + '?lang=' + S.lang; } }),
      pub);
    const content = h('div', { class: 'content' });
    app.replaceChildren(h('div', { class: 'layout' }, side, h('main', { class: 'main' }, top, content)));
    els = { side, nav, status, pub, title, content, langBox, trBtn: els.trBtn };
    side.addEventListener('click', e => { if (e.target.closest('.side-nav button')) side.classList.remove('open'); });
    renderView();
    refreshTrCount();
  }

  window.addEventListener('hashchange', () => {
    const v = location.hash.replace('#/', '');
    if (els.content && SEC[v] && v !== S.view) { S.view = v; renderView(); window.scrollTo(0, 0); }
  });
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
    if (!els.status) return;
    const n = S.dirty.size + S.uploads.size;
    els.status.className = 'status' + (TR.busy ? ' tr' : n ? ' dirty' : '');
    els.status.lastChild.textContent = TR.busy ? 'Traduction en anglais…' : n ? 'Modifications non publiées' : 'Tout est publié';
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
    return S.previews.get(p) || (/^https?:/i.test(p) ? p : BASE + p);
  }

  function renderView() {
    S.badges.clear();
    const sec = SEC[S.view];
    els.title.innerHTML = icon(sec.icon) + '<span></span>';
    els.title.lastChild.textContent = sec.label;
    els.content.replaceChildren(S.view === 'accueil' ? dashboard() : S.view === 'liaisons' ? linksView() : S.view === 'assistant' ? assistantView() : sectionForm(sec));
    if (S.view === 'liaisons') requestAnimationFrame(() => S.drawLinks && S.drawLinks());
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
      if (!s.fields && s.id !== 'liaisons' && s.id !== 'assistant') continue;
      cards.append(h('button', { type: 'button', class: 'qcard', onclick: () => go(s.id) },
        h('span', { class: 'ic', html: icon(s.icon) }),
        h('span', {}, h('b', {}, s.label), h('small', {}, s.desc))));
    }
    wrap.append(cards);
    wrap.append(translationSettings());
    return wrap;
  }

  function translationSettings() {
    const box = h('section', { class: 'panel', style: 'margin-top:22px' });
    const keyRow = (label, storage, ph, test, help) => {
      const has = (() => { try { return !!localStorage.getItem(storage); } catch (e) { return false; } })();
      const inp = h('input', { class: 'inp', type: 'password', placeholder: has ? 'Clé enregistrée sur cet appareil ✓' : ph, autocomplete: 'off', spellcheck: 'false' });
      const msg = h('div', { class: 'hint' });
      const save = async () => {
        const v = inp.value.trim(); if (!v) { msg.textContent = 'Collez d’abord la clé.'; return; }
        msg.textContent = 'Test de la clé…';
        try { const out = await test(v); try { localStorage.setItem(storage, v); } catch (e) {} msg.textContent = '✅ Clé enregistrée sur cet appareil. Test : « ' + out + ' »'; inp.value = ''; inp.placeholder = 'Clé enregistrée sur cet appareil ✓'; }
        catch (e) { msg.textContent = '❌ ' + e.message; }
      };
      return h('div', { class: 'ai-key' }, h('label', {}, label), help,
        h('div', { class: 'skill-add', style: 'grid-template-columns:1fr auto auto' }, inp,
          h('button', { class: 'btn pri', type: 'button', onclick: save }, 'Enregistrer'),
          has ? h('button', { class: 'btn danger', type: 'button', onclick: () => { try { localStorage.removeItem(storage); } catch (e) {} renderView(); } }, 'Retirer') : null),
        msg);
    };
    const chromeOk = 'Translator' in self;
    const p = aiProvider();
    box.append(
      h('div', { class: 'panel-h' }, h('h2', {}, '🤖 Réglages IA (assistant et traduction)'),
        h('small', {}, p === 'claude' ? 'Claude actif' : p === 'gemini' ? 'Gemini actif (gratuit)' : chromeOk ? 'Traducteur Chrome (gratuit)' : 'Traduction de base')),
      h('div', { class: 'panel-b' },
        h('p', { style: 'margin:0 0 14px;color:#334155;line-height:1.5' },
          'L’assistant IA et la traduction automatique utilisent une IA. La solution gratuite : une clé Google Gemini (compte Google, sans carte bancaire). Les clés restent uniquement dans ce navigateur. ',
          chromeOk ? 'Sans clé, la traduction utilise le traducteur intégré à Chrome (gratuit), mais l’assistant a besoin d’une clé.' : 'Sans clé, seule une traduction de base est possible et l’assistant est désactivé.'),
        keyRow('Clé Gemini — gratuite, recommandée', GEMINI_KEY, 'AIza…', async v => (await geminiTranslate(['Apprenti technicien de maintenance'], v))[0],
          h('div', { class: 'hint', html: 'Créez-la en 1 minute sur <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> → « Create API key ». Version gratuite : quotas limités mais largement suffisants ; Google peut utiliser les échanges pour améliorer ses modèles (n’y mettez rien de confidentiel).' })),
        keyRow('Clé Claude — payante, facultative (meilleure qualité)', CLAUDE_KEY, 'sk-ant-…', async v => (await claudeTranslate(['Apprenti technicien de maintenance'], v))[0],
          h('div', { class: 'hint' }, 'Sur console.anthropic.com → API Keys (avec un peu de crédit). Si elle est présente, elle est utilisée en priorité.'))));
    return box;
  }

  function sectionForm(sec) {
    const file = sec.id;
    const data = S.files[file].data;
    const wrap = h('div');
    const hasT = JSON.stringify(sec.fields, (k, v) => typeof v === 'function' ? undefined : v).includes('"t":1');
    if (hasT) {
      wrap.append(h('div', { class: 'lang-note', html: icon('globe') + `<span>Vous modifiez la version <b>${S.lang === 'fr' ? 'française' : 'anglaise'}</b>. Les champs marqués <b>${S.lang.toUpperCase()}</b> changent selon la langue ; les autres sont communs aux deux. Changez de langue en haut à droite.</span>` }));
    }
    if (sec.explain) wrap.append(statsExplain(data));
    const simple = sec.fields.filter(f => !['list', 'group'].includes(f.type) && !f.panel);
    const blocks = sec.fields.filter(f => ['list', 'group'].includes(f.type) || f.panel);
    if (simple.length) {
      const grid = h('div', { class: 'grid' }, simple.map(f => f.type === 'strings' ? stringsField(f, data, file) : field(f, data, file)));
      wrap.append(h('section', { class: 'panel' },
        h('div', { class: 'panel-h' }, h('h2', {}, sec.id === 'mise_en_page' ? 'Style' : (blocks.length ? 'Informations générales' : sec.label))),
        h('div', { class: 'panel-b' }, grid)));
    }
    for (const f of blocks) {
      let body; const count = h('small');
      if (f.type === 'group') {
        if (!data[f.k] || typeof data[f.k] !== 'object') data[f.k] = {};
        body = h('div', { class: 'grid' }, f.fields.map(sf => field(sf, data[f.k], file)));
      } else if (f.type === 'list') {
        if (!Array.isArray(data[f.k])) data[f.k] = [];
        if (f.auto) sortAuto(f, data[f.k]);
        const setCount = () => { count.textContent = data[f.k].length + ' élément(s)'; };
        setCount();
        body = listField(f, data[f.k], file, setCount);
      } else body = stringsField(f, data, file);
      wrap.append(h('section', { class: 'panel' },
        h('div', { class: 'panel-h' }, h('h2', {}, f.l), count),
        h('div', { class: 'panel-b' },
          f.hint ? h('p', { class: 'hint', style: 'margin:0 0 14px;color:var(--muted)' }, f.hint) : null,
          f.auto ? h('p', { class: 'auto-note', html: icon('sort') + '<span>Sur le site, cette liste est triée automatiquement <b>du plus récent au plus ancien</b> d’après les dates.</span>' }) : null,
          body)));
    }
    return wrap;
  }

  /* ---------- Page « Liaisons » : schéma + gestion des liens ---------- */
  function linksView() {
    const forms = itemsOf('formations'), exps = itemsOf('experiences'), projs = itemsOf('projets'), certs = itemsOf('certifications');
    [...forms].forEach(x => ensureId(x, 'f-')); exps.forEach(x => ensureId(x, 'e-')); projs.forEach(x => ensureId(x, 'p-')); certs.forEach(x => ensureId(x, 'c-'));
    const wrap = h('div', { class: 'lk-page' });
    wrap.append(h('div', { class: 'lang-note', html: icon('link') + '<span>Chaque trait relie deux éléments. Choisissez les liens directement dans les cartes ; passez la souris sur une carte pour voir ses liens. Les liens s’affichent aussi sur le site public (« Dans le cadre de… », « Expérience associée… »). Pensez à <b>Publier</b>.</span>' }));
    const board = h('div', { class: 'lk' });
    const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svgEl.setAttribute('class', 'lk-svg');
    board.append(svgEl);
    const nodes = new Map();
    const optSel = (target, value, emptyLabel, onPick) => {
      const sel = h('select', { class: 'inp sm' }, h('option', { value: '' }, emptyLabel), itemsOf(target).map(x => h('option', { value: x.id }, LINK[target].label(x))));
      sel.value = value || '';
      sel.addEventListener('click', e => e.stopPropagation());
      sel.addEventListener('change', () => onPick(sel.value));
      return sel;
    };
    const openIn = (section, item) => { S.open.add(item); go(section); };
    const SECTION_OF = { formations: 'formations', experiences: 'experiences', projets: 'projets', certifications: 'certifications' };
    const node = (src, it, sub, controls) => {
      const n = h('div', { class: 'lk-node lk-' + src, 'data-id': it.id },
        h('div', { class: 'lk-top' }, h('span', { class: 'lk-ic' }, LINK[src].icon),
          h('div', { class: 'lk-txt' }, h('b', {}, src === 'experiences' ? (T(it.poste) || 'Expérience') : LINK[src].label(it)), h('small', {}, sub)),
          iconBtn('edit', 'Ouvrir la fiche', e => { e.stopPropagation(); openIn(src, it); })),
        controls ? h('div', { class: 'lk-ctrl' }, controls) : null,
        h('span', { class: 'lk-none' }, 'Aucune liaison'));
      nodes.set(it.id, n);
      return n;
    };
    const col = (title, cls, list) => h('div', { class: 'lk-col ' + cls }, h('div', { class: 'lk-h' }, title, h('small', {}, list.length)), ...list);
    const changed = (src) => { touch(src); draw(); };
    const formNodes = C.sortRecent(forms, 'debut', 'fin').map(it => node('formations', it, [frOf(it.etablissement), C.fmtRange(it.debut, it.fin, false, S.lang)].filter(Boolean).join(' · ')));
    const expNodes = C.sortRecent(exps, 'debut', 'fin').map(it => node('experiences', it, [T(it.entreprise), C.fmtRange(it.debut, it.fin, it.en_cours, S.lang)].filter(Boolean).join(' · '),
      [h('label', {}, '🎓 Formation', optSel('formations', it.formation_id, '— Aucune —', v => { it.formation_id = v; changed('experiences'); }))]));
    const projNodes = projs.map(it => {
      const ent = h('input', { class: 'inp sm', value: it.entreprise || '', placeholder: 'Entreprise', list: 'lk-co' });
      ent.addEventListener('click', e => e.stopPropagation());
      ent.addEventListener('input', () => { it.entreprise = ent.value; touch('projets'); });
      return node('projets', it, [it.annee].filter(Boolean).join(' · '), [
        h('label', {}, '🏢 Entreprise', ent),
        h('label', {}, '💼 Expérience', optSel('experiences', it.experience_id, '— Aucune —', v => { it.experience_id = v; changed('projets'); })),
        h('label', {}, '🎓 Formation', optSel('formations', it.formation_id, '— Aucune —', v => { it.formation_id = v; changed('projets'); }))]);
    });
    const certNodes = C.sortRecent(certs, 'date', 'date').map(it => node('certifications', it,
      [C.fmtDate(it.date, S.lang), C.isExpired(it.expiration) ? 'expirée' : ''].filter(Boolean).join(' · '), [
        h('label', {}, '💼 Expérience', optSel('experiences', it.experience_id, '— Aucune —', v => { it.experience_id = v; changed('certifications'); })),
        h('label', {}, '🎓 Formation', optSel('formations', it.formation_id, '— Aucune —', v => { it.formation_id = v; changed('certifications'); }))]));
    board.append(
      col('🎓 Formations', 'c1', formNodes),
      col('💼 Expériences', 'c2', expNodes),
      h('div', { class: 'lk-col c3' },
        h('div', { class: 'lk-h' }, '🛠️ Projets', h('small', {}, projNodes.length)), ...projNodes,
        h('div', { class: 'lk-h lk-h2' }, '📜 Certifications', h('small', {}, certNodes.length)), ...certNodes),
      h('datalist', { id: 'lk-co' }, [...new Set(exps.map(e => frOf(e.entreprise)).filter(Boolean))].map(n => h('option', { value: n }))));
    wrap.append(board);

    const edges = () => {
      const out = [];
      for (const e of exps) if (e.formation_id && nodes.has(e.formation_id)) out.push([e.id, e.formation_id, 'ef']);
      for (const p of projs) {
        if (p.experience_id && nodes.has(p.experience_id)) out.push([p.id, p.experience_id, 'pe']);
        if (p.formation_id && nodes.has(p.formation_id)) out.push([p.id, p.formation_id, 'pf']);
      }
      for (const c of certs) {
        if (c.experience_id && nodes.has(c.experience_id)) out.push([c.id, c.experience_id, 'ce']);
        if (c.formation_id && nodes.has(c.formation_id)) out.push([c.id, c.formation_id, 'cf']);
      }
      return out;
    };
    function draw() {
      if (!board.isConnected) return;
      const B = board.getBoundingClientRect();
      svgEl.setAttribute('width', B.width); svgEl.setAttribute('height', B.height);
      svgEl.replaceChildren();
      const E = edges();
      const linkedIds = new Set(E.flat());
      nodes.forEach((n, id) => n.classList.toggle('alone', !linkedIds.has(id)));
      for (const [a, b, kind] of E) {
        const ra = nodes.get(a).getBoundingClientRect(), rb = nodes.get(b).getBoundingClientRect();
        const x1 = ra.left - B.left, y1 = ra.top - B.top + 26, x2 = rb.right - B.left, y2 = rb.top - B.top + 26;
        const dx = Math.max(40, (x1 - x2) / 2);
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', `M${x1},${y1} C${x1 - dx},${y1} ${x2 + dx},${y2} ${x2},${y2}`);
        p.setAttribute('class', 'lk-line ' + kind);
        p.dataset.a = a; p.dataset.b = b;
        svgEl.append(p);
        for (const [x, y] of [[x1, y1], [x2, y2]]) {
          const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 4); c.setAttribute('class', 'lk-dot ' + kind);
          c.dataset.a = a; c.dataset.b = b; svgEl.append(c);
        }
      }
    }
    S.drawLinks = draw;
    board.addEventListener('mouseover', e => {
      const n = e.target.closest('.lk-node'); if (!n) return;
      const id = n.dataset.id;
      const rel = new Set([id]);
      svgEl.querySelectorAll('.lk-line').forEach(l => { const on = l.dataset.a === id || l.dataset.b === id; l.classList.toggle('hl', on); if (on) { rel.add(l.dataset.a); rel.add(l.dataset.b); } });
      svgEl.querySelectorAll('.lk-dot').forEach(c => c.classList.toggle('hl', c.dataset.a === id || c.dataset.b === id));
      board.classList.add('focus');
      nodes.forEach((m, k) => m.classList.toggle('hl', rel.has(k)));
    });
    board.addEventListener('mouseleave', () => { board.classList.remove('focus'); nodes.forEach(m => m.classList.remove('hl')); svgEl.querySelectorAll('.hl').forEach(x => x.classList.remove('hl')); });
    if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(board);
    return wrap;
  }

  function sortAuto(f, arr) {
    const sorted = C.sortRecent(arr, f.auto[0], f.auto[1]);
    arr.splice(0, arr.length, ...sorted);
  }

  /* Explication + aperçu des « chiffres clés » */
  function statsExplain(data) {
    const items = (data.items || []).filter(i => T(i.valeur) || T(i.libelle));
    const demo = items.length ? items : [{ valeur: '2 ans', libelle: 'd’apprentissage chez L’Oréal' }, { valeur: 'Mention TB', libelle: 'au Bac Pro' }];
    return h('section', { class: 'panel explain' },
      h('div', { class: 'panel-b' },
        h('div', { class: 'explain-txt' },
          h('h3', {}, 'C’est quoi, les « chiffres clés » ?'),
          h('p', {}, 'Ce sont les petits encadrés affichés juste sous votre présentation, en haut du site. Chacun met en avant une information forte en un coup d’œil : quelque chose écrit en grand (un chiffre, une mention…) et un petit texte en dessous. Les recruteurs lisent en quelques secondes : ces encadrés résument vos atouts.'),
          h('p', { class: 'hint' }, 'Exemples : « 2 ans / d’apprentissage chez L’Oréal », « Mention TB / au Bac Pro », « B2V / habilitation électrique ». Mettez-en 3 ou 4, ou aucun pour masquer la zone.')),
        h('div', { class: 'stats-demo' }, demo.slice(0, 4).map(i => h('div', { class: 'stat-demo' }, h('b', {}, T(i.valeur)), h('small', {}, T(i.libelle))))),
        h('div', { class: 'hint', style: 'margin-top:8px' }, items.length ? 'Aperçu de vos encadrés actuels.' : 'Exemple d’affichage.')));
  }

  /* ---------- Champs ---------- */
  function field(f, obj, file, onChange = () => {}) {
    const id = 'f' + Math.random().toString(36).slice(2, 9);
    const badgeSlot = h('span', { class: 'badge-slot' });
    const updBadge = () => {
      const tv = f.t && isT(obj[f.k]) ? obj[f.k] : null;
      const b = !tv ? null
        : (tv.fr && tv.fr.trim() && !tv.en) ? h('span', { class: 't miss', title: 'Pas encore de version anglaise' }, TR.busy ? 'traduction…' : 'EN manquant')
        : tv.stale ? h('span', { class: 't stale', title: 'Le français a changé : la version anglaise écrite à la main est à mettre à jour.' }, '⚠ EN à mettre à jour')
        : (S.lang === 'en' && tv.auto) ? h('span', { class: 't auto', title: 'Traduit automatiquement depuis le français. Si vous le modifiez, il ne sera plus retraduit.' }, 'traduit auto') : null;
      badgeSlot.replaceChildren(...(b ? [b] : []));
    };
    if (f.t) { updBadge(); S.badges.add(updBadge); }
    const lab = h('label', { for: id }, f.l, f.t ? h('span', { class: 't' }, S.lang.toUpperCase()) : null, badgeSlot);
    const wrapF = (ctrl, extra) => h('div', { class: 'f' + (f.full ? ' full' : '') }, lab, ctrl, extra || null, f.hint && !['list', 'group'].includes(f.type) ? h('div', { class: 'hint' }, f.hint) : null);
    const changed = () => { touch(file); onChange(f); };
    const ph = f.t && S.lang === 'en' && frOf(obj[f.k]) ? 'FR : ' + frOf(obj[f.k]) : (f.ph || '');

    switch (f.type) {
      case 'textarea': {
        const ta = h('textarea', { id, class: 'inp', placeholder: ph, rows: 4 });
        ta.value = getV(obj, f.k, f.t);
        ta.addEventListener('input', () => { setV(obj, f.k, f.t, ta.value); updBadge(); changed(); });
        return wrapF(ta);
      }
      case 'select': case 'contract': {
        const opts = f.type === 'contract'
          ? Object.entries(C.contrats).map(([k, v]) => [k, k === 'autre' ? 'Autre (précisez à côté)' : v.fr])
          : f.options;
        const sel = h('select', { id, class: 'inp' }, opts.map(([v, l]) => h('option', { value: v }, l)));
        if (obj[f.k] === undefined || obj[f.k] === '') obj[f.k] = opts[0][0];
        sel.value = obj[f.k];
        sel.addEventListener('change', () => { obj[f.k] = sel.value; changed(); });
        return wrapF(sel);
      }
      case 'toggle': {
        if (obj[f.k] === undefined && f.def !== undefined) obj[f.k] = f.def;
        const cb = h('input', { type: 'checkbox', id });
        cb.checked = !!obj[f.k];
        const txt = h('span', {}, cb.checked ? 'Oui' : 'Non');
        cb.addEventListener('change', () => { obj[f.k] = cb.checked; txt.textContent = cb.checked ? 'Oui' : 'Non'; changed(); });
        return h('div', { class: 'f' + (f.full ? ' full' : '') }, h('label', { for: id }, f.l), h('label', { class: 'switch' }, cb, h('span', { class: 'tr' }), txt), f.hint ? h('div', { class: 'hint' }, f.hint) : null);
      }
      case 'color': {
        const c = h('input', { type: 'color', id });
        const tx = h('input', { class: 'inp', value: obj[f.k] || '#1f4fd1', style: 'max-width:140px' });
        c.value = /^#[0-9a-f]{6}$/i.test(obj[f.k]) ? obj[f.k] : '#1f4fd1';
        c.addEventListener('input', () => { obj[f.k] = c.value; tx.value = c.value; changed(); });
        tx.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(tx.value)) { obj[f.k] = tx.value; c.value = tx.value; changed(); } });
        return wrapF(h('div', { class: 'color' }, c, tx));
      }
      case 'number': case 'year': {
        const yr = f.type === 'year';
        const n = h('input', { type: 'number', id, class: 'inp', min: yr ? YEARS.min : f.min, max: yr ? YEARS.max : f.max, step: f.step || 1, placeholder: yr ? 'Ex. : 2025' : '' });
        n.value = obj[f.k] ?? '';
        n.addEventListener('input', () => { obj[f.k] = n.value === '' ? (yr ? '' : undefined) : (yr ? n.value : Number(n.value)); changed(); });
        return wrapF(n);
      }
      case 'monthyear': {
        if (!obj[f.k] || typeof obj[f.k] !== 'object') obj[f.k] = { mois: '', annee: '' };
        const d = obj[f.k];
        const m = h('select', { id, class: 'inp', 'aria-label': f.l + ' – mois' },
          h('option', { value: '' }, 'Mois (facultatif)'),
          C.mois.long.map((x, i) => h('option', { value: String(i + 1) }, x)));
        m.value = d.mois ? String(d.mois) : '';
        const y = h('input', { type: 'number', class: 'inp', min: YEARS.min, max: YEARS.max, placeholder: 'Année', 'aria-label': f.l + ' – année' });
        y.value = d.annee || '';
        m.addEventListener('change', () => { d.mois = m.value ? Number(m.value) : ''; changed(); });
        y.addEventListener('input', () => { d.annee = y.value; changed(); });
        return wrapF(h('div', { class: 'my' }, m, y));
      }
      case 'tel': {
        const inp = h('input', { id, class: 'inp', type: 'tel', placeholder: f.ph || '', autocomplete: 'tel' });
        inp.value = obj[f.k] || '';
        const msg = h('div', { class: 'hint warn' });
        const check = () => {
          const v = inp.value.trim();
          msg.textContent = v && !/^\+?[\d\s.()-]{8,}$/.test(v) ? 'Ce numéro semble incorrect.' : '';
        };
        inp.addEventListener('input', () => { obj[f.k] = inp.value; check(); changed(); });
        inp.addEventListener('blur', () => { const fm = C.formatPhone(inp.value); if (fm !== inp.value) { inp.value = fm; obj[f.k] = fm; changed(); } check(); });
        check();
        return wrapF(inp, msg);
      }
      case 'image': case 'file':
        return wrapF(fileCtrl(f, obj, file, changed));
      case 'link': {
        const target = f.target || 'formations';
        const sel = h('select', { id, class: 'inp' },
          h('option', { value: '' }, f.empty || '— Aucune formation liée —'),
          itemsOf(target).map(it => { ensureId(it, LINK[target].prefix); return h('option', { value: it.id }, LINK[target].label(it)); }));
        sel.value = obj[f.k] || '';
        sel.addEventListener('change', () => { obj[f.k] = sel.value; if (S.newIds.has(sel.value)) touch(target); changed(); });
        return wrapF(sel);
      }
      case 'backlinks': {
        const own = file;
        ensureId(obj, LINK[own].prefix);
        const src = f.source, key = f.key;
        const box = h('div', { class: 'backlinks' });
        const draw = () => {
          const all = itemsOf(src);
          const linked = all.filter(x => x[key] && x[key] === obj.id);
          const others = all.filter(x => x[key] !== obj.id);
          const chips = h('div', { class: 'chips-ed' }, linked.length ? linked.map(x => h('span', { class: 'chip-ed' },
            h('span', { class: 'chip-txt' }, LINK[src].icon + ' ' + LINK[src].label(x)),
            h('button', { type: 'button', class: 'chip-x', title: 'Retirer le lien', 'aria-label': 'Retirer le lien', onclick: () => { x[key] = ''; touch(src); changed(); draw(); } }, '×')))
            : h('span', { class: 'hint' }, 'Aucun élément lié pour le moment.'));
          const sel = h('select', { class: 'inp' }, h('option', { value: '' }, '🔗 Lier ' + ({ projets: 'un projet', certifications: 'une certification' }[src] || 'une expérience') + '…'),
            others.map(x => { ensureId(x, LINK[src].prefix); return h('option', { value: x.id }, LINK[src].label(x) + (x[key] ? ' (déjà lié ailleurs)' : '')); }));
          sel.addEventListener('change', () => { const x = all.find(y => y.id === sel.value); if (!x) return; x[key] = obj.id; touch(src); if (S.newIds.has(obj.id)) touch(own); changed(); draw(); });
          box.replaceChildren(chips, sel);
        };
        draw();
        return wrapF(box);
      }
      case 'company': {
        const names = [...new Set(itemsOf('experiences').map(e => frOf(e.entreprise)).filter(Boolean))];
        const listId = 'co' + Math.random().toString(36).slice(2, 8);
        const inp = h('input', { id, class: 'inp', list: listId, placeholder: f.ph || '' });
        inp.value = obj[f.k] || '';
        inp.addEventListener('input', () => { obj[f.k] = inp.value; changed(); });
        return wrapF(h('div', {}, inp, h('datalist', { id: listId }, names.map(n => h('option', { value: n })))));
      }
      default: {
        const inp = h('input', { id, class: 'inp', type: f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text', placeholder: ph });
        inp.value = getV(obj, f.k, f.t);
        inp.addEventListener('input', () => { setV(obj, f.k, f.t, inp.value); updBadge(); changed(); });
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
        if (f.t && S.lang === 'en' && isT(v) && v.auto) inp.classList.add('auto-tr');
        if (f.t && isT(v) && (v.stale || (v.fr && v.fr.trim() && !v.en))) inp.classList.add('stale-tr');
        inp.addEventListener('input', () => {
          if (f.t) { if (!isT(arr[i])) arr[i] = { fr: arr[i] || '', en: '' }; arr[i][S.lang] = inp.value; afterTextEdit(arr, i); inp.classList.remove('auto-tr'); } else arr[i] = inp.value;
          touch(file);
        });
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); arr.splice(i + 1, 0, f.t ? { fr: '', en: '' } : ''); touch(file); draw(i + 1); } });
        const u = iconBtn('up', 'Monter', () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; touch(file); draw(); });
        const dn = iconBtn('down', 'Descendre', () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; touch(file); draw(); });
        u.disabled = i === 0; dn.disabled = i === arr.length - 1;
        box.append(h('div', { class: 'srow' }, inp, h('div', { class: 'ord' }, u, dn), iconBtn('trash', 'Supprimer', () => { arr.splice(i, 1); touch(file); draw(); }, 'del')));
        if (focusIdx === i) setTimeout(() => inp.focus(), 0);
      });
      box.append(h('button', { type: 'button', class: 'btn add sm', html: icon('plus') + '<span>' + (f.add || 'Ajouter') + '</span>', onclick: () => { arr.push(f.t ? { fr: '', en: '' } : ''); touch(file); draw(arr.length - 1); } }));
    };
    draw();
    if (f.panel) return box;
    return h('div', { class: 'f full' }, h('label', {}, f.l, f.t ? h('span', { class: 't' }, S.lang.toUpperCase()) : null), box,
      h('div', { class: 'hint' }, f.hint || 'Astuce : appuyez sur Entrée pour ajouter une ligne.'));
  }

  /* Compétences : étiquettes + liste déroulante de vraies compétences (traduites automatiquement) */
  const SKILL_FR = new Map(), SKILL_EN = new Map();
  for (const list of Object.values(C.competences)) for (const [fr, en] of list) { SKILL_FR.set(fr.toLowerCase(), { fr, en }); SKILL_EN.set(en.toLowerCase(), { fr, en }); }
  function skillsField(f, obj, file) {
    if (!Array.isArray(obj[f.k])) obj[f.k] = [];
    const arr = obj[f.k];
    const box = h('div', { class: 'skills-box' });
    const listId = 'dl' + Math.random().toString(36).slice(2, 8);
    const draw = () => {
      const chips = h('div', { class: 'chips-ed' });
      arr.forEach((v, i) => {
        const label = T(v) || frOf(v);
        const missing = isT(v) && !v[S.lang];
        chips.append(h('span', { class: 'chip-ed' + (missing ? ' missing' : ''), title: missing ? 'Traduction manquante : cliquez pour l’écrire' : 'Cliquez pour modifier' },
          h('button', { type: 'button', class: 'chip-txt', onclick: () => {
            const nv = prompt(`Compétence (${S.lang.toUpperCase()})`, isT(v) ? (v[S.lang] || '') : (S.lang === 'fr' ? v : ''));
            if (nv === null) return;
            if (!isT(arr[i])) arr[i] = { fr: arr[i] || '', en: '' };
            arr[i][S.lang] = nv.trim(); afterTextEdit(arr, i); touch(file); draw();
          } }, missing ? (frOf(v) + ' ⚠') : label),
          h('button', { type: 'button', class: 'chip-x', title: 'Retirer', 'aria-label': 'Retirer', onclick: () => { arr.splice(i, 1); touch(file); draw(); } }, '×')));
      });
      if (!arr.length) chips.append(h('span', { class: 'hint' }, 'Aucune compétence dans cette catégorie.'));
      const dl = h('datalist', { id: listId }, [...(S.lang === 'en' ? SKILL_EN : SKILL_FR).values()].map(s => h('option', { value: s[S.lang] })));
      const inp = h('input', { class: 'inp', list: listId, placeholder: S.lang === 'en' ? 'Type or pick a skill…' : 'Tapez ou choisissez une compétence…' });
      const add = () => {
        const v = inp.value.trim(); if (!v) return;
        const known = (S.lang === 'en' ? SKILL_EN : SKILL_FR).get(v.toLowerCase());
        const item = known ? { fr: known.fr, en: known.en } : { fr: S.lang === 'fr' ? v : '', en: S.lang === 'en' ? v : '' };
        if (arr.some(x => (frOf(x) || '').toLowerCase() === item.fr.toLowerCase() && item.fr)) { toast('Cette compétence est déjà dans la liste.'); inp.value = ''; return; }
        arr.push(item); touch(file); draw();
        if (!known && S.lang === 'fr') { item.auto = true; item.en = ''; scheduleTr(arr, arr.length - 1); }
        setTimeout(() => box.querySelector('input.inp')?.focus(), 0);
      };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
      inp.addEventListener('change', () => { if ((S.lang === 'en' ? SKILL_EN : SKILL_FR).has(inp.value.trim().toLowerCase())) add(); });
      const pick = h('select', { class: 'inp', 'aria-label': 'Choisir dans la liste' },
        h('option', { value: '' }, '📋 Choisir dans la liste…'),
        Object.entries(C.competences).map(([g, list]) => h('optgroup', { label: g }, list.map(([fr, en]) => h('option', { value: fr }, S.lang === 'en' ? en : fr)))));
      pick.addEventListener('change', () => { if (!pick.value) return; const k = SKILL_FR.get(pick.value.toLowerCase()); inp.value = k[S.lang]; add(); pick.value = ''; });
      box.replaceChildren(chips, h('div', { class: 'skill-add' }, inp, dl, h('button', { type: 'button', class: 'btn', html: icon('plus') + '<span>Ajouter</span>', onclick: add }), pick));
    };
    draw();
    return h('div', { class: 'f full' }, h('label', {}, f.l),
      box, h('div', { class: 'hint' }, 'Choisissez dans la liste (la traduction anglaise est ajoutée toute seule) ou tapez une compétence puis Entrée. Cliquez sur une étiquette pour la modifier.'));
  }

  function newItem(f) {
    const o = {};
    for (const sf of f.fields) {
      if (sf.type === 'strings' || sf.type === 'skills' || sf.type === 'list') o[sf.k] = [];
      else if (sf.type === 'toggle') o[sf.k] = sf.def ?? false;
      else if (sf.type === 'select') o[sf.k] = sf.options[0][0];
      else if (sf.type === 'contract') o[sf.k] = Object.keys(C.contrats)[0];
      else if (sf.type === 'monthyear') o[sf.k] = { mois: '', annee: '' };
      else o[sf.k] = sf.t ? { fr: '', en: '' } : '';
    }
    if (f.hideable) o.masque = false;
    if (f.idPrefix) o.id = newId(f.idPrefix);
    return o;
  }

  function listField(f, arr, file, onCount = () => {}) {
    const box = h('div', { class: 'items' });
    const isHidden = it => (f.eyeKey ? it[f.eyeKey] === false : !!it.masque) || !!(f.hidden && f.hidden(it));
    const draw = (focusItem) => {
      box.replaceChildren();
      if (!arr.length && f.empty) box.append(h('p', { class: 'empty' }, f.empty));
      arr.forEach((it, i) => {
        if (!it || typeof it !== 'object') return;
        const sumB = h('b'), sumS = h('small');
        const card = h('div', { class: 'item' + (S.open.has(it) ? ' open' : '') });
        const refreshSum = () => {
          const [x, y] = f.sum(it);
          sumB.textContent = x;
          sumS.textContent = (isHidden(it) ? 'Masqué sur le site · ' : '') + (y || '');
          card.classList.toggle('hidden-item', isHidden(it));
        };
        const grid = h('div', { class: 'grid' });
        const buildBody = () => {
          grid.replaceChildren(...f.fields.filter(sf => !sf.showIf || sf.showIf(it)).map(sf =>
            sf.type === 'strings' ? stringsField(sf, it, file)
              : sf.type === 'skills' ? skillsField(sf, it, file)
                : sf.type === 'list' ? (Array.isArray(it[sf.k]) || (it[sf.k] = []), h('div', { class: 'f full sub' }, h('label', {}, sf.l), listField(sf, it[sf.k], file)))
                  : field(sf, it, file, ch => { refreshSum(); if (ch && ch.redraw) buildBody(); })));
        };
        buildBody();
        refreshSum();
        const body = h('div', { class: 'item-b' }, grid);
        const editBtn = h('button', { type: 'button', class: 'btn sm edit', html: icon('edit') + '<span>' + (S.open.has(it) ? 'Fermer' : 'Modifier') + '</span>' });
        const toggle = () => {
          const o = card.classList.toggle('open');
          if (o) S.open.add(it); else S.open.delete(it);
          editBtn.lastChild.textContent = o ? 'Fermer' : 'Modifier';
        };
        editBtn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
        const stop = fn => e => { e.stopPropagation(); fn(); };
        const acts = h('div', { class: 'acts' }, editBtn);
        if (f.hideable || f.eyeKey) {
          const eye = iconBtn(isHidden(it) ? 'eyeoff' : 'eye', isHidden(it) ? 'Afficher sur le site' : 'Masquer sur le site', stop(() => {
            if (f.eyeKey) it[f.eyeKey] = isHidden(it); else it.masque = !it.masque;
            touch(file); draw();
          }));
          acts.append(eye);
        }
        if (!f.auto) {
          const up = iconBtn('up', 'Monter', stop(() => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; touch(file); draw(); }));
          const down = iconBtn('down', 'Descendre', stop(() => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; touch(file); draw(); }));
          up.disabled = i === 0; down.disabled = i === arr.length - 1;
          acts.append(up, down);
        }
        if (!f.noDup) acts.append(iconBtn('copy', 'Dupliquer', stop(() => { const c = JSON.parse(JSON.stringify(it)); if (c.id) c.id = newId(c.id.slice(0, 2)); arr.splice(i + 1, 0, c); S.open.add(c); touch(file); draw(c); onCount(); })));
        acts.append(iconBtn('trash', 'Supprimer', stop(() => { if (confirm('Supprimer « ' + (f.sum(it)[0] || 'cet élément') + ' » ?')) {
          arr.splice(i, 1); touch(file);
          if (it.id) unlinkAll(it.id);
          draw(); onCount();
        } }), 'del'));
        card.append(h('div', { class: 'item-h', onclick: toggle }, h('span', { class: 'num' }, i + 1), h('div', { class: 'sum' }, sumB, sumS), acts), body);
        box.append(card);
        if (focusItem === it) setTimeout(() => { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); const fi = card.querySelector('.item-b input.inp, .item-b textarea'); if (fi) fi.focus({ preventScroll: true }); }, 30);
      });
      box.append(h('button', { type: 'button', class: 'btn add', html: icon('plus') + '<span>' + (f.add || 'Ajouter') + '</span>', onclick: () => {
        const it = newItem(f);
        if (f.auto) arr.unshift(it); else arr.push(it);
        S.open.add(it); touch(file); draw(it); onCount();
      } }));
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
  }
})();
