/* Affiche le portfolio à partir des fichiers du dossier data/ (modifiables depuis /admin). */
(async () => {
  'use strict';
  const FILES = ['profil', 'chiffres', 'experiences', 'projets', 'competences', 'formations', 'certifications', 'contact', 'mise_en_page'];
  const load = n => fetch('data/' + n + '.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const D = Object.fromEntries(await Promise.all(FILES.map(async n => [n, await load(n)])));

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const list = a => Array.isArray(a) ? a.filter(x => x !== null && x !== undefined && x !== '') : [];
  const url = u => { u = String(u || '').trim(); return /^(javascript|data):/i.test(u) ? '#' : u; };
  const range = (a, b) => [a, b].filter(Boolean).join(' – ');
  let lang = (() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'fr' || q === 'en') return q;
    try { const s = localStorage.getItem('portfolio-lang'); if (s === 'fr' || s === 'en') return s; } catch (e) {}
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  })();
  /* Texte traduit : {fr, en} -> langue choisie (repli sur le français) */
  const tr = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] || v.fr || v.en || '') : (v ?? '');
  const UI = {
    fr: { parcours: 'Parcours', projets: 'Projets', competences: 'Compétences', formations: 'Formation', contact: 'Contact', cv: 'Télécharger mon CV', me: 'Me contacter', langues: 'Langues', interets: "Centres d'intérêt", login: 'Se connecter', photo: 'Photo de', switchTo: 'Switch to English' },
    en: { parcours: 'Experience', projets: 'Projects', competences: 'Skills', formations: 'Education', contact: 'Contact', cv: 'Download my CV', me: 'Contact me', langues: 'Languages', interets: 'Interests', login: 'Sign in', photo: 'Photo of', switchTo: 'Passer en français' }
  };
  const t = k => UI[lang][k] || UI.fr[k] || k;
  const tag = (x, cls = '') => tr(x) ? `<span class="tag ${cls}">${esc(tr(x))}</span>` : '';

  const ICONS = {
    convoyeur: '<rect x="2" y="14" width="20" height="4" rx="2"/><circle cx="6" cy="16" r="1"/><circle cx="18" cy="16" r="1"/><rect x="8" y="6" width="8" height="8" rx="1"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    engrenage: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    graphique: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    outil: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
    usine: '<path d="M2 20V9l6 4V9l6 4V4h4l2 16Z"/><path d="M2 20h20"/>',
    logistique: '<rect x="1" y="6" width="14" height="10" rx="1"/><path d="M15 9h4l3 3v4h-7Z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    ampoule: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>'
  };
  const svg = (inner, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;

  /* ---------- Mise en page & apparence ---------- */
  const M = D.mise_en_page || {};
  const root = document.documentElement;
  if (M.theme === 'clair') root.dataset.theme = 'light';
  if (M.theme === 'sombre') root.dataset.theme = 'dark';
  const setV = (k, v) => { if (v !== undefined && v !== null && v !== '') root.style.setProperty(k, v); };
  setV('--accent-l', M.couleur_principale);
  setV('--accent-2-l', M.couleur_secondaire);
  if (M.taille_texte) setV('--fs', M.taille_texte + 'px');
  if (M.arrondi !== undefined) setV('--radius', M.arrondi + 'px');
  if (M.largeur) setV('--maxw', M.largeur + 'px');
  if (M.espacement) setV('--space', M.espacement + 'px');
  setV('--avatar-radius', { ronde: '50%', arrondie: '24px', carree: '6px' }[M.forme_photo]);
  if (M.police && M.police !== 'Inter') {
    document.getElementById('font-link').href = 'https://fonts.googleapis.com/css2?family=' + M.police.replace(/ /g, '+') + ':wght@400;500;600;700;800&display=swap';
    root.style.setProperty('--font', "'" + M.police + "'");
  }

  /* ---------- Rendu (relancé à chaque changement de langue) ---------- */
  function render() {
  document.documentElement.lang = lang;
  /* ---------- En-tête ---------- */
  const P = D.profil || {};
  const fullName = [P.prenom, P.nom].filter(Boolean).join(' ');
  const cvFile = tr(P.cv_pdf) || (P.cv_pdf && P.cv_pdf.fr) || '';
  if (fullName) document.title = fullName + (tr(P.titre) ? ' — ' + tr(P.titre) : '');
  document.getElementById('brand').innerHTML = `<span>${esc(P.nom)}</span> ${esc(P.prenom)}`;

  const meta = [
    tr(P.ville) && [`<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>`, tr(P.ville)],
    tr(P.disponibilite) && [`<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`, tr(P.disponibilite)],
    tr(P.permis) && [`<path d="M5 17h14l-1.5-6h-11L5 17Z"/><circle cx="8" cy="19" r="1.5"/><circle cx="16" cy="19" r="1.5"/>`, tr(P.permis)],
    P.telephone && [`<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>`, P.telephone]
  ].filter(Boolean);

  const linkedinIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>';
  const btns = [
    cvFile && `<a class="btn primary" href="${esc(url(cvFile))}" download>${svg('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>')}${t('cv')}</a>`,
    P.linkedin && `<a class="btn" href="${esc(url(P.linkedin))}" target="_blank" rel="noopener">${linkedinIcon}LinkedIn</a>`,
    ...list(P.autres_liens).map(l => `<a class="btn" href="${esc(url(l.url))}" target="_blank" rel="noopener">${esc(tr(l.libelle))}</a>`),
    P.email && `<a class="btn" href="mailto:${esc(P.email)}">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}${t('me')}</a>`
  ].filter(Boolean).join('');

  document.getElementById('top').innerHTML = `
    <div class="wrap hero-grid">
      ${P.photo ? `<div class="avatar"><img src="${esc(url(P.photo))}" alt="${t('photo')} ${esc(fullName)}"></div>` : ''}
      <div>
        ${tr(P.badge) ? `<span class="eyebrow">${esc(tr(P.badge))}</span>` : ''}
        <h1>${esc([P.nom, P.prenom].filter(Boolean).join(" "))}</h1>
        ${tr(P.accroche) ? `<p class="lead">${rich(tr(P.accroche))}</p>` : ''}
        <div class="actions">${btns}</div>
        ${meta.length ? `<div class="meta">${meta.map(([i, t]) => `<span>${svg(i)}${esc(t)}</span>`).join('')}</div>` : ''}
      </div>
    </div>`;
  if (!P.photo) document.querySelector('.hero-grid').style.gridTemplateColumns = '1fr';

  /* ---------- Sections ---------- */
  const head = (s, fallback) => `<h2>${esc(tr(s.titre) || fallback)}</h2>${tr(s.sous_titre) ? `<p class="section-sub">${esc(tr(s.sous_titre))}</p>` : ''}`;
  const bullets = a => { const it = list(a).map(tr).filter(Boolean); return it.length ? `<ul>${it.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; };

  const R = {
    chiffres: { nav: null, html: () => {
      const it = list(D.chiffres.items);
      return it.length ? `<div class="stats" style="margin-top:8px">${it.map(s => `<div class="stat"><b>${esc(tr(s.valeur))}</b><small>${esc(tr(s.libelle))}</small></div>`).join('')}</div>` : '';
    } },
    experiences: { nav: 'parcours', html: () => {
      const s = D.experiences;
      return head(s, 'Expériences professionnelles') + `<div class="timeline">${list(s.items).map(e => `
        <div class="item"><div class="when">${esc(range(tr(e.debut), tr(e.fin)))}</div>
          <div class="card"><h3>${esc(tr(e.poste))} ${tag(e.type)}</h3>
            <div class="org">${esc([tr(e.entreprise), tr(e.lieu)].filter(Boolean).join(' · '))}</div>${bullets(e.missions)}</div></div>`).join('')}</div>`;
    } },
    projets: { nav: 'projets', html: () => {
      const s = D.projets;
      return head(s, 'Projets') + `<div class="grid-2">${list(s.items).map(p => `
        <article class="card project">
          ${p.image ? `<img src="${esc(url(p.image))}" alt="" style="width:100%;border-radius:calc(var(--radius) - 6px);margin-bottom:14px;aspect-ratio:16/9;object-fit:cover">` : `<div class="icon">${svg(ICONS[p.icone] || ICONS.engrenage)}</div>`}
          ${tr(p.annee) ? `<span class="year">${esc(tr(p.annee))}</span>` : ''}
          <h3>${esc(tr(p.titre))}</h3>${tr(p.description) ? `<p style="color:var(--muted);margin:8px 0 0">${esc(tr(p.description))}</p>` : ''}${bullets(p.points)}</article>`).join('')}</div>`;
    } },
    competences: { nav: 'competences', html: () => {
      const s = D.competences;
      return head(s, 'Compétences') + `<div class="skills">${list(s.groupes).map(g => `
        <div class="card"><h3>${esc(tr(g.titre))}</h3><div class="chips">${list(g.items).map(tr).filter(Boolean).map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div></div>`).join('')}</div>`;
    } },
    formations: { nav: 'formations', html: () => {
      const s = D.formations;
      return head(s, 'Formation') + `<div class="timeline">${list(s.items).map(f => `
        <div class="item"><div class="when">${esc(range(tr(f.debut), tr(f.fin)))}</div>
          <div class="card"><h3>${esc(tr(f.diplome))} ${tag(f.badge, f.obtenu ? 'ok' : '')}</h3>
            <div class="org">${esc([tr(f.etablissement), tr(f.lieu)].filter(Boolean).join(' · '))}</div>${tr(f.details) ? `<ul><li>${esc(tr(f.details))}</li></ul>` : ''}</div></div>`).join('')}</div>`;
    } },
    certifications: { nav: null, html: () => {
      const s = D.certifications;
      const langs = list(s.langues), ints = list(s.interets);
      return head(s, 'Certifications') +
        `<div class="certs">${list(s.items).map(c => `<div class="cert"><span class="y">${esc(tr(c.annee))}</span><div><b>${esc(tr(c.titre))}</b><small>${esc(tr(c.organisme))}</small></div></div>`).join('')}</div>` +
        (langs.length || ints.length ? `<div class="extra">
          ${langs.length ? `<div class="card"><h3 style="margin:0 0 10px;font-size:1rem">${t('langues')}</h3><ul>${langs.map(l => `<li>${esc(tr(l.langue))}${tr(l.niveau) ? ' : ' + esc(tr(l.niveau)) : ''}</li>`).join('')}</ul></div>` : ''}
          ${ints.length ? `<div class="card"><h3 style="margin:0 0 10px;font-size:1rem">${t('interets')}</h3>${bullets(ints)}</div>` : ''}
        </div>` : '');
    } },
    contact: { nav: 'contact', html: () => {
      const c = D.contact;
      const b = [
        P.email && `<a class="btn primary" href="mailto:${esc(P.email)}">${esc(P.email)}</a>`,
        P.telephone && `<a class="btn" href="tel:${esc(P.telephone.replace(/\s/g, ''))}">${esc(P.telephone)}</a>`,
        P.linkedin && `<a class="btn" href="${esc(url(P.linkedin))}" target="_blank" rel="noopener">LinkedIn</a>`,
        cvFile && `<a class="btn" href="${esc(url(cvFile))}" download>CV (PDF)</a>`
      ].filter(Boolean).join('');
      return `<div class="card contact"><h2>${esc(tr(c.titre) || 'Contact')}</h2>${tr(c.texte) ? `<p>${esc(tr(c.texte))}</p>` : ''}<div class="actions">${b}</div></div>`;
    } }
  };

  const order = list(M.sections).length ? list(M.sections) : Object.keys(R).map(k => ({ section: k, visible: true }));
  const main = document.getElementById('content');
  main.innerHTML = '';
  const nav = [];
  const seen = new Set();
  for (const { section, visible } of order) {
    if (!R[section] || visible === false || seen.has(section)) continue;
    seen.add(section);
    const inner = R[section].html();
    if (!inner) continue;
    if (section === 'chiffres') { main.insertAdjacentHTML('beforeend', inner); continue; }
    main.insertAdjacentHTML('beforeend', `<section id="${section}">${inner}</section>`);
    if (R[section].nav) nav.push(`<li><a href="#${section}">${t(R[section].nav)}</a></li>`);
  }
  main.classList.remove('loading');
  document.getElementById('nav-links').innerHTML = nav.join('');
  document.getElementById('footer').textContent = '© ' + new Date().getFullYear() + ' ' + fullName;
  const lb = document.getElementById('login-btn'); if (lb) lb.textContent = t('login');
  document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  const sw = document.querySelector('.lang-switch'); if (sw) { sw.dataset.lang = lang; sw.title = t('switchTo'); }
  }
  render();

  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
    const u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u);
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }));
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
