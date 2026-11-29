/* Listes partagées par le site et l'administration : mois, types de contrat, liens, compétences. */
window.CATALOG = {
  mois: {
    fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    long: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
  },
  contrats: {
    apprentissage: { fr: 'Apprentissage', en: 'Apprenticeship' },
    alternance: { fr: 'Alternance', en: 'Work-study' },
    stage: { fr: 'Stage', en: 'Internship' },
    cdi: { fr: 'CDI', en: 'Permanent contract' },
    cdd: { fr: 'CDD', en: 'Fixed-term contract' },
    interim: { fr: 'Intérim', en: 'Temporary work' },
    saisonnier: { fr: 'Emploi saisonnier', en: 'Seasonal job' },
    job_etudiant: { fr: 'Job étudiant', en: 'Student job' },
    freelance: { fr: 'Freelance', en: 'Freelance' },
    benevolat: { fr: 'Bénévolat', en: 'Volunteering' },
    projet: { fr: 'Projet scolaire', en: 'School project' },
    autre: { fr: '', en: '' }
  },
  liens: {
    site: { fr: 'Site web', en: 'Website' },
    github: { fr: 'GitHub', en: 'GitHub' },
    portfolio: { fr: 'Portfolio', en: 'Portfolio' },
    youtube: { fr: 'YouTube', en: 'YouTube' },
    instagram: { fr: 'Instagram', en: 'Instagram' },
    autre: { fr: 'Lien', en: 'Link' }
  },
  /* [français, anglais] regroupés par thème */
  competences: {
    'Maintenance': [
      ['Maintenance préventive', 'Preventive maintenance'], ['Maintenance corrective', 'Corrective maintenance'],
      ['Maintenance améliorative', 'Improvement maintenance'], ['Maintenance conditionnelle', 'Condition-based maintenance'],
      ['Maintenance prédictive', 'Predictive maintenance'], ['TPM (Maintenance productive totale)', 'TPM (Total Productive Maintenance)'],
      ['Diagnostic de pannes', 'Fault diagnosis'], ['Systèmes automatisés', 'Automated systems'],
      ['Automatisme et API (automates)', 'PLC & automation'], ['Pneumatique', 'Pneumatics'], ['Hydraulique', 'Hydraulics'],
      ['Électrotechnique', 'Electrical engineering'], ['Mécanique industrielle', 'Industrial mechanics'],
      ['Lecture de schémas électriques', 'Reading electrical diagrams'], ['Plans de maintenance', 'Maintenance planning'],
      ['Analyse AMDEC', 'FMEA analysis'], ['Fiabilité (MTBF / MTTR)', 'Reliability (MTBF / MTTR)'], ['Habilitation électrique', 'Electrical clearance']
    ],
    'Amélioration continue & qualité': [
      ['Lean Manufacturing', 'Lean Manufacturing'], ['5S', '5S'], ['Kaizen', 'Kaizen'], ['SMED', 'SMED'], ['Six Sigma', 'Six Sigma'],
      ['PDCA', 'PDCA'], ['Analyse des causes (5 Pourquoi, Ishikawa)', 'Root-cause analysis (5 Whys, Ishikawa)'],
      ['Résolution de problèmes (QRQC, 8D)', 'Problem solving (QRQC, 8D)'], ['Gestion des non-conformités', 'Non-conformity management'],
      ['Indicateurs de performance (TRS / OEE)', 'Performance indicators (OEE)'], ['Standardisation', 'Standardisation'],
      ['Management visuel', 'Visual management'], ['Normes ISO 9001', 'ISO 9001 standards'], ['Audit qualité', 'Quality audit'],
      ['Ergonomie des postes de travail', 'Workstation ergonomics'], ['Hygiène, sécurité, environnement (HSE)', 'Health, safety & environment (HSE)']
    ],
    'Supply chain & production': [
      ['Gestion de production', 'Production management'], ['Planification de la production', 'Production planning'],
      ['Gestion des stocks', 'Inventory management'], ['Approvisionnement', 'Procurement'], ['Logistique', 'Logistics'],
      ['Flux tendus (Juste-à-temps)', 'Just-in-time'], ['MRP / Calcul des besoins', 'MRP'], ['Gestion de projet', 'Project management'],
      ['Analyse de données', 'Data analysis'], ['Industrie 4.0', 'Industry 4.0'], ['Jumeau numérique', 'Digital twin'],
      ['Supply chain', 'Supply chain'], ['Méthodes industrielles', 'Industrial methods'], ['Chiffrage et réduction des coûts', 'Costing & cost reduction']
    ],
    'Outils & logiciels': [
      ['GMAO', 'CMMS'], ['SAP', 'SAP'], ['ERP', 'ERP'], ['Microsoft Office 365', 'Microsoft Office 365'], ['Excel avancé', 'Advanced Excel'],
      ['Power BI', 'Power BI'], ['Fusion 360', 'Fusion 360'], ['SolidWorks', 'SolidWorks'], ['AutoCAD', 'AutoCAD'], ['CATIA', 'CATIA'],
      ['Ultimaker Cura', 'Ultimaker Cura'], ['Modélisation & impression 3D', '3D modelling & printing'], ['TIA Portal (Siemens)', 'TIA Portal (Siemens)'],
      ['Python', 'Python'], ['VBA', 'VBA'], ['MS Project', 'MS Project'], ['Teams / SharePoint', 'Teams / SharePoint']
    ],
    'Savoir-être': [
      ['Travail en équipe', 'Teamwork'], ['Communication avec les opérateurs', 'Communication with operators'], ['Communication', 'Communication'],
      ['Réactivité terrain', 'Responsiveness on the shop floor'], ['Gestion des priorités', 'Prioritisation'], ['Rigueur & fiabilité', 'Rigour & reliability'],
      ['Autonomie', 'Autonomy'], ['Esprit d’analyse', 'Analytical mindset'], ['Adaptabilité', 'Adaptability'], ['Curiosité', 'Curiosity'],
      ['Sens de l’organisation', 'Organisational skills'], ['Leadership', 'Leadership'], ['Gestion du stress', 'Stress management'],
      ['Esprit d’initiative', 'Initiative'], ['Amélioration continue', 'Continuous improvement'], ['Sens du service', 'Customer focus']
    ]
  }
};

