/* Affiche le portfolio à partir des fichiers data/*.json (modifiables depuis /admin). */
(async () => {
  'use strict';
  const C = window.CATALOG;
  const FILES = ['profil', 'chiffres', 'experiences', 'projets', 'competences', 'formations', 'certifications', 'libres', 'contact', 'mise_en_page'];
  const load = n => fetch('data/' + n + '.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const D = Object.fromEntries(await Promise.all(FILES.map(async n => [n, await load(n)])));

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const list = a => Array.isArray(a) ? a.filter(x => x !== null && x !== undefined && x !== '') : [];
  const shown = a => list(a).filter(x => !(x && typeof x === 'object' && x.masque));
  const url = u => { u = String(u || '').trim(); return /^(javascript|data):/i.test(u) ? '#' : u; };

  let lang = (() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'fr' || q === 'en') return q;
    try { const s = localStorage.getItem('portfolio-lang'); if (s === 'fr' || s === 'en') return s; } catch (e) {}
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  })();
  const tr = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (('annee' in v) ? '' : (v[lang] || v.fr || v.en || '')) : (v ?? '');
  const UI = {
    fr: {
      parcours: 'Parcours', projets: 'Projets', competences: 'Compétences', formations: 'Formation', contact: 'Contact',
      cv: 'Télécharger mon CV', me: 'Me contacter', langues: 'Langues', interets: "Centres d'intérêt", login: 'Se connecter',
      photo: 'Photo de', switchTo: 'Switch to English', current: 'En cours', apprentissage: 'Apprentissage', obtenu: 'Obtenu',
      looking: 'Ce que je recherche', poste: 'Recherche', duree: 'Durée', rythme: 'Rythme', domaines: 'Domaines', zone: 'Zone',
      result: 'Résultat', during: 'Dans le cadre de :', linkedExp: 'Expérience associée :', projectsLinked: 'Projets :', certsLinked: 'Certifications :', validUntil: 'Valable jusqu’en', openRole: 'Cliquez sur une expérience pour voir les projets menés', openEdu: 'Cliquez sur une formation pour voir le détail', openProj: 'Cliquez sur un projet pour voir le détail', linksCount: 'Éléments liés'
    },
    en: {
      parcours: 'Experience', projets: 'Projects', competences: 'Skills', formations: 'Education', contact: 'Contact',
      cv: 'Download my CV', me: 'Contact me', langues: 'Languages', interets: 'Interests', login: 'Sign in',
      photo: 'Photo of', switchTo: 'Passer en français', current: 'Current', apprentissage: 'Apprenticeship', obtenu: 'Completed',
      looking: "What I'm looking for", poste: 'Looking for', duree: 'Duration', rythme: 'Schedule', domaines: 'Fields', zone: 'Location',
      result: 'Result', during: 'Part of:', linkedExp: 'Related experience:', projectsLinked: 'Projects:', certsLinked: 'Certifications:', validUntil: 'Valid until', openRole: 'Select a role to see the projects behind it', openEdu: 'Select a programme to see the details', openProj: 'Select a project to see the details', linksCount: 'Linked items'
    }
  };
  const t = k => UI[lang][k] || UI.fr[k] || k;
  const tag = (x, cls = '') => x ? `<span class="tag ${cls}">${esc(x)}</span>` : '';
  const initials = s => {
    const w = String(s || '').replace(/['’]/g, '').split(/[^\p{L}\p{N}]+/u).filter(x => x && !/^(de|du|des|la|le|les|et|of|the)$/i.test(x));
    if (!w.length) return '•';
    return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase();
  };

  const svg = inner => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
  const ICONS = {
    convoyeur: '<rect x="2" y="14" width="20" height="4" rx="2"/><circle cx="6" cy="16" r="1"/><circle cx="18" cy="16" r="1"/><rect x="8" y="6" width="8" height="8" rx="1"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    engrenage: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    graphique: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    outil: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
    usine: '<path d="M2 20V9l6 4V9l6 4V4h4l2 16Z"/><path d="M2 20h20"/>',
    logistique: '<rect x="1" y="6" width="14" height="10" rx="1"/><path d="M15 9h4l3 3v4h-7Z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    ampoule: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    car: '<path d="M5 17h14l-1.5-6h-11L5 17Z"/><circle cx="8" cy="19" r="1.5"/><circle cx="16" cy="19" r="1.5"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    dl: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>'
  };
  const linkedinIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>';
  const ghIcon = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';

  /* ---------- Apparence ---------- */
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
  setV('--avatar-radius', { ronde: '50%', arrondie: '18px', carree: '6px' }[M.forme_photo] || '18px');
  if (M.forme_photo !== 'ronde') root.classList.add('photo-rect');
  if (M.police && M.police !== 'Inter') {
    document.getElementById('font-link').href = 'https://fonts.googleapis.com/css2?family=' + M.police.replace(/ /g, '+') + ':wght@400;500;600;700;800&display=swap';
    root.style.setProperty('--font', "'" + M.police + "'");
  }

  /* ---------- Rendu (relancé à chaque changement de langue) ---------- */
  function render() {
    root.lang = lang;
    const P = D.profil || {};
    const fullName = [P.prenom, P.nom].filter(Boolean).join(' ');
    const cvFile = tr(P.cv_pdf) || (P.cv_pdf && P.cv_pdf.fr) || '';
    const phone = C.formatPhone(P.telephone);
    if (fullName) document.title = fullName + (tr(P.titre) ? ' — ' + tr(P.titre) : '');
    const mono = ((P.prenom || '')[0] || '') + ((P.nom || '')[0] || '');
    const brand = document.getElementById('brand');
    brand.innerHTML = `<span class="mono" aria-hidden="true">${esc(mono.toUpperCase())}</span><span class="brand-txt">Portfolio</span>`;
    brand.setAttribute('aria-label', fullName + ' – ' + (lang === 'en' ? 'back to top' : 'haut de page'));

    const meta = [
      tr(P.ville) && ['pin', tr(P.ville)],
      tr(P.disponibilite) && ['case', tr(P.disponibilite)],
      tr(P.permis) && ['car', tr(P.permis)]
    ].filter(Boolean);
    const linkBtn = l => {
      const ty = C.liens[l.type] || C.liens.autre;
      return `<a class="btn ghost" href="${esc(url(l.url))}" target="_blank" rel="noopener">${l.type === 'github' ? ghIcon : svg(ICONS.link)}${esc(tr(l.libelle) || ty[lang])}</a>`;
    };
    const btns = [
      cvFile && `<a class="btn primary" href="${esc(url(cvFile))}" download>${svg(ICONS.dl)}${t('cv')}</a>`,
      P.email && `<a class="btn ghost" href="mailto:${esc(P.email)}">${svg(ICONS.mail)}${t('me')}</a>`,
      P.linkedin && `<a class="btn ghost" href="${esc(url(P.linkedin))}" target="_blank" rel="noopener">${linkedinIcon}LinkedIn</a>`,
      ...list(P.autres_liens).filter(l => l.url).map(linkBtn)
    ].filter(Boolean).join('');

    document.getElementById('top').innerHTML = `
      <div class="wrap hero-grid${P.photo ? '' : ' no-photo'}">
        ${P.photo ? (() => {
          const c = P.photo_cadrage || {};
          const num = (v, d, lo, hi) => { const n = Number(v); return isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
          const z = num(c.zoom, 1.18, 1, 3), x = num(c.x, 50, 0, 100), y = num(c.y, 35, 0, 100);
          return `<div class="avatar"><img src="${esc(url(P.photo))}" alt="${t('photo')} ${esc(fullName)}" style="object-position:${x}% ${y}%;transform-origin:${x}% ${y}%;transform:scale(${z})"></div>`;
        })() : ''}
        <div class="hero-txt">
          <div class="name-row"><h1>${esc([P.nom, P.prenom].filter(Boolean).join(' '))}</h1>${tr(P.badge) ? `<span class="eyebrow">${esc(tr(P.badge))}</span>` : ''}</div>
          ${tr(P.accroche) ? `<p class="lead">${rich(tr(P.accroche))}</p>` : ''}
          <div class="actions">${btns}</div>
          ${meta.length ? `<div class="meta">${meta.map(([i, x]) => `<span>${svg(ICONS[i])}${esc(x)}</span>`).join('')}</div>` : ''}
        </div>
      </div>`;

    const head = (s, fallback) => `<div class="sec-head"><h2>${esc(tr(s.titre) || fallback)}</h2>${tr(s.sous_titre) ? `<p class="section-sub">${esc(tr(s.sous_titre))}</p>` : ''}</div>`;
    const bullets = a => { const it = list(a).map(tr).filter(Boolean); return it.length ? `<ul class="bul">${it.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; };
    const formsById = Object.fromEntries(shown((D.formations || {}).items).filter(f => f.id).map(f => [f.id, f]));
    const expsById = Object.fromEntries(shown((D.experiences || {}).items).filter(e => e.id).map(e => [e.id, e]));
    const expsByForm = {}, projsByForm = {}, projsByExp = {};
    const push = (m, k, v) => { if (k) (m[k] = m[k] || []).push(v); };
    for (const e of shown((D.experiences || {}).items)) push(expsByForm, e.formation_id, e);
    const byYearDesc = (a, b) => (parseInt(b.annee, 10) || 0) - (parseInt(a.annee, 10) || 0);
    for (const p of shown((D.projets || {}).items).sort(byYearDesc)) { push(projsByForm, p.formation_id, p); push(projsByExp, p.experience_id, p); }
    const projHref = p => '#proj-' + (p.id || '');
    const projA = p => `<a href="${projHref(p)}" data-proj="${esc(p.id || '')}">${esc(tr(p.titre))}${p.annee ? ` (${esc(p.annee)})` : ''}</a>`;
    const certsValid = C.sortRecent(shown((D.certifications || {}).items).filter(c => !C.isExpired(c.expiration)), 'date', 'date');
    const certsByForm = {}, certsByExp = {};
    for (const c of certsValid) { push(certsByForm, c.formation_id, c); push(certsByExp, c.experience_id, c); }
    const certA = c => `<a href="#certifications">${esc(tr(c.titre))}</a>`;
    const linkLine = (icon, label, items) => items.length ? `<div class="linked">${svg(ICONS[icon])}<span>${label} ${items.join(', ')}</span></div>` : '';
    const imgsOf = x => list(x.images).length ? list(x.images) : (x.image ? [x.image] : []);
    const thumbs = (x, title) => {
      const imgs = imgsOf(x);
      if (!imgs.length) return '';
      const g = 'g' + Math.random().toString(36).slice(2, 8);
      return `<div class="thumbs">${imgs.map((src, i) => `<button type="button" class="thumb" data-lb="${g}" data-i="${i}" data-src="${esc(url(src))}" data-cap="${esc(title)}" aria-label="${esc(title)} – image ${i + 1}"><img src="${esc(url(src))}" alt="" loading="lazy"></button>`).join('')}</div>`;
    };
    const datePill = (txt, cur) => txt ? `<span class="date${cur ? ' cur' : ''}">${svg(ICONS.cal)}${esc(txt)}</span>` : '';

    const R = {
      recherche: { lift: 1, html: () => {
        const r = P.recherche || {};
        if (r.afficher === false) return '';
        const rows = [['target', 'poste', r.poste], ['clock', 'duree', r.duree], ['repeat', 'rythme', r.rythme], ['layers', 'domaines', r.domaines], ['pin', 'zone', r.zone]].filter(x => tr(x[2]));
        if (!rows.length) return '';
        return `<div class="card looking">
          <div class="looking-h"><span class="pulse"></span><h2>${t('looking')}</h2></div>
          <dl style="--n:${rows.length}">${rows.map(([i, k, v]) => `<div><dt>${svg(ICONS[i])}${t(k)}</dt><dd>${esc(tr(v))}</dd></div>`).join('')}</dl>
          ${P.email ? `<a class="btn primary" href="mailto:${esc(P.email)}">${svg(ICONS.mail)}${t('me')}</a>` : ''}
        </div>`;
      } },
      chiffres: { lift: 1, html: () => {
        const it = list((D.chiffres || {}).items).filter(s => tr(s.valeur) || tr(s.libelle));
        return it.length ? `<div class="stats">${it.map(s => `<div class="stat"><b>${esc(tr(s.valeur))}</b><small>${esc(tr(s.libelle))}</small></div>`).join('')}</div>` : '';
      } },
      experiences: { nav: 'parcours', html: () => {
        const s = D.experiences || {};
        const items = C.sortRecent(shown(s.items), 'debut', 'fin');
        if (!items.length) return '';
        /* Accordéon : un clic ouvre l'expérience et montre ses projets (la plus récente est ouverte). */
        return head(s, t('parcours')) + `<p class="acc-hint">${t('openRole')}</p><div class="acc">${items.map((e, i) => {
          const contract = e.contrat && C.contrats[e.contrat] ? C.contrats[e.contrat][lang] : '';
          const sub = [contract, tr(e.precision)].filter(Boolean).join(' · ');
          const projs = projsByExp[e.id] || [];
          const certs = certsByExp[e.id] || [];
          const fo = formsById[e.formation_id];
          const open = i === 0;
          const pid = 'exp-' + (e.id || i);
          return `<article class="acc-item${open ? ' open' : ''}${e.en_cours ? ' cur' : ''}">
            <button class="acc-head" type="button" aria-expanded="${open}" aria-controls="${pid}">
              <span class="logo">${esc(initials(tr(e.entreprise)))}</span>
              <span class="acc-title"><b>${esc(tr(e.poste))}</b>
                <small>${esc([tr(e.entreprise), e.lieu].filter(Boolean).join(' · '))}${sub ? ' · ' + esc(sub) : ''}</small></span>
              <span class="acc-meta">${datePill(C.fmtRange(e.debut, e.fin, e.en_cours, lang), e.en_cours)}
                ${projs.length ? `<span class="acc-count">${svg(ICONS.tool)}${projs.length}</span>` : ''}</span>
              <span class="acc-sign" aria-hidden="true"></span>
            </button>
            <div class="acc-body" id="${pid}"><div class="acc-inner with-thumbs${imgsOf(e).length ? ' has-img' : ''}"><div>
              ${bullets(e.missions)}
              ${projs.length ? `<div class="acc-projs"><span class="acc-projs-h">${svg(ICONS.tool)}${t('projectsLinked').replace(' :', '').replace(':', '')}</span>${projs.map(p => `
                <a class="mini-proj" href="${projHref(p)}" data-proj="${esc(p.id || '')}">
                  ${p.annee ? `<em class="mini-y">${esc(p.annee)}</em>` : '<em class="mini-y">—</em>'}
                  <span class="mini-k">${esc(tr(p.titre))}</span>
                  <span class="mini-go" aria-hidden="true">→</span>
                </a>`).join('')}</div>` : ''}
              ${linkLine('cap', t('during'), fo ? [`<a href="#formations">${esc(tr(fo.diplome))}</a>`] : [])}
              ${linkLine('award', t('certsLinked'), certs.map(certA))}
            </div>${thumbs(e, tr(e.poste))}</div></div>
          </article>`;
        }).join('')}</div>`;
      } },
      projets: { nav: 'projets', html: () => {
        const s = D.projets || {};
        const items = shown(s.items).sort(byYearDesc);
        if (!items.length) return '';
        return head(s, t('projets')) + `<p class="acc-hint">${t('openProj')}</p><div class="acc">${items.map((p, i) => {
          const tags = [p.entreprise && `<span class="ptag">${svg(ICONS.usine)}${esc(p.entreprise)}</span>`,
            expsById[p.experience_id] && `<a class="ptag" href="#experiences">${svg(ICONS.case)}${esc(tr(expsById[p.experience_id].poste))}</a>`,
            formsById[p.formation_id] && `<a class="ptag" href="#formations">${svg(ICONS.cap)}${esc(tr(formsById[p.formation_id].diplome))}</a>`].filter(Boolean).join('');
          const open = i === 0;
          const pid = 'proj-' + (p.id || i);
          return `<article class="acc-item${open ? ' open' : ''}" id="${pid}">
            <button class="acc-head" type="button" aria-expanded="${open}" aria-controls="${pid}-b">
              <span class="logo edu">${svg(ICONS[p.icone] || ICONS.engrenage)}</span>
              <span class="acc-title"><b>${esc(tr(p.titre))}</b>
                <small>${esc([p.entreprise, expsById[p.experience_id] ? tr(expsById[p.experience_id].poste) : ''].filter(Boolean).join(' · '))}</small></span>
              <span class="acc-meta">${p.annee ? `<span class="date">${svg(ICONS.cal)}${esc(p.annee)}</span>` : ''}${imgsOf(p).length ? `<span class="acc-count" title="Photos">📷 ${imgsOf(p).length}</span>` : ''}</span>
              <span class="acc-sign" aria-hidden="true"></span>
            </button>
            <div class="acc-body" id="${pid}-b"><div class="acc-inner with-thumbs${imgsOf(p).length ? ' has-img' : ''}">
              <div class="proj-txt">
                ${tr(p.description) ? `<p class="ctx" style="margin-top:0">${esc(tr(p.description))}</p>` : ''}
                ${bullets(p.points)}
                ${tr(p.resultat) ? `<div class="result">${svg(ICONS.check)}<span><b>${t('result')} :</b> ${esc(tr(p.resultat))}</span></div>` : ''}
                ${tags ? `<div class="ptags">${tags}</div>` : ''}
              </div>
              ${thumbs(p, tr(p.titre))}
            </div></div>
          </article>`;
        }).join('')}</div>`;
      } },
      competences: { nav: 'competences', html: () => {
        const s = D.competences || {};
        const g = list(s.groupes).filter(x => list(x.items).length);
        if (!g.length) return '';
        return head(s, t('competences')) + `<div class="skills rows">${g.map(x => `
          <div class="card skill-row"><h3>${esc(tr(x.titre))}</h3><div class="chips">${list(x.items).map(tr).filter(Boolean).map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div></div>`).join('')}</div>`;
      } },
      formations: { nav: 'formations', html: () => {
        const s = D.formations || {};
        const items = C.sortRecent(shown(s.items), 'debut', 'fin');
        if (!items.length) return '';
        /* Même affichage que les expériences : un clic plie / déplie (la plus récente est ouverte). */
        return head(s, t('formations')) + `<p class="acc-hint">${t('openEdu')}</p><div class="acc">${items.map((f, i) => {
          const tags = [f.apprentissage ? tag(t('apprentissage')) : '', f.obtenu ? tag(tr(f.badge) || t('obtenu'), 'ok') : (tr(f.badge) ? tag(tr(f.badge)) : ''), f.en_cours ? tag(t('current'), 'cur') : ''].join('');
          const exps = expsByForm[f.id] || [], projs = projsByForm[f.id] || [], certs = certsByForm[f.id] || [];
          const open = i === 0;
          const pid = 'edu-' + (f.id || i);
          const n = exps.length + projs.length + certs.length;
          return `<article class="acc-item${open ? ' open' : ''}${f.en_cours ? ' cur' : ''}">
            <button class="acc-head" type="button" aria-expanded="${open}" aria-controls="${pid}">
              <span class="logo edu">${svg(ICONS.cap)}</span>
              <span class="acc-title"><b>${esc(tr(f.diplome))}</b>
                <small>${esc([tr(f.etablissement), f.lieu].filter(Boolean).join(' · '))}</small></span>
              <span class="acc-meta">${datePill(C.fmtRange(f.debut, f.fin, false, lang), f.en_cours)}
                ${n ? `<span class="acc-count" title="${t('linksCount')}">${svg(ICONS.link)}${n}</span>` : ''}</span>
              <span class="acc-sign" aria-hidden="true"></span>
            </button>
            <div class="acc-body" id="${pid}"><div class="acc-inner with-thumbs${imgsOf(f).length ? ' has-img' : ''}"><div>
              ${tags ? `<div class="tags" style="margin-top:0">${tags}</div>` : ''}
              ${tr(f.details) ? `<p class="ctx">${esc(tr(f.details))}</p>` : ''}
              ${linkLine('case', t('linkedExp'), exps.map(e => `<a href="#experiences">${esc([tr(e.poste), tr(e.entreprise)].filter(Boolean).join(' — '))}</a>`))}
              ${linkLine('tool', t('projectsLinked'), projs.map(projA))}
              ${linkLine('award', t('certsLinked'), certs.map(certA))}
            </div>${thumbs(f, tr(f.diplome))}</div></div>
          </article>`;
        }).join('')}</div>`;
      } },
      certifications: { html: () => {
        const s = D.certifications || {};
        const items = C.sortRecent(certsValid, 'date', 'date');
        const langs = list(s.langues), ints = list(s.interets).map(tr).filter(Boolean);
        if (!items.length && !langs.length && !ints.length) return '';
        return head(s, 'Certifications') +
          (items.length ? `<div class="certs-list">${items.map(c => {
            const exp = C.fmtDate(c.expiration, lang);
            const tags = [expsById[c.experience_id] && `<a class="ptag" href="#experiences">${svg(ICONS.case)}${esc(tr(expsById[c.experience_id].poste))}</a>`,
              formsById[c.formation_id] && `<a class="ptag" href="#formations">${svg(ICONS.cap)}${esc(tr(formsById[c.formation_id].diplome))}</a>`].filter(Boolean).join('');
            return `<div class="cert-row">
              <div class="cert-ic">${svg(ICONS.award)}</div>
              <div class="cert-main"><b>${esc(tr(c.titre))}</b>${tr(c.organisme) ? `<span class="cert-org">${esc(tr(c.organisme))}</span>` : ''}
                ${tr(c.description) ? `<p>${esc(tr(c.description))}</p>` : ''}${tags ? `<div class="ptags">${tags}</div>` : ''}${thumbs(c, tr(c.titre))}</div>
              <div class="cert-dates">${C.fmtDate(c.date, lang) ? `<span class="date">${svg(ICONS.cal)}${esc(C.fmtDate(c.date, lang))}</span>` : ''}${exp ? `<small>${t('validUntil')} ${esc(exp)}</small>` : ''}</div>
            </div>`;
          }).join('')}</div>` : '') +
          (langs.length || ints.length ? `<div class="extra rows">
            ${langs.length ? `<div class="card skill-row"><h3>${svg(ICONS.globe)}${t('langues')}</h3><div class="chips">${langs.map(l => `<span class="chip lang-chip"><b>${esc(tr(l.langue))}</b>${tr(l.niveau) ? ` · ${esc(tr(l.niveau))}` : ''}</span>`).join('')}</div></div>` : ''}
            ${ints.length ? `<div class="card skill-row"><h3>${svg(ICONS.heart)}${t('interets')}</h3><div class="chips">${ints.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>` : ''}
          </div>` : '');
      } },
      libres: { html: () => {
        const secs = shown((D.libres || {}).sections).filter(x => tr(x.titre));
        return secs.map(s => `<div class="free-sec">${head(s, '')}<div class="free">${list(s.elements).map(e => `
          <div class="card free-item"><div class="free-top"><h3>${esc(tr(e.titre))}</h3>${datePill(tr(e.date))}</div>
          ${tr(e.sous_titre) ? `<div class="org">${esc(tr(e.sous_titre))}</div>` : ''}
          ${tr(e.description) ? `<p class="ctx">${esc(tr(e.description))}</p>` : ''}${thumbs(e, tr(e.titre))}</div>`).join('')}</div></div>`).join('');
      } },
      contact: { nav: 'contact', html: () => {
        const c = D.contact || {};
        const b = [
          P.email && `<a class="btn primary" href="mailto:${esc(P.email)}">${svg(ICONS.mail)}${esc(P.email)}</a>`,
          phone && `<a class="btn ghost" href="tel:${esc(phone.replace(/\s/g, ''))}">${svg(ICONS.phone)}${esc(phone)}</a>`,
          P.linkedin && `<a class="btn ghost" href="${esc(url(P.linkedin))}" target="_blank" rel="noopener">${linkedinIcon}LinkedIn</a>`,
          cvFile && `<a class="btn ghost" href="${esc(url(cvFile))}" download>${svg(ICONS.dl)}CV (PDF)</a>`
        ].filter(Boolean).join('');
        return `<div class="contact"><h2>${esc(tr(c.titre) || t('contact'))}</h2>${tr(c.texte) ? `<p>${esc(tr(c.texte))}</p>` : ''}<div class="actions">${b}</div></div>`;
      } }
    };

    const order = list(M.sections).length ? list(M.sections) : Object.keys(R).map(k => ({ section: k, visible: true }));
    const main = document.getElementById('content');
    main.innerHTML = '';
    const nav = [];
    const seen = new Set();
    let first = true;
    for (const { section, visible } of order) {
      if (!R[section] || visible === false || seen.has(section)) continue;
      seen.add(section);
      const inner = R[section].html();
      if (!inner) continue;
      const lift = !!R[section].lift;
      main.insertAdjacentHTML('beforeend', `<section id="${section}" class="${lift ? 'lift-sec' : ''}${first ? ' first' : ''}">${inner}</section>`);
      first = false;
      if (R[section].nav) nav.push(`<li><a href="#${section}">${t(R[section].nav)}</a></li>`);
    }
    main.classList.remove('loading');
    document.getElementById('nav-links').innerHTML = nav.join('');
    document.getElementById('footer').innerHTML = `<div class="wrap">© ${new Date().getFullYear()} ${esc(fullName)}</div>`;
    const lb = document.getElementById('login-btn'); if (lb) lb.textContent = t('login');
    document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const sw = document.querySelector('.lang-switch'); if (sw) { sw.dataset.lang = lang; sw.title = t('switchTo'); }
  }
  render();

  /* Visionneuse : clic sur une vignette -> image en grand, ← → pour naviguer, Échap pour fermer */
  const lb = document.createElement('div');
  lb.className = 'lightbox'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button class="lb-close" type="button" aria-label="Fermer">×</button><button class="lb-prev" type="button" aria-label="Précédente">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" type="button" aria-label="Suivante">›</button>';
  document.body.appendChild(lb);
  let lbList = [], lbI = 0, lbBack = null;
  const lbShow = () => {
    const b = lbList[lbI];
    lb.querySelector('img').src = b.dataset.src;
    lb.querySelector('figcaption').textContent = b.dataset.cap + (lbList.length > 1 ? `  (${lbI + 1}/${lbList.length})` : '');
    lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = lbList.length < 2;
  };
  const lbOpen = btn => { lbList = [...document.querySelectorAll(`.thumb[data-lb="${btn.dataset.lb}"]`)]; lbI = lbList.indexOf(btn); lbBack = btn; lb.hidden = false; document.body.classList.add('lb-on'); lbShow(); lb.querySelector('.lb-close').focus(); };
  const lbClose = () => { lb.hidden = true; document.body.classList.remove('lb-on'); lbBack && lbBack.focus(); };
  const lbMove = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
  lb.addEventListener('click', e => {
    if (e.target.closest('.lb-prev')) return lbMove(-1);
    if (e.target.closest('.lb-next')) return lbMove(1);
    if (e.target.closest('.lb-close') || !e.target.closest('figure')) lbClose();
  });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose(); else if (e.key === 'ArrowLeft') lbMove(-1); else if (e.key === 'ArrowRight') lbMove(1);
  });

  document.addEventListener('click', e => {
    const th = e.target.closest('.thumb');
    if (th) { e.preventDefault(); lbOpen(th); return; }
    const link = e.target.closest('a[data-proj]');
    if (link) {
      const item = document.getElementById('proj-' + link.dataset.proj);
      if (item) {
        e.preventDefault();
        item.classList.add('open');
        item.querySelector('.acc-head')?.setAttribute('aria-expanded', 'true');
        item.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#proj-' + link.dataset.proj);
      }
      return;
    }
    const btn = e.target.closest('.acc-head');
    if (!btn) return;
    const item = btn.closest('.acc-item');
    const open = !item.classList.contains('open');
    item.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
    const u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u);
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }));
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