/* Dates { mois: 1-12 ou "", annee: "2024" } : affichage et tri */
window.CATALOG.fmtDate = function (d, lang) {
  if (!d) return '';
  if (typeof d === 'string') return d;
  const a = String(d.annee || '').trim();
  const m = parseInt(d.mois, 10);
  if (!a) return '';
  return m >= 1 && m <= 12 ? window.CATALOG.mois[lang === 'en' ? 'en' : 'fr'][m - 1] + ' ' + a : a;
};
window.CATALOG.fmtRange = function (d0, d1, enCours, lang) {
  const a = window.CATALOG.fmtDate(d0, lang);
  const b = enCours ? (lang === 'en' ? 'Present' : 'Aujourd’hui') : window.CATALOG.fmtDate(d1, lang);
  if (a && b && a === b) return a;
  return [a, b].filter(Boolean).join(' – ');
};
window.CATALOG.dateKey = function (d) {
  if (!d || typeof d !== 'object') return 0;
  const a = parseInt(d.annee, 10) || 0, m = parseInt(d.mois, 10) || 0;
  return a * 100 + m;
};
/* Du plus récent au plus ancien : en cours d'abord, puis par date de fin, puis de début */
window.CATALOG.sortRecent = function (items, startKey, endKey) {
  const C = window.CATALOG;
  const k = it => it.en_cours ? 999999 : (C.dateKey(it[endKey]) || C.dateKey(it[startKey]));
  return items.map((it, i) => [it, i]).sort((x, y) => (k(y[0]) - k(x[0])) || (C.dateKey(y[0][startKey]) - C.dateKey(x[0][startKey])) || (x[1] - y[1])).map(x => x[0]);
};
/* Numéro de téléphone français : « +33 7 45 39 41 64 » */
window.CATALOG.formatPhone = function (s) {
  if (!s) return '';
  let d = String(s).replace(/[^\d+]/g, '');
  if (d.startsWith('0033')) d = '+33' + d.slice(4);
  if (d.startsWith('+330')) d = '+33' + d.slice(4);
  if (/^0\d{9}$/.test(d)) d = '+33' + d.slice(1);
  const m = d.match(/^\+33(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/);
  return m ? `+33 ${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]}` : String(s).trim();
};

/* Une date d'expiration est dépassée après le dernier jour du mois indiqué (ou le 31 décembre si seul l'année est donnée). */
window.CATALOG.isExpired = function (d, now) {
  if (!d || typeof d !== 'object') return false;
  const a = parseInt(d.annee, 10);
  if (!a) return false;
  const m = parseInt(d.mois, 10);
  const end = m >= 1 && m <= 12 ? new Date(a, m, 0, 23, 59, 59) : new Date(a, 11, 31, 23, 59, 59);
  return (now || new Date()) > end;
};
