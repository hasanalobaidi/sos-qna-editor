;try {
window.QNA = window.QNA || {};

window.QNA.fixedInfographicsCategories = [
  {
    id: 'daily',
    titleAr: 'الثوابت اليومية',
    emoji: '🗓️',
    templates: [
      { id: 'infographic-prayer-times', titleAr: 'مواقيت الصلاة', ready: true },
      { id: 'infographic-morning-weather', titleAr: 'الطقس الصباحي', ready: true },
      { id: 'infographic-evening-weather', titleAr: 'الطقس المسائي', ready: true },
      { id: 'infographic-stock-opening', titleAr: 'افتتاحية البورصة', ready: true },
      { id: 'infographic-stock-closing', titleAr: 'ختام البورصة', ready: true },
      { id: 'infographic-daily-currency', titleAr: 'أسعار العملات', ready: true },
      { id: 'infographic-metal-prices', titleAr: 'أسعار المعادن', ready: true },
      { id: 'infographic-news-digest', titleAr: 'موجز لأهم الأخبار', ready: true },
      { id: 'infographic-currency-rates', titleAr: 'أسعار العملات / قديم', ready: true }
    ]
  },
  {
    id: 'weekly',
    titleAr: 'الثوابت الأسبوعية',
    emoji: '📅',
    templates: [
      { id: 'infographic-metal-prices-weekly', titleAr: 'أسعار المعادن في أسبوع', ready: false },
      { id: 'infographic-weekly-realestate', titleAr: 'النشرة العقارية', ready: false },
      { id: 'infographic-stock-weekly', titleAr: 'بورصة قطر في أسبوع', ready: true }
    ]
  },
  {
    id: 'monthly',
    titleAr: 'الثوابت الشهرية',
    emoji: '📆',
    templates: [
      { id: 'infographic-monthly-realestate', titleAr: 'التداولات العقارية الشهرية', ready: true },
      { id: 'infographic-fuel-prices', titleAr: 'أسعار الوقود', ready: true },
      { id: 'infographic-foreign-reserves', titleAr: 'احتياطي النقد الأجنبي', ready: false }
    ]
  }
];

// Flat catalog preserved for backward compatibility
window.fixedInfographicsCatalog = [
  ['infographic-prayer-times', 'مواقيت الصلاة'],
  ['infographic-morning-weather', 'الطقس الصباحي'],
  ['infographic-evening-weather', 'الطقس المسائي'],
  ['infographic-stock-opening', 'افتتاحية البورصة'],
  ['infographic-stock-closing', 'ختام البورصة'],
  ['infographic-daily-currency', 'أسعار العملات'],
  ['infographic-metal-prices', 'أسعار المعادن'],
  ['infographic-news-digest', 'موجز لأهم الأخبار'],
  ['infographic-currency-rates', 'أسعار العملات / قديم'],
  ['infographic-metal-prices-weekly', 'أسعار المعادن في أسبوع'],
  ['infographic-weekly-realestate', 'النشرة العقارية'],
  ['infographic-stock-weekly', 'بورصة قطر في أسبوع'],
  ['infographic-monthly-realestate', 'التداولات العقارية الشهرية'],
  ['infographic-fuel-prices', 'أسعار الوقود'],
  ['infographic-foreign-reserves', 'احتياطي النقد الأجنبي']
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    fixedInfographicsCategories: window.QNA.fixedInfographicsCategories,
    fixedInfographicsCatalog: window.fixedInfographicsCatalog
  };
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/fixed-infographics-catalog.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

function getFixedCategories() {
  return (window.QNA && window.QNA.fixedInfographicsCategories) ? window.QNA.fixedInfographicsCategories : [];
}

window.QNA.getFixedCategories = getFixedCategories;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getFixedCategories };
}

;if (typeof getFixedCategories === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getFixedCategories')) window.getFixedCategories = getFixedCategories; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-fixed-categories.js:", qnaErr); }
;try {
function getCompanionEnglishTemplateId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-metal-prices': 'infographic-metal-prices-en',
    'infographic-stock-opening': 'infographic-stock-opening-story-en',
    'infographic-stock-closing': 'infographic-stock-closing-en',
    'infographic-fuel-prices': 'infographic-fuel-prices-en'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getCompanionEnglishTemplateId = getCompanionEnglishTemplateId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getCompanionEnglishTemplateId;
}

;if (typeof getCompanionEnglishTemplateId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getCompanionEnglishTemplateId')) window.getCompanionEnglishTemplateId = getCompanionEnglishTemplateId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-companion-english-template-id.js:", qnaErr); }
;try {
function getBaseArabicTemplateId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-metal-prices-en': 'infographic-metal-prices',
    'infographic-stock-opening-story-en': 'infographic-stock-opening',
    'infographic-stock-closing-en': 'infographic-stock-closing',
    'infographic-fuel-prices-en': 'infographic-fuel-prices',
    // v3.14.152 — the English view of «أسعار المعادن في الأسبوع» keeps the الثوابت menu on its Arabic entry. Its switch
    // back to Arabic and its export are handled by metals-weekly-en/ (it is NOT an isEnglishFixedTemplate twin).
    'infographic-metals-weekly-en': 'infographic-metals-weekly',
    // v3.14.188 — same for the English view of «التداولات العقارية الأسبوعية» (realestate-weekly-en/).
    'infographic-realestate-weekly-en': 'infographic-realestate-weekly'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBaseArabicTemplateId = getBaseArabicTemplateId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getBaseArabicTemplateId;
}

;if (typeof getBaseArabicTemplateId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBaseArabicTemplateId')) window.getBaseArabicTemplateId = getBaseArabicTemplateId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-base-arabic-template-id.js:", qnaErr); }
;try {
function isEnglishFixedTemplate(templateId) {
  if (!templateId || typeof templateId !== 'string') return false;
  return (
    templateId === 'infographic-metal-prices-en' ||
    templateId === 'infographic-stock-opening-story-en' ||
    templateId === 'infographic-stock-closing-en' ||
    templateId === 'infographic-fuel-prices-en'
  );
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isEnglishFixedTemplate = isEnglishFixedTemplate;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isEnglishFixedTemplate;
}

;if (typeof isEnglishFixedTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isEnglishFixedTemplate')) window.isEnglishFixedTemplate = isEnglishFixedTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/is-english-fixed-template.js:", qnaErr); }
;try {
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
}

function findFixedTemplate(templateId) {
  if (!templateId) return null;
  const baseId = (window.QNA && typeof window.QNA.getBaseArabicTemplateId === 'function')
    ? (window.QNA.getBaseArabicTemplateId(templateId) || templateId)
    : templateId;
  const categories = (window.QNA && typeof window.QNA.getFixedCategories === 'function')
    ? window.QNA.getFixedCategories()
    : ((window.QNA && window.QNA.fixedInfographicsCategories) || []);
  for (const category of categories) {
    const template = (category.templates || []).find(t => t.id === baseId);
    if (template) return { category, template };
  }
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findFixedTemplate = findFixedTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { findFixedTemplate };
}

;if (typeof findFixedTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findFixedTemplate')) window.findFixedTemplate = findFixedTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/find-fixed-template.js:", qnaErr); }
;try {
// Three levels: the «رياضة» section holds competitions, each competition holds its templates.
// The flat [id, title] shape used by the «الثوابت» and «عام» catalogues cannot express that.
//
// `competitionFolder` ties a competition to its crest/flag store in sport-logos/<folder>/clubs.json.
// `ready:false` keeps a planned template visible in the menu but refuses to load it, so an entry
// can be listed before its template folder exists without giving anyone a broken preview.
window.sportInfographicsCatalog = [
  {
    id: 'doha-bank-stars-league',
    titleAr: 'دوري نجوم بنك الدوحة',
    competitionFolder: 'الدوري القطري',
    templates: [
      { id: 'infographic-sport-standings', titleAr: 'ترتيب الفرق بعد نهاية الجولة', ready: true },
      { id: 'infographic-match-state', titleAr: 'بداية ونهاية المباراة', ready: true }
    ]
  },
  {
    id: 'gulf-cup-27',
    titleAr: 'خليجي 27',
    competitionFolder: 'خليجي 27',
    templates: [
      { id: 'infographic-gulf-cup-standings', titleAr: 'ترتيب المجموعتين بعد نهاية الجولة', ready: true },
      { id: 'infographic-gulf-cup-match-state', titleAr: 'بداية ونهاية المباراة', ready: true }
    ]
  }
];

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-infographics/sport-infographics-catalog.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Every competition under «رياضة».
window.QNA.getSportCompetitions = function getSportCompetitions() {
  return Array.isArray(window.sportInfographicsCatalog) ? window.sportInfographicsCatalog : [];
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-infographics/get-sport-competitions.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Locates a template id anywhere in the sport catalogue and returns it together with the
// competition it belongs to, so callers never have to walk the nesting themselves.
window.QNA.findSportTemplate = function findSportTemplate(templateId) {
  for (const competition of (window.sportInfographicsCatalog || [])) {
    const template = (competition.templates || []).find(t => t.id === templateId);
    if (template) return { competition, template };
  }
  return null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-infographics/find-sport-template.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// True when the id belongs to the «رياضة» section.
window.QNA.isSportInfographic = function isSportInfographic(templateId) {
  return !!(window.QNA.findSportTemplate && window.QNA.findSportTemplate(templateId));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-infographics/is-sport-infographic.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// True for any «بداية ونهاية المباراة» template, whichever competition it belongs to. The editor
// panel behind them is one shared, meta-driven renderer, so callers must not test for a single id:
// that is what kept خليجي 27 from getting a panel until v3.09.49. Add a competition's id here when
// its match-state template is created.
window.QNA.isMatchStateTemplate = function isMatchStateTemplate(templateId) {
  return templateId === 'infographic-match-state'
      || templateId === 'infographic-gulf-cup-match-state';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-infographics/is-match-state-template.js:", qnaErr); }
;try {
// Renders the two levels under «رياضة»: the competition, then that competition's templates.
// Unlike the «الثوابت» branch, nothing is auto-loaded — no infographic is ever a default preview,
// so the preview only changes once a template is actually chosen.
function renderSportInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();

  const competitions = window.QNA.getSportCompetitions();
  if (!competitions.length) return;

  const found = activeId && window.QNA.findSportTemplate(activeId);
  const activeCompetition = found ? found.competition : competitions[0];

  const competitionLabel = document.createElement('label');
  competitionLabel.textContent = 'البطولة';
  competitionLabel.htmlFor = 'sportCompetitionSelect';

  const competitionSelect = document.createElement('select');
  competitionSelect.id = 'sportCompetitionSelect';
  competitionSelect.style.cssText = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';
  for (const competition of competitions) {
    const option = document.createElement('option');
    option.value = competition.id;
    option.textContent = competition.titleAr;
    competitionSelect.append(option);
  }
  competitionSelect.value = activeCompetition.id;

  const templateLabel = document.createElement('label');
  templateLabel.htmlFor = 'sportTemplateSelect';
  templateLabel.style.cssText = 'display:block;margin-top:14px';

  const templateSelect = document.createElement('select');
  templateSelect.id = 'sportTemplateSelect';
  templateSelect.style.cssText = competitionSelect.style.cssText;

  const note = document.createElement('div');
  note.id = 'sportTemplateNote';
  note.style.cssText = 'margin-top:8px;font-size:13px;color:#8A1538;display:none';

  function fillTemplates(competitionId) {
    const competition = competitions.find(c => c.id === competitionId) || competitions[0];
    templateLabel.textContent = 'قوالب «' + competition.titleAr + '»';
    templateSelect.replaceChildren();
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = '— اختر القالب —';
    templateSelect.append(blank);
    for (const template of (competition.templates || [])) {
      const option = document.createElement('option');
      option.value = template.id;
      option.textContent = template.ready === false ? template.titleAr + ' (قيد التجهيز)' : template.titleAr;
      templateSelect.append(option);
    }
    templateSelect.value = (found && found.competition.id === competition.id) ? activeId : '';
    note.style.display = 'none';
  }

  fillTemplates(activeCompetition.id);

  competitionSelect.addEventListener('change', () => fillTemplates(competitionSelect.value));

  templateSelect.addEventListener('change', () => {
    const id = templateSelect.value;
    if (!id) return;
    const entry = window.QNA.findSportTemplate(id);
    if (entry && entry.template.ready === false) {
      note.textContent = 'قالب «' + entry.template.titleAr + '» قيد التجهيز وسيُضاف قريباً.';
      note.style.display = 'block';
      templateSelect.value = '';
      return;
    }
    note.style.display = 'none';
    onSelect(id);
  });

  container.append(competitionLabel, competitionSelect, templateLabel, templateSelect, note);
}

window.renderSportInfographicsMenu = renderSportInfographicsMenu;

;if (typeof renderSportInfographicsMenu === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderSportInfographicsMenu')) window.renderSportInfographicsMenu = renderSportInfographicsMenu; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-infographics/render-sport-infographics-menu.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Folds the Arabic spellings that differ only cosmetically, so «السيليه» and «السيلية»,
// or «الاهلي» and «الأهلي», match the same club.
window.QNA.normalizeClubName = function normalizeClubName(name) {
  return String(name || '')
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-logos/normalize-club-name.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fetches the sport-club manifests once and caches them on window.QNA.sportClubs.
window.QNA.loadSportClubs = async function loadSportClubs() {
  if (window.QNA.sportClubs) return window.QNA.sportClubs;
  try {
    const res = await fetch('/api/sport-clubs', { credentials: 'same-origin' });
    if (!res.ok) throw new Error('sport clubs request failed: ' + res.status);
    const data = await res.json();
    window.QNA.sportClubs = Array.isArray(data.competitions) ? data.competitions : [];
  } catch (err) {
    window.QNA.sportClubs = [];
  }
  return window.QNA.sportClubs;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-logos/load-sport-clubs.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// One competition out of the loaded manifests, by its competitionId.
window.QNA.getSportCompetition = function getSportCompetition(competitionId) {
  const all = window.QNA.sportClubs || [];
  return all.find(c => c && c.competitionId === competitionId) || null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-logos/get-sport-competition.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Finds a club by id, by Arabic name, or by any alias — tolerant of the spelling variants
// that normalize-club-name folds together.
window.QNA.resolveSportClub = function resolveSportClub(competition, needle) {
  if (!competition || !Array.isArray(competition.clubs) || !needle) return null;
  const norm = window.QNA.normalizeClubName;
  const key = norm(needle);
  const raw = String(needle).trim();
  for (const club of competition.clubs) {
    if (club.id === raw) return club;
    if (norm(club.nameAr) === key) return club;
    if (norm(club.nameShort) === key) return club;
    if ((club.aliases || []).some(a => norm(a) === key)) return club;
  }
  return null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-logos/resolve-sport-club.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// URL of a club crest inside the sport-logo static mount. The crest PNGs are pre-trimmed to
// their ink box, so the file's own size IS the render size — never re-fit or pad them.
window.QNA.getSportClubLogoUrl = function getSportClubLogoUrl(competition, club) {
  if (!competition || !club || !club.file) return '';
  const rev = club.rev ? '?v=' + encodeURIComponent(club.rev) : '';
  return '/sos-qna-editor/sport-logos-static/' + encodeURIComponent(competition.folder) + '/' + encodeURIComponent(club.file) + rev;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-logos/get-sport-club-logo-url.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fills a <select> with one option per club, plus a blank first option so a table row can be
// left empty (competitions with fewer teams than the background has rank boxes).
window.QNA.renderSportClubOptions = function renderSportClubOptions(select, competition, selectedId) {
  if (!select || !competition) return;
  select.replaceChildren();
  const blank = document.createElement('option');
  blank.value = '';
  blank.textContent = '— اختر النادي —';
  select.append(blank);
  for (const club of competition.clubs) {
    const option = document.createElement('option');
    option.value = club.id;
    option.textContent = club.nameAr;
    select.append(option);
  }
  select.value = selectedId || '';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-logos/render-sport-club-options.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Only five numbers per team are real inputs. The other three are arithmetic, so the editor never
// types them and can never get them wrong:
//   تعادل = لعب − فاز − خسر      الفرق = له − عليه      النقاط = فاز×3 + تعادل
// Verified against every row of Hasan's round-4 sample.
window.QNA.computeStandingsRow = function computeStandingsRow(row) {
  const n = v => { const x = Number(v); return Number.isFinite(x) && x >= 0 ? x : 0; };
  const played = n(row.played), won = n(row.won), lost = n(row.lost);
  const forGoals = n(row.forGoals), against = n(row.against);
  const drawn = Math.max(0, played - won - lost);
  return {
    ...row,
    played, won, lost, drawn,
    forGoals, against,
    goalDiff: forGoals - against,
    points: won * 3 + drawn,
    invalid: (won + lost) > played
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/compute-standings-row.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Manual reorder. The official order already applies head-to-head, which the printed columns cannot
// express - round 4 had العربي/الدحيل and الوكرة/قطر level on every visible number yet correctly at
// 4/5 and 10/11. So a sync gives the right order, and this is the override for when it does not.
window.QNA.moveStandingsRow = function moveStandingsRow(rows, index, direction) {
  const target = index + direction;
  if (index < 0 || index >= rows.length || target < 0 || target >= rows.length) return rows;
  const next = rows.slice();
  [next[index], next[target]] = [next[target], next[index]];
  return next;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/move-standings-row.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Reads the panel back into the rows array the template draws. Computed columns are recalculated
// here rather than read from the DOM, so what is printed always follows from the five inputs.
window.QNA.readStandingsPanel = function readStandingsPanel(container) {
  const rows = [];
  for (const line of container.querySelectorAll('[data-standings-row]')) {
    const get = name => line.querySelector('[data-cell="' + name + '"]');
    const clubSelect = get('club');
    const clubId = clubSelect ? clubSelect.value : '';
    const raw = {
      clubId,
      nameAr: clubSelect && clubSelect.selectedOptions[0] ? clubSelect.selectedOptions[0].textContent : '',
      played: get('played') ? get('played').value : '',
      won: get('won') ? get('won').value : '',
      lost: get('lost') ? get('lost').value : '',
      forGoals: get('forGoals') ? get('forGoals').value : '',
      against: get('against') ? get('against').value : ''
    };
    rows.push(clubId ? window.QNA.computeStandingsRow(raw) : { clubId: '' });
  }
  return rows;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/read-standings-panel.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Pulls the table from the official sources (QSL first, then QFA). Returns a result object rather
// than touching the DOM, so the caller decides what to do with a failure.
//
// A failed sync must NEVER leave half a table on screen: on any error the caller keeps whatever is
// already there. A news graphic showing numbers of unknown provenance is worse than an empty one.
window.QNA.syncStandingsFromSource = async function syncStandingsFromSource(competitionFolder, force) {
  try {
    const url = '/api/league-standings?competition=' + encodeURIComponent(competitionFolder) + (force ? '&force=1' : '');
    const res = await fetch(url, { credentials: 'same-origin' });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.rows) || !data.rows.length) {
      return { ok: false, error: (data && data.error) || 'تعذّر جلب جدول الترتيب', attempts: data && data.attempts };
    }
    return { ok: true, rows: data.rows, round: data.round, sourceName: data.sourceName, fetchedAt: data.fetchedAt };
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بمصدر الترتيب' };
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/sync-standings-from-source.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// One editable row: rank, club picker, the five real inputs, the three computed cells (read-only),
// and the manual ↑/↓ override.
window.QNA.buildStandingsPanelRow = function buildStandingsPanelRow(index, row, competition, onChange, onMove) {
  const line = document.createElement('div');
  line.setAttribute('data-standings-row', String(index));
  line.style.cssText = 'display:flex;align-items:center;gap:4px;margin-bottom:5px;padding:4px;border-radius:6px;background:' + (index % 2 ? '#f7f7f9' : '#fff');

  const rank = document.createElement('span');
  rank.textContent = index + 1;
  rank.style.cssText = 'width:22px;text-align:center;font-weight:bold;color:#8A1538;flex:none';
  line.append(rank);

  const club = document.createElement('select');
  club.dataset.cell = 'club';
  club.style.cssText = 'flex:1 1 118px;min-width:96px;padding:5px;border:1px solid #8A1538;border-radius:6px;background:#fff;font:inherit';
  window.QNA.renderSportClubOptions(club, competition, row && row.clubId);
  club.addEventListener('change', onChange);
  line.append(club);

  const numberCell = (name, value, title) => {
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.dataset.cell = name;
    input.title = title;
    input.value = (row && row[name] !== undefined && row[name] !== null) ? row[name] : '';
    input.style.cssText = 'width:44px;padding:5px 2px;text-align:center;border:1px solid #b8dabc;border-radius:6px;background:#f2fff4;font:inherit';
    input.addEventListener('input', onChange);
    line.append(input);
    return input;
  };
  numberCell('played', row && row.played, 'لعب');
  numberCell('won', row && row.won, 'فاز');
  numberCell('lost', row && row.lost, 'خسر');
  numberCell('forGoals', row && row.forGoals, 'له');
  numberCell('against', row && row.against, 'عليه');

  // Computed - shown so the editor can sanity-check, never typed into.
  const computedCell = (name, value, title) => {
    const box = document.createElement('span');
    box.dataset.computed = name;
    box.title = title + ' (محسوب تلقائياً)';
    box.textContent = value === undefined || value === null ? '' : value;
    box.style.cssText = 'width:38px;padding:5px 2px;text-align:center;border:1px dashed #c9c9d4;border-radius:6px;background:#f3f3f7;color:#555;font:inherit;flex:none';
    line.append(box);
  };
  const c = row && row.clubId ? window.QNA.computeStandingsRow(row) : {};
  computedCell('drawn', c.drawn, 'تعادل');
  computedCell('goalDiff', c.goalDiff, 'الفرق');
  computedCell('points', c.points, 'النقاط');

  const arrows = document.createElement('span');
  arrows.style.cssText = 'display:flex;flex-direction:column;gap:1px;flex:none';
  for (const [label, dir] of [['▲', -1], ['▼', 1]]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.title = dir < 0 ? 'أعلى' : 'أسفل';
    btn.style.cssText = 'width:20px;height:15px;line-height:1;padding:0;border:1px solid #8A1538;border-radius:4px;background:#fff;color:#8A1538;cursor:pointer;font-size:9px';
    btn.addEventListener('click', () => onMove(index, dir));
    arrows.append(btn);
  }
  line.append(arrows);

  if (c.invalid) {
    line.style.background = '#ffecec';
    line.title = 'فاز + خسر أكبر من عدد المباريات';
  }
  return line;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/build-standings-panel-row.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// The editor panel for «ترتيب الفرق بعد نهاية الجولة»: sync controls, the round spinner, and the
// 12 editable rows. Mirrors renderPrayerSyncControls - fetch from the official source, then edit.
window.QNA.renderStandingsPanel = async function renderStandingsPanel(container, meta) {
  if (!container) return;
  container.replaceChildren();
  container.style.display = '';

  const competitions = await window.QNA.loadSportClubs();
  const competition = competitions.find(c => c.folder === meta.competitionFolder) || competitions[0];
  if (!competition) {
    container.textContent = 'تعذّر تحميل شعارات الأندية.';
    return;
  }

  const values = window.infographicValues || (window.infographicValues = {});

  const push = () => {
    values.standings = window.QNA.readStandingsPanel(rowsHost);
    values.round = roundInput.value;
    if (window.syncInfographicFrame) window.syncInfographicFrame();
  };

  const repaint = rows => {
    values.standings = rows;
    rowsHost.replaceChildren();
    for (let i = 0; i < 12; i++) {
      rowsHost.append(window.QNA.buildStandingsPanelRow(i, rows[i], competition, onEdit, onMove));
    }
    if (window.syncInfographicFrame) window.syncInfographicFrame();
  };

  const onEdit = () => { repaint(window.QNA.readStandingsPanel(rowsHost)); };
  const onMove = (index, dir) => {
    repaint(window.QNA.moveStandingsRow(window.QNA.readStandingsPanel(rowsHost), index, dir));
  };

  // ---- sync controls -------------------------------------------------------
  const box = document.createElement('div');
  box.style.cssText = 'border:1px solid #8A1538;border-radius:10px;padding:10px;margin-bottom:12px;background:#fff8fa';

  const title = document.createElement('div');
  title.textContent = 'المزامنة مع المصدر الرسمي';
  title.style.cssText = 'font-weight:bold;color:#8A1538;margin-bottom:8px';
  box.append(title);

  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.textContent = '🔄 مزامنة الترتيب الآن';
  syncBtn.style.cssText = 'padding:9px 14px;border:0;border-radius:8px;background:#8A1538;color:#fff;cursor:pointer;font:inherit;font-weight:bold';
  box.append(syncBtn);

  const forceLabel = document.createElement('label');
  forceLabel.style.cssText = 'margin-inline-start:10px;font-size:13px;color:#555;cursor:pointer';
  const forceBox = document.createElement('input');
  forceBox.type = 'checkbox';
  forceLabel.append(forceBox, document.createTextNode(' تجاهل النسخة المخزنة (جلب جديد)'));
  box.append(forceLabel);

  const status = document.createElement('div');
  status.style.cssText = 'margin-top:8px;font-size:13px;color:#555;min-height:18px';
  status.textContent = 'اضغط «مزامنة» لجلب الجدول من الموقع الرسمي، ثم عدّل ما تشاء.';
  box.append(status);
  container.append(box);

  // ---- round ---------------------------------------------------------------
  const roundWrap = document.createElement('div');
  roundWrap.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:12px';
  const roundLabel = document.createElement('label');
  roundLabel.textContent = 'رقم الجولة';
  roundLabel.htmlFor = 'standingsRound';
  roundLabel.style.cssText = 'font-weight:bold;color:#8A1538';
  const roundInput = document.createElement('input');
  roundInput.type = 'number';
  roundInput.id = 'standingsRound';
  roundInput.min = '1';
  roundInput.value = values.round || meta.fields.round.default || '1';
  roundInput.style.cssText = 'width:70px;padding:6px;text-align:center;border:1px solid #8A1538;border-radius:6px;font:inherit';
  roundInput.addEventListener('input', push);
  roundWrap.append(roundLabel, roundInput);
  container.append(roundWrap);

  // ---- column key ----------------------------------------------------------
  const key = document.createElement('div');
  key.textContent = 'النادي · لعب · فاز · خسر · له · عليه   ←   تعادل · الفرق · النقاط (محسوبة)';
  key.style.cssText = 'font-size:12px;color:#777;margin-bottom:6px';
  container.append(key);

  const rowsHost = document.createElement('div');
  container.append(rowsHost);

  syncBtn.addEventListener('click', async () => {
    syncBtn.disabled = true;
    const original = syncBtn.textContent;
    syncBtn.textContent = '… جارٍ الجلب';
    status.textContent = 'جارٍ جلب الجدول من المصدر الرسمي…';
    const result = await window.QNA.syncStandingsFromSource(meta.competitionFolder, forceBox.checked);
    syncBtn.disabled = false;
    syncBtn.textContent = original;
    if (!result.ok) {
      // Keep whatever is on screen - never leave a half-filled table.
      status.style.color = '#b00020';
      status.textContent = '⚠️ ' + (result.error || 'تعذّرت المزامنة') + ' — الجدول الحالي لم يتغيّر.';
      return;
    }
    status.style.color = '#1b6e2f';
    const when = result.fetchedAt ? new Date(result.fetchedAt).toLocaleString('ar-QA') : '';
    status.textContent = '✅ تمت المزامنة من: ' + (result.sourceName || '') + (when ? ' — ' + when : '');
    if (result.round) roundInput.value = String(result.round);
    repaint(result.rows);
    values.round = roundInput.value;
  });

  // initial paint from whatever the editor already holds
  let existing = values.standings;
  if (typeof existing === 'string' && existing.trim()) { try { existing = JSON.parse(existing); } catch { existing = []; } }
  if (Array.isArray(existing) && existing.length > 0) {
    repaint(existing);
  } else {
    // If no existing rows, populate from cache/source so the editor table is not blank
    window.QNA.syncStandingsFromSource(meta.competitionFolder, false).then(result => {
      if (result && result.ok && Array.isArray(result.rows) && result.rows.length > 0) {
        if (result.round && !values.round) {
          roundInput.value = String(result.round);
          values.round = String(result.round);
        }
        repaint(result.rows);
      } else {
        repaint([]);
      }
    }).catch(() => {
      repaint([]);
    });
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/render-standings-panel.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// True for the dual-group Gulf Cup 27 Standings template.
window.QNA.isGulfStandingsTemplate = function isGulfStandingsTemplate(templateId) {
  return templateId === 'infographic-gulf-cup-standings';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/is-gulf-standings-template.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Computes drawn, goal difference, and points from played, won, lost, for, against.
window.QNA.computeGulfStandingsRow = function computeGulfStandingsRow(row) {
  const p = Number(row.played) || 0;
  const w = Number(row.won) || 0;
  const l = Number(row.lost) || 0;
  const gf = Number(row.forGoals !== undefined ? row.forGoals : (row.for || 0));
  const ga = Number(row.against) || 0;

  const d = Math.max(0, p - w - l);
  const diff = gf - ga;
  const pts = (w * 3) + d;

  return {
    drawn: d,
    goalDiff: diff,
    points: pts
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/compute-gulf-standings-row.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// One editable row for Gulf Cup 27 Standings: rank, team dropdown, five inputs, three computed cells, and move arrows.
window.QNA.buildGulfStandingsPanelRow = function buildGulfStandingsPanelRow(groupNum, index, row, teamsList, onChange, onMove) {
  const line = document.createElement('div');
  line.setAttribute('data-group', String(groupNum));
  line.setAttribute('data-row-index', String(index));
  line.style.cssText = 'display:flex;align-items:center;gap:3px;margin-bottom:4px;padding:3px;border-radius:6px;background:' + (index % 2 ? '#f7f7f9' : '#fff');

  const rank = document.createElement('span');
  rank.textContent = index + 1;
  rank.style.cssText = 'width:18px;text-align:center;font-weight:bold;color:#8A1538;flex:none;font-size:12px';
  line.append(rank);

  const teamSelect = document.createElement('select');
  teamSelect.dataset.cell = 'team';
  teamSelect.style.cssText = 'flex:1 1 85px;min-width:75px;padding:4px 2px;border:1px solid #8A1538;border-radius:5px;background:#fff;font-size:12px;font-family:inherit';
  
  const selectedCode = (row && (row.id || row.code || row.nameAr || row.name)) || '';
  for (const t of teamsList) {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.nameAr;
    if (selectedCode === t.id || selectedCode === t.nameAr) opt.selected = true;
    teamSelect.appendChild(opt);
  }
  teamSelect.addEventListener('change', onChange);
  line.append(teamSelect);

  const numberCell = (name, value, title) => {
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.dataset.cell = name;
    input.title = title;
    input.value = (value !== undefined && value !== null) ? value : '0';
    input.style.cssText = 'width:36px;padding:4px 1px;text-align:center;border:1px solid #b8dabc;border-radius:5px;background:#f2fff4;font-size:12px;font-family:inherit';
    input.addEventListener('input', onChange);
    line.append(input);
    return input;
  };

  numberCell('played', row && row.played, 'لعب');
  numberCell('won', row && row.won, 'فاز');
  numberCell('lost', row && row.lost, 'خسر');
  numberCell('forGoals', row && (row.forGoals ?? row.for), 'له');
  numberCell('against', row && row.against, 'عليه');

  // Computed cells
  const computedCell = (name, value, title) => {
    const box = document.createElement('span');
    box.dataset.computed = name;
    box.title = title + ' (محسوب)';
    box.textContent = (value !== undefined && value !== null) ? value : '0';
    box.style.cssText = 'width:30px;padding:4px 1px;text-align:center;border:1px dashed #c9c9d4;border-radius:5px;background:#f3f3f7;color:#555;font-size:11px;font-family:inherit;flex:none';
    line.append(box);
  };

  const c = window.QNA.computeGulfStandingsRow(row || {});
  computedCell('drawn', c.drawn, 'تعادل');
  computedCell('goalDiff', c.goalDiff, 'الفرق');
  computedCell('points', c.points, 'النقاط');

  // Move Up / Down
  const arrows = document.createElement('span');
  arrows.style.cssText = 'display:flex;flex-direction:column;gap:1px;flex:none';
  for (const [label, dir] of [['▲', -1], ['▼', 1]]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.title = dir < 0 ? 'أعلى' : 'أسفل';
    btn.disabled = (dir < 0 && index === 0) || (dir > 0 && index === 3);
    btn.style.cssText = 'border:1px solid #c9c9d4;background:#fff;border-radius:3px;font-size:8px;padding:1px 3px;cursor:pointer;line-height:1';
    btn.addEventListener('click', () => onMove(groupNum, index, dir));
    arrows.append(btn);
  }
  line.append(arrows);

  return line;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/build-gulf-standings-panel-row.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Builds a container for one 4-team group (المجموعة الأولى or المجموعة الثانية) with header and column hints.
window.QNA.buildGulfStandingsPanelGroup = function buildGulfStandingsPanelGroup(groupNum, groupTitle, rows, teamsList, onChange, onMove) {
  const groupCard = document.createElement('div');
  groupCard.setAttribute('data-group-card', String(groupNum));
  groupCard.style.cssText = 'margin-bottom:12px;padding:8px;background:#fdfdfd;border:1px solid #e2e2ea;border-radius:8px';

  const title = document.createElement('div');
  title.textContent = groupTitle;
  title.style.cssText = 'font-weight:bold;font-size:13px;color:#8A1538;margin-bottom:6px;padding-bottom:3px;border-bottom:1px solid #f0d5dd;display:flex;justify-content:space-between;align-items:center';
  groupCard.append(title);

  // Column labels hint
  const headerHint = document.createElement('div');
  headerHint.style.cssText = 'display:flex;align-items:center;gap:3px;font-size:10px;color:#888;margin-bottom:3px;padding:0 3px';
  headerHint.innerHTML = '<span style="width:18px;text-align:center">#</span>'
    + '<span style="flex:1 1 85px;min-width:75px">المنتخب</span>'
    + '<span style="width:36px;text-align:center">لعب</span>'
    + '<span style="width:36px;text-align:center">فاز</span>'
    + '<span style="width:36px;text-align:center">خسر</span>'
    + '<span style="width:36px;text-align:center">له</span>'
    + '<span style="width:36px;text-align:center">عليه</span>'
    + '<span style="width:30px;text-align:center">تعادل</span>'
    + '<span style="width:30px;text-align:center">فارق</span>'
    + '<span style="width:30px;text-align:center">نقاط</span>'
    + '<span style="width:14px"></span>';
  groupCard.append(headerHint);

  const rowsContainer = document.createElement('div');
  rowsContainer.setAttribute('data-group-rows', String(groupNum));
  rows.forEach((r, idx) => {
    rowsContainer.append(window.QNA.buildGulfStandingsPanelRow(groupNum, idx, r, teamsList, onChange, onMove));
  });
  groupCard.append(rowsContainer);

  return groupCard;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/build-gulf-standings-panel-group.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Reads the current rows from Group 1 and Group 2 in the editor panel DOM and updates computed display cells.
window.QNA.readGulfStandingsPanel = function readGulfStandingsPanel(container) {
  const readGroup = (groupNum) => {
    const rows = [];
    const rowEls = container.querySelectorAll(`[data-group="${groupNum}"]`);
    rowEls.forEach((line) => {
      const teamSelect = line.querySelector('[data-cell="team"]');
      const getVal = name => {
        const inp = line.querySelector(`[data-cell="${name}"]`);
        return inp ? Number(inp.value) || 0 : 0;
      };

      const selectedOpt = teamSelect && teamSelect.selectedOptions ? teamSelect.selectedOptions[0] : null;
      const teamId = teamSelect ? teamSelect.value : '';
      const teamNameAr = selectedOpt ? selectedOpt.textContent : teamId;

      const raw = {
        id: teamId,
        nameAr: teamNameAr,
        played: getVal('played'),
        won: getVal('won'),
        lost: getVal('lost'),
        forGoals: getVal('forGoals'),
        against: getVal('against')
      };

      const computed = window.QNA.computeGulfStandingsRow(raw);
      raw.drawn = computed.drawn;
      raw.goalDiff = computed.goalDiff;
      raw.points = computed.points;

      // Update computed display in panel DOM
      const drawnBox = line.querySelector('[data-computed="drawn"]');
      if (drawnBox) drawnBox.textContent = String(computed.drawn);
      const diffBox = line.querySelector('[data-computed="goalDiff"]');
      if (diffBox) diffBox.textContent = String(computed.goalDiff);
      const ptsBox = line.querySelector('[data-computed="points"]');
      if (ptsBox) ptsBox.textContent = String(computed.points);

      rows.push(raw);
    });
    return rows;
  };

  return {
    group1: readGroup(1),
    group2: readGroup(2)
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/read-gulf-standings-panel.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Determines the most relevant active or latest completed group-stage round (1, 2, or 3) from fixtures.
window.QNA.getCurrentGulfCupRound = function getCurrentGulfCupRound(fixtures) {
  if (!Array.isArray(fixtures) || !fixtures.length) return '1';

  let latestPlayedRound = 1;
  let activeTodayRound = null;

  const todayStr = (() => {
    try {
      const now = new Date();
      const d = String(now.getDate()).padStart(2, '0');
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const y = now.getFullYear();
      return `${d}/${m}/${y}`;
    } catch (_) {
      return '';
    }
  })();

  for (const f of fixtures) {
    if (!f) continue;
    const roundMatch = String(f.round || '').match(/(\d+)/);
    const rNum = roundMatch ? parseInt(roundMatch[1], 10) : 1;
    if (rNum < 1 || rNum > 3) continue;

    if (f.played || (f.homeScore !== null && f.homeScore !== undefined && f.homeScore !== '')) {
      if (rNum > latestPlayedRound) latestPlayedRound = rNum;
    }

    if (todayStr && f.date === todayStr) {
      if (activeTodayRound === null || rNum > activeTodayRound) {
        activeTodayRound = rNum;
      }
    }
  }

  const determined = activeTodayRound !== null ? Math.max(latestPlayedRound, activeTodayRound) : latestPlayedRound;
  return String(Math.min(3, Math.max(1, determined)));
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.getCurrentGulfCupRound;
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/get-current-gulf-cup-round.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fetches official Gulf Cup 27 match results and computes group standings up to the given round.
window.QNA.syncGulfStandingsFromSchedule = async function syncGulfStandingsFromSchedule(roundNumber, force) {
  try {
    const url = '/api/league-fixtures?competition=' + encodeURIComponent('خليجي 27')
      + (force ? '&force=1' : '');
    const res = await fetch(url, { credentials: 'same-origin' });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.fixtures)) {
      return { ok: false, error: (data && data.error) || 'تعذّر جلب جدول مباريات خليجي 27' };
    }

    let maxRound = parseInt(String(roundNumber || '').replace(/[^0-9]/g, ''), 10);
    if (!maxRound && typeof window.QNA.getCurrentGulfCupRound === 'function') {
      maxRound = parseInt(window.QNA.getCurrentGulfCupRound(data.fixtures), 10) || 1;
    } else if (!maxRound) {
      maxRound = 1;
    }

    const names = {
      ksa: 'السعودية', kuw: 'الكويت', irq: 'العراق', oma: 'عمان',
      qat: 'قطر', uae: 'الإمارات', bhr: 'البحرين', yem: 'اليمن'
    };
    const teamsG1 = ['ksa', 'kuw', 'irq', 'oma'];
    const teamsG2 = ['qat', 'uae', 'bhr', 'yem'];

    const calcGroup = (teamIds, groupName) => {
      const stats = {};
      teamIds.forEach(id => {
        stats[id] = { id, nameAr: names[id] || id, played: 0, won: 0, drawn: 0, lost: 0, forGoals: 0, against: 0, goalDiff: 0, points: 0 };
      });
      data.fixtures.forEach(m => {
        if (m.group !== groupName) return;
        const rNum = parseInt(String(m.round || '').replace(/[^0-9]/g, ''), 10) || 1;
        if (maxRound && rNum > maxRound) return;
        if (m.homeScore === null || m.awayScore === null) return;
        const h = stats[m.homeClubId];
        const a = stats[m.awayClubId];
        if (!h || !a) return;
        h.played++; a.played++;
        h.forGoals += Number(m.homeScore); h.against += Number(m.awayScore);
        a.forGoals += Number(m.awayScore); a.against += Number(m.homeScore);
        if (m.homeScore > m.awayScore) { h.won++; a.lost++; }
        else if (m.awayScore > m.homeScore) { a.won++; h.lost++; }
        else { h.drawn++; a.drawn++; }
      });
      teamIds.forEach(id => {
        const s = stats[id];
        s.goalDiff = s.forGoals - s.against;
        s.points = (s.won * 3) + s.drawn;
      });
      return teamIds.map(id => stats[id]).sort((a, b) =>
        (b.points - a.points) || (b.goalDiff - a.goalDiff) || (b.forGoals - a.forGoals)
      );
    };

    return {
      ok: true,
      round: String(maxRound),
      group1: calcGroup(teamsG1, 'Group A'),
      group2: calcGroup(teamsG2, 'Group B'),
      sourceName: data.sourceName || 'خليجي 27 — الموقع الرسمي',
      fetchedAt: data.fetchedAt || data.relayedAt || new Date().toISOString(),
      fixtures: data.fixtures
    };
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بمصدر مباريات خليجي 27' };
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/sync-gulf-standings-from-schedule.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Renders the editor panel in the sidebar for Gulf Cup 27 Standings: round selector, subtitle, sync button, and both group tables.
window.QNA.renderGulfStandingsPanel = async function renderGulfStandingsPanel(container, meta) {
  if (!container) return;
  container.replaceChildren();

  const teamsG1 = [
    { id: 'ksa', nameAr: 'السعودية' },
    { id: 'kuw', nameAr: 'الكويت' },
    { id: 'irq', nameAr: 'العراق' },
    { id: 'oma', nameAr: 'عمان' }
  ];
  const teamsG2 = [
    { id: 'qat', nameAr: 'قطر' },
    { id: 'uae', nameAr: 'الإمارات' },
    { id: 'bhr', nameAr: 'البحرين' },
    { id: 'yem', nameAr: 'اليمن' }
  ];

  window.infographicValues = window.infographicValues || {};
  let currentRound = window.infographicValues.round || '1';
  let currentSubtitle = window.infographicValues.subtitle || `بعد انتهاء الجولة (${currentRound})`;

  let initialStandings = window.infographicValues.standings;
  if (typeof initialStandings === 'string' && initialStandings.trim()) {
    try { initialStandings = JSON.parse(initialStandings); } catch (_) { initialStandings = null; }
  }

  let group1Rows = (initialStandings && initialStandings.group1) || [
    { id: 'ksa', nameAr: 'السعودية', played: 1, won: 1, lost: 0, drawn: 0, forGoals: 1, against: 0, goalDiff: 1, points: 3 },
    { id: 'irq', nameAr: 'العراق',   played: 1, won: 0, lost: 0, drawn: 1, forGoals: 1, against: 1, goalDiff: 0, points: 1 },
    { id: 'oma', nameAr: 'عمان',    played: 1, won: 0, lost: 0, drawn: 1, forGoals: 1, against: 1, goalDiff: 0, points: 1 },
    { id: 'kuw', nameAr: 'الكويت',   played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 1, goalDiff: -1, points: 0 }
  ];

  let group2Rows = (initialStandings && initialStandings.group2) || [
    { id: 'uae', nameAr: 'الإمارات', played: 1, won: 1, lost: 0, drawn: 0, forGoals: 4, against: 0, goalDiff: 4, points: 3 },
    { id: 'qat', nameAr: 'قطر',     played: 1, won: 1, lost: 0, drawn: 0, forGoals: 2, against: 0, goalDiff: 2, points: 3 },
    { id: 'bhr', nameAr: 'البحرين',  played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 2, goalDiff: -2, points: 0 },
    { id: 'yem', nameAr: 'اليمن',    played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 4, goalDiff: -4, points: 0 }
  ];

  // Header & Controls box
  const headerBox = document.createElement('div');
  headerBox.style.cssText = 'margin-bottom:12px;padding:10px;background:#f9f9fb;border:1px solid #e2e2ea;border-radius:8px';

  // Round & Subtitle row
  const roundRow = document.createElement('div');
  roundRow.style.cssText = 'display:flex;gap:8px;margin-bottom:8px;align-items:center';

  const roundWrap = document.createElement('div');
  roundWrap.style.cssText = 'flex:0 0 85px';
  roundWrap.innerHTML = '<label style="display:block;font-size:11px;color:#555;margin-bottom:2px">الجولة:</label>';
  const roundInput = document.createElement('input');
  roundInput.type = 'number';
  roundInput.min = '1';
  roundInput.max = '3';
  roundInput.value = currentRound;
  roundInput.style.cssText = 'width:100%;padding:4px 6px;border:1px solid #8A1538;border-radius:6px;text-align:center;font-weight:bold';
  roundWrap.appendChild(roundInput);

  const subWrap = document.createElement('div');
  subWrap.style.cssText = 'flex:1';
  subWrap.innerHTML = '<label style="display:block;font-size:11px;color:#555;margin-bottom:2px">النص الفرعي:</label>';
  const subInput = document.createElement('input');
  subInput.type = 'text';
  subInput.value = currentSubtitle;
  subInput.style.cssText = 'width:100%;padding:4px 6px;border:1px solid #ccc;border-radius:6px;font-size:12px';
  subWrap.appendChild(subInput);

  roundRow.appendChild(roundWrap);
  roundRow.appendChild(subWrap);
  headerBox.appendChild(roundRow);

  // Sync button & status
  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.textContent = '🔄 تحديث مباشر من المصدر الرسمي';
  syncBtn.style.cssText = 'width:100%;padding:7px;background:#8A1538;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px';
  
  const statusMsg = document.createElement('div');
  statusMsg.style.cssText = 'font-size:11px;color:#1b7e28;margin-top:5px;text-align:center;line-height:1.4';
  statusMsg.textContent = '⏳ جاري المزامنة التلقائية مع أحدث النتائج...';

  headerBox.appendChild(syncBtn);
  headerBox.appendChild(statusMsg);
  container.appendChild(headerBox);

  // Tables container
  const tablesContainer = document.createElement('div');
  container.appendChild(tablesContainer);

  const syncToCanvas = () => {
    const data = window.QNA.readGulfStandingsPanel(tablesContainer);
    window.infographicValues.round = roundInput.value;
    window.infographicValues.subtitle = subInput.value;
    window.infographicValues.standings = JSON.stringify(data);
    window.infographicValues.group1 = data.group1;
    window.infographicValues.group2 = data.group2;
    if (typeof window.syncInfographicFrame === 'function') {
      window.syncInfographicFrame();
    }
  };

  const handleMove = (groupNum, index, dir) => {
    const current = window.QNA.readGulfStandingsPanel(tablesContainer);
    const targetGroup = groupNum === 1 ? current.group1 : current.group2;
    const newIdx = index + dir;
    if (newIdx < 0 || newIdx >= targetGroup.length) return;
    const [moved] = targetGroup.splice(index, 1);
    targetGroup.splice(newIdx, 0, moved);
    group1Rows = current.group1;
    group2Rows = current.group2;
    renderTables();
    syncToCanvas();
  };

  const renderTables = () => {
    tablesContainer.replaceChildren();
    tablesContainer.appendChild(
      window.QNA.buildGulfStandingsPanelGroup(1, 'المجموعة الأولى (Group A)', group1Rows, teamsG1, syncToCanvas, handleMove)
    );
    tablesContainer.appendChild(
      window.QNA.buildGulfStandingsPanelGroup(2, 'المجموعة الثانية (Group B)', group2Rows, teamsG2, syncToCanvas, handleMove)
    );
  };

  const performSync = async (force, silent) => {
    if (!silent) {
      syncBtn.disabled = true;
      syncBtn.textContent = '⏳ جاري المزامنة...';
      statusMsg.style.color = '#666';
      statusMsg.textContent = 'جلب نتائج المباريات الرسمية وحساب النقاط...';
    }

    const rNum = roundInput.value.trim() || '';
    const result = await window.QNA.syncGulfStandingsFromSchedule(rNum, force);
    syncBtn.disabled = false;
    syncBtn.textContent = '🔄 تحديث مباشر من المصدر الرسمي';

    if (result && result.ok) {
      if (result.round && !roundInput.value) {
        roundInput.value = result.round;
        subInput.value = `بعد انتهاء الجولة (${result.round})`;
      }
      group1Rows = result.group1;
      group2Rows = result.group2;
      renderTables();
      syncToCanvas();

      const timeStr = new Date().toLocaleTimeString('ar-QA', { hour: '2-digit', minute: '2-digit' });
      statusMsg.style.color = '#1b7e28';
      statusMsg.textContent = `✓ تم التحديث التلقائي بنجاح (${result.sourceName} — ${timeStr})`;
    } else if (!silent) {
      statusMsg.style.color = '#c00';
      statusMsg.textContent = (result && result.error) || 'تعذّرت المزامنة';
    }
  };

  roundInput.addEventListener('input', () => {
    const r = roundInput.value.trim();
    if (r) {
      subInput.value = `بعد انتهاء الجولة (${r})`;
    }
    syncToCanvas();
  });

  roundInput.addEventListener('change', () => {
    performSync(false, false);
  });

  subInput.addEventListener('input', syncToCanvas);

  syncBtn.addEventListener('click', () => {
    performSync(true, false);
  });

  renderTables();
  syncToCanvas();

  // Auto-sync on initial panel load
  performSync(false, true);

  // Background auto-refresh polling every 60 seconds while panel remains in DOM
  const pollTimer = setInterval(() => {
    if (!document.body.contains(container)) {
      clearInterval(pollTimer);
      return;
    }
    performSync(false, true);
  }, 60000);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/render-gulf-standings-panel.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Controls the expanded left-sidebar width for sport standings tables
// («ترتيب الفرق بعد نهاية الجولة» in دوري نجوم بنك الدوحة and «ترتيب المجموعتين بعد نهاية الجولة» in خليجي 27).
// When active, widens the left panel from 380px to 590px (and reduces the right panel to 350px) so that
// all 9 table columns (rank, club/team, played, won, lost, for, against, drawn, diff, points, reorder)
// fit seamlessly on a single horizontal row with zero horizontal overflow or clipping.
// When leaving standings mode, cleanly restores the default 380px 3-column layout.
window.QNA.applySportStandingsPanelWidth = function applySportStandingsPanelWidth(templateId) {
  const id = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isStandings = (id === 'infographic-sport-standings' || id === 'infographic-gulf-cup-standings'
    || (window.QNA && typeof window.QNA.isGulfStandingsTemplate === 'function' && window.QNA.isGulfStandingsTemplate(id)));

  const layout = typeof document !== 'undefined' ? document.querySelector('.layout') : null;
  const body = typeof document !== 'undefined' ? document.body : null;

  if (isStandings) {
    if (layout) layout.classList.add('has-wide-sport-standings');
    if (body) body.classList.add('has-wide-sport-standings');
  } else {
    if (layout) layout.classList.remove('has-wide-sport-standings');
    if (body) body.classList.remove('has-wide-sport-standings');
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { applySportStandingsPanelWidth: window.QNA.applySportStandingsPanelWidth };
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-standings-panel/apply-sport-standings-panel-width.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fetches and caches the stadium manifests on window.QNA.sportStadiums.
window.QNA.loadSportStadiums = async function loadSportStadiums() {
  if (window.QNA.sportStadiums) return window.QNA.sportStadiums;
  try {
    const res = await fetch('/api/sport-stadiums', { credentials: 'same-origin' });
    const data = await res.json();
    window.QNA.sportStadiums = Array.isArray(data.regions) ? data.regions : [];
  } catch (err) {
    window.QNA.sportStadiums = [];
  }
  return window.QNA.sportStadiums;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-stadiums/load-sport-stadiums.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fills a <select> with the stadiums of one region, plus a blank first option so the card can be
// made without a venue.
window.QNA.renderStadiumOptions = function renderStadiumOptions(select, region, selectedId) {
  if (!select || !region) return;
  select.replaceChildren();
  const blank = document.createElement('option');
  blank.value = '';
  blank.textContent = '— اختر الملعب —';
  select.append(blank);
  for (const stadium of region.stadiums) {
    const option = document.createElement('option');
    option.value = stadium.id;
    option.textContent = stadium.nameAr;
    select.append(option);
  }
  select.value = selectedId || '';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sport-stadiums/render-stadium-options.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Pulls the fixtures/results list from the official source. Returns a result object and never
// touches the DOM, so a failure leaves whatever is on screen exactly as it was.
// `prefer` = 'bundled' asks for the competition's STORED official schedule (v3.09.52) - no network.
window.QNA.syncMatchFixtures = async function syncMatchFixtures(competitionFolder, region, force, prefer) {
  try {
    const url = '/api/league-fixtures?competition=' + encodeURIComponent(competitionFolder)
      + '&region=' + encodeURIComponent(region) + (force ? '&force=1' : '')
      + (prefer === 'bundled' ? '&prefer=bundled' : '');
    const res = await fetch(url, { credentials: 'same-origin' });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.fixtures) || !data.fixtures.length) {
      return { ok: false, error: (data && data.error) || 'تعذّر جلب جدول المباريات' };
    }
    return { ok: true, fixtures: data.fixtures, sourceName: data.sourceName,
             fetchedAt: data.fetchedAt, unmatchedVenues: data.unmatchedVenues || [],
             timeNote: data.timeNote || '', notDrawnYet: data.notDrawnYet || 0,
             fromBundle: !!data.fromBundle, liveError: data.liveError || '' };
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بمصدر المباريات' };
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/match-state-panel/sync-match-fixtures.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// The source writes dates as «08/10/26» (DD/MM/YY). Numeric months are ambiguous to read at a
// glance - 08/10 vs 10/08 - so the picker spells the month out: «8 أكتوبر 2026».
// Arabic month names, to match the rest of the panel.
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
                'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

window.QNA.formatFixtureDate = function formatFixtureDate(raw) {
  const text = String(raw || '').trim();
  if (!text) return '';
  const m = text.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?$/);
  if (!m) return text;                       // unrecognised - show it untouched rather than guess
  const day = Number(m[1]);
  const month = Number(m[2]);
  if (!(day >= 1 && day <= 31) || !(month >= 1 && month <= 12)) return text;
  let year = m[3] ? Number(m[3]) : null;
  if (year !== null && year < 100) year += 2000;
  return [day, MONTHS[month - 1], year].filter(v => v !== null && v !== undefined).join(' ');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/match-state-panel/format-fixture-date.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// One line per fixture for the picker: teams, then date/time or the score if it has been played,
// and a warning marker when the venue could not be matched to a drawing we hold.
window.QNA.describeFixture = function describeFixture(fixture) {
  const teams = fixture.homeNameAr + ' × ' + fixture.awayNameAr;
  const when = fixture.played
    ? '(' + fixture.homeScore + ' - ' + fixture.awayScore + ')'
    : [window.QNA.formatFixtureDate(fixture.date), fixture.time].filter(Boolean).join(' ');
  const venue = fixture.stadiumMatched ? fixture.stadiumNameAr : '⚠️ ملعب غير معروف';
  return [teams, when, venue].filter(Boolean).join('  ·  ');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/match-state-panel/describe-fixture.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Copies a chosen fixture into the editor's values. The score is only carried across when the match
// has actually been played - filling 0-0 for an unplayed fixture would be inventing a result.
window.QNA.applyFixtureToValues = function applyFixtureToValues(values, fixture) {
  if (!fixture) return values;
  values.homeClub = fixture.homeClubId || '';
  values.awayClub = fixture.awayClubId || '';
  values.stadium = fixture.stadiumId || '';
  if (fixture.played) {
    values.homeScore = String(fixture.homeScore);
    values.awayScore = String(fixture.awayScore);
  } else {
    values.homeScore = '';
    values.awayScore = '';
  }
  return values;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/match-state-panel/apply-fixture-to-values.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Editor panel for «بداية ونهاية المباراة» — shared by every competition that has one
// (دوري نجوم بنك الدوحة and خليجي 27). Labels come from the template's own meta.fields, so a
// national-team competition can say «المنتخب» where a league says «الفريق». Fixture sync, the
// stadium and the score. Everything the sync fills stays editable afterwards.
window.QNA.renderMatchStatePanel = async function renderMatchStatePanel(container, meta) {
  if (!container) return;
  container.replaceChildren();
  container.style.display = '';

  const [competitions, regions] = await Promise.all([
    window.QNA.loadSportClubs(), window.QNA.loadSportStadiums()
  ]);
  const competition = competitions.find(c => c.folder === meta.competitionFolder) || competitions[0];
  const region = regions.find(r => r.folder === meta.stadiumFolder) || regions[0];
  if (!competition) { container.textContent = 'تعذّر تحميل شعارات الأندية.'; return; }

  const values = window.infographicValues || (window.infographicValues = {});
  const push = () => { if (window.syncInfographicFrame) window.syncInfographicFrame(); };

  const field = (labelText, node) => {
    const label = document.createElement('label');
    label.textContent = labelText;
    label.style.cssText = 'display:block;margin:12px 0 5px;font-weight:bold;color:#8A1538';
    container.append(label, node);
    return node;
  };
  const select = () => {
    const el = document.createElement('select');
    el.style.cssText = 'width:100%;padding:8px;border:1px solid #8A1538;border-radius:8px;background:#fff;font:inherit';
    return el;
  };

  // ---- fixture sync --------------------------------------------------------
  const box = document.createElement('div');
  box.style.cssText = 'border:1px solid #8A1538;border-radius:10px;padding:10px;margin-bottom:6px;background:#fff8fa';
  const title = document.createElement('div');
  title.textContent = 'مزامنة المباريات من المصدر الرسمي';
  title.style.cssText = 'font-weight:bold;color:#8A1538;margin-bottom:8px';
  const syncBtn = document.createElement('button');
  syncBtn.type = 'button';
  syncBtn.textContent = '🔄 جلب المباريات';
  syncBtn.style.cssText = 'padding:9px 14px;border:0;border-radius:8px;background:#8A1538;color:#fff;cursor:pointer;font:inherit;font-weight:bold';
  const fixtureSelect = select();
  fixtureSelect.style.marginTop = '8px';
  fixtureSelect.replaceChildren(new Option('— اجلب المباريات أولاً —', ''));
  const status = document.createElement('div');
  status.style.cssText = 'margin-top:8px;font-size:13px;color:#555;min-height:18px';
  status.textContent = 'اختر مباراة بعد الجلب، ثم عدّل ما تشاء.';
  box.append(title, syncBtn, fixtureSelect, status);
  container.append(box);

  // ---- fields --------------------------------------------------------------
  const stateSelect = field(meta.fields?.state?.label || 'حالة المباراة', select());
  for (const st of meta.states) stateSelect.append(new Option(st.titleAr, st.id));
  stateSelect.value = values.state || meta.states[0].id;

  const homeSelect = field(meta.fields?.homeClub?.label || 'الفريق (يمين)', select());
  window.QNA.renderSportClubOptions(homeSelect, competition, values.homeClub);
  const awaySelect = field(meta.fields?.awayClub?.label || 'الفريق (يسار)', select());
  window.QNA.renderSportClubOptions(awaySelect, competition, values.awayClub);

  const stadiumSelect = field(meta.fields?.stadium?.label || 'الملعب', select());
  if (region) window.QNA.renderStadiumOptions(stadiumSelect, region, values.stadium);

  const scoreWrap = document.createElement('div');
  scoreWrap.style.cssText = 'display:flex;gap:8px;align-items:center';
  const num = v => {
    const el = document.createElement('input');
    el.type = 'number'; el.min = '0'; el.value = v || '';
    el.style.cssText = 'width:70px;padding:8px;text-align:center;border:1px solid #b8dabc;border-radius:8px;background:#f2fff4;font:inherit';
    return el;
  };
  const homeScore = num(values.homeScore), awayScore = num(values.awayScore);
  const sep = document.createElement('span'); sep.textContent = ':'; sep.style.cssText = 'font-weight:bold;color:#8A1538';
  scoreWrap.append(homeScore, sep, awayScore);
  const scoreLabel = field('النتيجة (يمين : يسار)', scoreWrap);

  // the score only exists on states that print one
  const syncScoreVisibility = () => {
    const st = meta.states.find(s => s.id === stateSelect.value);
    const shows = !!(st && st.score && st.score !== 'none');
    scoreLabel.previousElementSibling.style.display = shows ? '' : 'none';
    scoreWrap.style.display = shows ? 'flex' : 'none';
  };

  const collect = () => {
    values.state = stateSelect.value;
    values.homeClub = homeSelect.value;
    values.awayClub = awaySelect.value;
    values.stadium = stadiumSelect.value;
    values.homeScore = homeScore.value;
    values.awayScore = awayScore.value;
    syncScoreVisibility();
    push();
  };
  for (const el of [stateSelect, homeSelect, awaySelect, stadiumSelect, homeScore, awayScore]) {
    el.addEventListener('change', collect);
    el.addEventListener('input', collect);
  }
  syncScoreVisibility();

  let fixtures = [];
  syncBtn.addEventListener('click', async () => {
    // A click the panel makes itself on open carries data-prefer="bundled": list the STORED official
    // schedule instantly, without touching the network. A real click always goes live.
    const prefer = syncBtn.dataset.prefer || '';
    delete syncBtn.dataset.prefer;
    syncBtn.disabled = true;
    const original = syncBtn.textContent;
    syncBtn.textContent = '… جارٍ الجلب';
    status.textContent = prefer ? 'جارٍ تحميل الجدول…' : 'جارٍ جلب المباريات…';
    const result = await window.QNA.syncMatchFixtures(meta.competitionFolder, meta.stadiumFolder, !prefer, prefer);
    syncBtn.disabled = false;
    syncBtn.textContent = original;
    if (!result.ok) {
      status.style.color = '#b00020';
      status.textContent = '⚠️ ' + result.error + ' — لم يتغيّر شيء.';
      return;
    }
    const prevMatchId = fixtures[Number(fixtureSelect.value)] ? fixtures[Number(fixtureSelect.value)].matchId : '';
    fixtures = result.fixtures;
    fixtureSelect.replaceChildren(new Option('— اختر المباراة —', ''));
    fixtures.forEach((f, i) => fixtureSelect.append(new Option(window.QNA.describeFixture(f), String(i))));
    if (prevMatchId) {
      const idx = fixtures.findIndex(f => f.matchId === prevMatchId);
      if (idx >= 0) fixtureSelect.value = String(idx);
    }
    // Where the list came from, always said plainly: live, the stored schedule on open, or the stored
    // schedule because the live pull failed (in which case the reason is shown).
    status.style.color = result.fromBundle && !prefer ? '#8a5a00' : '#1b6e2f';
    status.textContent = (result.fromBundle
        ? (prefer ? '📋 ' : '⚠️ تعذّر الجلب المباشر' + (result.liveError ? ' (' + result.liveError + ')' : '') + ' — عُرض بدلاً منه: ')
        : '✅ ')
      + fixtures.length + ' مباراة من: ' + (result.sourceName || '')
      + (result.fromBundle && prefer ? ' — جارٍ التحديث التلقائي…' : '')
      + (result.unmatchedVenues.length ? ' — ⚠️ ملاعب غير معروفة: ' + result.unmatchedVenues.join('، ') : '')
      + (result.notDrawnYet ? ' — ' + result.notDrawnYet + ' مباراة لم تُحدَّد أطرافها بعد' : '')
      + (result.timeNote ? ' — 🕒 ' + result.timeNote : '');

    if (prefer && meta.bundledSchedule) {
      // Auto-update: after instantly listing the stored schedule, check live official source in background
      setTimeout(() => {
        if (!syncBtn.disabled) syncBtn.click();
      }, 50);
    }
  });

  fixtureSelect.addEventListener('change', () => {
    const f = fixtures[Number(fixtureSelect.value)];
    if (!f) return;
    window.QNA.applyFixtureToValues(values, f);
    window.QNA.renderSportClubOptions(homeSelect, competition, values.homeClub);
    window.QNA.renderSportClubOptions(awaySelect, competition, values.awayClub);
    if (region) window.QNA.renderStadiumOptions(stadiumSelect, region, values.stadium);
    homeScore.value = values.homeScore;
    awayScore.value = values.awayScore;
    collect();
  });

  collect();

  // v3.09.52: a competition whose official schedule is stored with the code (meta.bundledSchedule) has
  // its match list the moment the panel opens. Nothing is applied to the card - the editor still picks.
  if (meta.bundledSchedule) {
    syncBtn.dataset.prefer = 'bundled';
    syncBtn.click();
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/match-state-panel/render-match-state-panel.js:", qnaErr); }
;try {
function isInfographicTemplate(templateId) {
  const id = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  return typeof id === 'string' && (id.startsWith('infographic-') || id === 'infographics');
}

if (typeof window !== 'undefined') {
  window.isInfographicTemplate = isInfographicTemplate;
  if (!window.QNA) window.QNA = {};
  window.QNA.isInfographicTemplate = isInfographicTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isInfographicTemplate };
}

;if (typeof isInfographicTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isInfographicTemplate')) window.isInfographicTemplate = isInfographicTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/is-infographic-template.js:", qnaErr); }
;try {
// v3.09.80 — Unified Auto Data Sync panel renderer for infographics (placed on the right side below submenus & date).
// Renders the appropriate live bar, auto-update toolbar, or official bulletin paste card for the active infographic.
// One function per file (QNA rule).

function renderInfographicsAutoSyncPanel(container, templateId) {
  if (!container) return;

  var id = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  if (!id) {
    container.style.display = 'none';
    container.replaceChildren();
    return;
  }

  // Check if active template is supported by auto data sync
  var isClosing = (id === 'infographic-stock-closing');
  var isOpening = (id === 'infographic-stock-opening');
  var isCurrency = (id === 'infographic-daily-currency' || id === 'infographic-currency-rates');
  var isMetals = (id === 'infographic-metal-prices');
  var isFuel = (id === 'infographic-fuel-prices');
  var isPrayer = (id === 'infographic-prayer-times');

  if (!isClosing && !isOpening && !isCurrency && !isMetals && !isFuel && !isPrayer) {
    container.style.display = 'none';
    container.replaceChildren();
    return;
  }

  container.style.display = '';

  // Avoid duplicate re-mounting if correct panel is already present
  if (isClosing && container.querySelector('#qna-stock-closing-live-bar')) return;
  if (isOpening && container.querySelector('#qna-stock-opening-live-bar')) return;
  if (isCurrency && container.querySelector('#qna-currency-rates-paste-bar')) return;
  if (isMetals && container.querySelector('#qna-metal-prices-paste-bar')) return;
  if (isFuel && container.querySelector('#qna-fuel-prices-paste-bar')) return;
  if (isPrayer && container.querySelector('.prayer-sync-card')) return;

  container.replaceChildren();

  if (isClosing && window.QNA && typeof window.QNA.installStockClosingLiveBar === 'function') {
    window.QNA.installStockClosingLiveBar(container);
  } else if (isOpening && window.QNA && typeof window.QNA.installStockOpeningLiveBar === 'function') {
    window.QNA.installStockOpeningLiveBar(container);
  } else if (isCurrency && window.QNA && typeof window.QNA.installCurrencyRatesPasteBar === 'function') {
    window.QNA.installCurrencyRatesPasteBar(container);
  } else if (isMetals && window.QNA && typeof window.QNA.installMetalPricesPasteBar === 'function') {
    window.QNA.installMetalPricesPasteBar(container);
  } else if (isFuel) {
    if (window.QNA && typeof window.QNA.installFuelPricesPasteBar === 'function') {
      window.QNA.installFuelPricesPasteBar(container);
    }
    if (typeof window.renderFuelPricesSourcePanel === 'function') {
      window.renderFuelPricesSourcePanel(container);
    }
  } else if (isPrayer && typeof window.renderPrayerSyncControls === 'function') {
    window.renderPrayerSyncControls(container);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicsAutoSyncPanel = renderInfographicsAutoSyncPanel;
  window.renderInfographicsAutoSyncPanel = renderInfographicsAutoSyncPanel;
}
if (typeof module !== 'undefined') {
  module.exports = renderInfographicsAutoSyncPanel;
}

;if (typeof renderInfographicsAutoSyncPanel === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicsAutoSyncPanel')) window.renderInfographicsAutoSyncPanel = renderInfographicsAutoSyncPanel; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographics-auto-sync-panel.js:", qnaErr); }
;try {
// v3.10.67 — «بورصة قطر في أسبوع»: the weeks the editor can choose from.
// A trading week is Sunday → Thursday. The default is the most recent Thursday ON or BEFORE the editor's
// selected date: on Thursday that is this week, on Sunday–Wednesday last week, on Friday/Saturday the
// week that has just ended. Returns that week plus the (count − 1) weeks before it, newest first:
// [{ weekStart:'2026-09-13', weekEnd:'2026-09-17', label:'13 سبتمبر - 17 سبتمبر 2026' }, …]
// Invalid date → [] (the bar then shows a warning instead of guessing a week).
// One function per file (QNA rule).

var QNA_STOCK_WEEKLY_MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function getStockWeeklyWeekOptions(selectedIso, count) {
  var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(selectedIso || '').trim());
  if (!match) return [];
  var selected = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (isNaN(selected.getTime()) || selected.toISOString().slice(0, 10) !== match[0]) return [];
  var back = (selected.getUTCDay() - 4 + 7) % 7;
  var thursday = new Date(selected.getTime() - back * 86400000);
  var total = Math.max(1, Math.min(20, Number(count) || 8));
  var options = [];
  for (var i = 0; i < total; i++) {
    var end = new Date(thursday.getTime() - i * 7 * 86400000);
    var start = new Date(end.getTime() - 4 * 86400000);
    var left = start.getUTCDate() + ' ' + QNA_STOCK_WEEKLY_MONTHS_AR[start.getUTCMonth()] +
      (start.getUTCFullYear() !== end.getUTCFullYear() ? ' ' + start.getUTCFullYear() : '');
    var right = end.getUTCDate() + ' ' + QNA_STOCK_WEEKLY_MONTHS_AR[end.getUTCMonth()] + ' ' + end.getUTCFullYear();
    options.push({
      weekStart: start.toISOString().slice(0, 10),
      weekEnd: end.toISOString().slice(0, 10),
      label: left + ' - ' + right
    });
  }
  return options;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getStockWeeklyWeekOptions = getStockWeeklyWeekOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getStockWeeklyWeekOptions;

;if (typeof getStockWeeklyWeekOptions === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getStockWeeklyWeekOptions')) window.getStockWeeklyWeekOptions = getStockWeeklyWeekOptions; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-stock-weekly-week-options.js:", qnaErr); }
;try {
// v3.10.67 — «بورصة قطر في أسبوع»: write a fetched week into the editor's input fields.
// Every field is written through its own input + an 'input' event, so the panel, window.infographicValues,
// the per-template store, the preview and the export all see exactly the same values.
// All ranking rows are emptied first: if a week has fewer than five winners/losers, a row from the
// previously shown week can never survive under the new week.
// Returns { ok, count, missing:[keys] }; count must equal the number of values supplied.
// One function per file (QNA rule).

function applyStockWeeklyData(data) {
  if (!data || typeof data !== 'object' || !data.fields) {
    console.warn('[QNA] applyStockWeeklyData: no data');
    return { ok: false, count: 0, missing: [] };
  }
  var values = {};
  for (var i = 0; i < 5; i++) {
    values['gainer_name_' + i] = '';
    values['gainer_pct_' + i] = '';
    values['loser_name_' + i] = '';
    values['loser_pct_' + i] = '';
  }
  Object.keys(data.fields).forEach(function (key) { values[key] = String(data.fields[key]); });
  (Array.isArray(data.gainers) ? data.gainers : []).slice(0, 5).forEach(function (row, index) {
    values['gainer_name_' + index] = String(row.name || '');
    values['gainer_pct_' + index] = String(row.pct || '');
  });
  (Array.isArray(data.losers) ? data.losers : []).slice(0, 5).forEach(function (row, index) {
    values['loser_name_' + index] = String(row.name || '');
    values['loser_pct_' + index] = String(row.pct || '');
  });

  var count = 0;
  var missing = [];
  Object.keys(values).forEach(function (key) {
    var input = document.getElementById('info_field_' + key);
    if (!input) {
      missing.push(key);
      console.warn('[QNA] Stock weekly input missing: ' + key);
      return;
    }
    input.value = values[key];
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    if (values[key] !== '') count++;
  });
  if (typeof window.syncInfographicFrame === 'function') {
    try { window.syncInfographicFrame(); } catch (error) { console.warn('[QNA] syncInfographicFrame failed', error); }
  }
  return { ok: missing.length === 0 && count > 0, count: count, missing: missing };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyStockWeeklyData = applyStockWeeklyData;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyStockWeeklyData;

;if (typeof applyStockWeeklyData === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyStockWeeklyData')) window.applyStockWeeklyData = applyStockWeeklyData; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/apply-stock-weekly-data.js:", qnaErr); }
;try {
// v3.10.67 — «بورصة قطر في أسبوع»: fetch the chosen week from the Qatar Stock Exchange weekly report
// (server: /api/infographics/stock-weekly-qe) and fill every field.
// Guards: one request at a time; the answer is applied only if the editor is still on this template and
// the same week is still selected; a failed or incomplete answer changes nothing and says why.
// One function per file (QNA rule).

// options.onlyIfEmpty (automatic fill when the template opens): apply only if the fields are still empty
// when the answer arrives — an infographic reopened from the archive, or typed in meanwhile, is never overwritten.
async function fetchStockWeeklyClient(button, status, weekSelect, options) {
  var onlyIfEmpty = Boolean(options && options.onlyIfEmpty);
  if (!button || !status || !weekSelect) {
    console.warn('[QNA] Stock weekly controls missing');
    return false;
  }
  if (button.dataset.busy === '1') return false;
  var weekEnd = weekSelect.value;
  var label = weekSelect.options[weekSelect.selectedIndex] ? weekSelect.options[weekSelect.selectedIndex].textContent : weekEnd;
  var original = button.textContent;
  var show = function (kind, text) {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'error' ? '#fde8e8' : '#e8f4fd';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'error' ? '#c5192d' : '#004085';
    status.textContent = text;
  };
  button.dataset.busy = '1';
  button.dataset.lastStatus = '';
  button.disabled = true;
  weekSelect.disabled = true;
  button.textContent = '⏳ جارٍ جلب التقرير الأسبوعي...';
  show('info', 'جارٍ جلب تقرير بورصة قطر للأسبوع ' + label + '...');
  try {
    var response = await fetch('/api/infographics/stock-weekly-qe?weekEnd=' + encodeURIComponent(weekEnd), { headers: { Accept: 'application/json' } });
    button.dataset.lastStatus = String(response.status);
    var data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    if (!response.ok || !data || !data.ok) throw new Error((data && data.error) || 'تعذّر جلب التقرير الأسبوعي (رمز ' + response.status + ').');
    if ((window.state && window.state.template) !== 'infographic-stock-weekly' || weekSelect.value !== weekEnd || data.weekEnd !== weekEnd) {
      throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    }
    if (onlyIfEmpty) {
      var indexInput = document.getElementById('info_field_index');
      var nameInput = document.getElementById('info_field_gainer_name_0');
      if ((indexInput && indexInput.value.trim()) || (nameInput && nameInput.value.trim())) {
        show('info', 'الحقول معبّأة مسبقاً؛ لم تُستبدل. اضغط «جلب» لاستبدالها ببيانات الأسبوع ' + label + '.');
        return false;
      }
    }
    var expected = Object.keys(data.fields || {}).length + 2 * ((data.gainers || []).length + (data.losers || []).length);
    var applied = window.QNA && typeof window.QNA.applyStockWeeklyData === 'function' ? window.QNA.applyStockWeeklyData(data) : null;
    if (!applied || !applied.ok || applied.count !== expected) {
      throw new Error('تعذّرت تعبئة جميع الحقول' + (applied && applied.missing && applied.missing.length ? ' (' + applied.missing.join('، ') + ')' : '') + '.');
    }
    show('ok', '✓ تمت تعبئة «بورصة قطر في أسبوع» من التقرير الأسبوعي الرسمي لبورصة قطر — ' + data.fields.week_range + '. راجع الأرقام قبل التصدير.');
    return true;
  } catch (error) {
    show('error', '⚠ لم تُطبَّق أي بيانات: ' + error.message);
    return false;
  } finally {
    button.dataset.busy = '';
    button.disabled = false;
    weekSelect.disabled = false;
    button.textContent = original;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchStockWeeklyClient = fetchStockWeeklyClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchStockWeeklyClient;

;if (typeof fetchStockWeeklyClient === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fetchStockWeeklyClient')) window.fetchStockWeeklyClient = fetchStockWeeklyClient; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/fetch-stock-weekly-client.js:", qnaErr); }
;try {
// v3.10.67 — «بورصة قطر في أسبوع» is published every Thursday after the session closes (early afternoon).
// If the editor opens the template on Thursday before the exchange has published the week (route answers
// 404 «لم تنشر» or 409 «لم ينتهِ / ما زالت مفتوحة»), retry the automatic fill every 5 minutes until 20:00
// local time — only while: the template is still open, the card is still mounted, the same week is still
// selected, the week ends TODAY, and the fields are still empty (a typed value stops it). One timer at a time.
// One function per file (QNA rule).

function scheduleStockWeeklyRetry(bar, button, status, weekSelect) {
  if (!bar || !button || !status || !weekSelect) { console.warn('[QNA] Stock weekly retry controls missing'); return false; }
  if (bar.dataset.retrying === '1') return true;
  var code = button.dataset.lastStatus;
  if (code !== '404' && code !== '409') return false;
  var now = new Date();
  var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  var weekEnd = weekSelect.value;
  if (weekEnd !== today) return false;

  bar.dataset.retrying = '1';
  var note = function () {
    status.style.display = 'block';
    status.style.background = '#fff8e1';
    status.style.color = '#7a5a00';
    status.textContent = '⏳ تقرير هذا الأسبوع يصدر بعد إغلاق جلسة الخميس. سيُعاد الجلب تلقائياً كل 5 دقائق (حتى الساعة 8 مساءً) — أو اضغط «جلب» في أي وقت.';
  };
  note();
  var timer = setInterval(async function () {
    var stillHere = document.body.contains(bar) && (window.state && window.state.template) === 'infographic-stock-weekly' && weekSelect.value === weekEnd;
    var indexInput = document.getElementById('info_field_index');
    var empty = indexInput && !indexInput.value.trim();
    if (!stillHere || !empty || new Date().getHours() >= 20) {
      clearInterval(timer);
      bar.dataset.retrying = '';
      return;
    }
    if (button.dataset.busy === '1' || !window.QNA || typeof window.QNA.fetchStockWeeklyClient !== 'function') return;
    var ok = await window.QNA.fetchStockWeeklyClient(button, status, weekSelect, { onlyIfEmpty: true });
    var again = button.dataset.lastStatus === '404' || button.dataset.lastStatus === '409';
    if (ok || !again) {
      clearInterval(timer);
      bar.dataset.retrying = '';
    } else {
      note();
    }
  }, 5 * 60 * 1000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.scheduleStockWeeklyRetry = scheduleStockWeeklyRetry;
}
if (typeof module !== 'undefined' && module.exports) module.exports = scheduleStockWeeklyRetry;

;if (typeof scheduleStockWeeklyRetry === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'scheduleStockWeeklyRetry')) window.scheduleStockWeeklyRetry = scheduleStockWeeklyRetry; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/schedule-stock-weekly-retry.js:", qnaErr); }
;try {
// v3.10.67 — «بورصة قطر في أسبوع»: the data card on the right panel (under the date).
// A week picker (the latest finished week first, from the editor's selected date) and one button that
// fills every field from the Qatar Stock Exchange weekly trading report. When the template opens with
// empty fields the latest week is fetched automatically; a reopened/typed infographic is never overwritten.
// Every value stays editable after filling.
// One function per file (QNA rule).

function installStockWeeklySyncBar(container) {
  if (!container) { console.warn('[QNA] Stock weekly sync container missing'); return; }
  if (container.querySelector('#qna-stock-weekly-bar')) return;

  var bar = document.createElement('div');
  bar.id = 'qna-stock-weekly-bar';
  bar.style.cssText = 'margin:0 0 16px 0;padding:14px;background:#ffffff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;';

  var title = document.createElement('div');
  title.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;';
  var titleText = document.createElement('span');
  titleText.style.cssText = 'font-weight:bold;font-size:14px;color:#8A1538;';
  titleText.textContent = '📊 تعبئة «بورصة قطر في أسبوع»';
  var badge = document.createElement('span');
  badge.style.cssText = 'font-size:11px;background:#f6e9ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;';
  badge.textContent = 'تلقائي + يدوي';
  title.append(titleText, badge);
  bar.appendChild(title);

  var weekLabel = document.createElement('label');
  weekLabel.htmlFor = 'qna-stock-weekly-week';
  weekLabel.style.cssText = 'display:block;font-size:12px;font-weight:600;margin-bottom:4px;color:#333;';
  weekLabel.textContent = 'الأسبوع (من الأحد إلى الخميس)';
  bar.appendChild(weekLabel);

  var weekSelect = document.createElement('select');
  weekSelect.id = 'qna-stock-weekly-week';
  weekSelect.style.cssText = 'width:100%;padding:7px;border:1px solid #d9b8c4;border-radius:6px;margin-bottom:8px;font:inherit;font-size:13px;';
  var selectedIso = window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function' ? window.QNA.getSelectedInfographicIsoDate() : '';
  var weeks = window.QNA && typeof window.QNA.getStockWeeklyWeekOptions === 'function' ? window.QNA.getStockWeeklyWeekOptions(selectedIso, 8) : [];
  weeks.forEach(function (week) {
    var option = document.createElement('option');
    option.value = week.weekEnd;
    option.textContent = week.label;
    weekSelect.appendChild(option);
  });
  bar.appendChild(weekSelect);

  var fetchBtn = document.createElement('button');
  fetchBtn.type = 'button';
  fetchBtn.id = 'qna-stock-weekly-fetch-btn';
  fetchBtn.style.cssText = 'width:100%;padding:10px 12px;background:#8A1538;color:#ffffff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;';
  fetchBtn.textContent = '⚡ جلب من التقرير الأسبوعي لبورصة قطر';
  fetchBtn.title = 'يملأ المؤشر العام والتغيير وحجم وقيمة التداول وعدد الصفقات وأكثر 5 شركات ربحاً وخسارة وعدد الشركات من التقرير الأسبوعي الرسمي لبورصة قطر';
  bar.appendChild(fetchBtn);

  var note = document.createElement('div');
  note.style.cssText = 'margin-top:8px;font-size:11px;color:#6c757d;line-height:1.5;';
  note.textContent = 'المصدر: التقرير الأسبوعي الرسمي لبورصة قطر (qe.com.qa). يصدر كل خميس بعد إغلاق الجلسة ظهراً؛ إذا فُتح القالب قبل ذلك يُعاد الجلب تلقائياً كل 5 دقائق. كل الحقول قابلة للتعديل بعد التعبئة.';
  bar.appendChild(note);

  var status = document.createElement('div');
  status.id = 'qna-stock-weekly-status-box';
  status.style.cssText = 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;';
  bar.appendChild(status);

  if (!weeks.length) {
    fetchBtn.disabled = true;
    status.style.display = 'block';
    status.style.background = '#fff3cd';
    status.style.color = '#856404';
    status.textContent = 'تعذّر قراءة التاريخ المحدد في المحرر؛ اختر التاريخ أولاً.';
  }

  var run = function (options) {
    if (window.QNA && typeof window.QNA.fetchStockWeeklyClient === 'function') {
      return window.QNA.fetchStockWeeklyClient(fetchBtn, status, weekSelect, options);
    }
    console.warn('[QNA] fetchStockWeeklyClient missing');
    return Promise.resolve(false);
  };
  fetchBtn.addEventListener('click', function () { run(); });
  weekSelect.addEventListener('change', function () { run(); });

  container.prepend(bar);

  // Automatic fill when the template opens empty. Waits (max 6 s) for the left-panel inputs to exist.
  if (weeks.length) {
    var started = Date.now();
    var timer = setInterval(function () {
      if (!document.body.contains(bar) || (window.state && window.state.template) !== 'infographic-stock-weekly' || Date.now() - started > 6000) {
        clearInterval(timer);
        return;
      }
      var indexInput = document.getElementById('info_field_index');
      if (!indexInput) return;
      clearInterval(timer);
      if (indexInput.value.trim()) return;
      // On Thursday before the exchange publishes the week, keep trying every 5 minutes (schedule-stock-weekly-retry.js).
      Promise.resolve(run({ onlyIfEmpty: true })).then(function (ok) {
        if (!ok && window.QNA && typeof window.QNA.scheduleStockWeeklyRetry === 'function') {
          window.QNA.scheduleStockWeeklyRetry(bar, fetchBtn, status, weekSelect);
        }
      });
    }, 200);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockWeeklySyncBar = installStockWeeklySyncBar;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockWeeklySyncBar;

;if (typeof installStockWeeklySyncBar === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installStockWeeklySyncBar')) window.installStockWeeklySyncBar = installStockWeeklySyncBar; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-stock-weekly-sync-bar.js:", qnaErr); }
;try {
// v3.10.67 — «بورصة قطر في أسبوع»: give the right-panel data area (#infographicsAutoSyncSection) a card for
// the weekly template WITHOUT editing renderInfographicsAutoSyncPanel (add-don't-edit rule): this wraps the
// registered renderer once. For 'infographic-stock-weekly' it mounts installStockWeeklySyncBar; every other
// template goes to the original renderer unchanged.
// Load order: after render-infographics-auto-sync-panel.js (index.html).
// One function per file (QNA rule).

function installStockWeeklyAutoSyncPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  var original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; weekly stock card not installed');
    return false;
  }
  if (original.qnaStockWeeklyWrapped) return true;
  var wrapped = function (container, templateId) {
    var id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-stock-weekly') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-stock-weekly-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installStockWeeklySyncBar === 'function') window.QNA.installStockWeeklySyncBar(container);
    else console.warn('[QNA] installStockWeeklySyncBar missing');
    return undefined;
  };
  wrapped.qnaStockWeeklyWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockWeeklyAutoSyncPanel = installStockWeeklyAutoSyncPanel;
  installStockWeeklyAutoSyncPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockWeeklyAutoSyncPanel;

;if (typeof installStockWeeklyAutoSyncPanel === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installStockWeeklyAutoSyncPanel')) window.installStockWeeklyAutoSyncPanel = installStockWeeklyAutoSyncPanel; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-stock-weekly-auto-sync-panel.js:", qnaErr); }
;try {
function applyInfographicsControlsAvailability(templateId) {
  const currentId = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isInfographic = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(currentId)
    : (typeof currentId === 'string' && currentId.startsWith('infographic-'));
  window.restoreMainDateAfterPrayer?.(currentId);

  // 1. Hide/Show X post input section
  const xInput = document.getElementById('xPostInput');
  const xSection = xInput ? xInput.closest('section.field') : null;
  if (xSection) {
    if (isInfographic) {
      xSection.style.display = 'none';
      xSection.dataset.infographicHidden = '1';
    } else if (xSection.dataset.infographicHidden) {
      xSection.style.display = '';
      delete xSection.dataset.infographicHidden;
    }
  }

  // 2. Hide/Show Government logos section
  const govSection = document.getElementById('governmentLogosSection') || document.querySelector('.government-logos-section');
  if (govSection) {
    if (isInfographic) {
      govSection.style.display = 'none';
      govSection.dataset.infographicHidden = '1';
    } else if (govSection.dataset.infographicHidden) {
      govSection.style.display = '';
      delete govSection.dataset.infographicHidden;
    }
  }

  // 3. Hide/Show QNA logo visibility toggle ("إظهار / إخفاء شعار قنا")
  const logoVisRow = document.querySelector('.logo-visibility-row');
  // Restore only what this function hid (data-infographic-hidden), never another template's own choice.
  if (logoVisRow) {
    if (isInfographic) { logoVisRow.style.display = 'none'; logoVisRow.dataset.infographicHidden = '1'; }
    else if (logoVisRow.dataset.infographicHidden) { logoVisRow.style.display = ''; delete logoVisRow.dataset.infographicHidden; }
  }

  // 4. Show/Hide Infographics specific sections in sidebars
  const generalSection = document.getElementById('generalInfographicsSection');
  if (generalSection) {
    generalSection.style.display = isInfographic ? '' : 'none';
  }

  const weeklyInputs = document.getElementById('weeklyBriefingInputsSection');
  if (weeklyInputs) {
    weeklyInputs.style.display = isInfographic ? '' : 'none';
  }

  // 4.5 Move Date Section and Auto Sync Section to the right side, below submenus in infographics («الثوابت» and all infographics)
  const dateSec = document.getElementById('mainDateSection') || document.getElementById('dateInput')?.closest('section.field');
  let autoSyncSec = document.getElementById('infographicsAutoSyncSection');
  if (!autoSyncSec && typeof document !== 'undefined') {
    autoSyncSec = document.createElement('div');
    autoSyncSec.id = 'infographicsAutoSyncSection';
  }

  if (isInfographic) {
    if (generalSection && generalSection.parentNode && dateSec) {
      if (generalSection.nextElementSibling !== dateSec) {
        generalSection.after(dateSec);
      }
      if (autoSyncSec && dateSec.nextElementSibling !== autoSyncSec) {
        dateSec.after(autoSyncSec);
      }
      if (autoSyncSec) {
        autoSyncSec.style.display = '';
        if (window.QNA && typeof window.QNA.renderInfographicsAutoSyncPanel === 'function') {
          window.QNA.renderInfographicsAutoSyncPanel(autoSyncSec, currentId);
        } else if (typeof window.renderInfographicsAutoSyncPanel === 'function') {
          window.renderInfographicsAutoSyncPanel(autoSyncSec, currentId);
        }
      }
    }
  } else {
    // Restore Date Section to original location at the bottom of the left panel
    const leftPanel = document.querySelector('.panel-text-settings');
    if (leftPanel && dateSec && leftPanel.lastElementChild !== dateSec) {
      leftPanel.appendChild(dateSec);
    }
    if (autoSyncSec) {
      autoSyncSec.style.display = 'none';
      autoSyncSec.replaceChildren();
    }
  }

  // 5. Hide standard headline and subtitle sections when in infographic template
  const headlineSection = document.getElementById('headlineSection');
  if (headlineSection) {
    if (isInfographic) {
      headlineSection.classList.add('is-hidden');
      headlineSection.dataset.infographicHidden = '1';
    } else if (headlineSection.dataset.infographicHidden) {
      headlineSection.classList.remove('is-hidden');
      delete headlineSection.dataset.infographicHidden;
    }
  }

  // 6. Enforce single photo upload on file input and hide post photo & extraneous sections
  const fileInput = document.getElementById('fileInput');
  const photoSection = document.getElementById('dropZone')?.closest('section.field');
  if (photoSection) {
    if (isInfographic) { photoSection.style.display = 'none'; photoSection.dataset.infographicHidden = '1'; }
    else if (photoSection.dataset.infographicHidden) { photoSection.style.display = ''; delete photoSection.dataset.infographicHidden; }
  }
  if (fileInput && isInfographic) {
    fileInput.removeAttribute('multiple');
  }

  const rightSectionsToToggle = [
    document.getElementById('unAmeerOfficialPhotoSection'),
    document.querySelector('.image-display-options-section'),
    document.querySelector('.logo-editor-section'),
    document.querySelector('.magic-qna-section'),
    document.getElementById('qnaGameSection'),
    ...document.querySelectorAll('.panel-image-settings .photo-height-row')
  ];
  rightSectionsToToggle.forEach(el => {
    if (!el) return;
    if (isInfographic) {
      el.style.display = 'none';
      el.dataset.infographicHidden = '1';
    } else if (el.dataset.infographicHidden) {
      if (el.id === 'qnaGameSection') {
        if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
          window.QNA.applyGameAccessVisibility();
        } else {
          el.style.display = 'none';
        }
      } else {
        el.style.display = '';
      }
      delete el.dataset.infographicHidden;
    }
  });

  // 7. Leaving infographic mode restores the image sliders and «إظهار الصورة كاملة».
  // Hiding them is driven by the template's own meta (apply-infographic-image-controls.js), which
  // only runs on infographic selection - so the restore has to happen here, or a normal post
  // template opened after an image-less infographic would come up with no image controls at all.
  if (!isInfographic && window.QNA && typeof window.QNA.applyInfographicImageControls === 'function') {
    window.QNA.applyInfographicImageControls(null);
  }
  if (!isInfographic && window.QNA && typeof window.QNA.applyTemplateCanvasSize === 'function') {
    window.QNA.applyTemplateCanvasSize(null);
  }
  if (window.QNA && typeof window.QNA.applySportStandingsPanelWidth === 'function') {
    window.QNA.applySportStandingsPanelWidth(isInfographic ? currentId : null);
  }
}

if (typeof window !== 'undefined') {
  window.applyInfographicsControlsAvailability = applyInfographicsControlsAvailability;
  if (!window.QNA) window.QNA = {};
  window.QNA.applyInfographicsControlsAvailability = applyInfographicsControlsAvailability;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { applyInfographicsControlsAvailability };
}

;if (typeof applyInfographicsControlsAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyInfographicsControlsAvailability')) window.applyInfographicsControlsAvailability = applyInfographicsControlsAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/apply-infographics-controls-availability.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// A table like «ترتيب الفرق» has no user photo, so the post editor's image machinery - the three
// overlay sliders on the preview and the «إظهار الصورة كاملة» box - is meaningless noise on it.
//
// Driven by the template's OWN meta.json rather than a hardcoded id: any infographic with no field
// of type "image" hides them, so الإحاطة الأسبوعية and حوار خاص, which do take photos, keep theirs,
// and a future image-less template needs no change here.
//
// Only what this function hid is ever restored (data-image-controls-hidden), so another template's
// own decision to hide a control is never overridden.
const TARGETS = [
  '.preview-slider-x-container',
  '.preview-slider-y-container',
  '.preview-slider-height-container',
  '.preview-slider-frame-y-container',
  '.image-display-options-section'
];

window.QNA.applyInfographicImageControls = function applyInfographicImageControls(meta) {
  // v3.09.34: the infographic section has no canvas sliders at all. Portraits are
  // sized from the «حجم الصورة» control in the right panel, under their own input
  // (render-infographic-image-scale.js), so the overlay sliders are hidden for every
  // infographic - not just the image-less ones - and restored when one is left.
  const hide = !!meta;

  for (const selector of TARGETS) {
    for (const el of document.querySelectorAll(selector)) {
      if (hide) {
        if (!el.dataset.imageControlsHidden) {
          el.dataset.imageControlsPrevDisplay = el.style.display || '';
          el.dataset.imageControlsHidden = '1';
        }
        el.style.display = 'none';
      } else if (el.dataset.imageControlsHidden) {
        el.style.display = el.dataset.imageControlsPrevDisplay || '';
        delete el.dataset.imageControlsHidden;
        delete el.dataset.imageControlsPrevDisplay;
      }
    }
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/apply-infographic-image-controls.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// editor.css hardcodes the preview at 1080x1350 - the post aspect. A square template (the match
// cards are 1080x1080) would be letterboxed inside it. This sizes the preview from the template's
// OWN meta.canvas instead.
//
// .preview-outer-container is scaled 0.5 and pulled back up with a negative margin-bottom equal to
// half its height, so that margin has to track the height or the page below it jumps.
//
// Passing null restores the 1080x1350 default, and only what this function set is ever cleared.
const DEFAULT_WIDTH = 1080;
const DEFAULT_HEIGHT = 1350;
const PREVIEW_SCALE = 0.5;

window.QNA.applyTemplateCanvasSize = function applyTemplateCanvasSize(meta) {
  const canvas = (meta && meta.canvas) || null;
  const width = canvas && canvas.width ? canvas.width : DEFAULT_WIDTH;
  const height = canvas && canvas.height ? canvas.height : DEFAULT_HEIGHT;

  const outer = document.querySelector('.preview-outer-container');
  const wrap = document.querySelector('.preview-frame-wrap');
  const frame = document.getElementById('previewFrame');

  for (const el of [outer, wrap, frame]) {
    if (!el) continue;
    el.style.width = width + 'px';
    el.style.height = height + 'px';
    el.dataset.canvasSized = '1';
  }
  if (outer) outer.style.marginBottom = -(height * PREVIEW_SCALE) + 'px';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/apply-template-canvas-size.js:", qnaErr); }
;try {
function getInfographicBackgrounds() {
  return [
    {
      id: 'clean',
      nameAr: 'خلفية موحدة (بدون صورة سفلية)',
      nameEn: 'Clean Background (No Lower Image)',
      filename: 'infographics BG.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png',
      type: 'clean'
    },
    {
      id: 'old-doha-port',
      nameAr: 'ميناء الدوحة القديم',
      nameEn: 'Old Doha Port',
      filename: 'oldDohaPort.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/oldDohaPort.png',
      type: 'landmark'
    },
    {
      id: 'national-museum',
      nameAr: 'متحف قطر الوطني',
      nameEn: 'National Museum of Qatar',
      filename: 'national museum.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/national%20museum.png',
      type: 'landmark'
    },
    {
      id: 'hamad-port',
      nameAr: 'ميناء حمد',
      nameEn: 'Hamad Port',
      filename: 'Hamad port.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/Hamad%20port.png',
      type: 'landmark'
    },
    {
      id: 'hamad-airport',
      nameAr: 'مطار حمد الدولي',
      nameEn: 'Hamad International Airport',
      filename: 'Hamad Airport.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/Hamad%20Airport.png',
      type: 'landmark'
    },
    {
      id: 'doha-skyline',
      nameAr: 'أفق الدوحة',
      nameEn: 'Doha Skyline',
      filename: 'Dohabackground.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/Dohabackground.png',
      type: 'landmark'
    },
    {
      id: 'cargo-qatar-airways',
      nameAr: 'القطرية للشحن الجوي',
      nameEn: 'Qatar Airways Cargo',
      filename: 'CargoQatariAirways.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/CargoQatariAirways.png',
      type: 'landmark'
    }
  ];
}

if (typeof window !== 'undefined') {
  window.getInfographicBackgrounds = getInfographicBackgrounds;
  if (!window.QNA) window.QNA = {};
  window.QNA.getInfographicBackgrounds = getInfographicBackgrounds;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getInfographicBackgrounds;
}

;if (typeof getInfographicBackgrounds === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicBackgrounds')) window.getInfographicBackgrounds = getInfographicBackgrounds; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-infographic-backgrounds.js:", qnaErr); }
;try {
function findInfographicBackground(idOrUrl) {
  const getter = (typeof window !== 'undefined' && window.getInfographicBackgrounds)
    ? window.getInfographicBackgrounds
    : require('./get-infographic-backgrounds');
  const list = getter ? getter() : [];
  if (!idOrUrl) return list[0] || null;
  const match = list.find(item => item.id === idOrUrl || item.url === idOrUrl || item.filename === idOrUrl);
  return match || list[0] || null;
}

if (typeof window !== 'undefined') {
  window.findInfographicBackground = findInfographicBackground;
  if (!window.QNA) window.QNA = {};
  window.QNA.findInfographicBackground = findInfographicBackground;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = findInfographicBackground;
}

;if (typeof findInfographicBackground === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findInfographicBackground')) window.findInfographicBackground = findInfographicBackground; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/find-infographic-background.js:", qnaErr); }
;try {
function isBackgroundEligibleTemplate(templateId, meta) {
  const id = templateId || meta?.id || meta?.name || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  if (!id || !id.startsWith('infographic-')) return false;

  // Explicitly excluded from sports as required
  if (id === 'infographic-match-state' || id === 'infographic-sport-standings') return false;
  if (meta && (meta.section === 'الرياضة' || meta.section === 'رياضة' || meta.category === 'sports')) return false;
  if (meta && meta.supportsBackgrounds === false) return false;

  // Available in templates that support backgrounds (single statement, double statement, lower image report)
  return meta?.supportsBackgrounds === true ||
         id === 'infographic-single-statement' ||
         id === 'infographic-double-statement' ||
         id === 'infographic-lower-image-report';
}

if (typeof window !== 'undefined') {
  window.isBackgroundEligibleTemplate = isBackgroundEligibleTemplate;
  if (!window.QNA) window.QNA = {};
  window.QNA.isBackgroundEligibleTemplate = isBackgroundEligibleTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isBackgroundEligibleTemplate;
}

;if (typeof isBackgroundEligibleTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isBackgroundEligibleTemplate')) window.isBackgroundEligibleTemplate = isBackgroundEligibleTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/is-background-eligible-template.js:", qnaErr); }
;try {
function applyInfographicBackground(bgIdOrUrl) {
  if (typeof window === 'undefined') return;
  window.infographicValues ||= {};
  const finder = window.findInfographicBackground || (window.QNA && window.QNA.findInfographicBackground);
  const bg = finder ? finder(bgIdOrUrl) : null;
  if (!bg) return;

  window.infographicValues.backgroundImage = bg.url;
  window.infographicValues.backgroundId = bg.id;

  const currentTemplate = window.state?.template;
  if (window.infographicValuesByTemplate && currentTemplate) {
    window.infographicValuesByTemplate[currentTemplate] ||= {};
    window.infographicValuesByTemplate[currentTemplate].backgroundImage = bg.url;
    window.infographicValuesByTemplate[currentTemplate].backgroundId = bg.id;
  }

  const frame = document.getElementById('previewFrame');
  const api = frame?.contentWindow?.QNA;
  if (api) {
    if (typeof api.setBackground === 'function') {
      api.setBackground(bg.url, bg);
    } else if (typeof api.setAll === 'function') {
      api.setAll(window.infographicValues);
    }
  }

  // Update UI selection highlight or select element if present
  const select = document.getElementById('infographicBackgroundSelect');
  if (select && select.value !== bg.id) {
    select.value = bg.id;
  }

  // Sync mode toggle buttons if present
  const btnWith = document.getElementById('btnModeWithLowerImage');
  const btnWithout = document.getElementById('btnModeWithoutLowerImage');
  if (btnWith && btnWithout) {
    const isClean = bg.id === 'clean';
    btnWithout.classList.toggle('is-active', isClean);
    btnWithout.style.background = isClean ? '#8A1538' : '#f5f5f7';
    btnWithout.style.color = isClean ? '#ffffff' : '#333333';
    btnWith.classList.toggle('is-active', !isClean);
    btnWith.style.background = !isClean ? '#8A1538' : '#f5f5f7';
    btnWith.style.color = !isClean ? '#ffffff' : '#333333';
  }
}

if (typeof window !== 'undefined') {
  window.applyInfographicBackground = applyInfographicBackground;
  if (!window.QNA) window.QNA = {};
  window.QNA.applyInfographicBackground = applyInfographicBackground;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyInfographicBackground;
}

;if (typeof applyInfographicBackground === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyInfographicBackground')) window.applyInfographicBackground = applyInfographicBackground; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/apply-infographic-background.js:", qnaErr); }
;try {
function positionReadyMadeAboveDate() {
  const ready=document.getElementById('infographicsTemplatesSubmenuBox');
  const date=document.getElementById('mainDateSection');
  if(!ready||!date||!ready.classList.contains('infographic-ready-made--dropdown'))return;
  if(!window.QNA.isGeneralInfographicGuidesTemplate?.()){if(ready.dataset.qnaReadyDocked==='1')ready.style.display='none';return;}
  ready.style.display='';
  if(date.previousElementSibling!==ready)date.before(ready);
  ready.dataset.qnaReadyDocked='1';
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.positionReadyMadeAboveDate=positionReadyMadeAboveDate;}

;if (typeof positionReadyMadeAboveDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'positionReadyMadeAboveDate')) window.positionReadyMadeAboveDate = positionReadyMadeAboveDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/position-ready-made-above-date.js:", qnaErr); }
;try {
// The legacy layout may move the whole infographic section; retain the requested date-adjacent position.
function installReadyMadeDateOrder() {
  const QNA=window.QNA ||= {};
  const parent=document.getElementById('mainDateSection')?.parentElement;
  if(!parent||QNA.readyMadeDateObserver)return;
  QNA.readyMadeDateObserver=new MutationObserver(()=>QNA.positionReadyMadeAboveDate?.());
  QNA.readyMadeDateObserver.observe(parent,{childList:true});
  QNA.positionReadyMadeAboveDate?.();
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.installReadyMadeDateOrder=installReadyMadeDateOrder;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installReadyMadeDateOrder);else installReadyMadeDateOrder();}

;if (typeof installReadyMadeDateOrder === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installReadyMadeDateOrder')) window.installReadyMadeDateOrder = installReadyMadeDateOrder; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-ready-made-date-order.js:", qnaErr); }
;try {
// Works whichever panel renders first; moving the existing node preserves its controls and handlers.
function positionInfographicBackgroundBeforeReadyMade() {
  window.QNA.positionReadyMadeAboveDate?.();
  const background=document.getElementById('infographicBackgroundSection');
  const ready=document.getElementById('infographicsTemplatesSubmenuBox');
  if (!background || !ready || !ready.classList.contains('infographic-ready-made--dropdown')) return;
  if (background.parentElement !== ready.parentElement) return;
  if (ready.previousElementSibling !== background) ready.before(background);
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.positionInfographicBackgroundBeforeReadyMade=positionInfographicBackgroundBeforeReadyMade; }

;if (typeof positionInfographicBackgroundBeforeReadyMade === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'positionInfographicBackgroundBeforeReadyMade')) window.positionInfographicBackgroundBeforeReadyMade = positionInfographicBackgroundBeforeReadyMade; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/position-infographic-background-before-ready-made.js:", qnaErr); }
;try { (function () {
'use strict';
{
function getGeneralInfographicExportItems(items, template) {
  if (template !== 'infographic-builder') return null;
  if (!Array.isArray(items) || !items[0]) { console.warn('[QNA] main general infographic export missing'); return []; }
  return [items[0]];
}
window.QNA ||= {}; window.QNA.getGeneralInfographicExportItems = getGeneralInfographicExportItems;
}

;if (typeof getGeneralInfographicExportItems === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getGeneralInfographicExportItems')) window.getGeneralInfographicExportItems = getGeneralInfographicExportItems; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-general-infographic-export-items.js:", qnaErr); }
;try { (function () {
'use strict';
{
function renderImageLibraryResults(select, input, note, list) {
  if (!select || !input || !list) { console.warn('[QNA] image result list missing'); return; }
  list.replaceChildren(); list.hidden = !input.value.trim();
  if (list.hidden) return;
  const options = [...select.querySelectorAll('option')].filter((o) => !o.hidden && o.value !== 'clean' && !o.disabled);
  note.textContent = options.length ? `${options.length} نتيجة — اختر من القائمة` : 'لا توجد نتائج';
  for (const option of options) {
    const item = document.createElement('li'), button = document.createElement('button');
    button.type = 'button'; button.textContent = option.textContent;
    button.style.cssText = 'display:block;width:100%;text-align:right;padding:9px 10px;font:inherit;color:#8A1538;border:0;border-bottom:1px solid #eee;background:white;cursor:pointer;';
    button.setAttribute('aria-pressed', String(select.value === option.value));
    button.addEventListener('click', () => { select.value = option.value; select.dispatchEvent(new Event('change', { bubbles:true })); });
    item.append(button); list.append(item);
  }
}
window.QNA ||= {}; window.QNA.renderImageLibraryResults = renderImageLibraryResults;
}

;if (typeof renderImageLibraryResults === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderImageLibraryResults')) window.renderImageLibraryResults = renderImageLibraryResults; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-image-library-results.js:", qnaErr); }
;try { (function () {
'use strict';
{
function installImageLibraryResultList(wrap, select, input, note) {
  if (!wrap || !select || !input) { console.warn('[QNA] image library controls missing'); return; }
  const box = document.createElement('div');
  box.className = 'infographic-image-library-box';
  box.style.cssText = 'border:1px solid #8A1538;border-radius:10px;padding:10px;display:grid;gap:8px;background:white;margin-bottom:10px;';
  wrap.before(box); box.append(wrap, select);
  wrap.style.margin = '0';
  const list = document.createElement('ul');
  list.id = 'infographicImageLibraryResults'; list.hidden = true;
  list.style.cssText = 'list-style:none;margin:0;padding:0;max-height:240px;overflow:auto;';
  box.append(list);
  const refresh = () => window.QNA.renderImageLibraryResults(select, input, note, list);
  input.addEventListener('input', refresh);
  input.addEventListener('keydown', () => queueMicrotask(refresh));
  select.addEventListener('change', refresh);
  new MutationObserver(refresh).observe(select, { childList:true, subtree:true, attributes:true, attributeFilter:['hidden'] });
  refresh();
}
window.QNA ||= {}; window.QNA.installImageLibraryResultList = installImageLibraryResultList;
}

;if (typeof installImageLibraryResultList === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installImageLibraryResultList')) window.installImageLibraryResultList = installImageLibraryResultList; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-image-library-result-list.js:", qnaErr); }
;try { (function () {
'use strict';
{
function autosizeInfographicTextInput(input) {
  if (!input || input.tagName !== 'TEXTAREA') return;
  const resize = () => {
    if (!input.isConnected || !input.getClientRects().length) return;
    input.style.height = 'auto'; input.style.maxHeight = 'none'; input.style.overflowY = 'hidden';
    const style = getComputedStyle(input);
    const border = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    const padding = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    input.style.height = Math.max(44, input.scrollHeight + (style.boxSizing === 'border-box' ? border : -padding)) + 'px';
  };
  input.addEventListener('input', resize);
  let width = -1;
  const observer = new ResizeObserver((entries) => { const w=entries[0].contentRect.width; if(w!==width){width=w;resize();} });
  observer.observe(input);
  requestAnimationFrame(resize);
}
window.QNA ||= {}; window.QNA.autosizeInfographicTextInput = autosizeInfographicTextInput;
}

;if (typeof autosizeInfographicTextInput === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'autosizeInfographicTextInput')) window.autosizeInfographicTextInput = autosizeInfographicTextInput; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/autosize-infographic-text-input.js:", qnaErr); }
;try { (function () {
'use strict';
{
function installBuilderLogoUpload(box, select) {
  if (!box || !select) { console.warn('[QNA] logo upload controls missing'); return; }
  const input = document.createElement('input'); input.type='file'; input.accept='image/png,image/jpeg,image/webp,image/svg+xml'; input.hidden=true;
  const button=document.createElement('button');button.type='button';button.textContent='⬆ رفع شعار';button.className='infographic-builder-logo-upload';
  button.style.cssText='border:1px dashed #8A1538;border-radius:8px;padding:8px;background:white;color:#8A1538;font:inherit;margin:6px 0;';
  button.addEventListener('click',()=>input.click());
  input.addEventListener('change',async()=>{
    const file=input.files?.[0];if(!file)return;
    if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)){window.alert('اختر صورة PNG / JPG / WebP / SVG.');input.value='';return;}
    if(file.size>8*1024*1024){window.alert('حجم الشعار أكبر من 8 MB.');input.value='';return;}
    button.disabled=true;
    try {
      const data=await window.QNA.readFileAsDataUrl(file);
      const option=new Option('شعار مرفوع: '+file.name,data,true,true);select.append(option);select.disabled=false;
      select.dispatchEvent(new Event('change',{bubbles:true}));
    } catch(error){console.warn('[QNA] logo upload failed',error);window.alert('تعذرت قراءة الشعار.');}
    finally{button.disabled=false;input.value='';}
  });
  box.append(button,input);
}
window.QNA ||= {}; window.QNA.installBuilderLogoUpload=installBuilderLogoUpload;
}

;if (typeof installBuilderLogoUpload === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderLogoUpload')) window.installBuilderLogoUpload = installBuilderLogoUpload; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-builder-logo-upload.js:", qnaErr); }
;try {
// v3.11.74 — an extra-logo row that came from «رفع شعار جديد» has no library entry, so its logo dropdown would show
// empty after a redraw / reopen. Adds one selected «شعار مرفوع: <name>» option so the row says what it holds.
// Also accepts rows saved by v3.11.70 (source = the raw data URL).
function restoreBuilderUploadedLogoChoice(select, value) {
  if (!select) { console.warn('[QNA] uploaded logo selector missing'); return; }
  const source = String(value?.source || '');
  if (!value?.src || !(/^upload:/.test(source) || /^data:image\//.test(source))) return;
  const name = /^upload:/.test(source) ? source.slice(7) : '';
  select.append(new Option(name ? 'شعار مرفوع: ' + name : 'شعار مرفوع', source, true, true));
  select.disabled = false;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.restoreBuilderUploadedLogoChoice = restoreBuilderUploadedLogoChoice;
}
if (typeof module !== 'undefined' && module.exports) module.exports = restoreBuilderUploadedLogoChoice;

;if (typeof restoreBuilderUploadedLogoChoice === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'restoreBuilderUploadedLogoChoice')) window.restoreBuilderUploadedLogoChoice = restoreBuilderUploadedLogoChoice; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/restore-builder-uploaded-logo-choice.js:", qnaErr); }
;try {
// v3.11.74 — Hasan (2026-10-20): ONE «⬆ رفع شعار جديد» button, directly below «➕ إضافة شعار آخر». Every upload ADDS
// one more logo row (a second logo from the list + an uploaded third one = 3 logos) — it never replaces the second
// logo (ministryLogo) or any logo already added. Reuses the existing upload button (file type / 8 MB checks,
// install-builder-logo-upload.js) and the existing cleanup + upload (prepareInfographicSecondLogo). The width guard
// still applies: save() goes through the guarded writeInfographicBuilderExtraLogos.
// Saved value: { src: <cleaned /uploads/ file>, source: 'upload:<file name>' } — never the raw file (a data URL of up
// to 8 MB would travel in the export link and the archive).
function installBuilderAppendLogoUpload(box, add, addRow, save) {
  if (!box || !add || typeof addRow !== 'function' || typeof save !== 'function') { console.warn('[QNA] append-logo controls missing'); return; }
  if (typeof window.QNA?.installBuilderLogoUpload !== 'function') { console.warn('[QNA] logo upload helper missing'); return; }
  const holder = document.createElement('div');
  holder.className = 'infographic-builder-append-logo-upload';
  const select = document.createElement('select'); // private: receives the read file, never shown
  select.addEventListener('change', async () => {
    const option = select.selectedOptions[0];
    const data = select.value;
    if (!data) return;
    const name = String(option?.textContent || '').replace(/^شعار مرفوع:\s*/, '').trim() || 'شعار';
    try {
      const src = await window.QNA.prepareInfographicSecondLogo(data);
      if (!src || /^data:/i.test(src)) { console.warn('[QNA] uploaded logo was not saved'); window.alert('تعذر تجهيز الشعار المرفوع. حاول مرة أخرى.'); return; }
      if (!box.isConnected) { console.warn('[QNA] logo panel redrawn during upload'); return; }
      addRow({ src, source: 'upload:' + name });
      save();
    } catch (error) {
      console.warn('[QNA] append uploaded logo failed', error);
      window.alert('تعذر تجهيز الشعار المرفوع. حاول مرة أخرى.');
    } finally {
      select.replaceChildren();
    }
  });
  window.QNA.installBuilderLogoUpload(holder, select);
  const button = holder.querySelector('.infographic-builder-logo-upload');
  if (button) button.textContent = '⬆ رفع شعار جديد';
  add.after(holder);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderAppendLogoUpload = installBuilderAppendLogoUpload;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderAppendLogoUpload;

;if (typeof installBuilderAppendLogoUpload === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderAppendLogoUpload')) window.installBuilderAppendLogoUpload = installBuilderAppendLogoUpload; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-builder-append-logo-upload.js:", qnaErr); }
;try { (function () {
'use strict';
{
function installAiBackgroundMultipleReferences(input, row, pick, thumb, clear, state, setStatus) {
  if (!input || !row || !state) { console.warn('[QNA] reference controls missing'); return; }
  input.multiple=true; state.references=[]; pick.textContent='📎 اختيار أو لصق صور مرجعية (⌘V)';
  thumb.hidden=true;clear.hidden=true;
  const list=document.createElement('div');list.id='aiBgReferenceList';list.style.cssText='display:flex;flex-wrap:wrap;gap:8px;width:100%;';row.append(list);
  let pending=Promise.resolve();
  input.addEventListener('change',(event)=>{
    event.stopImmediatePropagation();
    const files=[...input.files];input.value='';
    pending=pending.then(async()=>{
      for(const file of files){
        if(state.references.length>=4){setStatus('يمكن إضافة أربع صور مرجعية كحد أقصى.','error');break;}
        if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>8*1024*1024){setStatus('استخدم PNG / JPG / WebP حتى 8 MB للصورة.','error');continue;}
        try{const data=await window.QNA.readFileAsDataUrl(file);if(!state.references.includes(data))state.references.push(data);}
        catch(error){console.warn('[QNA] reference image read failed',error);setStatus('تعذرت قراءة الصورة المرجعية.','error');}
      }
      state.reference=state.references[0]||'';
      list.replaceChildren();
      for(const data of state.references){
        const item=document.createElement('div'),image=document.createElement('img'),remove=document.createElement('button');
        item.style.cssText='display:flex;flex-direction:column;align-items:center;gap:4px;';
        image.src=data;image.alt='صورة مرجعية';image.style.cssText='width:72px;height:60px;object-fit:cover;border-radius:6px;';
        remove.type='button';remove.textContent='✕ إزالة';remove.className='ai-bg-gen__btn ai-bg-gen__btn--ghost';
        remove.addEventListener('click',()=>{state.references=state.references.filter((r)=>r!==data);state.reference=state.references[0]||'';item.remove();});
        item.append(image,remove);list.append(item);
      }
    });
    state.referencesReady=pending;
  },true);
}
window.QNA ||= {};window.QNA.installAiBackgroundMultipleReferences=installAiBackgroundMultipleReferences;
}

;if (typeof installAiBackgroundMultipleReferences === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiBackgroundMultipleReferences')) window.installAiBackgroundMultipleReferences = installAiBackgroundMultipleReferences; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-ai-background-multiple-references.js:", qnaErr); }
;try {
// Keep the clean background as internal state, outside the image library's choices.
function polishInfographicImageLibrarySelect(section, select, heading) {
  if (!section || !select || !heading) { console.warn('[QNA] image library controls missing'); return; }
  const current = select.value;
  const cleanGroup = select.querySelector('optgroup');
  if (cleanGroup && Array.from(cleanGroup.children).some(option => option.value === 'clean')) cleanGroup.remove();
  const placeholder = document.createElement('option');
  placeholder.value = 'clean';
  placeholder.textContent = 'مكتبة الصور';
  placeholder.disabled = true;
  placeholder.hidden = true;
  select.prepend(placeholder);
  select.value = current;
  if (select.selectedIndex < 0) select.value = 'clean';
  select.setAttribute('aria-label', 'مكتبة الصور');
  select.title = 'مكتبة الصور';
  heading.textContent = '🖼️ خلفية الإنفوجرافيك';
}
window.QNA = window.QNA || {};
window.QNA.polishInfographicImageLibrarySelect = polishInfographicImageLibrarySelect;

;if (typeof polishInfographicImageLibrarySelect === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'polishInfographicImageLibrarySelect')) window.polishInfographicImageLibrarySelect = polishInfographicImageLibrarySelect; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/polish-infographic-image-library-select.js:", qnaErr); }
;try {
// v3.11.64 — Hasan (2026-10-20): a search in «مكتبة الصور» (the infographic background list). A search box above the
// list keeps only the matching pictures (landmarks and AI-generated alike); every typed word must match and Arabic
// spelling details are ignored (tatweel, diacritics, أ / إ / آ → ا, ى → ي, ة → ه). Enter applies the first match,
// Esc clears. Re-filters when pictures are added to the list later (generated backgrounds). Nothing is removed.
function installInfographicImageLibrarySearch(section, select) {
  if (!section || !select) { console.warn('[QNA] image library search: list missing'); return null; }
  if (section.querySelector('#infographicImageLibrarySearch')) return section.querySelector('#infographicImageLibrarySearch');
  const norm = (s) => String(s || '').toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  const wrap = document.createElement('div');
  wrap.className = 'infographic-image-library-search';
  wrap.style.cssText = 'margin:0 0 8px;';
  const input = document.createElement('input');
  input.type = 'search';
  input.id = 'infographicImageLibrarySearch';
  input.dir = 'rtl';
  input.placeholder = '🔍 ابحث في مكتبة الصور…';
  input.setAttribute('aria-label', 'ابحث في مكتبة الصور');
  input.style.cssText = 'width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid #8A153866;border-radius:8px;background:#fff;color:#333;font:inherit;';
  const note = document.createElement('small');
  note.id = 'infographicImageLibrarySearchNote';
  note.style.cssText = 'display:block;margin-top:4px;color:#8A1538;font-weight:700;min-height:1em;';
  wrap.append(input, note);
  select.before(wrap);
  const apply = () => {
    const words = norm(input.value).split(' ').filter(Boolean);
    let shown = 0;
    for (const option of select.querySelectorAll('option')) {
      if (option.value === 'clean') continue; // the hidden «مكتبة الصور» placeholder
      const hit = !words.length || words.every((w) => norm(option.textContent).includes(w));
      option.hidden = !hit;
      if (hit) shown++;
    }
    for (const group of select.querySelectorAll('optgroup')) group.hidden = ![...group.children].some((o) => !o.hidden && o.value !== 'clean');
    note.textContent = words.length ? (shown ? `${shown} نتيجة — افتح القائمة للاختيار، أو Enter لأول نتيجة` : 'لا توجد نتائج') : '';
    return shown;
  };
  input.addEventListener('input', apply);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { input.value = ''; apply(); return; }
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const first = [...select.querySelectorAll('option')].find((o) => !o.hidden && o.value !== 'clean');
    if (first && select.value !== first.value) { select.value = first.value; select.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  new MutationObserver(() => { if (input.value) apply(); }).observe(select, { childList: true, subtree: true });
  // the generator button (and others) are put right before the list later: keep the search box directly above it
  new MutationObserver(() => { if (wrap.nextElementSibling !== select && select.parentElement) select.before(wrap); }).observe(section, { childList: true });
  window.QNA?.installImageLibraryResultList?.(wrap, select, input, note);
  return input;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicImageLibrarySearch = installInfographicImageLibrarySearch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicImageLibrarySearch;

;if (typeof installInfographicImageLibrarySearch === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicImageLibrarySearch')) window.installInfographicImageLibrarySearch = installInfographicImageLibrarySearch; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-infographic-image-library-search.js:", qnaErr); }
;try {
function renderInfographicBackgroundSelector(container, meta) {
  if (!container) return;
  const existing = document.getElementById('infographicBackgroundSection');
  if (existing) existing.remove();

  const isEligible = window.isBackgroundEligibleTemplate
    ? window.isBackgroundEligibleTemplate(meta?.name, meta)
    : (meta?.name && meta.name.startsWith('infographic-') && !meta.name.includes('sport'));

  if (!isEligible) return;

  const section = document.createElement('section');
  section.id = 'infographicBackgroundSection';
  section.className = 'field infographic-background-section';
  section.style.cssText = 'margin-top:16px;padding:12px;border:1px solid #c9a050;border-radius:10px;background:#fffdfa';

  const label = document.createElement('label');
  label.htmlFor = 'infographicBackgroundSelect';
  label.style.cssText = 'display:block;font-weight:bold;color:#8A1538;margin-bottom:8px;font-size:14px';
  label.textContent = '🖼️ خلفية الإنفوجرافيك (محلي / اقتصاد / عام)';

  const select = document.createElement('select');
  select.id = 'infographicBackgroundSelect';
  select.style.cssText = 'width:100%;padding:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#333;font:inherit';

  const getter = window.getInfographicBackgrounds || (window.QNA && window.QNA.getInfographicBackgrounds);
  const list = getter ? getter() : [];

  const optGroupClean = document.createElement('optgroup');
  optGroupClean.label = '— بدون صورة سفلية (مساحة كاملة للنص) —';

  const optGroupLandmarks = document.createElement('optgroup');
  optGroupLandmarks.label = '— مع صورة سفلية (معالم ومرافق) —';

  list.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = item.nameAr;
    if (item.type === 'clean') {
      optGroupClean.appendChild(opt);
    } else {
      optGroupLandmarks.appendChild(opt);
    }
  });

  select.appendChild(optGroupClean);
  select.appendChild(optGroupLandmarks);

  const currentBgId = window.infographicValues?.backgroundId || (meta?.defaultBackgroundId || 'clean');
  select.value = currentBgId;

  select.addEventListener('change', () => {
    if (typeof window.applyInfographicBackground === 'function') {
      window.applyInfographicBackground(select.value);
    }
  });

  section.appendChild(label);
  section.appendChild(select);
  container.appendChild(section);
  window.QNA?.positionInfographicBackgroundBeforeReadyMade?.();

  // Ensure current value is set in values
  if (!window.infographicValues?.backgroundImage) {
    const defaultBg = list.find(item => item.id === select.value) || list[0];
    if (defaultBg) {
      window.infographicValues.backgroundImage = defaultBg.url;
      window.infographicValues.backgroundId = defaultBg.id;
    }
  }
  window.QNA?.polishInfographicImageLibrarySelect?.(section, select, label);
  window.QNA?.installInfographicImageLibrarySearch?.(section, select); // v3.11.64: search in «مكتبة الصور»
}

if (typeof window !== 'undefined') {
  window.renderInfographicBackgroundSelector = renderInfographicBackgroundSelector;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderInfographicBackgroundSelector = renderInfographicBackgroundSelector;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderInfographicBackgroundSelector;
}

;if (typeof renderInfographicBackgroundSelector === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicBackgroundSelector')) window.renderInfographicBackgroundSelector = renderInfographicBackgroundSelector; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-background-selector.js:", qnaErr); }
;try {
// The infographic templates offered per section of the الانفوجرافيك dropdown.
//
// v3.09.34: the three statement/report templates live under «عام» ONLY. «المحليات»
// and «الاقتصاد» are deliberately empty until their own templates exist - they used
// to inherit these three, which made the same template appear under three sections.
//
// «عام» order matters: the two original templates keep their places at the top, and
// the three newer ones come last because they carry the extra background options
// (مع / بدون صورة أسفل) and a heavier settings panel.
function getInfographicsTemplatesList(sectionName) {
  const isGeneral = sectionName === 'general' || sectionName === 'عام';
  if (!isGeneral) return [];

  return [
    {
      id: 'infographic-weekly-briefing',
      nameAr: 'الإحاطة الأسبوعية',
      descAr: 'تقرير ملخص الأحداث والقرارات الأسبوعية',
      icon: '📰'
    },
    {
      id: 'infographic-special-interview',
      nameAr: 'حوار خاص',
      descAr: 'حوار صحفي موسع',
      icon: '🎙️'
    },
    {
      id: 'infographic-single-statement',
      nameAr: 'تصريح مسؤول واحد',
      descAr: 'تصريح وصورة مسؤول مع نقاط وبطاقات',
      icon: '👤'
    },
    {
      id: 'infographic-double-statement',
      nameAr: 'تصريح مسؤولين اثنين',
      descAr: 'حوار أو تصريح مسؤولين مع عمودين متوازيين',
      icon: '👥'
    },
    {
      id: 'infographic-lower-image-report',
      nameAr: 'نموذج ١ (محاور مع صورة سفلية)',
      descAr: 'تقرير محاور وتصريح تمهيدي مع مساحة لمعلم',
      icon: '📑'
    }
  ];
}

if (typeof window !== 'undefined') {
  window.getInfographicsTemplatesList = getInfographicsTemplatesList;
  if (!window.QNA) window.QNA = {};
  window.QNA.getInfographicsTemplatesList = getInfographicsTemplatesList;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getInfographicsTemplatesList;
}

;if (typeof getInfographicsTemplatesList === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicsTemplatesList')) window.getInfographicsTemplatesList = getInfographicsTemplatesList; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-infographics-templates-list.js:", qnaErr); }
;try {
// «عام» infographics that have their own English / LTR edition (v3.10.62).
// Given an Arabic «عام» template id, returns its LTR edition id, or null when the
// template is Arabic-only. Deliberately separate from getCompanionEnglishTemplateId
// (الثوابت): a companion is appended to every Arabic export, an LTR edition is NOT —
// it is a standalone template the editor fills in English.
function getGeneralLtrInfographicId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-weekly-briefing': 'infographic-weekly-briefing-en'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getGeneralLtrInfographicId = getGeneralLtrInfographicId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getGeneralLtrInfographicId;
}

;if (typeof getGeneralLtrInfographicId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getGeneralLtrInfographicId')) window.getGeneralLtrInfographicId = getGeneralLtrInfographicId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-general-ltr-infographic-id.js:", qnaErr); }
;try {
// The reverse of getGeneralLtrInfographicId (v3.10.62): given the LTR edition of a
// «عام» infographic, returns the Arabic template id, or null for anything else.
function getGeneralRtlInfographicId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-weekly-briefing-en': 'infographic-weekly-briefing'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getGeneralRtlInfographicId = getGeneralRtlInfographicId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getGeneralRtlInfographicId;
}

;if (typeof getGeneralRtlInfographicId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getGeneralRtlInfographicId')) window.getGeneralRtlInfographicId = getGeneralRtlInfographicId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-general-rtl-infographic-id.js:", qnaErr); }
;try {
// v3.10.62 — the «عام» template list, as seen in the current content language.
// In an LTR content language every «عام» template that has an LTR edition is listed by
// that edition (same place in the list, English name), so a click opens the English
// template directly and the active card is highlighted. Arabic content: the list is
// exactly what getInfographicsTemplatesList returns.
//
// Installed below by replacing window.getInfographicsTemplatesList (and its QNA alias);
// the original stays reachable as window.QNA.getArabicInfographicsTemplatesList.
function getInfographicsTemplatesListForLanguage(sectionName) {
  var Q = window.QNA || {};
  var base = Q.getArabicInfographicsTemplatesList;
  if (typeof base !== 'function') {
    console.warn('[QNA] getInfographicsTemplatesListForLanguage: base list missing');
    return [];
  }
  var list = base(sectionName);
  var lang = typeof Q.getContentLanguage === 'function' ? Q.getContentLanguage() : 'ar';
  var isLtr = typeof Q.isLtrContent === 'function' ? Q.isLtrContent(lang) : lang === 'en';
  if (!isLtr || typeof Q.getGeneralLtrInfographicId !== 'function') return list;
  var englishNames = {
    'infographic-weekly-briefing-en': { nameAr: 'Weekly Briefing (English)', descAr: 'Weekly briefing — English / LTR edition' }
  };
  return list.map(function (tpl) {
    var ltrId = Q.getGeneralLtrInfographicId(tpl.id);
    if (!ltrId) return tpl;
    return Object.assign({}, tpl, { id: ltrId }, englishNames[ltrId] || {});
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  if (typeof window.getInfographicsTemplatesList === 'function'
    && window.getInfographicsTemplatesList !== getInfographicsTemplatesListForLanguage) {
    window.QNA.getArabicInfographicsTemplatesList = window.getInfographicsTemplatesList;
    window.getInfographicsTemplatesList = getInfographicsTemplatesListForLanguage;
    window.QNA.getInfographicsTemplatesList = getInfographicsTemplatesListForLanguage;
  } else if (typeof window.getInfographicsTemplatesList !== 'function') {
    console.warn('[QNA] get-infographics-templates-list-for-language.js loaded before get-infographics-templates-list.js');
  }
}

;if (typeof getInfographicsTemplatesListForLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicsTemplatesListForLanguage')) window.getInfographicsTemplatesListForLanguage = getInfographicsTemplatesListForLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-infographics-templates-list-for-language.js:", qnaErr); }
;try {
function toggleInfographicLowerImageMode(mode) {
  if (typeof window === 'undefined') return;

  const currentBgId = window.infographicValues?.backgroundId || 'clean';
  let targetBgId = currentBgId;

  if (mode === 'without-lower-image') {
    targetBgId = 'clean';
  } else if (mode === 'with-lower-image') {
    if (currentBgId === 'clean') {
      targetBgId = 'old-doha-port';
    }
  }

  if (typeof window.applyInfographicBackground === 'function') {
    window.applyInfographicBackground(targetBgId);
  }

  // Update UI toggle button classes
  const btnWith = document.getElementById('btnModeWithLowerImage');
  const btnWithout = document.getElementById('btnModeWithoutLowerImage');

  if (btnWith && btnWithout) {
    if (targetBgId === 'clean') {
      btnWithout.classList.add('is-active');
      btnWithout.style.background = '#8A1538';
      btnWithout.style.color = '#ffffff';
      btnWith.classList.remove('is-active');
      btnWith.style.background = '#f5f5f7';
      btnWith.style.color = '#333333';
    } else {
      btnWith.classList.add('is-active');
      btnWith.style.background = '#8A1538';
      btnWith.style.color = '#ffffff';
      btnWithout.classList.remove('is-active');
      btnWithout.style.background = '#f5f5f7';
      btnWithout.style.color = '#333333';
    }
  }
}

if (typeof window !== 'undefined') {
  window.toggleInfographicLowerImageMode = toggleInfographicLowerImageMode;
  if (!window.QNA) window.QNA = {};
  window.QNA.toggleInfographicLowerImageMode = toggleInfographicLowerImageMode;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = toggleInfographicLowerImageMode;
}

;if (typeof toggleInfographicLowerImageMode === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'toggleInfographicLowerImageMode')) window.toggleInfographicLowerImageMode = toggleInfographicLowerImageMode; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/toggle-infographic-lower-image-mode.js:", qnaErr); }
;try {
// v3.10.83 — The «عام» template opened by default (choosing «عام» in the Infographics menu and on page
// load). Hasan (2026-10-12): «نموذج ١ (محاور مع صورة سفلية)» with the lower image is the default for now
// (it was «تصريح مسؤول واحد»). Its own meta.json sets the lower image (defaultBackgroundId old-doha-port).
// Change the default here only.
// v3.11.06 — Hasan (2026-10-17): «عام» opens a BLANK infographic — the 3-part builder with no part
// chosen («اختيار» on each area); ready-made templates stay in «القوالب الجاهزة».
function getDefaultGeneralInfographicId() {
  return 'infographic-builder';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultGeneralInfographicId = getDefaultGeneralInfographicId;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getDefaultGeneralInfographicId;

;if (typeof getDefaultGeneralInfographicId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getDefaultGeneralInfographicId')) window.getDefaultGeneralInfographicId = getDefaultGeneralInfographicId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-default-general-infographic-id.js:", qnaErr); }
;try {
// v3.13.01 — The «الثوابت» template opened by default (choosing «الثوابت» in the Infographics menu). Hasan (2026-11-01):
// «أسعار المعادن اليوم» — the NEW template from «القوالب الجديدة بدءًا من ١ نوفمبر» (was «مواقيت الصلاة», an old one).
// v3.13.52 — Hasan (2026-11-04): «افتتاح البورصة» (infographic-qse-index, also from «القوالب الجديدة بدءًا من ١ نوفمبر»).
// Change the default here only (same idea as get-default-general-infographic-id.js). One function per file (Rule A1).
function getDefaultFixedInfographicId() {
  return 'infographic-qse-index';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultFixedInfographicId = getDefaultFixedInfographicId;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getDefaultFixedInfographicId;

;if (typeof getDefaultFixedInfographicId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getDefaultFixedInfographicId')) window.getDefaultFixedInfographicId = getDefaultFixedInfographicId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-default-fixed-infographic-id.js:", qnaErr); }
;try {
// v3.10.83 — Makes «🖼️ مع صورة أسفل» / «📄 بدون صورة أسفل» show the background that is really applied.
// The «عام» submenu draws these buttons BEFORE the background selector sets the template's default
// background, so a template whose default has a lower image («نموذج ١») opened with «بدون صورة أسفل»
// highlighted. Called right after the background selector in select-general-infographic.js.
// Same colours as toggle-infographic-lower-image-mode.js. Does nothing when the buttons are not shown.
function syncLowerImageModeButtons() {
  const withButton = document.getElementById('btnModeWithLowerImage');
  const withoutButton = document.getElementById('btnModeWithoutLowerImage');
  if (!withButton || !withoutButton) return;
  const isClean = (window.infographicValues?.backgroundId || 'clean') === 'clean';
  const paint = (button, active) => {
    button.classList.toggle('is-active', active);
    button.style.background = active ? '#8A1538' : '#f5f5f7';
    button.style.color = active ? '#ffffff' : '#333333';
    button.style.borderColor = active ? '#8A1538' : '#d0d0d8';
    button.style.fontWeight = active ? 'bold' : '';
  };
  paint(withButton, !isClean);
  paint(withoutButton, isClean);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncLowerImageModeButtons = syncLowerImageModeButtons;
}
if (typeof module !== 'undefined' && module.exports) module.exports = syncLowerImageModeButtons;

;if (typeof syncLowerImageModeButtons === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'syncLowerImageModeButtons')) window.syncLowerImageModeButtons = syncLowerImageModeButtons; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/sync-lower-image-mode-buttons.js:", qnaErr); }
;try {
function renderInfographicsTemplatesSubmenu(container, activeId, onSelect) {
  if (!container) return;

  const existingSubmenu = document.getElementById('infographicsTemplatesSubmenuBox');
  if (existingSubmenu) existingSubmenu.remove();

  const sectionSelect = document.getElementById('infographicSectionSelect');
  const currentSection = sectionSelect?.value || 'general';

  const getter = window.getInfographicsTemplatesList || (window.QNA && window.QNA.getInfographicsTemplatesList);
  let templates = getter ? getter(currentSection) : [
    { id: 'infographic-single-statement', nameAr: 'تصريح مسؤول واحد', icon: '👤' },
    { id: 'infographic-double-statement', nameAr: 'تصريح مسؤولين اثنين', icon: '👥' },
    { id: 'infographic-lower-image-report', nameAr: 'نموذج ١ (محاور مع صورة سفلية)', icon: '📑' }
  ];

  // Guard: this submenu is only ever rendered for «عام» templates (sport and الثوابت
  // have their own menus), but the section <select> can still be showing a stale value
  // at this point - the active template writes it back a few lines later in
  // select-general-infographic.js. Falling back to the «عام» list keeps the menu from
  // coming up blank in that window.
  if (templates.length === 0 && activeId && getter) {
    const general = getter('general');
    if (general.some(tpl => tpl.id === activeId)) templates = general;
  }

  const submenuBox = document.createElement('div');
  submenuBox.id = 'infographicsTemplatesSubmenuBox';
  submenuBox.className = 'infographics-templates-submenu-box';
  submenuBox.style.cssText = 'margin-bottom:18px;padding:14px;border:1.5px solid #8A1538;border-radius:12px;background:#ffffff;box-shadow:0 2px 10px rgba(138,21,56,0.06)';

  // Section Header
  const header = document.createElement('div');
  header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid rgba(138,21,56,0.15);padding-bottom:8px';

  const title = document.createElement('div');
  title.style.cssText = 'font-weight:bold;color:#8A1538;font-size:14px;display:flex;align-items:center;gap:6px';
  title.textContent = '📋 قائمة قوالب الإنفوجرافيك';

  const sectionBadge = document.createElement('span');
  sectionBadge.style.cssText = 'font-size:11px;background:#f5e8ed;color:#8A1538;padding:3px 8px;border-radius:6px;font-weight:bold';
  const secName = sectionSelect?.options[sectionSelect.selectedIndex]?.text || currentSection;
  sectionBadge.textContent = secName;

  header.append(title, sectionBadge);
  submenuBox.appendChild(header);

  // Template List (Submenu Cards)
  const listWrap = document.createElement('div');
  listWrap.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin-bottom:14px';

  // A section with no templates of its own (المحليات / الاقتصاد as of v3.09.34) says so
  // rather than showing an empty bordered card that reads like a loading failure.
  if (templates.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'infographics-submenu-empty';
    empty.style.cssText = 'padding:14px 10px;text-align:center;color:#888888;font-size:12.5px';
    empty.textContent = 'لا توجد قوالب في هذا القسم بعد.';
    listWrap.appendChild(empty);
  }

  templates.forEach(tpl => {
    const isCurrent = tpl.id === activeId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'infographic-template-submenu-btn' + (isCurrent ? ' is-active' : '');
    btn.style.cssText = isCurrent
      ? 'display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 12px;border-radius:8px;border:1.5px solid #8A1538;background:#8A1538;color:#ffffff;font:inherit;font-weight:bold;cursor:pointer;text-align:right;transition:all 0.2s ease'
      : 'display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 12px;border-radius:8px;border:1px solid #e2e2e8;background:#fcfcfd;color:#333333;font:inherit;cursor:pointer;text-align:right;transition:all 0.2s ease';

    const leftPart = document.createElement('div');
    leftPart.style.cssText = 'display:flex;align-items:center;gap:8px';

    const iconSpan = document.createElement('span');
    iconSpan.style.fontSize = '17px';
    iconSpan.textContent = tpl.icon || '📄';

    const textSpan = document.createElement('span');
    textSpan.style.fontSize = '13.5px';
    textSpan.textContent = tpl.nameAr;

    leftPart.append(iconSpan, textSpan);

    const statusBadge = document.createElement('span');
    statusBadge.style.fontSize = '11px';
    if (isCurrent) {
      statusBadge.textContent = '✓ مفعل';
      statusBadge.style.cssText = 'background:rgba(255,255,255,0.25);padding:2px 7px;border-radius:4px';
    } else {
      statusBadge.textContent = 'اختيار';
      statusBadge.style.cssText = 'color:#888888;font-size:11px';
    }

    btn.append(leftPart, statusBadge);

    btn.addEventListener('click', () => {
      if (typeof onSelect === 'function') {
        onSelect(tpl.id);
      }
    });

    listWrap.appendChild(btn);
  });

  submenuBox.appendChild(listWrap);

  const isBgEligible = window.isBackgroundEligibleTemplate
    ? window.isBackgroundEligibleTemplate(activeId)
    : (activeId === 'infographic-single-statement' || activeId === 'infographic-double-statement' || activeId === 'infographic-lower-image-report');

  if (isBgEligible) {
    // Lower Image Mode Options («مع صورة أسفل» / «بدون صورة أسفل»)
    const modeContainer = document.createElement('div');
    modeContainer.style.cssText = 'border-top:1px dashed #d5d5de;padding-top:12px;margin-top:6px';

    const modeLabel = document.createElement('div');
    modeLabel.style.cssText = 'font-weight:bold;font-size:12.5px;color:#555555;margin-bottom:8px';
    modeLabel.textContent = 'نمط التوزيع صورة الخلفية:'; // v3.10.82 (Hasan): the background image is not always at the bottom

    const modeButtonsRow = document.createElement('div');
    modeButtonsRow.style.cssText = 'display:flex;gap:8px';

    const currentBgId = window.infographicValues?.backgroundId || 'clean';
    const isClean = currentBgId === 'clean';

    // Button 1: With Lower Image
    const btnWithLower = document.createElement('button');
    btnWithLower.type = 'button';
    btnWithLower.id = 'btnModeWithLowerImage';
    btnWithLower.className = !isClean ? 'btn-mode is-active' : 'btn-mode';
    btnWithLower.style.cssText = !isClean
      ? 'flex:1;padding:8px;border-radius:6px;border:1px solid #8A1538;background:#8A1538;color:#ffffff;font:inherit;font-size:12px;font-weight:bold;cursor:pointer'
      : 'flex:1;padding:8px;border-radius:6px;border:1px solid #d0d0d8;background:#f5f5f7;color:#333333;font:inherit;font-size:12px;cursor:pointer';
    btnWithLower.textContent = '🖼️ مع صورة أسفل';
    btnWithLower.addEventListener('click', () => {
      if (typeof window.toggleInfographicLowerImageMode === 'function') {
        window.toggleInfographicLowerImageMode('with-lower-image');
      }
    });

    // Button 2: Without Lower Image
    const btnWithoutLower = document.createElement('button');
    btnWithoutLower.type = 'button';
    btnWithoutLower.id = 'btnModeWithoutLowerImage';
    btnWithoutLower.className = isClean ? 'btn-mode is-active' : 'btn-mode';
    btnWithoutLower.style.cssText = isClean
      ? 'flex:1;padding:8px;border-radius:6px;border:1px solid #8A1538;background:#8A1538;color:#ffffff;font:inherit;font-size:12px;font-weight:bold;cursor:pointer'
      : 'flex:1;padding:8px;border-radius:6px;border:1px solid #d0d0d8;background:#f5f5f7;color:#333333;font:inherit;font-size:12px;cursor:pointer';
    btnWithoutLower.textContent = '📄 بدون صورة أسفل';
    btnWithoutLower.addEventListener('click', () => {
      if (typeof window.toggleInfographicLowerImageMode === 'function') {
        window.toggleInfographicLowerImageMode('without-lower-image');
      }
    });

    modeButtonsRow.append(btnWithLower, btnWithoutLower);
    modeContainer.append(modeLabel, modeButtonsRow);
    submenuBox.appendChild(modeContainer);
  }

  container.prepend(submenuBox);
}

if (typeof window !== 'undefined') {
  window.renderInfographicsTemplatesSubmenu = renderInfographicsTemplatesSubmenu;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderInfographicsTemplatesSubmenu = renderInfographicsTemplatesSubmenu;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderInfographicsTemplatesSubmenu;
}

;if (typeof renderInfographicsTemplatesSubmenu === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicsTemplatesSubmenu')) window.renderInfographicsTemplatesSubmenu = renderInfographicsTemplatesSubmenu; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographics-templates-submenu.js:", qnaErr); }
;try {
// The three selectable areas of the 3-part infographic builder (v3.10.69), top to bottom.
// The footer is always on every infographic by default and is not a user setting, so it is not listed.
// Names live only here: renaming an area is a one-line change in this file.
function getInfographicBuilderParts() {
  return [
    { id: 'head', nameAr: 'الجزء العلوي', icon: '🔝',
      hintAr: 'شعار «قنا» دائماً (والشعار الثاني اختياري من «🏛️ الشعارات / الوزارات / أخرى»)، والعناوين' },
    { id: 'body', nameAr: 'الجزء الأوسط', icon: '🔲',
      hintAr: 'الصور الشخصية والتصريحات، أو الأرقام والعناوين الصغيرة — حسب المجموعة المختارة' },
    { id: 'base', nameAr: 'الجزء السفلي', icon: '🖼️',
      hintAr: 'عناوين صغيرة، أو صورة، أو «صورة الخلفية كاملة» (من رفع الخلفية أو توليدها)' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderParts = getInfographicBuilderParts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderParts;

;if (typeof getInfographicBuilderParts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicBuilderParts')) window.getInfographicBuilderParts = getInfographicBuilderParts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/get-infographic-builder-parts.js:", qnaErr); }
;try {
// Session state of the 3-part infographic builder: the layout chosen for each area and whether
// the «القوالب الجاهزة» submenu is open. One object on the QNA namespace, created on first use.
function getInfographicBuilderState() {
  if (typeof window === 'undefined') return null;
  window.QNA = window.QNA || {};
  if (!window.QNA.infographicBuilderState) {
    window.QNA.infographicBuilderState = {
      choices: { head: null, body: null, base: null },
      readyMadeOpen: false
    };
  }
  return window.QNA.infographicBuilderState;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderState = getInfographicBuilderState;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderState;

;if (typeof getInfographicBuilderState === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicBuilderState')) window.getInfographicBuilderState = getInfographicBuilderState; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/get-infographic-builder-state.js:", qnaErr); }
;try {
// Loads the list of layouts available for one builder area from
// /public/infographic-parts/<area>/index.json. Each entry: { id, nameAr, thumb }.
// Missing or unreadable list → empty array plus a console warning (never a guessed layout).
async function fetchInfographicBuilderLayouts(partId) {
  if (!/^(head|body|base)$/.test(String(partId || ''))) {
    console.warn('[QNA] infographic builder: unknown area', partId);
    return [];
  }
  try {
    const res = await fetch(`/sos-qna-editor/public/infographic-parts/${partId}/index.json?v=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) {
      console.warn('[QNA] infographic builder: layout list not found for', partId, res.status);
      return [];
    }
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data && data.layouts) ? data.layouts : []);
    return list.filter((item) => item && typeof item.id === 'string' && item.id);
  } catch (error) {
    console.warn('[QNA] infographic builder: could not read layouts for', partId, error);
    return [];
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchInfographicBuilderLayouts = fetchInfographicBuilderLayouts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchInfographicBuilderLayouts;

;if (typeof fetchInfographicBuilderLayouts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fetchInfographicBuilderLayouts')) window.fetchInfographicBuilderLayouts = fetchInfographicBuilderLayouts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/fetch-infographic-builder-layouts.js:", qnaErr); }
;try {
// Only regular builder photo frames; actual portraits keep their existing circle/cutout controls.
function renderBuilderPhotoControls(parts) {
  if (window.state?.template !== 'infographic-builder') return;
  const QNA = window.QNA || {};
  if (typeof QNA.renderBuilderPortraitOffsetX !== 'function') { console.warn('[QNA] regular image X control helper missing'); return; }
  for (const part of parts || []) for (const im of part?.images || []) {
    if (im.kind !== 'photo') continue;
    const input = document.getElementById('info_image_' + im.key);
    const box = input?.closest('.dropzone')?.parentElement;
    if (!box) { console.warn('[QNA] regular image controls missing', im.key); continue; }
    box.classList.add('qna-builder-regular-image');
    // Reuse the same X offset slider/value pipeline as the circle, without portrait-style options.
    QNA.renderBuilderPortraitOffsetX?.(im.key);
  }
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.renderBuilderPhotoControls = renderBuilderPhotoControls; }

;if (typeof renderBuilderPhotoControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderPhotoControls')) window.renderBuilderPhotoControls = renderBuilderPhotoControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/render-builder-photo-controls.js:", qnaErr); }
;try {
// Below the three part selectors. Objects remain optional and can be added repeatedly.
function renderBuilderAddObjects(card) {
  if (!card) { console.warn('[QNA] add objects card missing'); return; }
  const panel = document.createElement('section');
  panel.className = 'infographic-builder-added-objects';
  panel.dir = 'rtl';
  const title = document.createElement('strong');title.textContent = 'إضافة عنصر';
  const button = document.createElement('button');button.type='button';button.textContent='＋ إضافة عنصر';
  button.addEventListener('click', () => window.QNA.openBuilderObjectChooser());
  const hint = document.createElement('small');hint.textContent='نص مع شكل أو خلفية، أو إطار صورة. يوضع في أول مساحة فارغة من الأعلى وتُعدّل خياراته كأي عنصر.';
  panel.append(title,button,hint);
  card.append(panel);
}
if (typeof window !== 'undefined') { window.QNA ||= {};window.QNA.renderBuilderAddObjects = renderBuilderAddObjects; }

;if (typeof renderBuilderAddObjects === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderAddObjects')) window.renderBuilderAddObjects = renderBuilderAddObjects; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/render-builder-add-objects.js:", qnaErr); }
;try {
// Chooser categories; grouped text decorations remain with their text, standalone ornaments are shapes.
window.QNA ||= {};
window.QNA.builderObjectCategories = [
  ['text', 'صناديق نصوص'],
  ['digits', 'نص مع أرقام'], // v3.11.63 (get-builder-object-category.js)
  ['image', 'إطارات صور'],
  ['shape', 'أشكال وفواصل']
];

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/builder-object-categories.js:", qnaErr); }
;try {
// v3.11.63 — Hasan (2026-10-20): the text designs built around a number (000, 0000 …) get their own chooser section
// «نص مع أرقام». A text design is «digits» when one of its texts is only digits (Latin or Arabic-Indic, with
// separators / % / sign), so new designs of that kind sort themselves. Every other design keeps its own type.
function getBuilderObjectCategory(spec) {
  if (!spec) { console.warn('[QNA] object category: design missing'); return ''; }
  const digits = /^[0-9٠-٩][0-9٠-٩.,٫٬%+\-\s]*$/;
  if (spec.type === 'text' && (spec.texts || []).some((t) => digits.test(String(t.default || '').trim()))) return 'digits';
  return spec.type || '';
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.getBuilderObjectCategory = getBuilderObjectCategory; }
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderObjectCategory;

;if (typeof getBuilderObjectCategory === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBuilderObjectCategory')) window.getBuilderObjectCategory = getBuilderObjectCategory; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/get-builder-object-category.js:", qnaErr); }
;try {
// v3.11.63 — Hasan (2026-10-20): the shapes are drawn by the editor, not shown as pictures — also their preview in
// the «إضافة عنصر» window. Returns a box (fitted into maxW × maxH) drawn with the same vector code as the canvas
// (templates/infographic-builder/create-builder-vector-shape.js), or null when the design has no vector data.
function createBuilderObjectVectorThumb(spec, maxW, maxH) {
  const v = spec && spec.shapes && spec.shapes[0] && spec.shapes[0].vector;
  if (!v || !(v.w > 0) || !(v.h > 0)) return null;
  const k = Math.min(maxW / v.w, maxH / v.h, 2);
  const w = v.w * k, h = v.h * k;
  const box = document.createElement('div');
  box.className = 'infographic-object-chooser__vector';
  box.dataset.vector = '1';
  box.style.cssText = `position:relative;flex:none;width:${w}px;height:${h}px;margin:auto 0;`;
  import('/sos-qna-editor/templates/infographic-builder/create-builder-vector-shape.js?v=31163')
    .then(({ createBuilderVectorShape }) => {
      let drawn = createBuilderVectorShape({ box: [0, 0, w, h], vector: v });
      drawn.style.position = 'absolute';
      box.append(drawn);
      // some designs draw beyond their box (e.g. hatched bars): fit the preview to what is really drawn
      let [x0, y0, x1, y1] = [0, 0, v.w, v.h];
      for (const piece of v.pieces || []) {
        const b = piece.box || [0, 0, 0, 0];
        x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[0] + b[2]); y1 = Math.max(y1, b[1] + b[3]);
      }
      // path coordinates are absolute design px (the tile may be hidden, so nothing can be measured on screen)
      for (const piece of v.pieces || []) {
        if (piece.kind !== 'path' || !piece.d) continue;
        const n = (piece.d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
        const half = piece.stroke ? piece.stroke.width / 2 : 0;
        for (let i = 0; i + 1 < n.length; i += 2) {
          x0 = Math.min(x0, n[i] - half); x1 = Math.max(x1, n[i] + half);
          y0 = Math.min(y0, n[i + 1] - half); y1 = Math.max(y1, n[i + 1] + half);
        }
      }
      if (x0 >= 0 && y0 >= 0 && x1 <= v.w && y1 <= v.h) return;
      const k2 = Math.min(maxW / (x1 - x0), maxH / (y1 - y0), 2);
      box.style.width = (x1 - x0) * k2 + 'px';
      box.style.height = (y1 - y0) * k2 + 'px';
      drawn.remove();
      drawn = createBuilderVectorShape({ box: [-x0 * k2, -y0 * k2, v.w * k2, v.h * k2], vector: v });
      drawn.style.position = 'absolute';
      box.append(drawn);
    })
    .catch((error) => console.warn('[QNA] object preview drawing failed', spec.id, error));
  return box;
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.createBuilderObjectVectorThumb = createBuilderObjectVectorThumb; }
if (typeof module !== 'undefined' && module.exports) module.exports = createBuilderObjectVectorThumb;

;if (typeof createBuilderObjectVectorThumb === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createBuilderObjectVectorThumb')) window.createBuilderObjectVectorThumb = createBuilderObjectVectorThumb; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/create-builder-object-vector-thumb.js:", qnaErr); }
;try {
function renderBuilderObjectChooserHeader(dialog, heading, close, filter, grid) {
  if(!dialog||!heading||!close||!filter||!grid){console.warn('[QNA] object chooser header elements missing');return;}
  const header=document.createElement('header');header.className='infographic-object-chooser__header';
  const toolbar=document.createElement('div');toolbar.className='infographic-object-chooser__toolbar';
  toolbar.append(filter,close);header.append(heading,toolbar);dialog.append(header,grid);
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.renderBuilderObjectChooserHeader=renderBuilderObjectChooserHeader;}

;if (typeof renderBuilderObjectChooserHeader === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderObjectChooserHeader')) window.renderBuilderObjectChooserHeader = renderBuilderObjectChooserHeader; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/render-builder-object-chooser-header.js:", qnaErr); }
;try {
function getBuilderObjectThumbnail(spec) {
  if(!spec){console.warn('[QNA] object thumbnail design missing');return '';}
  return spec.type==='shape' && spec.shapes?.[0]?.image ? spec.shapes[0].image : spec.thumb;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.getBuilderObjectThumbnail=getBuilderObjectThumbnail;}

;if (typeof getBuilderObjectThumbnail === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBuilderObjectThumbnail')) window.getBuilderObjectThumbnail = getBuilderObjectThumbnail; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/get-builder-object-thumbnail.js:", qnaErr); }
;try {
async function openBuilderObjectChooser() {
  const QNA = window.QNA || {};
  document.getElementById('infographicObjectChooser')?.remove();
  const dialog = document.createElement('dialog');dialog.id='infographicObjectChooser';dialog.className='infographic-object-chooser';dialog.dir='rtl';
  const heading=document.createElement('h3');heading.textContent='إضافة عنصر';
  const close=document.createElement('button');close.type='button';close.textContent='إغلاق';close.addEventListener('click',()=>dialog.close());
  const filter=document.createElement('select');filter.setAttribute('aria-label','نوع العنصر');
  for (const [value,label] of QNA.builderObjectCategories) { const o=document.createElement('option');o.value=value;o.textContent=label;filter.append(o); }
  const grid=document.createElement('div');grid.className='infographic-object-chooser__grid';
  QNA.renderBuilderObjectChooserHeader(dialog,heading,close,filter,grid);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
  try {
    const response=await fetch('/sos-qna-editor/public/infographic-objects/index.json');if(!response.ok)throw new Error('Object library unavailable');
    const library=await response.json();
    for(const spec of library.objects) {
      const btn=document.createElement('button');btn.type='button';btn.dataset.objectId=spec.id;btn.dataset.type=QNA.getBuilderObjectCategory?.(spec)||spec.type;/* v3.11.63: «نص مع أرقام» */btn.title=spec.nameAr;btn.hidden=btn.dataset.type!==filter.value;
      const img=(spec.type==='shape'&&QNA.createBuilderObjectVectorThumb?.(spec,110,48))||Object.assign(document.createElement('img'),{src:QNA.getBuilderObjectThumbnail(spec),alt:'',loading:'lazy'});/* v3.11.63: shapes drawn, not pictures */
      const name=document.createElement('span');name.textContent=spec.nameAr;btn.append(img,name);
      btn.addEventListener('click',async()=>{if(dialog.dataset.busy)return;dialog.dataset.busy='1';btn.disabled=true;try{const added=await QNA.addBuilderLibraryObject(spec.id);if(added)dialog.close();}catch(error){console.warn('[QNA] add object failed',error);window.alert('تعذرت إضافة العنصر. حاول مرة أخرى.');}finally{delete dialog.dataset.busy;btn.disabled=false;}});
      grid.append(btn);
    }
    filter.addEventListener('change',()=>{for(const btn of grid.children)btn.hidden=btn.dataset.type!==filter.value;});
    filter.focus();
  } catch(error) { console.warn('[QNA] object library failed',error);grid.textContent='تعذر تحميل العناصر. أغلق النافذة وحاول مرة أخرى.'; }
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.openBuilderObjectChooser=openBuilderObjectChooser;}

;if (typeof openBuilderObjectChooser === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'openBuilderObjectChooser')) window.openBuilderObjectChooser = openBuilderObjectChooser; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/open-builder-object-chooser.js:", qnaErr); }
;try {
// Pure packing: search the highest usable row first, then centre/right/left on that row.
function findBuilderObjectSpace(spec, occupied = []) {
  if (!spec || !(spec.width > 0) || !(spec.height > 0)) return null;
  const scale = Math.min(1, 880 / spec.width, 340 / spec.height);
  const width = spec.width * scale, height = spec.height * scale;
  const left = 40, right = 1040, top = 150, bottom = 1260, gap = 12;
  const xs = [...new Set([(1080 - width) / 2, right - width, left, ...occupied.flatMap((b) => [b.x - width - gap, b.x + b.width + gap])])].filter((x) => x >= left && x + width <= right);
  const ys = [...new Set([top, ...occupied.map((b) => b.y + b.height + gap)])].filter((y) => y >= top && y + height <= bottom).sort((a,b) => a-b);
  for (const y of ys) for (const x of xs) {
    if (!occupied.some((b) => x < b.x + b.width + gap && x + width + gap > b.x && y < b.y + b.height + gap && y + height + gap > b.y)) return {x, y, scale};
  }
  return null;
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.findBuilderObjectSpace = findBuilderObjectSpace; }
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderObjectSpace;

;if (typeof findBuilderObjectSpace === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findBuilderObjectSpace')) window.findBuilderObjectSpace = findBuilderObjectSpace; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/find-builder-object-space.js:", qnaErr); }
;try {
// Read the rendered positions, including existing drag/resize/hide changes, in canvas pixels.
function readBuilderObjectOccupiedBoxes() {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc?.();
  const canvas = doc?.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] object placement canvas missing'); return null; }
  const r = canvas.getBoundingClientRect();
  if (!r.width) { console.warn('[QNA] object placement canvas has no width'); return null; }
  const scale = r.width / 1080;
  const boxes = (QNA.listBuilderCanvasTargets?.(doc) || []).map((target) => {
    const b = target.el.getBoundingClientRect();
    return {x:(b.left-r.left)/scale,y:(b.top-r.top)/scale,width:b.width/scale,height:b.height/scale};
  });
  // Portrait and caption are independently adjustable, but keep their intervening space clear.
  let entries = [];
  try { entries = JSON.parse(window.infographicValues?.builderObjects || '[]'); } catch (error) { console.warn('[QNA] placement saved objects invalid', error); }
  for (const entry of Array.isArray(entries) ? entries : []) {
    const elements = [...doc.querySelectorAll('[data-key], [data-field-unit]')].filter((el) => (el.dataset.key || el.dataset.fieldUnit || '').startsWith(entry.key + '_') && el.getClientRects().length && !el.classList.contains('is-hidden'));
    if (!elements.length) continue;
    const rects=elements.map((el)=>el.getBoundingClientRect());
    const x=Math.min(...rects.map((b)=>b.left)), y=Math.min(...rects.map((b)=>b.top));
    boxes.push({x:(x-r.left)/scale,y:(y-r.top)/scale,width:(Math.max(...rects.map((b)=>b.right))-x)/scale,height:(Math.max(...rects.map((b)=>b.bottom))-y)/scale});
  }
  return boxes.filter((b) => b.width > 0 && b.height > 0);
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.readBuilderObjectOccupiedBoxes = readBuilderObjectOccupiedBoxes; }

;if (typeof readBuilderObjectOccupiedBoxes === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'readBuilderObjectOccupiedBoxes')) window.readBuilderObjectOccupiedBoxes = readBuilderObjectOccupiedBoxes; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/read-builder-object-occupied-boxes.js:", qnaErr); }
;try {
async function prepareBuilderLibraryObject(area, id) {
  if (id === undefined) { id = area; area = 'free'; }
  if (!['free','head','body','base'].includes(area) || !/^p[1-9]\d*-u[a-f0-9]+$/.test(id || '')) { console.warn('[QNA] invalid library object'); return null; } // v3.11.63 bug fix: any source page (was pages 1–3 only)
  if (area !== 'free') return {area,id}; // Existing saved callers remain compatible.
  const QNA=window.QNA || {};
  const frame=document.getElementById('previewFrame');
  await Promise.resolve(frame?.contentWindow?.__builderRendering);
  if (window.state?.template !== 'infographic-builder') { console.warn('[QNA] add object requires the general builder'); return null; }
  const response=await fetch('/sos-qna-editor/public/infographic-objects/index.json');
  if (!response.ok) throw new Error('Object library unavailable');
  const library=await response.json();
  const spec=library.objects.find((o)=>o.id===id);
  if (!spec) { console.warn('[QNA] object design missing',id); return null; }
  const occupied=QNA.readBuilderObjectOccupiedBoxes();
  if (!occupied) return null;
  const placement=QNA.findBuilderObjectSpace(spec,occupied);
  if (!placement) { window.alert('لا توجد مساحة فارغة تكفي لهذا العنصر. حرّك العناصر أو صغّرها ثم أعد المحاولة.'); return null; }
  return {area,id,placement};
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.prepareBuilderLibraryObject = prepareBuilderLibraryObject; }

;if (typeof prepareBuilderLibraryObject === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'prepareBuilderLibraryObject')) window.prepareBuilderLibraryObject = prepareBuilderLibraryObject; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/prepare-builder-library-object.js:", qnaErr); }
;try {
async function addBuilderLibraryObject(area, id) {
  const QNA=window.QNA || {};
  const prepared=await QNA.prepareBuilderLibraryObject(area,id);
  if(!prepared)return '';
  ({area,id}=prepared);
  const values=window.infographicValues ||= {};
  let list;
  try{list=JSON.parse(values.builderObjects || '[]');}catch(error){console.warn('[QNA] invalid saved objects',error);return;}
  if(!Array.isArray(list)){console.warn('[QNA] saved objects are not a list');return;}
  const key='added_'+crypto.randomUUID().replaceAll('-','_');
  const before = values.builderObjects || '';
  list.push({...prepared,key});
  values.builderObjects=JSON.stringify(list);
  QNA.builderCanvasHistory ||= {undo:[],redo:[]};
  QNA.builderCanvasHistory.undo.push({key:key+'_text0',addedObjects:{before,after:values.builderObjects}});
  QNA.builderCanvasHistory.redo=[];
  // Same defaults as a newly chosen builder portrait; captions keep independent text options.
  values[key+'_photoStyle']='circle';
  await QNA.renderInfographicBuilderPanels();
  const fw=document.getElementById('previewFrame')?.contentWindow;await Promise.resolve(fw?.__builderRendering);
  const doc=QNA.getBuilderCanvasDoc?.();
  const target=doc && QNA.listBuilderCanvasTargets?.(doc).find((t)=>t.key.startsWith(key+'_'));
  if(target)QNA.selectBuilderCanvasKey?.(target.key);
  return key;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.addBuilderLibraryObject=addBuilderLibraryObject;}

;if (typeof addBuilderLibraryObject === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'addBuilderLibraryObject')) window.addBuilderLibraryObject = addBuilderLibraryObject; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/add-builder-library-object.js:", qnaErr); }
;try {
function stepAddedBuilderObjectsHistory(entry, direction) {
  if (!entry?.addedObjects) { console.warn('[QNA] added-object history missing'); return; }
  const v=window.infographicValues ||= {};
  v.builderObjects=entry.addedObjects[direction==='redo'?'after':'before'];
  const pending=window.QNA.renderInfographicBuilderPanels?.();
  Promise.resolve(pending).then(()=>window.QNA.refreshBuilderCanvasSelection?.()).catch((error)=>console.warn('[QNA] object history redraw failed',error));
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.stepAddedBuilderObjectsHistory=stepAddedBuilderObjectsHistory;}

;if (typeof stepAddedBuilderObjectsHistory === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'stepAddedBuilderObjectsHistory')) window.stepAddedBuilderObjectsHistory = stepAddedBuilderObjectsHistory; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder-objects/step-added-builder-objects-history.js:", qnaErr); }
;try {
function isGeneralInfographicGuidesTemplate() {
  const id=window.state?.template;
  if(id==='infographic-builder')return true;
  const getter=window.getInfographicsTemplatesList || window.QNA?.getInfographicsTemplatesList;
  return !!(id?.startsWith('infographic-') && typeof getter==='function' && getter('general').some((t)=>t.id===id));
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.isGeneralInfographicGuidesTemplate=isGeneralInfographicGuidesTemplate;}

;if (typeof isGeneralInfographicGuidesTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isGeneralInfographicGuidesTemplate')) window.isGeneralInfographicGuidesTemplate = isGeneralInfographicGuidesTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/alignment-guides/is-general-infographic-guides-template.js:", qnaErr); }
;try {
// Editor-only overlay OUTSIDE the canvas. No guideline state enters infographic values or export markup.
function applyGeneralInfographicGuides() {
  const QNA=window.QNA || {};
  const doc=document.getElementById('previewFrame')?.contentDocument;
  if(!doc)return;
  let overlay=doc.getElementById('qnaAlignmentOverlay');
  const settings=QNA.infographicGuideSettings || {};
  if(!QNA.isGeneralInfographicGuidesTemplate?.() || (!settings.grid&&!settings.guides)){overlay?.remove();return;}
  const canvas=doc.querySelector('#canvas,#infographicCanvas,.canvas');
  if(!canvas){console.warn('[QNA] alignment canvas missing');return;}
  const r=canvas.getBoundingClientRect();
  if(!r.width||!r.height)return;
  if(!overlay){overlay=doc.createElement('div');overlay.id='qnaAlignmentOverlay';overlay.setAttribute('aria-hidden','true');overlay.dataset.editorOnly='1';doc.body.append(overlay);}
  const scale=r.width/(canvas.offsetWidth||1080);
  const step=([25,50,100].includes(Number(settings.step))?Number(settings.step):50)*scale;
  overlay.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;pointer-events:none;z-index:2147483000;overflow:hidden;box-sizing:border-box;`;
  if(settings.grid){overlay.style.backgroundImage='linear-gradient(to right,rgba(138,21,56,.23) 1px,transparent 1px),linear-gradient(to bottom,rgba(138,21,56,.23) 1px,transparent 1px)';overlay.style.backgroundSize=`${step}px ${step}px`;}
  overlay.replaceChildren();
  if(settings.guides)for(const axis of ['x','y'])for(const percent of [100/3,50,200/3]){const line=doc.createElement('div');line.style.cssText=axis==='x'?`position:absolute;left:${percent}%;top:0;height:100%;border-left:1px dashed #8A1538;`:`position:absolute;top:${percent}%;left:0;width:100%;border-top:1px dashed #8A1538;`;overlay.append(line);}
  if(!canvas.__qnaGuideResize){canvas.__qnaGuideResize=new doc.defaultView.ResizeObserver(()=>QNA.applyGeneralInfographicGuides());canvas.__qnaGuideResize.observe(canvas);doc.addEventListener('scroll',()=>QNA.applyGeneralInfographicGuides(),{passive:true});}
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.applyGeneralInfographicGuides=applyGeneralInfographicGuides;}

;if (typeof applyGeneralInfographicGuides === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyGeneralInfographicGuides')) window.applyGeneralInfographicGuides = applyGeneralInfographicGuides; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/alignment-guides/apply-general-infographic-guides.js:", qnaErr); }
;try { (function () {
'use strict';
{
function compactGeneralInfographicGuideControls(box) {
  if (!box) { console.warn('[QNA] guides dropdown box missing'); return; }
  if (box.querySelector('.qna-info-guides-dropdown')) return;
  const QNA=window.QNA ||= {};
  const details=document.createElement('details');details.className='qna-info-guides-dropdown';details.open=!!QNA.infographicGuideMenuOpen;
  const summary=document.createElement('summary');summary.textContent='خطوط الإرشاد والشبكة';
  const content=document.createElement('div');content.className='qna-info-guides-content';
  box.querySelector(':scope > strong')?.remove();
  content.append(...box.childNodes);details.append(summary,content);box.append(details);
  details.addEventListener('toggle',()=>{QNA.infographicGuideMenuOpen=details.open;});
}
window.QNA ||= {};window.QNA.compactGeneralInfographicGuideControls=compactGeneralInfographicGuideControls;
}

;if (typeof compactGeneralInfographicGuideControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'compactGeneralInfographicGuideControls')) window.compactGeneralInfographicGuideControls = compactGeneralInfographicGuideControls; })(); } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/alignment-guides/compact-general-infographic-guide-controls.js:", qnaErr); }
;try {
function renderGeneralInfographicGuideControls(container) {
  if(!container){console.warn('[QNA] guidelines panel container missing');return;}
  const QNA=window.QNA ||= {};
  QNA.infographicGuideSettings ||= {guides:false,grid:false,step:50};
  let box=document.getElementById('qnaInfographicGuideControls');
  if(!box){
    box=document.createElement('section');box.id='qnaInfographicGuideControls';box.dir='rtl';box.className='qna-infographic-guides';
    const title=document.createElement('strong');title.textContent='خطوط الإرشاد والشبكة';box.append(title);
    for(const [key,text]of [['guides','خطوط الإرشاد'],['grid','الشبكة']]){const label=document.createElement('label');const input=document.createElement('input');input.type='checkbox';input.id='qnaInfoGuide_'+key;input.checked=!!QNA.infographicGuideSettings[key];input.addEventListener('change',()=>{QNA.infographicGuideSettings[key]=input.checked;QNA.applyGeneralInfographicGuides();});label.append(input,document.createTextNode(text));box.append(label);}
    const label=document.createElement('label');label.textContent='حجم الشبكة';const select=document.createElement('select');select.id='qnaInfoGuideStep';select.setAttribute('aria-label','حجم الشبكة');
    for(const size of [25,50,100]){const option=document.createElement('option');option.value=String(size);option.textContent=size+' px';select.append(option);}select.value=String(QNA.infographicGuideSettings.step);
    select.addEventListener('change',()=>{QNA.infographicGuideSettings.step=Number(select.value);QNA.applyGeneralInfographicGuides();});label.append(select);box.append(label);
    const note=document.createElement('small');note.textContent='للمعاينة فقط — لا تظهر في التصدير';box.append(note);
  }
  QNA.compactGeneralInfographicGuideControls?.(box);
  container.prepend(box);
  const frame=document.getElementById('previewFrame');
  if(frame&&!frame.__qnaGuidesLoad){frame.__qnaGuidesLoad=true;frame.addEventListener('load',()=>{QNA.positionReadyMadeAboveDate?.();if(!QNA.isGeneralInfographicGuidesTemplate()){document.getElementById('qnaInfographicGuideControls')?.remove();}QNA.applyGeneralInfographicGuides();});}
  QNA.applyGeneralInfographicGuides();
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.renderGeneralInfographicGuideControls=renderGeneralInfographicGuideControls;}

;if (typeof renderGeneralInfographicGuideControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderGeneralInfographicGuideControls')) window.renderGeneralInfographicGuideControls = renderGeneralInfographicGuideControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/alignment-guides/render-general-infographic-guide-controls.js:", qnaErr); }
;try {
// «بناء الإنفوجرافيك» card on the right panel: one button per area (الجزء العلوي / الجزء الأوسط / الجزء السفلي),
// each showing the layout chosen for it. A click opens that area's chooser window.
// Placed at the top of the container, above the «القوالب الجاهزة» submenu.
function renderInfographicBuilderCard(container) {
  if (!container) { console.warn('[QNA] infographic builder card: container missing'); return null; }
  const QNA = window.QNA || {};
  if (typeof QNA.getInfographicBuilderParts !== 'function' || typeof QNA.getInfographicBuilderState !== 'function') {
    console.warn('[QNA] infographic builder card: helpers missing');
    return null;
  }
  const old = document.getElementById('infographicBuilderCard');
  if (old) old.remove();

  const state = QNA.getInfographicBuilderState();
  const card = document.createElement('div');
  card.id = 'infographicBuilderCard';
  card.className = 'infographic-builder-card';

  const head = document.createElement('div');
  head.className = 'infographic-builder-card__head';
  const title = document.createElement('div');
  title.className = 'infographic-builder-card__title';
  title.textContent = '🧩 بناء الإنفوجرافيك';
  const badge = document.createElement('span');
  badge.className = 'infographic-builder-card__badge';
  badge.textContent = 'جديد';
  head.append(title, badge);
  card.appendChild(head);

  const list = document.createElement('div');
  list.className = 'infographic-builder-card__parts';
  QNA.getInfographicBuilderParts().forEach((part) => {
    const chosen = state.choices[part.id];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'infographic-builder-part-btn' + (chosen ? ' is-chosen' : '');
    btn.dataset.part = part.id;

    const icon = document.createElement('span');
    icon.className = 'infographic-builder-part-btn__icon';
    icon.textContent = part.icon;
    const text = document.createElement('span');
    text.className = 'infographic-builder-part-btn__text';
    const name = document.createElement('strong');
    name.textContent = part.nameAr;
    text.append(name);
    const status = document.createElement('span');
    status.className = 'infographic-builder-part-btn__status';
    status.textContent = chosen ? ('✓ ' + (chosen.nameAr || chosen.id)) : 'اختيار ▾'; // v3.11.06

    btn.append(icon, text, status);
    btn.addEventListener('click', () => {
      if (typeof QNA.openInfographicBuilderPartChooser === 'function') QNA.openInfographicBuilderPartChooser(part.id);
      else console.warn('[QNA] infographic builder: chooser missing');
    });
    list.appendChild(btn);
  });
  card.appendChild(list);
  QNA.renderBuilderAddObjects?.(card);

  container.prepend(card);
  QNA.renderGeneralInfographicGuideControls?.(container);
  return card;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderCard = renderInfographicBuilderCard;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderCard;

;if (typeof renderInfographicBuilderCard === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicBuilderCard')) window.renderInfographicBuilderCard = renderInfographicBuilderCard; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/render-infographic-builder-card.js:", qnaErr); }
;try {
// Chooser window for one builder area: a grid of that area's layouts (thumbnails).
// Picking one records it in the builder state, refreshes the builder card and fires
// `qna:infographic-builder-change` so later steps (canvas, panels) can react.
// Close with ✕, Esc or a click outside the window.
async function openInfographicBuilderPartChooser(partId) {
  const QNA = window.QNA || {};
  const parts = typeof QNA.getInfographicBuilderParts === 'function' ? QNA.getInfographicBuilderParts() : [];
  const part = parts.find((p) => p.id === partId);
  if (!part) { console.warn('[QNA] infographic builder chooser: unknown area', partId); return; }
  const state = QNA.getInfographicBuilderState();

  const previous = document.getElementById('infographicBuilderChooser');
  if (previous) previous.remove();

  const overlay = document.createElement('div');
  overlay.id = 'infographicBuilderChooser';
  overlay.className = 'infographic-builder-chooser';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.dir = 'rtl';

  const box = document.createElement('div');
  box.className = 'infographic-builder-chooser__box';

  const header = document.createElement('div');
  header.className = 'infographic-builder-chooser__header';
  const title = document.createElement('div');
  title.className = 'infographic-builder-chooser__title';
  title.textContent = `${part.icon} اختر تصميم ${part.nameAr}`;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'infographic-builder-chooser__close';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '✕';
  header.append(title, close);

  const hint = document.createElement('div');
  hint.className = 'infographic-builder-chooser__hint';
  hint.textContent = part.hintAr;

  const grid = document.createElement('div');
  grid.className = 'infographic-builder-chooser__grid';
  grid.textContent = 'جارٍ التحميل…';

  box.append(header, hint, grid);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const onKey = (event) => { if (event.key === 'Escape') shut(); };
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  close.addEventListener('click', shut);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) shut(); });
  document.addEventListener('keydown', onKey);

  const layouts = typeof QNA.fetchInfographicBuilderLayouts === 'function'
    ? await QNA.fetchInfographicBuilderLayouts(part.id) : [];
  if (!overlay.isConnected) return;
  grid.textContent = '';

  if (!layouts.length) {
    const empty = document.createElement('div');
    empty.className = 'infographic-builder-chooser__empty';
    empty.textContent = `لا توجد تصاميم لـ«${part.nameAr}» بعد — ستُضاف من العينات الأولى.`;
    grid.appendChild(empty);
    return;
  }

  const current = state.choices[part.id];
  layouts.forEach((layout) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'infographic-builder-chooser__tile' + (current && current.id === layout.id ? ' is-active' : '');
    tile.dataset.layout = layout.id;
    if (layout.thumb) {
      const img = document.createElement('img');
      img.src = layout.thumb;
      img.alt = '';
      img.loading = 'lazy';
      tile.appendChild(img);
    }
    const label = document.createElement('span');
    label.textContent = layout.nameAr || layout.id;
    tile.appendChild(label);
    tile.addEventListener('click', () => {
      state.choices[part.id] = { id: layout.id, nameAr: layout.nameAr || layout.id };
      shut();
      const card = document.getElementById('infographicBuilderCard');
      if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') {
        QNA.renderInfographicBuilderCard(card.parentElement);
      }
      document.dispatchEvent(new CustomEvent('qna:infographic-builder-change', {
        detail: { part: part.id, layout: layout.id, choices: Object.assign({}, state.choices) }
      }));
    });
    grid.appendChild(tile);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openInfographicBuilderPartChooser = openInfographicBuilderPartChooser;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openInfographicBuilderPartChooser;

;if (typeof openInfographicBuilderPartChooser === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'openInfographicBuilderPartChooser')) window.openInfographicBuilderPartChooser = openInfographicBuilderPartChooser; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/open-infographic-builder-part-chooser.js:", qnaErr); }
;try {
// Turns the existing «قائمة قوالب الإنفوجرافيك» box (rendered by
// render-infographics-templates-submenu.js, left untouched) into a collapsible submenu
// «القوالب الجاهزة ▸». Only the template list folds away; the active template's own options
// (e.g. «نمط التوزيع والخلفية السفلية») stay visible. Open/closed is kept in the builder state.
function collapseInfographicsTemplatesSubmenu() {
  const box = document.getElementById('infographicsTemplatesSubmenuBox');
  if (!box) { console.warn('[QNA] ready-made submenu: box missing'); return; }
  if (box.dataset.collapsible === '1') return;
  const header = box.children[0];
  const list = box.children[1];
  if (!header || !list) { console.warn('[QNA] ready-made submenu: unexpected structure'); return; }
  const QNA = window.QNA || {};
  const state = typeof QNA.getInfographicBuilderState === 'function' ? QNA.getInfographicBuilderState() : { readyMadeOpen: false };

  box.dataset.collapsible = '1';
  box.classList.add('infographic-ready-made');
  const title = header.children[0];
  const active = list.querySelector('.infographic-template-submenu-btn.is-active > div > span:last-child');
  if (title) {
    title.textContent = '';
    const caret = document.createElement('span');
    caret.className = 'infographic-ready-made__caret';
    caret.textContent = '◂';
    const label = document.createElement('span');
    label.textContent = '📋 القوالب الجاهزة';
    title.classList.add('infographic-ready-made__title');
    title.appendChild(label);
    if (active && active.textContent) {
      const current = document.createElement('span');
      current.className = 'infographic-ready-made__current';
      current.textContent = active.textContent;
      title.appendChild(current);
    }
    title.appendChild(caret);
  }
  header.classList.add('infographic-ready-made__toggle');
  header.setAttribute('role', 'button');
  header.setAttribute('tabindex', '0');

  const apply = () => {
    box.classList.toggle('is-open', !!state.readyMadeOpen);
    list.hidden = !state.readyMadeOpen;
    // The list carries an inline display:flex, which beats the [hidden] attribute, so hide it inline too.
    list.style.display = state.readyMadeOpen ? 'flex' : 'none';
    header.setAttribute('aria-expanded', state.readyMadeOpen ? 'true' : 'false');
  };
  const toggle = () => { state.readyMadeOpen = !state.readyMadeOpen; apply(); };
  header.addEventListener('click', toggle);
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
  });
  apply();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.collapseInfographicsTemplatesSubmenu = collapseInfographicsTemplatesSubmenu;
}
if (typeof module !== 'undefined' && module.exports) module.exports = collapseInfographicsTemplatesSubmenu;

;if (typeof collapseInfographicsTemplatesSubmenu === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'collapseInfographicsTemplatesSubmenu')) window.collapseInfographicsTemplatesSubmenu = collapseInfographicsTemplatesSubmenu; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/collapse-infographics-templates-submenu.js:", qnaErr); }
;try {
// v3.10.82 — Hasan: the 3-part builder is now the default way to make a «عام» infographic, so the
// ready-made templates shrink to ONE dropdown «📋 القوالب الجاهزة» placed directly above
// «نمط التوزيع صورة الخلفية». Works on the box drawn by render-infographics-templates-submenu.js
// (left untouched): the list of template buttons is hidden and the dropdown clicks the matching
// button, so choosing a template runs exactly the same code as before.
// Replaces collapse-infographics-templates-submenu.js in install-infographic-builder-panel.js.
function convertReadyMadeListToDropdown() {
  const box = document.getElementById('infographicsTemplatesSubmenuBox');
  if (!box) { console.warn('[QNA] ready-made dropdown: box missing'); return; }
  if (box.dataset.readyMadeDropdown === '1') return;
  const header = box.children[0];
  const list = box.children[1];
  if (!header || !list) { console.warn('[QNA] ready-made dropdown: unexpected structure'); return; }
  const buttons = Array.from(list.querySelectorAll('.infographic-template-submenu-btn'));
  box.dataset.readyMadeDropdown = '1';
  box.classList.add('infographic-ready-made', 'infographic-ready-made--dropdown');
  header.hidden = true;
  header.style.display = 'none';
  list.hidden = true;
  list.style.display = 'none';

  const wrap = document.createElement('label');
  wrap.className = 'infographic-ready-made__field';
  const title = document.createElement('span');
  title.className = 'infographic-ready-made__label';
  title.textContent = '📋 القوالب الجاهزة';
  const select = document.createElement('select');
  select.id = 'infographicReadyMadeSelect';
  select.className = 'infographic-ready-made__select';
  if (!buttons.length) {
    const empty = document.createElement('option');
    empty.value = '';
    empty.textContent = 'لا توجد قوالب في هذا القسم بعد.';
    select.appendChild(empty);
    select.disabled = true;
  }
  buttons.forEach((button, index) => {
    const parts = button.querySelectorAll(':scope > div > span');
    const icon = parts[0] ? parts[0].textContent.trim() : '';
    const name = parts[1] ? parts[1].textContent.trim() : button.textContent.trim();
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = icon ? `${icon} ${name}` : name;
    if (button.classList.contains('is-active')) option.selected = true;
    select.appendChild(option);
  });
  select.addEventListener('change', () => {
    const button = buttons[Number(select.value)];
    if (button) button.click();
  });
  wrap.append(title, select);
  list.insertAdjacentElement('afterend', wrap);
  window.QNA?.positionInfographicBackgroundBeforeReadyMade?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.convertReadyMadeListToDropdown = convertReadyMadeListToDropdown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = convertReadyMadeListToDropdown;

;if (typeof convertReadyMadeListToDropdown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'convertReadyMadeListToDropdown')) window.convertReadyMadeListToDropdown = convertReadyMadeListToDropdown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/convert-ready-made-list-to-dropdown.js:", qnaErr); }
;try {
// v3.11.29 — Hasan (2026-10-19): in «عام» the ready-made templates dropdown «📋 القوالب الجاهزة»
// keeps only «الإحاطة الأسبوعية» (Arabic, or its English edition in LTR content), and the
// «نمط التوزيع صورة الخلفية» buttons (مع / بدون صورة أسفل) are no longer shown.
// Runs after convert-ready-made-list-to-dropdown.js on the same box (wiring in
// install-infographic-builder-panel.js). The other templates are NOT deleted: their hidden
// buttons stay, so archived infographics made with them still reopen and export as before.
function keepOnlyWeeklyBriefingReadyMade() {
  const box = document.getElementById('infographicsTemplatesSubmenuBox');
  const select = document.getElementById('infographicReadyMadeSelect');
  if (!box || !select) { console.warn('[QNA] weekly-only ready-made: dropdown missing'); return; }
  const list = box.children[1];
  const buttons = list ? Array.from(list.querySelectorAll('.infographic-template-submenu-btn')) : [];
  const isWeekly = (text) => /الإحاطة الأسبوعية|Weekly Briefing/i.test(text || '');
  let keptSelected = false;
  Array.from(select.options).forEach((option) => {
    if (option.value === '-1') return;
    const button = buttons[Number(option.value)];
    if (isWeekly(button ? button.textContent : option.textContent)) {
      if (option.selected) keptSelected = true;
      return;
    }
    option.remove();
  });
  if (!keptSelected) {
    let placeholder = select.querySelector('option[value="-1"]');
    if (!placeholder) {
      placeholder = document.createElement('option');
      placeholder.value = '-1';
      placeholder.textContent = '— اختر قالباً جاهزاً —';
      select.insertBefore(placeholder, select.firstChild);
    }
    select.value = '-1';
  }
  const modeButton = document.getElementById('btnModeWithLowerImage');
  const modeBox = modeButton ? modeButton.closest('#infographicsTemplatesSubmenuBox > div') : null;
  if (modeBox) {
    modeBox.hidden = true;
    modeBox.style.display = 'none';
    modeBox.dataset.qnaHiddenByWeeklyOnly = '1';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.keepOnlyWeeklyBriefingReadyMade = keepOnlyWeeklyBriefingReadyMade;
}
if (typeof module !== 'undefined' && module.exports) module.exports = keepOnlyWeeklyBriefingReadyMade;

;if (typeof keepOnlyWeeklyBriefingReadyMade === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'keepOnlyWeeklyBriefingReadyMade')) window.keepOnlyWeeklyBriefingReadyMade = keepOnlyWeeklyBriefingReadyMade; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/keep-only-weekly-briefing-ready-made.js:", qnaErr); }
;try {
// Wiring only: wraps window.renderInfographicsTemplatesSubmenu so that every time the «عام»
// list is drawn (and only in «عام»), it is folded into «القوالب الجاهزة ▸» and the «بناء الإنفوجرافيك» card is drawn
// above it. The original renderer is called unchanged. Load right after
// render-infographics-templates-submenu.js and the builder helpers; runs once on load.
function installInfographicBuilderPanel() {
  const original = window.renderInfographicsTemplatesSubmenu;
  if (typeof original !== 'function') { console.warn('[QNA] infographic builder: submenu renderer missing'); return; }
  if (original.qnaBuilderWrapped) return;
  const wrapped = (container, activeId, onSelect) => {
    const result = original(container, activeId, onSelect);
    try {
      // The builder belongs to «عام» only. The section <select> can be stale for a moment
      // (see render-infographics-templates-submenu.js), so a «عام» template id also counts.
      const section = document.getElementById('infographicSectionSelect')?.value || '';
      const getter = window.getInfographicsTemplatesList || (window.QNA && window.QNA.getInfographicsTemplatesList);
      const generalIds = getter ? getter('general').map((tpl) => tpl.id) : [];
      const isGeneral = section === 'general' || generalIds.includes(activeId) || activeId === 'infographic-builder';
      const oldCard = document.getElementById('infographicBuilderCard');
      if (!isGeneral) { if (oldCard) oldCard.remove(); return result; }
      // v3.10.82: ready-made templates as one dropdown above «نمط التوزيع صورة الخلفية» (builder = default flow).
      if (typeof window.QNA.convertReadyMadeListToDropdown === 'function') window.QNA.convertReadyMadeListToDropdown();
      else window.QNA.collapseInfographicsTemplatesSubmenu();
      // v3.11.29: only «الإحاطة الأسبوعية» in the dropdown; «نمط التوزيع صورة الخلفية» hidden.
      if (typeof window.QNA.keepOnlyWeeklyBriefingReadyMade === 'function') window.QNA.keepOnlyWeeklyBriefingReadyMade();
      window.QNA.renderInfographicBuilderCard(container);
    } catch (error) {
      console.warn('[QNA] infographic builder panel failed; ready-made list left as it was', error);
    }
    return result;
  };
  wrapped.qnaBuilderWrapped = true;
  window.renderInfographicsTemplatesSubmenu = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicsTemplatesSubmenu = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderPanel = installInfographicBuilderPanel;
  installInfographicBuilderPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderPanel;

;if (typeof installInfographicBuilderPanel === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderPanel')) window.installInfographicBuilderPanel = installInfographicBuilderPanel; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-panel.js:", qnaErr); }
;try {
// v3.10.70 — Small fetch helper for the AI background routes. Always resolves to
// { ok, status, data } (data = parsed JSON or { error: text }) so callers never throw on HTTP errors.
async function requestAiBackgroundJson(url, body) {
  const init = body === undefined
    ? { credentials: 'same-origin' }
    : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  try {
    const response = await fetch(url, init);
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch (error) { data = { error: text.slice(0, 300) }; }
    return { ok: response.ok, status: response.status, data: data || {} };
  } catch (error) {
    console.warn('[QNA] ai-background request failed', url, error);
    return { ok: false, status: 0, data: { error: 'تعذر الاتصال بالخادم.' } };
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.requestAiBackgroundJson = requestAiBackgroundJson;
}
if (typeof module !== 'undefined' && module.exports) module.exports = requestAiBackgroundJson;

;if (typeof requestAiBackgroundJson === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'requestAiBackgroundJson')) window.requestAiBackgroundJson = requestAiBackgroundJson; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/request-ai-background-json.js:", qnaErr); }
;try {
// v3.10.70 — Reads a picked file (the optional reference image) as a data URL.
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) { reject(new Error('no file')); return; }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('read failed'));
    reader.readAsDataURL(file);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readFileAsDataUrl = readFileAsDataUrl;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readFileAsDataUrl;

;if (typeof readFileAsDataUrl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'readFileAsDataUrl')) window.readFileAsDataUrl = readFileAsDataUrl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/read-file-as-data-url.js:", qnaErr); }
;try {
// v3.10.87 — The first PNG / JPEG / WebP image in a paste event's clipboard data (Hasan: the reference
// image should also accept pasting from the clipboard). Returns a File (a pasted bitmap without a name
// gets «reference.<ext>») or null when the clipboard holds no supported image — text pastes are left
// alone so typing in the description box is never affected.
function getClipboardImageFile(event) {
  const data = event && event.clipboardData;
  if (!data) return null;
  const items = Array.from(data.items || []);
  for (const item of items) {
    if (item.kind !== 'file' || !/^image\/(png|jpeg|webp)$/.test(item.type)) continue;
    const file = item.getAsFile();
    if (!file) continue;
    if (file.name) return file;
    const ext = item.type === 'image/jpeg' ? 'jpg' : item.type.split('/')[1];
    return new File([file], `reference.${ext}`, { type: item.type });
  }
  const files = Array.from(data.files || []);
  return files.find((file) => /^image\/(png|jpeg|webp)$/.test(file.type)) || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getClipboardImageFile = getClipboardImageFile;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getClipboardImageFile;

;if (typeof getClipboardImageFile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getClipboardImageFile')) window.getClipboardImageFile = getClipboardImageFile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/get-clipboard-image-file.js:", qnaErr); }
;try {
// v3.10.91 — The small floating chip shown while the «توليد صورة الخلفية» window is minimized (Hasan: start
// generating, then keep editing the upper parts of the infographic until it finishes). It shows the state
// («⏳ جارٍ التوليد 0:23» / «✅ الصور جاهزة — اضغط للعرض» / «🪄 توليد صورة الخلفية») and reopens the window
// when clicked. The chip does not block the editor.
// options: { onRestore } — returns { element, set(text, kind) } (kind: 'busy' | 'ready' | '').
function createAiBackgroundMinimizedChip(options) {
  const opts = options || {};
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.id = 'aiBgMinimizedChip';
  chip.className = 'ai-bg-gen-chip';
  chip.dir = 'rtl';
  chip.title = 'فتح نافذة توليد صورة الخلفية';
  chip.addEventListener('click', () => { if (typeof opts.onRestore === 'function') opts.onRestore(); });
  document.body.appendChild(chip);
  return {
    element: chip,
    set(text, kind) {
      chip.textContent = text;
      chip.dataset.kind = kind || '';
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundMinimizedChip = createAiBackgroundMinimizedChip;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundMinimizedChip;

;if (typeof createAiBackgroundMinimizedChip === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createAiBackgroundMinimizedChip')) window.createAiBackgroundMinimizedChip = createAiBackgroundMinimizedChip; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/create-ai-background-minimized-chip.js:", qnaErr); }
;try {
// v3.11.83 — Hasan (2026-10-21): the generator's status chip («⌛ جارٍ التوليد 0:27» / «✅ الصور جاهزة — اضغط للعرض»)
// sits right under the «💬 الدعم / مساعدة» button (#chatWidgetButton, top of the preview panel), its right edge in
// line with the button's — not in the window's bottom-left corner. It goes into the button's own panel, so the two
// move together. No support button on the page → the chip keeps its old place. Returns true when placed.
function placeAiBackgroundChipUnderChat(chip) {
  if (!chip) { console.warn('[QNA] generator chip missing'); return false; }
  if (!chip.isConnected) return false; // v3.11.84 bug fix: a chip the window removed is never put back
  const chat = document.getElementById('chatWidgetButton');
  const panel = chat && chat.parentElement;
  if (!chat || !panel || chat.getClientRects().length === 0) { chip.classList.remove('is-under-chat'); return false; }
  if (chip.parentElement !== panel) panel.appendChild(chip);
  chip.classList.add('is-under-chat');
  chip.style.top = (chat.offsetTop + chat.offsetHeight + 12) + 'px';
  chip.style.right = Math.max(0, panel.clientWidth - (chat.offsetLeft + chat.offsetWidth)) + 'px';
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.placeAiBackgroundChipUnderChat = placeAiBackgroundChipUnderChat;
}
if (typeof module !== 'undefined' && module.exports) module.exports = placeAiBackgroundChipUnderChat;

;if (typeof placeAiBackgroundChipUnderChat === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'placeAiBackgroundChipUnderChat')) window.placeAiBackgroundChipUnderChat = placeAiBackgroundChipUnderChat; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/place-ai-background-chip-under-chat.js:", qnaErr); }
;try {
// v3.11.83 — wiring for place-ai-background-chip-under-chat.js: wraps QNA.createAiBackgroundMinimizedChip (original
// unchanged) so the chip is placed under «الدعم / مساعدة» when created, and again whenever its text changes
// (shown / ready) and when the window is resized (the panel's width changes).
function installAiBackgroundChipUnderChat() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.aiBackgroundChipUnderChatInstalled) return;
  const create = QNA.createAiBackgroundMinimizedChip;
  if (typeof create !== 'function') { console.warn('[QNA] generator chip: creator missing'); return; }
  QNA.aiBackgroundChipUnderChatInstalled = true;
  QNA.createAiBackgroundMinimizedChip = function createAiBackgroundMinimizedChipUnderChat() {
    const chip = create.apply(this, arguments);
    if (!chip || !chip.element) return chip;
    const place = () => { try { QNA.placeAiBackgroundChipUnderChat?.(chip.element); } catch (error) { console.warn('[QNA] generator chip placing failed', error); } };
    const set = chip.set;
    // v3.11.84 (Hasan): the chip is only a generating timer or a «ready» notification — the idle «🪄 توليد صورة
    // الخلفية» text (kind '') never shows; the window's own button reopens it.
    chip.set = function setAndPlace(text, kind) { const out = set.apply(this, arguments); chip.element.hidden = !kind; if (kind) place(); return out; };
    place();
    window.addEventListener('resize', place);
    return chip;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundChipUnderChat = installAiBackgroundChipUnderChat;
  installAiBackgroundChipUnderChat();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundChipUnderChat;

;if (typeof installAiBackgroundChipUnderChat === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiBackgroundChipUnderChat')) window.installAiBackgroundChipUnderChat = installAiBackgroundChipUnderChat; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-ai-background-chip-under-chat.js:", qnaErr); }
;try {
// v3.10.70 — Loads an image URL (same origin) and resolves when it is decoded.
function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`image failed: ${src}`));
    img.src = src;
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadImageElement = loadImageElement;
}
if (typeof module !== 'undefined' && module.exports) module.exports = loadImageElement;

;if (typeof loadImageElement === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'loadImageElement')) window.loadImageElement = loadImageElement; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/load-image-element.js:", qnaErr); }
;try {
// v3.10.70 — Light colours offered for the clean upper two thirds of an AI background. All pass
// is-light-background-color.js, so black and dark text stay clearly readable on them.
// hex null = the original light-grey paper texture («خلفية موحدة») as it is.
function getAiBackgroundBackdropColors() {
  return [
    { id: 'texture', nameAr: 'رمادي (الملمس الأصلي)', nameEn: 'very light grey', hex: null, swatch: '#E9E9E9', promptHex: '#E9E9E9' },
    { id: 'grey', nameAr: 'رمادي فاتح', nameEn: 'light grey', hex: '#EEEEF0', swatch: '#EEEEF0', promptHex: '#EEEEF0' },
    { id: 'blue', nameAr: 'أزرق فاتح', nameEn: 'light blue', hex: '#E5EEF7', swatch: '#E5EEF7', promptHex: '#E5EEF7' },
    { id: 'green', nameAr: 'أخضر فاتح', nameEn: 'light green', hex: '#E6F2EA', swatch: '#E6F2EA', promptHex: '#E6F2EA' },
    { id: 'beige', nameAr: 'بيج فاتح', nameEn: 'light beige', hex: '#F4EFE5', swatch: '#F4EFE5', promptHex: '#F4EFE5' },
    { id: 'rose', nameAr: 'عنابي فاتح جداً', nameEn: 'very light rose', hex: '#F6EBEE', swatch: '#F6EBEE', promptHex: '#F6EBEE' },
    { id: 'lavender', nameAr: 'بنفسجي فاتح', nameEn: 'light lavender', hex: '#EEEBF6', swatch: '#EEEBF6', promptHex: '#EEEBF6' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAiBackgroundBackdropColors = getAiBackgroundBackdropColors;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getAiBackgroundBackdropColors;

;if (typeof getAiBackgroundBackdropColors === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getAiBackgroundBackdropColors')) window.getAiBackgroundBackdropColors = getAiBackgroundBackdropColors; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/get-ai-background-backdrop-colors.js:", qnaErr); }
;try {
// v3.10.70 — True when a #RRGGBB colour is light enough for black / dark text to stay clearly
// readable (WCAG relative luminance ≥ 0.7). Same rule as server/infographics/ai-background/is-light-hex-color.js.
function isLightBackgroundColor(hex) {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ''));
  if (!match) return false;
  const lin = (v) => { const c = parseInt(v, 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * lin(match[1]) + 0.7152 * lin(match[2]) + 0.0722 * lin(match[3]) >= 0.7;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLightBackgroundColor = isLightBackgroundColor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isLightBackgroundColor;

;if (typeof isLightBackgroundColor === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isLightBackgroundColor')) window.isLightBackgroundColor = isLightBackgroundColor; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/is-light-background-color.js:", qnaErr); }
;try {
// v3.11.79 — Hasan (2026-10-20): a «وسط» picture sometimes comes back with the subject pasted as a photo STRIP — a
// straight, hard horizontal edge above and below it on an otherwise even background. Pure calculation (no DOM):
// finds those edges so soften-ai-background-hard-seams.js can melt them into the background.
// A seam = a row where the brightness steps sharply across (almost) the whole width, while the rows just above and
// just below it are smooth, AND one side of it is the picture's even clean area (it matches the colour at the top
// edge for an upper seam, or at the bottom edge for a lower seam, is flat and light). A natural line inside the scene (a
// horizon, a roof) does not have the clean area on one side, so it is left alone.
// img = { data: RGBA bytes, width, height }. Returns [{ y, clean: 'above' | 'below', strength }] — y is the first
// row of the band side, top to bottom.
function findAiBackgroundHardSeams(img, options) {
  const opts = options || {};
  if (!img || !img.data || !img.width || !img.height) return [];
  const { data, width: w, height: h } = img;
  const chunks = opts.chunks || 12;
  const minStep = opts.minStep || 6;
  const share = opts.share || 0.75;
  const step = Math.max(1, Math.floor(w / 270));
  const L = new Array(h); // brightness per row and column chunk
  const RGB = new Array(h); // colour per row and chunk (r, g, b) — a seam can be a change of hue at equal brightness
  for (let y = 0; y < h; y++) {
    const row = new Float32Array(chunks);
    const col = new Float32Array(chunks * 3);
    const count = new Uint16Array(chunks);
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      const c = Math.min(chunks - 1, Math.floor((x / w) * chunks));
      row[c] += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      col[c * 3] += data[i]; col[c * 3 + 1] += data[i + 1]; col[c * 3 + 2] += data[i + 2];
      count[c] += 1;
    }
    for (let c = 0; c < chunks; c++) {
      const n = Math.max(1, count[c]);
      row[c] /= n; col[c * 3] /= n; col[c * 3 + 1] /= n; col[c * 3 + 2] /= n;
    }
    L[y] = row;
    RGB[y] = col;
  }
  // the largest change of any colour channel between two rows in one chunk
  const colourStep = (a, b, c) => Math.max(Math.abs(RGB[a][c * 3] - RGB[b][c * 3]), Math.abs(RGB[a][c * 3 + 1] - RGB[b][c * 3 + 1]), Math.abs(RGB[a][c * 3 + 2] - RGB[b][c * 3 + 2]));
  const edgeRows = Math.max(2, Math.round(h * 0.03));
  const ref = (from, to) => {
    const out = new Float32Array(chunks);
    for (let y = from; y < to; y++) for (let c = 0; c < chunks; c++) out[c] += L[y][c] / (to - from);
    return out;
  };
  const topRef = ref(0, edgeRows);
  const bottomRef = ref(h - edgeRows, h);
  // How close a stretch of rows is to a reference colour, and how flat it is (mean row-to-row change).
  const cleanness = (from, to, reference) => {
    let diff = 0; let flat = 0; let n = 0;
    for (let y = Math.max(1, from); y < Math.min(h, to); y++) {
      for (let c = 0; c < chunks; c++) { diff += Math.abs(L[y][c] - reference[c]); flat += Math.abs(L[y][c] - L[y - 1][c]); }
      n += chunks;
    }
    return n ? { diff: diff / n, flat: flat / n } : { diff: 255, flat: 255 };
  };
  const margin = Math.round(h * 0.06);
  const candidates = [];
  for (let y = Math.max(margin, 6); y < h - Math.max(margin, 6); y++) {
    let hits = 0; let sum = 0;
    for (let c = 0; c < chunks; c++) {
      const jump = Math.min(colourStep(y - 3, y + 2, c), colourStep(y - 4, y + 3, c));
      const sideNoise = Math.max(colourStep(y - 4, y - 6, c), colourStep(y + 5, y + 3, c));
      if (jump >= minStep && jump >= 2.5 * sideNoise + 1) hits += 1;
      sum += jump;
    }
    if (hits >= chunks * share) candidates.push({ y, strength: sum / chunks });
  }
  const seams = [];
  for (const cand of candidates) {
    const last = seams[seams.length - 1];
    if (last && cand.y - last.y <= 6) { if (cand.strength > last.strength) Object.assign(last, cand); continue; }
    seams.push({ ...cand });
  }
  const span = Math.max(8, Math.round(h * 0.08));
  const out = [];
  for (const seam of seams) {
    const above = cleanness(seam.y - span, seam.y - 6, topRef);
    const below = cleanness(seam.y + 6, seam.y + span, bottomRef);
    // the clean area must reach right up to the seam (a step inside the band, a few rows further, is not a seam)
    const nearAbove = cleanness(seam.y - 14, seam.y - 5, topRef);
    const nearBelow = cleanness(seam.y + 5, seam.y + 14, bottomRef);
    // and it is LIGHT (the clean area is kept light for dark text) — dark sea / ground / night sky never counts
    const light = (reference) => reference.reduce((a, b) => a + b, 0) / chunks >= 150;
    const aboveClean = above.diff <= 10 && above.flat <= 1.5 && nearAbove.diff <= 10 && light(topRef);
    const belowClean = below.diff <= 10 && below.flat <= 1.5 && nearBelow.diff <= 10 && light(bottomRef);
    if (!aboveClean && !belowClean) continue;
    const clean = aboveClean && (!belowClean || above.diff <= below.diff) ? 'above' : 'below';
    out.push({ y: seam.y, clean, strength: Math.round(seam.strength * 10) / 10 });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findAiBackgroundHardSeams = findAiBackgroundHardSeams;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findAiBackgroundHardSeams;

;if (typeof findAiBackgroundHardSeams === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findAiBackgroundHardSeams')) window.findAiBackgroundHardSeams = findAiBackgroundHardSeams; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/find-ai-background-hard-seams.js:", qnaErr); }
;try {
// v3.11.79 — Melts every hard horizontal seam (find-ai-background-hard-seams.js) of a generated plate into its clean
// background: the clean-side row just outside the seam (its real colours, column by column) is stretched over the
// band side as a soft haze — fully opaque at the seam (so the two sides meet without any step) and fading out over
// a wide distance. The clean area itself is not changed; the haze never reaches more than a third of the way to the
// next seam, so the subject in the middle stays clear. Works on the canvas in place; returns the seams it softened.
function softenAiBackgroundHardSeams(canvas, options) {
  const opts = options || {};
  if (!canvas || !canvas.getContext) { console.warn('[QNA] seam softening: canvas missing'); return []; }
  const find = window.QNA && window.QNA.findAiBackgroundHardSeams;
  if (typeof find !== 'function') { console.warn('[QNA] seam softening: finder missing'); return []; }
  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  let seams;
  try { seams = find(ctx.getImageData(0, 0, W, H), opts); } catch (error) { console.warn('[QNA] seam check failed', error); return []; }
  if (!seams.length) return [];
  const wanted = Math.max(70, Math.round(H * (opts.feather || 0.085)));
  seams.forEach((seam, index) => {
    const up = seam.clean === 'above';
    // Never haze more than a third of the way to the neighbouring seam (or the far edge).
    const next = up ? (seams[index + 1] ? seams[index + 1].y : H) : (seams[index - 1] ? seams[index - 1].y : 0);
    const feather = Math.max(24, Math.min(wanted, Math.round(Math.abs(next - seam.y) / 3)));
    const sourceY = up ? Math.max(0, seam.y - 9) : Math.min(H - 2, seam.y + 8);
    const from = up ? seam.y - 5 : seam.y + 4; // starts a little inside the clean side (same colour there)
    const haze = document.createElement('canvas');
    haze.width = W;
    haze.height = feather;
    const hctx = haze.getContext('2d');
    // blurred sideways, so thin lines of a decoration (map, pattern) do not become vertical streaks in the haze
    hctx.filter = 'blur(10px)';
    hctx.drawImage(canvas, 0, sourceY, W, 2, -30, -30, W + 60, feather + 60);
    hctx.filter = 'none';
    hctx.globalCompositeOperation = 'destination-in';
    const gradient = up ? hctx.createLinearGradient(0, 0, 0, feather) : hctx.createLinearGradient(0, feather, 0, 0);
    gradient.addColorStop(0, 'rgba(0,0,0,1)');
    gradient.addColorStop(0.12, 'rgba(0,0,0,1)');
    gradient.addColorStop(0.45, 'rgba(0,0,0,0.55)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    hctx.fillStyle = gradient;
    hctx.fillRect(0, 0, W, feather);
    ctx.drawImage(haze, 0, up ? from : from - feather);
  });
  return seams;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.softenAiBackgroundHardSeams = softenAiBackgroundHardSeams;
}
if (typeof module !== 'undefined' && module.exports) module.exports = softenAiBackgroundHardSeams;

;if (typeof softenAiBackgroundHardSeams === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'softenAiBackgroundHardSeams')) window.softenAiBackgroundHardSeams = softenAiBackgroundHardSeams; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/soften-ai-background-hard-seams.js:", qnaErr); }
;try {
// «صورة كاملة» plate and the «ارتفاع الصورة» slider after generation.
// v3.10.90 (Hasan): the slider must NOT crop or reduce the background — it controls the generated picture
// VERTICALLY ONLY. The picture always keeps its full size (cover, 1080 wide, nothing blurred at the sides).
// The model drew the subject `genBand` of the height (measured); the slider value `band` sets where the
// subject starts:
//   bottom → band lower than genBand moves the picture DOWN by (genBand − band) × height (at most 35 % of the
//            subject height); it never moves up
//            (that would leave empty space below), so a value above genBand keeps the picture as drawn;
//   top    → the same upwards;
//   middle → the picture stays as drawn.
// The strip the move opens (above for «أسفل», below for «أعلى») is the picture's OWN clean colour: its edge
// rows are stretched over it and the picture's edge fades into them — no line, no foreign colour.
// options: { sceneSrc, band, genBand, position, saturation?, width?, height?, type?, quality? }
// (backdropHex / textureSrc are accepted for compatibility and not used.) Resolves to a data URL.
async function compositeFullAiBackgroundPlate(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const W = opts.width || 1080;
  const H = opts.height || 1350;
  const scene = await QNA.loadImageElement(opts.sceneSrc);
  const nw = scene.naturalWidth;
  const nh = scene.naturalHeight;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';

  const genBand = Math.max(0.1, Math.min(0.95, Number(opts.genBand) || Number(opts.band) || 1 / 3));
  const band = Math.max(0.1, Math.min(0.95, Number(opts.band) || genBand));
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const cover = Math.max(W / nw, H / nh);
  const dw = nw * cover;
  const dh = nh * cover;
  const x = (W - dw) / 2;
  const baseY = (H - dh) / 2;
  // Vertical move only; never towards the anchored edge (no empty space there).
  // Capped at 35 % of the subject's own height, so only foreground (water, ground) can leave the frame —
  // the main subject is never pushed out.
  const shift = position === 'middle' ? 0 : Math.min(genBand * H * 0.35, Math.max(0, (genBand - band) * H));
  const y = position === 'bottom' ? baseY + shift : (position === 'top' ? baseY - shift : baseY);
  const saturation = Math.max(0, Math.min(2, Number(opts.saturation) >= 0 ? Number(opts.saturation) : 1));
  const saturate = saturation !== 1 ? `saturate(${saturation})` : '';

  if (shift > 0) {
    // The opened strip: the picture's own edge rows stretched over it (slightly blurred), so it is the same
    // clean colour as the picture's empty area.
    const edgeRows = Math.max(2, Math.round(nh * 0.03));
    ctx.filter = `blur(${Math.round(W * 0.01)}px) ${saturate}`.trim();
    // It reaches past the picture's faded edge, so nothing transparent is ever left.
    const reach = Math.min(dh * 0.1, 140) + 20;
    if (position === 'bottom') ctx.drawImage(scene, 0, 0, nw, edgeRows, x - 20, -20, dw + 40, y + 20 + reach);
    else ctx.drawImage(scene, 0, nh - edgeRows, nw, edgeRows, x - 20, y + dh - reach, dw + 40, H - (y + dh - reach) + 20);
    ctx.filter = 'none';
  }
  const layer = document.createElement('canvas');
  layer.width = W;
  layer.height = H;
  const lctx = layer.getContext('2d');
  lctx.imageSmoothingQuality = 'high';
  if (saturate) lctx.filter = saturate;
  lctx.drawImage(scene, x, y, dw, dh);
  lctx.filter = 'none';
  if (shift > 0) {
    // Fade the moved edge of the picture into the strip.
    lctx.globalCompositeOperation = 'destination-out';
    const fade = Math.min(dh * 0.1, 140);
    const fromY = position === 'bottom' ? y : y + dh;
    const toY = position === 'bottom' ? y + fade : y + dh - fade;
    const gradient = lctx.createLinearGradient(0, fromY, 0, toY);
    gradient.addColorStop(0, 'rgba(0,0,0,1)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = gradient;
    lctx.fillRect(0, Math.min(fromY, toY), W, fade);
    lctx.globalCompositeOperation = 'source-over';
  }
  ctx.drawImage(layer, 0, 0);
  // v3.11.79 (Hasan): a picture pasted as a strip (hard straight edges on the clean background) is melted into it
  QNA.softenAiBackgroundHardSeams?.(canvas);
  return canvas.toDataURL(opts.type || 'image/jpeg', opts.quality || 0.92);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.compositeFullAiBackgroundPlate = compositeFullAiBackgroundPlate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = compositeFullAiBackgroundPlate;

;if (typeof compositeFullAiBackgroundPlate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'compositeFullAiBackgroundPlate')) window.compositeFullAiBackgroundPlate = compositeFullAiBackgroundPlate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/composite-full-ai-background-plate.js:", qnaErr); }
;try {
// v3.10.84 — How tall the subject really is in a «صورة كاملة» picture. Image models do not always keep
// the asked height (Hasan: 35 % asked, GPT Image 2.5 drew ~45–50 %), so the window measures it and
// fits the picture to the asked height (composite-full-ai-background-plate.js, genBand = measured).
// Method: the clean side of the picture (top for «أسفل», bottom for «أعلى», both for «وسط») gives the
// backdrop colour; rows are scanned from the clean side until a row has enough pixels clearly different
// from it (the soft haze counts as clean, the subject does not; v3.10.85 stricter so glow / sparkles
// are not read as subject).
// options: { src, position ('bottom' | 'middle' | 'top') }
// Returns { band (0.1–0.95 of the height), found } — found false when no clear edge was seen.
async function measureAiBackgroundSubjectBand(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const img = await QNA.loadImageElement(opts.src);
  const W = 90;
  const H = 112;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, W, H);
  const data = ctx.getImageData(0, 0, W, H).data;
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const rowMean = (rows) => {
    const sum = [0, 0, 0];
    let count = 0;
    rows.forEach((y) => {
      for (let x = 0; x < W; x += 1) {
        const i = (y * W + x) * 4;
        sum[0] += data[i]; sum[1] += data[i + 1]; sum[2] += data[i + 2];
        count += 1;
      }
    });
    return sum.map((value) => value / count);
  };
  const busy = (y, ref) => {
    let differing = 0;
    for (let x = 0; x < W; x += 1) {
      const i = (y * W + x) * 4;
      const d = Math.abs(data[i] - ref[0]) + Math.abs(data[i + 1] - ref[1]) + Math.abs(data[i + 2] - ref[2]);
      if (d > 90) differing += 1;
    }
    // v3.10.85: stricter — soft haze, glow and sparkles («بوكيه») are not the subject.
    return differing / W > 0.18;
  };
  // First row (walking from `start` in `step`) where this and the next two rows are all «busy».
  const edge = (start, step, ref) => {
    for (let y = start; y >= 0 && y < H; y += step) {
      const a = y + step;
      const b = y + step * 2;
      if (busy(y, ref) && a >= 0 && a < H && b >= 0 && b < H && busy(a, ref) && busy(b, ref)) return y;
    }
    return -1;
  };
  const topRows = [0, 1, 2, 3, 4, 5];
  const bottomRows = [H - 1, H - 2, H - 3, H - 4, H - 5, H - 6];
  let band = 0;
  let found = false;
  if (position === 'bottom') {
    const y = edge(0, 1, rowMean(topRows));
    if (y >= 0) { band = (H - y) / H; found = true; }
  } else if (position === 'top') {
    const y = edge(H - 1, -1, rowMean(bottomRows));
    if (y >= 0) { band = (y + 1) / H; found = true; }
  } else {
    const yTop = edge(0, 1, rowMean(topRows));
    const yBottom = edge(H - 1, -1, rowMean(bottomRows));
    if (yTop >= 0 && yBottom > yTop) { band = (yBottom - yTop + 1) / H; found = true; }
  }
  return { band: found ? Math.max(0.1, Math.min(0.95, band)) : 0, found };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measureAiBackgroundSubjectBand = measureAiBackgroundSubjectBand;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measureAiBackgroundSubjectBand;

;if (typeof measureAiBackgroundSubjectBand === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'measureAiBackgroundSubjectBand')) window.measureAiBackgroundSubjectBand = measureAiBackgroundSubjectBand; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/measure-ai-background-subject-band.js:", qnaErr); }
;try {
// v3.10.84 — Before anything is generated, the preview shows WHERE the image will be and HOW TALL
// («ارتفاع الصورة» + «موضع الصورة»), so the slider visibly does something (Hasan: it looked dead).
// A 4:5 drawing: the clean colour for the text area, and the image band as a maroon-tinted striped
// area with a dashed edge and the label «مكان الصورة · 38%». Never saved — preview only.
// options: { band (0.2–0.6), position ('bottom' | 'middle' | 'top'), backdropHex?, width?, height? }
// Returns a PNG data URL.
function renderAiBackgroundBandGuide(options) {
  const opts = options || {};
  const W = opts.width || 540;
  const H = opts.height || 675;
  const band = Math.max(0.2, Math.min(0.6, Number(opts.band) || 1 / 3));
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = /^#[0-9a-f]{6}$/i.test(String(opts.backdropHex || '')) ? opts.backdropHex : '#E9E9E9';
  ctx.fillRect(0, 0, W, H);
  const bandH = H * band;
  const top = position === 'top' ? 0 : (position === 'middle' ? (H - bandH) / 2 : H - bandH);
  ctx.fillStyle = 'rgba(138, 21, 56, 0.16)';
  ctx.fillRect(0, top, W, bandH);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, W, bandH);
  ctx.clip();
  ctx.strokeStyle = 'rgba(138, 21, 56, 0.18)';
  ctx.lineWidth = 6;
  for (let i = -H; i < W + H; i += 26) {
    ctx.beginPath();
    ctx.moveTo(i, top + bandH);
    ctx.lineTo(i + bandH, top);
    ctx.stroke();
  }
  ctx.restore();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = '#8A1538';
  ctx.lineWidth = 2;
  if (top > 0) { ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(W, top); ctx.stroke(); }
  if (top + bandH < H) { ctx.beginPath(); ctx.moveTo(0, top + bandH); ctx.lineTo(W, top + bandH); ctx.stroke(); }
  ctx.setLineDash([]);
  ctx.fillStyle = '#8A1538';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  ctx.font = 'bold 26px "DIN Next LT Arabic", Tahoma, sans-serif';
  ctx.fillText(`مكان الصورة · ${Math.round(band * 100)}%`, W / 2, top + bandH / 2);
  // v3.11.00 (Hasan): no «مساحة النص» label — the middle of the clean area holds the start buttons.
  return canvas.toDataURL('image/png');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderAiBackgroundBandGuide = renderAiBackgroundBandGuide;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderAiBackgroundBandGuide;

;if (typeof renderAiBackgroundBandGuide === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderAiBackgroundBandGuide')) window.renderAiBackgroundBandGuide = renderAiBackgroundBandGuide; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/render-ai-background-band-guide.js:", qnaErr); }
;try {
// v3.10.84 — Progress inside the generator preview while an image is being made (Hasan: show progress
// with a timer). Covers the preview with a spinner, the elapsed time (m:ss) and the current step:
// checking official sources → generating → finishing, estimated from the elapsed time because the
// server answers once at the end. Returns { stop() } — stop removes the overlay and the timer.
// options: { container (the preview box), checkingSources (boolean), expectedSeconds?, workingText? (v3.14.211) }
function startAiBackgroundProgress(options) {
  const opts = options || {};
  const container = opts.container;
  if (!container) { console.warn('[QNA] ai-background progress: preview missing'); return { stop() {} }; }
  const expected = Math.max(20, Number(opts.expectedSeconds) || (opts.checkingSources ? 75 : 45));
  const overlay = document.createElement('div');
  overlay.className = 'ai-bg-gen__progress';
  overlay.id = 'aiBgProgress';
  const spinner = document.createElement('div');
  spinner.className = 'ai-bg-gen__progress-spinner';
  const time = document.createElement('div');
  time.className = 'ai-bg-gen__progress-time';
  time.id = 'aiBgProgressTime';
  const step = document.createElement('div');
  step.className = 'ai-bg-gen__progress-step';
  const bar = document.createElement('div');
  bar.className = 'ai-bg-gen__progress-bar';
  const fill = document.createElement('span');
  bar.appendChild(fill);
  overlay.append(spinner, time, step, bar);
  container.appendChild(overlay);
  const started = Date.now();
  const tick = () => {
    const seconds = Math.floor((Date.now() - started) / 1000);
    time.textContent = `⏳ ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    let text = opts.workingText || 'جارٍ توليد الصورة…';
    if (opts.checkingSources && seconds < 15) text = 'التحقق من المصادر الرسمية والصور الرسمية…';
    else if (seconds > expected) text = 'يستغرق أطول من المعتاد — ما زال العمل جارياً…';
    else if (seconds > expected * 0.75) text = 'اللمسات الأخيرة…';
    step.textContent = text;
    // Eases towards 95 % and never claims to be finished before the answer arrives.
    fill.style.width = `${Math.min(95, Math.round(95 * (1 - Math.exp(-seconds / (expected / 2)))))}%`;
  };
  tick();
  const timer = setInterval(tick, 500);
  return {
    stop() {
      clearInterval(timer);
      overlay.remove();
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.startAiBackgroundProgress = startAiBackgroundProgress;
}
if (typeof module !== 'undefined' && module.exports) module.exports = startAiBackgroundProgress;

;if (typeof startAiBackgroundProgress === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'startAiBackgroundProgress')) window.startAiBackgroundProgress = startAiBackgroundProgress; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/start-ai-background-progress.js:", qnaErr); }
;try {
// v3.10.84 — «✨ توليد الصورة» in the middle of the generator preview (Hasan: quick access with the
// default settings). It only presses the window's own «توليد» button, so the same checks and rules
// apply (empty description → the prompt box is focused with the usual message). The window shows it
// while there is no image yet and hides it while generating / once an image is chosen.
// options: { onClick } — returns the button element.
function createAiBackgroundQuickGenerateButton(options) {
  const opts = options || {};
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'aiBgQuickGenerate';
  button.className = 'ai-bg-gen__quick';
  button.textContent = '✨ توليد الصورة';
  button.addEventListener('click', () => { if (typeof opts.onClick === 'function') opts.onClick(); });
  return button;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundQuickGenerateButton = createAiBackgroundQuickGenerateButton;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundQuickGenerateButton;

;if (typeof createAiBackgroundQuickGenerateButton === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createAiBackgroundQuickGenerateButton')) window.createAiBackgroundQuickGenerateButton = createAiBackgroundQuickGenerateButton; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/create-ai-background-quick-generate-button.js:", qnaErr); }
;try {
// v3.11.00 — «رفع خلفية الإنفوجرافيك» (Hasan 2026-10-17: upload a custom background, same size as the
// infographic, 4:5). Checks the picture is 4:5 (±1 %) and at least 800 px wide, then draws it at exactly
// 1080×1350 (never stretched, never cropped). Resolves { dataUrl } or { error } (Arabic message).
async function prepareInfographicBackgroundUpload(file) {
  const QNA = window.QNA || {};
  if (!file) return { error: 'لم يتم اختيار صورة.' };
  if (!/^image\/(jpeg|png|webp)$/i.test(file.type || '')) return { error: 'الصيغة غير مدعومة — استخدم JPG أو PNG أو WebP.' };
  if (file.size > 25 * 1024 * 1024) return { error: 'الصورة أكبر من 25 ميغابايت.' };
  let img;
  try {
    img = await QNA.loadImageElement(await QNA.readFileAsDataUrl(file));
  } catch (error) {
    console.warn('[QNA] background upload: image could not be read', error);
    return { error: 'تعذرت قراءة الصورة.' };
  }
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (!w || !h) return { error: 'تعذرت قراءة أبعاد الصورة.' };
  if (Math.abs(w / h - 0.8) > 0.008) {
    return { error: `مقاس الصورة ${w}×${h} — يجب أن تكون بنسبة 4:5 مثل الإنفوجرافيك (1080×1350).` };
  }
  if (w < 800) return { error: `الصورة صغيرة (${w}×${h}) — المطلوب 1080×1350 (أو 800×1000 على الأقل).` };
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, 1080, 1350);
  return { dataUrl: canvas.toDataURL('image/jpeg', 0.92), width: w, height: h };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.prepareInfographicBackgroundUpload = prepareInfographicBackgroundUpload;
}
if (typeof module !== 'undefined' && module.exports) module.exports = prepareInfographicBackgroundUpload;

;if (typeof prepareInfographicBackgroundUpload === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'prepareInfographicBackgroundUpload')) window.prepareInfographicBackgroundUpload = prepareInfographicBackgroundUpload; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/prepare-infographic-background-upload.js:", qnaErr); }
;try {
// v3.11.00 — grey «⬆️ رفع خلفية الإنفوجرافيك» under «✨ توليد الصورة» in the generator preview
// (Hasan 2026-10-17: two options — generate a background, or upload a ready 4:5 background).
// The picture is checked / sized by prepare-infographic-background-upload.js, then stored and applied
// exactly like a generated plate (/api/infographics/ai-background/save → applyGeneratedBackgroundChoice),
// so it appears in the backgrounds list, the export and the archive the same way.
// options: { setStatus(text, kind), onApplied(item) } — returns the button element.
function createAiBackgroundUploadButton(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const status = (text, kind) => { if (typeof opts.setStatus === 'function') opts.setStatus(text, kind); };
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'aiBgUploadBackground';
  button.className = 'ai-bg-gen__upload';
  button.textContent = '⬆️ رفع خلفية الإنفوجرافيك';
  button.title = 'صورة جاهزة بنسبة 4:5 (1080×1350) — تُستخدم كخلفية كاملة للإنفوجرافيك';
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/jpeg,image/png,image/webp';
  input.hidden = true;
  button.append(input);
  button.addEventListener('click', (event) => { if (event.target !== input && !button.disabled) input.click(); });
  input.addEventListener('change', async () => {
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    button.disabled = true;
    status('⏳ جارٍ فحص الصورة…', 'busy');
    const prepared = await QNA.prepareInfographicBackgroundUpload(file);
    if (prepared.error) {
      button.disabled = false;
      status(`❌ ${prepared.error}`, 'error');
      return;
    }
    status('⏳ جارٍ حفظ الخلفية…', 'busy');
    const name = String(file.name || '').replace(/\.[^.]+$/, '').slice(0, 50);
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/save', {
      imageData: prepared.dataUrl,
      nameAr: `خلفية مرفوعة${name ? ' — ' + name : ''}`,
      prompt: '',
      provider: 'upload',
      model: 'upload',
      officialSources: []
    });
    button.disabled = false;
    if (!result.ok || !result.data || !result.data.success) {
      status(`❌ ${(result.data && result.data.error) || 'تعذر حفظ الخلفية.'}`, 'error');
      return;
    }
    const item = QNA.applyGeneratedBackgroundChoice(result.data.background);
    status('✅ تم استخدام الخلفية المرفوعة.', 'ok');
    if (typeof opts.onApplied === 'function') opts.onApplied(item);
  });
  return button;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundUploadButton = createAiBackgroundUploadButton;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundUploadButton;

;if (typeof createAiBackgroundUploadButton === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createAiBackgroundUploadButton')) window.createAiBackgroundUploadButton = createAiBackgroundUploadButton; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/create-ai-background-upload-button.js:", qnaErr); }
;try {
// v3.10.70 — Builds the final Instagram plate (1080×1350, 4:5) in the browser:
//  • upper two thirds: clean and empty — the light paper texture («خلفية موحدة»), tinted with the
//    light colour the editor picked (grey / blue / green / beige…), so black and dark text stay clear;
//  • the image band (default the lower third): the AI scene, scaled to fill the band edge to edge and
//    faded softly into the clean colour wherever it meets it — no hard line. Nothing of the scene is
//    ever drawn outside the band.
//  • v3.10.75 position: 'bottom' (default, clean area above), 'top' (clean area below),
//    'middle' (clean areas above and below, both edges faded). band = the image's share of the height.
// options: { sceneSrc, backdropHex? (null = texture as it is), band (0.2–0.6, default 1/3), position?,
//            saturation? (0–2, 1 = unchanged; v3.10.76, scene only), zoom (1–1.6), fade (0.1–0.7 of the band), offsetY (px, + moves the scene down; clamped
//            since v3.10.74 so the scene always reaches the bottom edge — never an empty strip below),
//            textureSrc?, width?, height?, type?, quality? }
// v3.10.77: layout 'full' = the model painted the whole 4:5 background (subject + clean area);
// it is only fitted to 1080×1350 (cover, centred) with the saturation — no mask, no cut.
// Resolves to a data URL (JPEG by default).
async function compositeAiBackgroundPlate(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  // v3.10.84: «صورة كاملة» goes to the resizer so «ارتفاع الصورة» keeps working after generation.
  if (opts.layout === 'full' && typeof QNA.compositeFullAiBackgroundPlate === 'function') return QNA.compositeFullAiBackgroundPlate(opts);
  const W = opts.width || 1080;
  const H = opts.height || 1350;
  const textureSrc = opts.textureSrc || '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png';
  const [texture, scene] = await Promise.all([QNA.loadImageElement(textureSrc), QNA.loadImageElement(opts.sceneSrc)]);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (opts.layout === 'full') {
    const fScale = Math.max(W / scene.naturalWidth, H / scene.naturalHeight);
    const fw = scene.naturalWidth * fScale;
    const fh = scene.naturalHeight * fScale;
    const fullSaturation = Math.max(0, Math.min(2, Number(opts.saturation) >= 0 ? Number(opts.saturation) : 1));
    ctx.imageSmoothingQuality = 'high';
    if (fullSaturation !== 1) ctx.filter = `saturate(${fullSaturation})`;
    ctx.drawImage(scene, (W - fw) / 2, (H - fh) / 2, fw, fh);
    ctx.filter = 'none';
    return canvas.toDataURL(opts.type || 'image/jpeg', opts.quality || 0.92);
  }
  const tScale = Math.max(W / texture.naturalWidth, H / texture.naturalHeight);
  const tw = texture.naturalWidth * tScale;
  const th = texture.naturalHeight * tScale;
  if (opts.backdropHex) {
    ctx.fillStyle = opts.backdropHex;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = 0.5;
    ctx.drawImage(texture, (W - tw) / 2, (H - th) / 2, tw, th);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  } else {
    ctx.drawImage(texture, (W - tw) / 2, (H - th) / 2, tw, th);
  }

  const band = Math.max(0.2, Math.min(0.6, Number(opts.band) || 1 / 3));
  const zoom = Math.max(1, Math.min(2, Number(opts.zoom) || 1));
  const fade = Math.max(0.05, Math.min(0.8, Number(opts.fade) || 0.35));
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const bandH = H * band;
  const bandTop = position === 'top' ? 0 : (position === 'middle' ? (H - bandH) / 2 : H - bandH);
  const bandBottom = bandTop + bandH;
  const fit = Math.max(W / scene.naturalWidth, bandH / scene.naturalHeight) * zoom;
  const sw = scene.naturalWidth * fit;
  const sh = scene.naturalHeight * fit;
  const sx = (W - sw) / 2;
  // The scene always covers the whole band: its bottom never rises above the band's bottom edge
  // (v3.10.74 — no empty strip under the image) and its top never drops below the band's top.
  const lowest = bandBottom - sh;
  const sy = Math.max(lowest, Math.min(lowest + (Number(opts.offsetY) || 0), bandTop));

  const layer = document.createElement('canvas');
  layer.width = W;
  layer.height = H;
  const lctx = layer.getContext('2d');
  lctx.imageSmoothingQuality = 'high';
  const saturation = Math.max(0, Math.min(2, Number(opts.saturation) >= 0 ? Number(opts.saturation) : 1));
  if (saturation !== 1) lctx.filter = `saturate(${saturation})`;
  lctx.drawImage(scene, sx, sy, sw, sh);
  lctx.filter = 'none';
  lctx.globalCompositeOperation = 'destination-in';
  // Soft edge only where the image meets the clean area (canvas edges stay sharp).
  const edge = bandH * (position === 'middle' ? Math.min(fade, 0.5) : fade);
  const fadeTop = position !== 'top';
  const fadeBottom = position !== 'bottom';
  const gradient = lctx.createLinearGradient(0, bandTop, 0, bandBottom);
  const e = edge / bandH;
  gradient.addColorStop(0, fadeTop ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
  gradient.addColorStop(Math.min(e, 1), 'rgba(0,0,0,1)');
  gradient.addColorStop(Math.max(1 - e, Math.min(e, 1)), 'rgba(0,0,0,1)');
  gradient.addColorStop(1, fadeBottom ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
  lctx.fillStyle = gradient;
  lctx.fillRect(0, bandTop, W, bandH);
  lctx.globalCompositeOperation = 'destination-out';
  lctx.fillStyle = '#000';
  if (bandTop > 0) lctx.fillRect(0, 0, W, bandTop);
  if (bandBottom < H) lctx.fillRect(0, bandBottom, W, H - bandBottom);

  ctx.drawImage(layer, 0, 0);
  return canvas.toDataURL(opts.type || 'image/jpeg', opts.quality || 0.92);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.compositeAiBackgroundPlate = compositeAiBackgroundPlate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = compositeAiBackgroundPlate;

;if (typeof compositeAiBackgroundPlate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'compositeAiBackgroundPlate')) window.compositeAiBackgroundPlate = compositeAiBackgroundPlate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/composite-ai-background-plate.js:", qnaErr); }
;try {
// v3.10.77 — Checks that the clean text area of a finished plate is really light (the model paints
// it itself in the «صورة كاملة» layout). Samples the area outside the image band and returns
// { luminance (0–255 average), ok (≥ 205) }. Used only to warn the editor, never to block.
// options: { src, position ('bottom'|'middle'|'top'), band (0.2–0.6) }
async function measurePlateCleanArea(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const img = await QNA.loadImageElement(opts.src);
  const W = 108;
  const H = 135;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, W, H);
  const band = Math.max(0.2, Math.min(0.6, Number(opts.band) || 1 / 3));
  const margin = 0.08; // keep away from the soft join
  const ranges = {
    bottom: [[0, 1 - band - margin]],
    top: [[band + margin, 1]],
    middle: [[0, (1 - band) / 2 - margin], [(1 + band) / 2 + margin, 1]]
  }[opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom'];
  let sum = 0;
  let count = 0;
  ranges.forEach(([from, to]) => {
    const y0 = Math.max(0, Math.floor(from * H));
    const y1 = Math.min(H, Math.ceil(to * H));
    if (y1 <= y0) return;
    const data = ctx.getImageData(0, y0, W, y1 - y0).data;
    for (let i = 0; i < data.length; i += 4) {
      sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      count += 1;
    }
  });
  const luminance = count ? sum / count : 255;
  return { luminance, ok: luminance >= 205 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measurePlateCleanArea = measurePlateCleanArea;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measurePlateCleanArea;

;if (typeof measurePlateCleanArea === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'measurePlateCleanArea')) window.measurePlateCleanArea = measurePlateCleanArea; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/measure-plate-clean-area.js:", qnaErr); }
;try {
// v3.10.77 — The fixed generation rules, in Arabic, shown in the window («قواعد التوليد الثابتة»).
// They describe what the server adds to EVERY prompt (build-ai-background-full-prompt.js /
// build-ai-background-prompt.js); keep the two in step when a rule changes.
function getAiBackgroundRulesAr() {
  return [
    'صورة واحدة كاملة بمقاس إنستغرام (4:5)، وليست شريطاً يُقص أو يُلصق.',
    'المشهد في موضعه فقط (أسفل / وسط / أعلى) وبالارتفاع المختار، والباقي مساحة فاتحة هادئة بلون المساحة النظيفة للنص.',
    'اندماج تدريجي ناعم (ضوء، ضباب، سديم) بين المشهد والمساحة النظيفة — بلا خط فاصل ولا مستطيل ولا إطار، وفي «وسط» من الأعلى والأسفل معاً بلا قص لأي عنصر.',
    'خلفية واحدة متصلة لكامل الإنفوجرافيك: نفس اللون والإضاءة والجو (والزخرفة الخفيفة إن وُجدت) خلف المشهد وفوقه وتحته — لا تُرسم صورة أو شريط أو لوحة منفصلة للمشهد، ولا يظهر أي خط أو تغيّر في اللون عبر الصورة.',
    'لون المساحة النظيفة من عائلة ألوان الصورة نفسها: صورة ذهبية دافئة ← مساحة كريمية دافئة، لا خلفية زرقاء باردة مع صورة ذهبية.',
    'المشهد كامل: لا يُقطع أي معلم أو مبنى أو عملة أو شعار عند حواف الصورة.',
    'كل مبنى يظهر كاملاً من قاعدته إلى أعلى سقفه أو برجه وبجانبيه، مع مسافة حوله؛ وإذا كان المبنى عالياً يُصغَّر المشهد كله ليتسع له.',
    'بدون نصوص أو حروف أو أرقام أو شعارات أو علامات مائية؛ والأعلام فقط عند السماح بها وحين تكون جزءاً حقيقياً من المكان.',
    'بدون أشخاص أو وجوه — صور المسؤولين لا تُولَّد أبداً.',
    'الثوب القطري (الياقة) كلما ظهر: ياقة قميص مدببة صلبة بقاعدة عالية مشدودة حول الرقبة، وفتحة أزرار أمامية حتى منتصف الصدر بأزرار ظاهرة، وخياطة نظيفة على أطراف الياقة والفتحة، وبدون كركوشة أو شرّابة أو حبل.',
    'المباني والمعالم الحقيقية تُرسم كما تصفها مصادرها الرسمية وصورها الرسمية عند تفعيل التحقق — بلا أي برج أو مبنى أو أفق غير موجود في المكان.',
    'ألوان أنيقة متناسقة مع المساحة النظيفة، ويُسمح بلمسة عنابي #8A1538 عند الحاجة فقط.'
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAiBackgroundRulesAr = getAiBackgroundRulesAr;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getAiBackgroundRulesAr;

;if (typeof getAiBackgroundRulesAr === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getAiBackgroundRulesAr')) window.getAiBackgroundRulesAr = getAiBackgroundRulesAr; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/get-ai-background-rules-ar.js:", qnaErr); }
;try {
// v3.10.70 — Loads the saved AI plates from the server into window.QNA.generatedInfographicBackgrounds
// in the same shape as get-infographic-backgrounds.js entries (type 'landmark', generated: true).
async function fetchGeneratedBackgrounds() {
  const QNA = window.QNA || {};
  const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/list');
  const list = result.ok && Array.isArray(result.data.backgrounds) ? result.data.backgrounds : [];
  window.QNA.generatedInfographicBackgrounds = list.map((item) => ({
    id: item.id,
    nameAr: `✨ ${item.nameAr}`,
    nameEn: 'AI background',
    filename: item.file,
    url: item.url,
    type: 'landmark',
    generated: true
  }));
  return window.QNA.generatedInfographicBackgrounds;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchGeneratedBackgrounds = fetchGeneratedBackgrounds;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchGeneratedBackgrounds;

;if (typeof fetchGeneratedBackgrounds === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fetchGeneratedBackgrounds')) window.fetchGeneratedBackgrounds = fetchGeneratedBackgrounds; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/fetch-generated-backgrounds.js:", qnaErr); }
;try {
// v3.10.70 — Wiring only: wraps window.getInfographicBackgrounds so the saved AI plates are listed
// after the built-in ones. The original list function is called unchanged; the dropdown and
// findInfographicBackground() then know the AI plates without being edited. Loads the saved
// list once on start. Load right after get-infographic-backgrounds.js and fetch-generated-backgrounds.js.
function installGeneratedBackgroundsLookup() {
  const original = window.getInfographicBackgrounds;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: getInfographicBackgrounds missing'); return; }
  if (original.qnaGeneratedWrapped) return;
  const wrapped = function getInfographicBackgroundsWithGenerated() {
    const base = original.apply(this, arguments) || [];
    const extra = (window.QNA && window.QNA.generatedInfographicBackgrounds) || [];
    const known = new Set(base.map((item) => item.id));
    return base.concat(extra.filter((item) => item && !known.has(item.id)));
  };
  wrapped.qnaGeneratedWrapped = true;
  window.getInfographicBackgrounds = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBackgrounds = wrapped;
  if (typeof window.QNA.fetchGeneratedBackgrounds === 'function') {
    window.QNA.fetchGeneratedBackgrounds().catch((error) => console.warn('[QNA] ai-background list not loaded', error));
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneratedBackgroundsLookup = installGeneratedBackgroundsLookup;
  installGeneratedBackgroundsLookup();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneratedBackgroundsLookup;

;if (typeof installGeneratedBackgroundsLookup === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installGeneratedBackgroundsLookup')) window.installGeneratedBackgroundsLookup = installGeneratedBackgroundsLookup; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-generated-backgrounds-lookup.js:", qnaErr); }
;try {
// v3.10.70 — Moves the AI plates in the «خلفية الإنفوجرافيك» dropdown into their own group
// «— خلفيات مولّدة بالذكاء الاصطناعي —» at the end, and adds any that are missing. Keeps the selection.
function groupGeneratedBackgroundOptions(select) {
  if (!select) return;
  const generated = (window.QNA && window.QNA.generatedInfographicBackgrounds) || [];
  const current = select.value;
  let group = select.querySelector('optgroup[data-ai-generated="1"]');
  if (!generated.length) { if (group) group.remove(); return; }
  if (!group) {
    group = document.createElement('optgroup');
    group.dataset.aiGenerated = '1';
    group.label = '— خلفيات مولّدة بالذكاء الاصطناعي —';
    select.appendChild(group);
  }
  generated.forEach((item) => {
    let option = Array.from(select.options).find((opt) => opt.value === item.id);
    if (!option) {
      option = document.createElement('option');
      option.value = item.id;
      option.textContent = item.nameAr;
    }
    group.appendChild(option);
  });
  if (current) select.value = current;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.groupGeneratedBackgroundOptions = groupGeneratedBackgroundOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = groupGeneratedBackgroundOptions;

;if (typeof groupGeneratedBackgroundOptions === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'groupGeneratedBackgroundOptions')) window.groupGeneratedBackgroundOptions = groupGeneratedBackgroundOptions; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/group-generated-background-options.js:", qnaErr); }
;try {
// v3.10.70 — Asks the server once whether this user may generate (admin only for now) and which
// providers run here. Resolves to { allowed, providers, error } and caches it for the page.
async function checkAiBackgroundAccess(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  if (!opts.force && QNA.aiBackgroundAccess) return QNA.aiBackgroundAccess;
  const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/status');
  const access = {
    allowed: result.ok && result.data && result.data.success === true,
    providers: (result.data && result.data.providers) || [],
    maxImages: (result.data && result.data.maxImages) || 4,
    styles: (result.data && result.data.styles) || [],
    error: result.ok ? '' : (result.data && result.data.error) || ''
  };
  if (result.status !== 0) window.QNA.aiBackgroundAccess = access;
  return access;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkAiBackgroundAccess = checkAiBackgroundAccess;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkAiBackgroundAccess;

;if (typeof checkAiBackgroundAccess === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'checkAiBackgroundAccess')) window.checkAiBackgroundAccess = checkAiBackgroundAccess; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/check-ai-background-access.js:", qnaErr); }
;try {
// v3.10.70 — After a plate is saved: adds it to the AI list, puts it in the dropdown (if shown)
// and applies it to the current infographic through the existing applyInfographicBackground().
function applyGeneratedBackgroundChoice(entry) {
  if (!entry || !entry.id) { console.warn('[QNA] ai-background: nothing to apply'); return null; }
  window.QNA = window.QNA || {};
  const item = {
    id: entry.id,
    nameAr: `✨ ${entry.nameAr}`,
    nameEn: 'AI background',
    filename: entry.file,
    url: entry.url,
    type: 'landmark',
    generated: true
  };
  const list = window.QNA.generatedInfographicBackgrounds || [];
  window.QNA.generatedInfographicBackgrounds = [item].concat(list.filter((old) => old.id !== item.id));
  const select = document.getElementById('infographicBackgroundSelect');
  if (select && typeof window.QNA.groupGeneratedBackgroundOptions === 'function') {
    window.QNA.groupGeneratedBackgroundOptions(select);
  }
  if (typeof window.applyInfographicBackground === 'function') window.applyInfographicBackground(item.id);
  else console.warn('[QNA] ai-background: applyInfographicBackground missing');
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyGeneratedBackgroundChoice = applyGeneratedBackgroundChoice;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyGeneratedBackgroundChoice;

;if (typeof applyGeneratedBackgroundChoice === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyGeneratedBackgroundChoice')) window.applyGeneratedBackgroundChoice = applyGeneratedBackgroundChoice; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/apply-generated-background-choice.js:", qnaErr); }
;try {
// v3.10.80 — Extra lines under «✅ تم الاعتماد على المصادر الرسمية» in the generator window, so the
// editor sees exactly what the image model was told about the real place:
//   «العناصر الحقيقية» (keyFeatures), «غير موجود في المكان — ممنوع رسمه» (notPresent),
//   «صور رسمية أُرسلت للنموذج» (photos, linked to their official pages) or a note when none was usable.
// Returns a DocumentFragment (empty when there is nothing to add).
function renderOfficialCheckDetails(check) {
  const fragment = document.createDocumentFragment();
  if (!check || !check.found) return fragment;
  const line = (label, items) => {
    const values = (Array.isArray(items) ? items : []).map((item) => String(item || '').trim()).filter(Boolean);
    if (!values.length) return;
    const row = document.createElement('div');
    row.className = 'ai-bg-gen__official-extra';
    const strong = document.createElement('strong');
    strong.textContent = `${label}: `;
    row.append(strong, document.createTextNode(values.join(' · ')));
    fragment.appendChild(row);
  };
  // v3.10.89: what the official check recognised in the editor's reference image.
  line('🔎 تم التعرف من الصورة المرجعية', check.identifiedFromReference ? [check.identifiedFromReference] : []);
  line('العناصر الحقيقية', check.keyFeatures);
  line('غير موجود في المكان — ممنوع رسمه', check.notPresent);
  if (Array.isArray(check.photos)) {
    const row = document.createElement('div');
    row.className = 'ai-bg-gen__official-extra';
    if (!check.photos.length) {
      row.textContent = '📷 لم تُتح صورة رسمية صالحة من هذه المصادر — اعتمد النموذج على الوصف فقط، راجع الصورة جيداً.';
      row.dataset.kind = 'warn';
    } else {
      row.appendChild(document.createTextNode(`📷 صور رسمية أُرسلت للنموذج كمرجع (${check.photos.length}): `));
      check.photos.forEach((photo, index) => {
        const link = document.createElement('a');
        link.href = photo.pageUrl || photo.photoUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `صورة ${index + 1}`;
        if (index) row.appendChild(document.createTextNode(' · '));
        row.appendChild(link);
      });
    }
    fragment.appendChild(row);
  }
  return fragment;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderOfficialCheckDetails = renderOfficialCheckDetails;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderOfficialCheckDetails;

;if (typeof renderOfficialCheckDetails === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderOfficialCheckDetails')) window.renderOfficialCheckDetails = renderOfficialCheckDetails; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/render-official-check-details.js:", qnaErr); }
;try {
// v3.11.49 — Hasan (2026-10-19): «الساعة الذهبية» is the default «الإضاءة والوقت» in «توليد صورة الخلفية»
// (was «تلقائي»). Returns the light effect id the generator window starts with.
function getAiBackgroundDefaultLight() {
  return 'golden';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAiBackgroundDefaultLight = getAiBackgroundDefaultLight;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getAiBackgroundDefaultLight;

;if (typeof getAiBackgroundDefaultLight === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getAiBackgroundDefaultLight')) window.getAiBackgroundDefaultLight = getAiBackgroundDefaultLight; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/get-ai-background-default-light.js:", qnaErr); }
;try {
// Keep the established choice handlers while presenting one compact native menu.
function compactAiBackgroundControl(row, key) {
  if (!row || !row.parentElement) { console.warn('[QNA] Background choice row missing'); return; }
  const buttons = Array.from(row.querySelectorAll('button'));
  if (!buttons.length) { console.warn('[QNA] Background choices missing:', row.id); return; }
  const select = document.createElement('select');
  select.id = row.id + 'Select';
  select.className = 'ai-bg-gen__input ai-bg-gen__compact-select';
  buttons.forEach((button) => {
    const option = document.createElement('option');
    option.value = button.dataset[key];
    option.textContent = Array.from(button.children).length
      ? Array.from(button.children).map((part) => part.textContent.trim()).join(' — ')
      : button.textContent.trim();
    option.selected = button.classList.contains('is-active');
    select.appendChild(option);
  });
  select.addEventListener('change', () => {
    const button = buttons.find((item) => item.dataset[key] === select.value);
    if (button) button.click();
    else console.warn('[QNA] Unknown background choice:', select.value);
  });
  row.hidden = true;
  row.classList.add('ai-bg-gen__compact-source');
  row.parentElement.appendChild(select);
  row.parentElement.htmlFor = select.id;
}
window.QNA = window.QNA || {};
window.QNA.compactAiBackgroundControl = compactAiBackgroundControl;

;if (typeof compactAiBackgroundControl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'compactAiBackgroundControl')) window.compactAiBackgroundControl = compactAiBackgroundControl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/compact-ai-background-control.js:", qnaErr); }
;try {
// v3.14.76 — «نموذج التحقق»: a small menu under «التحقق من المصادر الرسمية» in the AI background window.
// Helium (default since v3.14.207) · Argon (fast) · Hydrogen (back in v3.14.245, Hasan) · Neon · Carbon (most careful, slowest). Same list as the server
// (server/infographics/ai-background/research-model-choices.js), which checks the value again.
// The last choice is remembered in this browser only. Returns { wrap, select }.
function createResearchModelSelect() {
  const choices = [
    { id: 'gemini-helium', label: 'Helium (افتراضي)' },
    { id: 'gemini-4-argon', label: 'Argon — سريع' },
    { id: 'gemini-4-hydrogen', label: 'Hydrogen' },
    { id: 'gemini-4-neon', label: 'Neon' },
    { id: 'gemini-4-carbon', label: 'Carbon — الأدق والأبطأ' }
  ];
  // v3.14.245: new key — every browser starts again from Helium (an old saved Hydrogen from before v3.14.207 must not come back as the default)
  const storageKey = 'qna.aiBackground.researchModel.v245';
  const wrap = document.createElement('label');
  wrap.className = 'ai-bg-gen__check ai-bg-gen__research-model';
  const select = document.createElement('select');
  select.id = 'aiBgResearchModel';
  select.className = 'ai-bg-gen__input ai-bg-gen__research-model-select';
  choices.forEach((choice) => select.appendChild(new Option(choice.label, choice.id)));
  let saved = '';
  try { saved = window.localStorage.getItem(storageKey) || ''; } catch (error) { saved = ''; }
  select.value = choices.some((choice) => choice.id === saved) ? saved : choices[0].id;
  select.addEventListener('change', () => {
    try { window.localStorage.setItem(storageKey, select.value); } catch (error) { /* private window: not remembered */ }
  });
  const text = document.createElement('span');
  text.textContent = 'نموذج التحقق:';
  text.title = 'نموذج Gemini الذي يتحقق من المصادر الرسمية';
  wrap.append(text, select);
  return { wrap, select };
}

window.QNA = window.QNA || {};
window.QNA.createResearchModelSelect = createResearchModelSelect;

;if (typeof createResearchModelSelect === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createResearchModelSelect')) window.createResearchModelSelect = createResearchModelSelect; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/create-research-model-select.js:", qnaErr); }
;try {
// v3.14.211 — «تحديد منطقة»: shows the ORIGINAL picture over the preview and lets the editor drag a box on it.
// The box is kept as shares of the picture ({ x, y, w, h }, 0–1), so it stays exact whatever the height slider moved.
// options: { container (preview box), src, area?, onChange(area | null) }. Returns { stop() }.
function pickAiBackgroundEditArea(options) {
  const opts = options || {};
  if (!opts.container || !opts.src) { console.warn('[QNA] edit area: preview missing'); return { stop() {} }; }
  const layer = document.createElement('div');
  layer.className = 'ai-bg-gen__area';
  layer.id = 'aiBgEditArea';
  const frame = document.createElement('div');
  frame.className = 'ai-bg-gen__area-frame';
  const img = document.createElement('img');
  img.src = opts.src;
  img.alt = '';
  img.draggable = false;
  const box = document.createElement('div');
  box.className = 'ai-bg-gen__area-box';
  const hint = document.createElement('div');
  hint.className = 'ai-bg-gen__area-hint';
  hint.textContent = 'اسحب لتحديد الجزء المطلوب تعديله';
  frame.append(img, box);
  layer.append(frame, hint);
  opts.container.appendChild(layer);
  const draw = (area) => {
    box.hidden = !area;
    hint.hidden = Boolean(area);
    if (area) Object.assign(box.style, { left: `${area.x * 100}%`, top: `${area.y * 100}%`, width: `${area.w * 100}%`, height: `${area.h * 100}%` });
  };
  draw(opts.area || null);
  let start = null;
  let current = opts.area || null;
  const at = (event) => {
    const r = frame.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (event.clientY - r.top) / r.height)) };
  };
  frame.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    if (!img.naturalWidth || !frame.clientHeight) return; // picture still loading
    start = at(event);
    current = null; // a click without a drag clears the box
    try { frame.setPointerCapture(event.pointerId); } catch (error) { /* the drag still works inside the frame */ }
  });
  frame.addEventListener('pointermove', (event) => {
    if (!start) return;
    const p = at(event);
    current = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    draw(current);
  });
  const end = () => {
    if (!start) return;
    start = null;
    if (!current || current.w < 0.02 || current.h < 0.02) current = null; // a click clears the box
    draw(current);
    if (typeof opts.onChange === 'function') opts.onChange(current);
  };
  frame.addEventListener('pointerup', end);
  frame.addEventListener('pointercancel', end);
  return { stop() { layer.remove(); } };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickAiBackgroundEditArea = pickAiBackgroundEditArea;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickAiBackgroundEditArea;

;if (typeof pickAiBackgroundEditArea === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'pickAiBackgroundEditArea')) window.pickAiBackgroundEditArea = pickAiBackgroundEditArea; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/pick-ai-background-edit-area.js:", qnaErr); }
;try {
// v3.14.211 — «✏️ تعديل الصورة» right under the generated picture (Hasan, 2026-12-22): a text box, quick requests, an optional
// marked area, and «تعديل». The original stays; every edit comes back as a new version in the row of small pictures.
// options: { preview, getImage() → selected image | null, isBusy(), run({ instruction, area }) → Promise<boolean> }
// Returns { element, refresh() } — refresh() after the selected picture changed (drops the marked area) or busy changed.
function createAiBackgroundEditPanel(options) {
  const opts = options || {};
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    if (tag === 'button') node.type = 'button';
    return node;
  };
  const panel = make('section', 'ai-bg-gen__edit');
  panel.id = 'aiBgEditPanel';
  panel.hidden = true;
  const title = make('label', 'ai-bg-gen__label', '✏️ تعديل الصورة — Nano Banana 3');
  title.htmlFor = 'aiBgEditText';
  const text = make('textarea', 'ai-bg-gen__input ai-bg-gen__edit-text');
  text.id = 'aiBgEditText';
  text.rows = 2;
  text.maxLength = 1000;
  text.placeholder = 'مثال: أضف قوارب شراعية أمام الأبراج';
  const quick = make('div', 'ai-bg-gen__chips');
  quick.id = 'aiBgEditQuick';
  [
    ['إزالة عنصر', 'احذف '],
    ['تغيير الإضاءة', 'غيّر الإضاءة إلى ساعة ذهبية هادئة'],
    ['تبسيط الخلفية', 'بسّط الخلفية واحذف التفاصيل الصغيرة المشتتة'],
    ['تفتيح مساحة النص', 'اجعل المساحة المخصصة للنص أفتح وأنظف']
  ].forEach(([label, request]) => {
    const chip = make('button', 'ai-bg-gen__chip', label);
    chip.addEventListener('click', () => {
      text.value = label === 'إزالة عنصر' && area ? 'احذف العنصر الموجود في المنطقة المحددة' : request;
      text.focus();
      text.setSelectionRange(text.value.length, text.value.length);
      update();
    });
    quick.appendChild(chip);
  });
  const row = make('div', 'ai-bg-gen__edit-row');
  const mark = make('button', 'ai-bg-gen__btn ai-bg-gen__btn--ghost');
  mark.id = 'aiBgEditMark';
  const send = make('button', 'ai-bg-gen__btn ai-bg-gen__btn--primary', '✏️ تعديل');
  send.id = 'aiBgEditSend';
  row.append(mark, send);
  const hint = make('div', 'ai-bg-gen__hint', 'الأصل يبقى محفوظاً، وكل تعديل يظهر كنسخة جديدة. بدون تحديد يُطبَّق التعديل على الصورة كاملة.');
  panel.append(title, text, quick, row, hint);

  let area = null;
  let picker = null;
  let shown = null;
  const clearArea = () => { if (picker) picker.stop(); picker = null; area = null; };
  const update = () => {
    const busy = Boolean(opts.isBusy && opts.isBusy());
    mark.textContent = picker ? '✕ إلغاء التحديد' : '⬚ تحديد منطقة';
    mark.classList.toggle('is-active', Boolean(picker));
    mark.disabled = busy;
    text.disabled = busy;
    quick.querySelectorAll('button').forEach((chip) => { chip.disabled = busy; });
    send.disabled = busy || text.value.trim().length < 3;
    send.textContent = area ? '✏️ تعديل المنطقة المحددة' : '✏️ تعديل';
  };
  mark.addEventListener('click', () => {
    const image = opts.getImage && opts.getImage();
    if (picker) clearArea();
    else if (image && window.QNA.pickAiBackgroundEditArea) {
      picker = window.QNA.pickAiBackgroundEditArea({ container: opts.preview, src: image.url, onChange: (next) => { area = next; update(); } });
    }
    update();
  });
  text.addEventListener('input', update);
  send.addEventListener('click', async () => {
    const instruction = text.value.trim();
    if (send.disabled || instruction.length < 3) return;
    const done = await opts.run({ instruction, area });
    if (done) { text.value = ''; clearArea(); }
    update();
  });
  const refresh = () => {
    const image = opts.getImage ? opts.getImage() : null;
    panel.hidden = !image;
    if (image !== shown) { shown = image; clearArea(); }
    update();
  };
  // Hidden and idle until the window calls refresh() with its first picture (its state does not exist yet here).
  mark.textContent = '⬚ تحديد منطقة';
  send.disabled = true;
  return { element: panel, refresh };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundEditPanel = createAiBackgroundEditPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundEditPanel;

;if (typeof createAiBackgroundEditPanel === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createAiBackgroundEditPanel')) window.createAiBackgroundEditPanel = createAiBackgroundEditPanel; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/create-ai-background-edit-panel.js:", qnaErr); }
;try {
// v3.10.70 — The «🪄 توليد خلفية للجزء السفلي» window.
// The editor writes what the lower scene should show (buildings, port, desert…), may add a
// reference image, picks the light colour of the clean upper two thirds, the provider (Vertex
// Nano Banana 3 / OpenAI gpt-image-2 when enabled) and how many options. Each result is shown
// already composited as a 1080×1350 Instagram plate; sliders adjust the scene band height, zoom,
// fade and position; «حفظ واستخدام» stores the plate on the server and applies it.
// «التحقق من المصادر الرسمية» (on by default): the server first looks up official sources of a
// real building / landmark (Gemini + Google Search) and the window lists the sources it used.
// options: { onApplied?(item) } — called after the plate is saved and applied.
async function openAiBackgroundGenerator(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const previous = document.getElementById('aiBackgroundGenerator');
  // v3.10.91: a minimized window (maybe still generating) is brought back instead of starting over.
  if (previous && previous.hidden && typeof previous.qnaRestore === 'function') { previous.qnaRestore(); return; }
  if (previous) previous.remove();
  const strayChip = document.getElementById('aiBgMinimizedChip');
  if (strayChip) strayChip.remove();

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const overlay = el('div', 'ai-bg-gen');
  overlay.id = 'aiBackgroundGenerator';
  overlay.dir = 'rtl';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  const box = el('div', 'ai-bg-gen__box');
  const header = el('div', 'ai-bg-gen__header');
  const title = el('div', 'ai-bg-gen__title', '🪄 توليد صورة الخلفية');
  const close = el('button', 'ai-bg-gen__close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  // v3.10.91: «—» minimizes the window; generation keeps running while the editor works on other parts.
  const minimize = el('button', 'ai-bg-gen__close ai-bg-gen__minimize', '—');
  minimize.type = 'button';
  minimize.id = 'aiBgMinimize';
  minimize.title = 'تصغير — يستمر التوليد';
  minimize.setAttribute('aria-label', 'تصغير');
  const headerButtons = el('div', 'ai-bg-gen__header-buttons');
  headerButtons.append(minimize, close);
  header.append(title, headerButtons);

  const body = el('div', 'ai-bg-gen__body');
  const form = el('div', 'ai-bg-gen__form');
  const stage = el('div', 'ai-bg-gen__stage');

  const field = (labelText, control, hintText) => {
    const wrap = el('label', 'ai-bg-gen__field');
    wrap.appendChild(el('span', 'ai-bg-gen__label', labelText));
    wrap.appendChild(control);
    if (hintText) wrap.appendChild(el('span', 'ai-bg-gen__hint', hintText));
    return wrap;
  };

  const providerSelect = el('select', 'ai-bg-gen__input');
  providerSelect.id = 'aiBgProvider';
  const prompt = el('textarea', 'ai-bg-gen__input ai-bg-gen__prompt');
  prompt.id = 'aiBgPrompt';
  prompt.rows = 4;
  prompt.maxLength = 1000;
  prompt.placeholder = 'مثال: أفق الدوحة وأبراج الخليج الغربي في صباح صافٍ، منظر من البحر';
  const countSelect = el('select', 'ai-bg-gen__input');
  countSelect.id = 'aiBgCount';
  [1, 2, 3, 4].forEach((n) => {
    const option = el('option', '', String(n));
    option.value = String(n);
    countSelect.appendChild(option);
  });
  countSelect.value = '2';

  const refInput = el('input');
  refInput.type = 'file';
  refInput.accept = 'image/png,image/jpeg,image/webp';
  refInput.id = 'aiBgReference';
  refInput.className = 'ai-bg-gen__file';
  const refRow = el('div', 'ai-bg-gen__ref');
  const refPick = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--ghost ai-bg-gen__ref-pick', '📎 اختيار أو لصق صورة مرجعية (⌘V)'); // v3.10.87
  refPick.type = 'button';
  const refThumb = el('img', 'ai-bg-gen__ref-thumb');
  refThumb.alt = '';
  refThumb.hidden = true;
  const refClear = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--ghost', '✕ إزالة');
  refClear.type = 'button';
  refClear.hidden = true;
  refRow.append(refPick, refThumb, refClear, refInput);

  const colours = QNA.getAiBackgroundBackdropColors();
  const colourRow = el('div', 'ai-bg-gen__colours');
  colourRow.id = 'aiBgColours';
  colours.forEach((colour) => {
    const chip = el('button', 'ai-bg-gen__colour');
    chip.type = 'button';
    chip.dataset.colour = colour.id;
    chip.title = colour.nameAr;
    chip.style.background = colour.swatch;
    chip.appendChild(el('span', '', colour.nameAr));
    colourRow.appendChild(chip);
  });
  const customColour = el('input', 'ai-bg-gen__colour-custom');
  customColour.type = 'color';
  customColour.id = 'aiBgCustomColour';
  customColour.value = '#E5EEF7';
  customColour.title = 'لون فاتح آخر';
  colourRow.appendChild(customColour);

  // v3.10.77: «صورة كاملة» (default) — the model paints the whole background, no cut;
  // «دمج مع الخلفية» — the v3.10.70 strip merged into the clean texture in the browser.
  const layouts = [
    { id: 'full', nameAr: 'صورة كاملة', hintAr: 'بدون قطع — الموصى به' },
    { id: 'strip', nameAr: 'دمج مع الخلفية', hintAr: 'مشهد يُدمج مع الخلفية الموحدة' }
  ];
  const layoutRow = el('div', 'ai-bg-gen__positions ai-bg-gen__layouts');
  layoutRow.id = 'aiBgLayouts';
  layouts.forEach((item) => {
    const chip = el('button', 'ai-bg-gen__position');
    chip.type = 'button';
    chip.dataset.layout = item.id;
    chip.appendChild(el('strong', '', item.nameAr));
    chip.appendChild(el('small', '', item.hintAr));
    layoutRow.appendChild(chip);
  });
  // v3.10.75: where the image sits; the rest stays clean for text.
  const positions = [
    { id: 'bottom', nameAr: 'أسفل', hintAr: 'النص في الأعلى' },
    { id: 'middle', nameAr: 'وسط', hintAr: 'النص في الأعلى والأسفل' },
    { id: 'top', nameAr: 'أعلى', hintAr: 'النص في الأسفل' }
  ];
  const positionRow = el('div', 'ai-bg-gen__positions');
  positionRow.id = 'aiBgPositions';
  positions.forEach((item) => {
    const chip = el('button', 'ai-bg-gen__position');
    chip.type = 'button';
    chip.dataset.position = item.id;
    chip.appendChild(el('strong', '', item.nameAr));
    chip.appendChild(el('small', '', item.hintAr));
    positionRow.appendChild(chip);
  });

  // v3.10.76: image effects — filled from the server's allow-list after the status check.
  const styleRow = el('div', 'ai-bg-gen__chips');
  styleRow.id = 'aiBgStyles';
  const lightRow = el('div', 'ai-bg-gen__chips');
  lightRow.id = 'aiBgLights';
  // v3.10.78: colour mood of the whole background and optional topic symbols (server allow-list).
  const themeRow = el('div', 'ai-bg-gen__chips');
  themeRow.id = 'aiBgThemes';
  const symbolRow = el('div', 'ai-bg-gen__chips');
  symbolRow.id = 'aiBgSymbols';
  const patternRow = el('div', 'ai-bg-gen__chips');
  patternRow.id = 'aiBgPatterns';
  // v3.10.78: «نوع المشهد» — one scene / two cities or countries merged / background for a real person's photo.
  const compositions = [
    { id: 'single', nameAr: 'مشهد واحد' },
    { id: 'twoCities', nameAr: 'مدينتان أو دولتان' },
    { id: 'hero', nameAr: 'عنصر رمزي في المنتصف' },
    { id: 'portrait', nameAr: 'شخصية مع عناصر' }
  ];
  const compositionRow = el('div', 'ai-bg-gen__chips');
  compositionRow.id = 'aiBgCompositions';
  compositions.forEach((item) => {
    const chip = el('button', 'ai-bg-gen__chip', item.nameAr);
    chip.type = 'button';
    chip.dataset.composition = item.id;
    compositionRow.appendChild(chip);
  });
  const cityBox = el('div', 'ai-bg-gen__cities');
  cityBox.hidden = true;
  const cityA = el('input', 'ai-bg-gen__input');
  cityA.id = 'aiBgCityA';
  cityA.maxLength = 60;
  cityA.placeholder = 'المدينة / الدولة الأولى (يمين) — مثال: الدوحة';
  const cityB = el('input', 'ai-bg-gen__input');
  cityB.id = 'aiBgCityB';
  cityB.maxLength = 60;
  cityB.placeholder = 'المدينة / الدولة الثانية (يسار) — مثال: لندن';
  cityBox.append(cityA, cityB);
  const portraitBox = el('div', 'ai-bg-gen__portrait');
  portraitBox.hidden = true;
  const sideRow = el('div', 'ai-bg-gen__chips');
  sideRow.id = 'aiBgPortraitSide';
  [{ id: 'right', nameAr: 'الشخصية يمين' }, { id: 'left', nameAr: 'الشخصية يسار' }].forEach((item) => {
    const chip = el('button', 'ai-bg-gen__chip', item.nameAr);
    chip.type = 'button';
    chip.dataset.side = item.id;
    sideRow.appendChild(chip);
  });
  portraitBox.append(sideRow, el('span', 'ai-bg-gen__hint', 'تُترك مساحة هادئة لصورة الشخصية الحقيقية، وتُضاف الصورة من خانة الصورة في القالب — لا يرسم الذكاء الاصطناعي الأشخاص أو الوجوه.'));
  const flagsWrap = el('label', 'ai-bg-gen__check');
  const flagsCheck = el('input');
  flagsCheck.type = 'checkbox';
  flagsCheck.id = 'aiBgFlags';
  flagsWrap.append(flagsCheck, el('span', '', 'السماح بالأعلام الحقيقية عندما تكون جزءاً من المكان (مثل أعلام مقر الأمم المتحدة) — راجعها قبل النشر.'));

  const nameInput = el('input', 'ai-bg-gen__input');
  nameInput.type = 'text';
  nameInput.id = 'aiBgName';
  nameInput.maxLength = 80;
  nameInput.placeholder = 'اسم الخلفية في القائمة (مثال: أفق الدوحة صباحاً)';

  const officialWrap = el('label', 'ai-bg-gen__check');
  const officialCheck = el('input');
  officialCheck.type = 'checkbox';
  officialCheck.id = 'aiBgOfficial';
  officialCheck.checked = true;
  officialWrap.append(officialCheck, el('span', '', 'التحقق من المصادر الرسمية للمباني والمعالم الحقيقية (مثل مبنى وزارة التجارة والصناعة) قبل التوليد'));
  // v3.14.76: «نموذج Gemini للتحقق» — Argon (default) / Hydrogen / Neon / Carbon, only used while the check is on.
  const researchModel = QNA.createResearchModelSelect ? QNA.createResearchModelSelect() : null;
  if (!researchModel) console.warn('[QNA] research model menu missing (create-research-model-select.js)');
  if (researchModel) {
    const syncResearchModel = () => { researchModel.select.disabled = !officialCheck.checked; };
    officialCheck.addEventListener('change', syncResearchModel);
    syncResearchModel();
  }
  const officialBox = el('div', 'ai-bg-gen__official');
  officialBox.id = 'aiBgOfficialResult';
  officialBox.hidden = true;

  const generateBtn = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--primary', '✨ توليد');
  generateBtn.type = 'button';
  generateBtn.id = 'aiBgGenerate';
  const status = el('div', 'ai-bg-gen__status');
  status.id = 'aiBgStatus';

  form.append(
    field('مزود التوليد', providerSelect),
    field('وصف الصورة', prompt, 'يُضاف تلقائياً: بدون نصوص أو شعارات أو أشخاص، وأعلى الصورة فاتح ليندمج مع الخلفية.'),
    field('صور مرجعية (اختياري، حتى 4 صور)', refRow, 'للمشهد والأسلوب فقط — لا تُستخدم صور المسؤولين. يمكن نسخ صورة ثم لصقها هنا (⌘V).'),
    field('النمط الفني', styleRow, 'يُطبَّق عند التوليد.'),
    field('الإضاءة والوقت', lightRow, 'يُطبَّق عند التوليد.'),
    field('الطابع اللوني', themeRow, 'يختار لون المساحة النظيفة المناسب تلقائياً.'),
    field('زخرفة خفيفة للمساحة النظيفة', patternRow, 'باهتة جداً مثل العلامة المائية حتى يبقى النص واضحاً.'),
    flagsWrap,
    field('عدد الخيارات', countSelect),
    field('رموز الموضوع (اختياري)', symbolRow),
    field('نوع المشهد', compositionRow),
    cityBox,
    portraitBox,
    field('موضع الصورة', positionRow, 'الصورة تندمج مع الخلفية بدون خط فاصل، والمساحة الباقية نظيفة للنص.'),
    field('طريقة التوليد', layoutRow, 'تُطبَّق عند التوليد.'),
    officialWrap,
    ...(researchModel ? [researchModel.wrap] : []),
    (() => {
      // v3.10.77: the fixed rules the server adds to every prompt, always applied.
      const rules = el('details', 'ai-bg-gen__rules');
      rules.id = 'aiBgRules';
      rules.appendChild(el('summary', '', '📋 قواعد التوليد الثابتة (تُطبَّق دائماً)'));
      const list = el('ul');
      (QNA.getAiBackgroundRulesAr ? QNA.getAiBackgroundRulesAr() : []).forEach((rule) => list.appendChild(el('li', '', rule)));
      rules.appendChild(list);
      return rules;
    })(),
    generateBtn,
    status,
    officialBox
  );

  const results = el('div', 'ai-bg-gen__results');
  results.id = 'aiBgResults';
  const preview = el('div', 'ai-bg-gen__preview');
  const previewImg = el('img', 'ai-bg-gen__preview-img');
  previewImg.id = 'aiBgPreview';
  previewImg.alt = '';
  const previewEmpty = el('div', 'ai-bg-gen__preview-empty', 'ستظهر هنا الخلفية الكاملة بعد التوليد');
  preview.append(previewImg, previewEmpty);
  previewImg.hidden = true;
  // v3.10.84: quick «✨ توليد الصورة» in the middle of the preview (presses the window's own «توليد»).
  const quickBtn = typeof QNA.createAiBackgroundQuickGenerateButton === 'function'
    ? QNA.createAiBackgroundQuickGenerateButton({ onClick: () => generateBtn.click() }) : null;
  // v3.11.00: second option under it — grey «⬆️ رفع خلفية الإنفوجرافيك» (a ready 4:5 background).
  const uploadBtn = typeof QNA.createAiBackgroundUploadButton === 'function'
    ? QNA.createAiBackgroundUploadButton({
      setStatus: (text, kind) => setStatus(text, kind),
      onApplied: (item) => {
        if (typeof opts.onApplied === 'function') {
          try { opts.onApplied(item); } catch (error) { console.warn('[QNA] ai-background onApplied failed', error); }
        }
        shut();
      }
    }) : null;
  const startBox = el('div', 'ai-bg-gen__start');
  if (quickBtn) startBox.appendChild(quickBtn);
  if (uploadBtn) startBox.appendChild(uploadBtn);
  preview.appendChild(startBox);

  const slider = (labelText, id, min, max, step, value, unit) => {
    const wrap = el('label', 'ai-bg-gen__slider');
    const input = el('input');
    input.type = 'range';
    input.id = id;
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    const out = el('span', 'ai-bg-gen__slider-value', `${value}${unit}`);
    input.addEventListener('input', () => { out.textContent = `${input.value}${unit}`; });
    wrap.append(el('span', 'ai-bg-gen__label', labelText), input, out);
    return { wrap, input };
  };
  const bandSlider = slider('ارتفاع الصورة', 'aiBgBand', 20, 60, 1, 38, '%');
  const scaleSlider = slider('تكبير المشهد', 'aiBgScale', 100, 160, 1, 100, '%');
  const fadeSlider = slider('نعومة الدمج', 'aiBgFade', 10, 70, 1, 35, '%');
  const offsetSlider = slider('الموضع العمودي', 'aiBgOffset', 0, 250, 1, 0, 'px');
  const controls = el('div', 'ai-bg-gen__controls');
  const saturationSlider = slider('التشبّع اللوني', 'aiBgSaturation', 0, 200, 5, 100, '%');
  controls.append(bandSlider.wrap, scaleSlider.wrap, offsetSlider.wrap, saturationSlider.wrap);
  // v3.11.73 — Hasan (2026-10-20): «تكبير المشهد» / «الموضع العمودي» did nothing before an image (the preview is only
  // the band guide) — hidden until a «دمج مع الخلفية» result is shown (showMergeSliders), the only case they work.
  [scaleSlider, offsetSlider].forEach((item) => { item.wrap.hidden = true; });
  const saveBtn = el('button', 'ai-bg-gen__btn ai-bg-gen__btn--primary', '💾 حفظ واستخدام كخلفية');
  saveBtn.type = 'button';
  saveBtn.id = 'aiBgSave';
  saveBtn.disabled = true;
  // v3.10.84 (Hasan): «لون المساحة النظيفة» under the preview, above the name and «حفظ واستخدام كخلفية».
  // v3.14.211: «✏️ تعديل الصورة» right under the picture (create-ai-background-edit-panel.js); hidden until there is one.
  const editPanel = typeof QNA.createAiBackgroundEditPanel === 'function'
    ? QNA.createAiBackgroundEditPanel({ preview, getImage: () => state.selected, isBusy: () => state.busy, run: (request) => runEdit(request) })
    : null;
  stage.append(results, preview, ...(editPanel ? [editPanel.element] : []), controls, field('لون المساحة النظيفة', colourRow, 'ألوان فاتحة فقط حتى يبقى النص الأسود والداكن واضحاً.'), field('اسم الخلفية', nameInput), saveBtn);

  body.append(form, stage);
  box.append(header, body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const showOfficial = (check) => {
    officialBox.textContent = '';
    state.officialSources = [];
    if (!check || check.reason === 'off') { officialBox.hidden = true; return; }
    officialBox.hidden = false;
    if (!check.checked) {
      officialBox.dataset.kind = 'warn';
      officialBox.appendChild(el('div', '', `⚠️ تعذر التحقق من المصادر الرسمية: ${check.reason || ''}`));
      return;
    }
    if (!check.found) {
      officialBox.dataset.kind = 'warn';
      officialBox.appendChild(el('div', '', check.note === 'generic'
        ? 'ℹ️ مشهد عام — لا يوجد مبنى أو معلم محدد للتحقق منه.'
        : '⚠️ لم يُعثر على مصدر رسمي لهذا المكان — راجع الصورة جيداً قبل استخدامها.'));
      return;
    }
    officialBox.dataset.kind = 'ok';
    officialBox.appendChild(el('div', 'ai-bg-gen__official-title', `✅ تم الاعتماد على المصادر الرسمية: ${check.subject || ''}`));
    const list = el('ul', 'ai-bg-gen__official-list');
    check.sources.forEach((source) => {
      const item = el('li');
      const link = el('a', '', source.title || source.url);
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.appendChild(link);
      list.appendChild(item);
    });
    officialBox.appendChild(list);
    if (typeof window.QNA.renderOfficialCheckDetails === 'function') officialBox.appendChild(window.QNA.renderOfficialCheckDetails(check));
    state.officialSources = check.sources;
  };

  const state = { officialSources: [], reference: '', images: [], selected: null, provider: '', model: '', plate: '', busy: false, token: 0, colour: colours[0], position: 'bottom', style: 'qna', light: (window.QNA && window.QNA.getAiBackgroundDefaultLight ? window.QNA.getAiBackgroundDefaultLight() : 'auto') /* v3.11.49: golden hour */, layout: 'full', theme: 'none', symbol: 'nosymbol', pattern: 'nopattern', composition: 'single', portraitSide: 'right' };
  const setStatus = (text, kind) => {
    status.textContent = text || '';
    status.dataset.kind = kind || '';
  };

  const onKey = (event) => { if (event.key === 'Escape' && !state.busy && !overlay.hidden) shut(); };
  // v3.10.87: Cmd/Ctrl+V with an image in the clipboard sets the reference image (same path as picking a file).
  const onPaste = (event) => {
    if (overlay.hidden) return; // v3.10.91: minimized — pastes belong to the editor
    const file = typeof QNA.getClipboardImageFile === 'function' ? QNA.getClipboardImageFile(event) : null;
    if (!file) return;
    event.preventDefault();
    try {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      refInput.files = transfer.files;
      refInput.dispatchEvent(new Event('change'));
      setStatus('📋 تم لصق الصورة المرجعية.', 'ok');
    } catch (error) {
      console.warn('[QNA] ai-background paste failed', error);
      setStatus('تعذر لصق الصورة — استخدم «اختيار صورة مرجعية».', 'error');
    }
  };
  document.addEventListener('paste', onPaste);
  // v3.10.91: minimized state — the overlay is hidden (nothing blocks the editor) and a chip shows progress.
  let chip = null;
  let chipTimer = 0;
  let readyWhileMinimized = false;
  const updateChip = () => {
    if (!chip) return;
    if (state.busy) {
      const seconds = Math.floor((Date.now() - (state.busyStarted || Date.now())) / 1000);
      chip.set(`🪄 ⏳ جارٍ التوليد ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`, 'busy');
    } else if (readyWhileMinimized) {
      chip.set(state.selected ? '✅ الصور جاهزة — اضغط للعرض' : '⚠️ انتهى التوليد — اضغط للعرض', 'ready');
    } else {
      chip.set('🪄 توليد صورة الخلفية', '');
    }
  };
  const restore = () => {
    clearInterval(chipTimer);
    if (chip) chip.element.remove();
    chip = null;
    readyWhileMinimized = false;
    overlay.hidden = false;
    overlay.setAttribute('aria-modal', 'true');
  };
  const minimizeWindow = () => {
    overlay.hidden = true;
    overlay.setAttribute('aria-modal', 'false');
    if (!chip && typeof QNA.createAiBackgroundMinimizedChip === 'function') chip = QNA.createAiBackgroundMinimizedChip({ onRestore: restore });
    updateChip();
    clearInterval(chipTimer);
    chipTimer = setInterval(updateChip, 500);
  };
  overlay.qnaRestore = restore;
  minimize.addEventListener('click', minimizeWindow);
  const shut = () => {
    clearInterval(chipTimer);
    if (chip) chip.element.remove();
    chip = null;
    overlay.remove();
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('paste', onPaste);
  };
  close.addEventListener('click', shut);
  overlay.addEventListener('click', (event) => { if (event.target === overlay && !state.busy) shut(); });
  document.addEventListener('keydown', onKey);

  QNA.installAiBackgroundMultipleReferences?.(refInput, refRow, refPick, refThumb, refClear, state, setStatus);
  refPick.addEventListener('click', () => refInput.click());
  refInput.addEventListener('change', async () => {
    const file = refInput.files && refInput.files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { setStatus('الصورة المرجعية أكبر من 8 MB.', 'error'); refInput.value = ''; return; }
    try {
      state.reference = await QNA.readFileAsDataUrl(file);
      refThumb.src = state.reference;
      refThumb.hidden = false;
      refClear.hidden = false;
    } catch (error) {
      setStatus('تعذرت قراءة الصورة المرجعية.', 'error');
    }
  });
  refClear.addEventListener('click', () => {
    state.reference = '';
    refInput.value = '';
    refThumb.hidden = true;
    refClear.hidden = true;
  });

  const markColour = () => {
    colourRow.querySelectorAll('.ai-bg-gen__colour').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.colour === state.colour.id));
    customColour.classList.toggle('is-active', state.colour.id === 'custom');
  };
  const markPosition = () => {
    positionRow.querySelectorAll('.ai-bg-gen__position').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.position === state.position));
  };
  positionRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__position');
    if (!chip) return;
    state.position = chip.dataset.position;
    markPosition();
    if (state.selected && state.selected.layout === 'full') {
      setStatus('ℹ️ في «صورة كاملة» يرسم النموذج الموضع واللون داخل الصورة نفسها، فيُطبَّقان عند التوليد التالي — كل موضع يحتاج صورة جديدة.', 'warn');
    }
    recomposite();
  });
  markPosition();
  colourRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__colour');
    if (!chip) return;
    state.colour = colours.find((colour) => colour.id === chip.dataset.colour) || colours[0];
    markColour();
    if (state.selected && state.selected.layout === 'full') {
      setStatus('ℹ️ في «صورة كاملة» يرسم النموذج الموضع واللون داخل الصورة نفسها، فيُطبَّقان عند التوليد التالي — كل موضع يحتاج صورة جديدة.', 'warn');
    }
    recomposite();
  });
  customColour.addEventListener('input', () => {
    const hex = customColour.value.toUpperCase();
    if (!QNA.isLightBackgroundColor(hex)) {
      setStatus('⚠️ هذا اللون داكن — اختر لوناً أفتح حتى يبقى النص الداكن واضحاً.', 'error');
      return;
    }
    setStatus('', '');
    state.colour = { id: 'custom', nameAr: 'لون مخصص', nameEn: 'light pastel', hex, promptHex: hex };
    markColour();
    recomposite();
  });
  markColour();

  const markLayout = () => {
    layoutRow.querySelectorAll('.ai-bg-gen__position').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.layout === state.layout));
  };
  layoutRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__position');
    if (!chip) return;
    state.layout = chip.dataset.layout;
    markLayout();
  });
  markLayout();
  // Merge-only sliders are hidden for a «صورة كاملة» result (the picture is used whole).
  const showMergeSliders = (layout) => {
    [scaleSlider, fadeSlider, offsetSlider].forEach((item) => { item.wrap.hidden = layout === 'full'; });
  };

  // v3.10.84: before any image, the preview shows where the image will sit and how tall.
  const showGuide = () => {
    if (state.selected || typeof QNA.renderAiBackgroundBandGuide !== 'function') return;
    previewImg.src = QNA.renderAiBackgroundBandGuide({ band: Number(bandSlider.input.value) / 100, position: state.position, backdropHex: state.colour.hex });
    previewImg.hidden = false;
    previewEmpty.hidden = true;
  };
  const recomposite = async () => {
    if (!state.selected) { showGuide(); return; }
    showMergeSliders(state.selected.layout);
    const token = ++state.token;
    try {
      const plate = await QNA.compositeAiBackgroundPlate({
        sceneSrc: state.selected.url,
        layout: state.selected.layout,
        backdropHex: state.colour.hex,
        band: Number(bandSlider.input.value) / 100,
        // v3.10.84: «صورة كاملة» is fitted from the MEASURED subject height to the slider value.
        genBand: state.selected.measuredBand || state.selected.band,
        position: state.selected.layout === 'full' ? state.selected.position : state.position,
        zoom: Number(scaleSlider.input.value) / 100,
        fade: Number(fadeSlider.input.value) / 100,
        offsetY: Number(offsetSlider.input.value),
        saturation: Number(saturationSlider.input.value) / 100
      });
      if (token !== state.token || !overlay.isConnected) return;
      state.plate = plate;
      previewImg.src = plate;
      previewImg.hidden = false;
      previewEmpty.hidden = true;
      saveBtn.disabled = false;
      if (state.selected.layout === 'full' && typeof QNA.measurePlateCleanArea === 'function') {
        const clean = await QNA.measurePlateCleanArea({ src: plate, position: state.selected.position, band: state.selected.band });
        if (token === state.token && !clean.ok) {
          setStatus('⚠️ المساحة المخصصة للنص في هذه الصورة ليست فاتحة بما يكفي — جرّب خياراً آخر أو أعد التوليد.', 'warn');
        }
      }
    } catch (error) {
      console.warn('[QNA] ai-background composite failed', error);
      setStatus('تعذر تركيب الخلفية من الصورة المولّدة.', 'error');
    }
  };
  let timer = 0;
  [bandSlider.input, scaleSlider.input, fadeSlider.input, offsetSlider.input, saturationSlider.input].forEach((input) => {
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(recomposite, 120); });
  });

  const renderResults = () => {
    results.textContent = '';
    if (editPanel) editPanel.refresh();
    state.images.forEach((image, index) => {
      const tile = el('button', 'ai-bg-gen__tile' + (state.selected === image ? ' is-active' : ''));
      tile.type = 'button';
      const img = el('img');
      img.src = image.url;
      img.alt = `خيار ${index + 1}`;
      tile.appendChild(img);
      if (image.editNumber) tile.appendChild(el('span', 'ai-bg-gen__tile-badge', `تعديل ${image.editNumber}`));
      tile.addEventListener('click', () => {
        if (state.editing) return; // v3.14.211: the edit result belongs to the picture it started from
        state.selected = image;
        renderResults();
        recomposite();
      });
      results.appendChild(tile);
    });
  };

  // v3.14.211: one edit of the selected picture → a new version in front; the original stays in the row.
  const runEdit = async (request) => {
    const source = state.selected;
    if (state.busy || !source) return false;
    state.busy = true;
    state.editing = true;
    state.busyStarted = Date.now();
    generateBtn.disabled = true;
    saveBtn.disabled = true;
    editPanel.refresh();
    const progress = typeof QNA.startAiBackgroundProgress === 'function'
      ? QNA.startAiBackgroundProgress({ container: preview, expectedSeconds: 25, workingText: 'جارٍ تعديل الصورة…' }) : { stop() {} };
    setStatus('⏳ جارٍ تعديل الصورة… قد يستغرق من 10 إلى 40 ثانية.', 'busy');
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/edit', {
      imageId: source.id,
      instruction: request.instruction,
      area: request.area || undefined,
      provider: providerSelect.value,
      layout: source.layout,
      position: source.position,
      band: source.measuredBand || source.band,
      allowFlags: flagsCheck.checked
    });
    progress.stop();
    const ok = Boolean(result.ok && result.data && result.data.success && result.data.image);
    if (ok) {
      const image = Object.assign({}, source, result.data.image, { editNumber: (state.editCount = (state.editCount || 0) + 1) });
      delete image.measuredBand;
      if (image.layout === 'full' && typeof QNA.measureAiBackgroundSubjectBand === 'function') {
        try {
          const measured = await QNA.measureAiBackgroundSubjectBand({ src: image.url, position: image.position });
          if (measured.found) image.measuredBand = measured.band;
        } catch (error) { console.warn('[QNA] ai-background height measure failed', error); }
      }
      state.images = [image].concat(state.images).slice(0, 12);
      state.selected = image;
      state.provider = result.data.provider;
      state.model = result.data.model;
    }
    state.busy = false;
    state.editing = false;
    generateBtn.disabled = false;
    saveBtn.disabled = !state.plate;
    if (overlay.hidden) { readyWhileMinimized = true; updateChip(); }
    setStatus(ok ? '✅ تم التعديل — النسخة الجديدة محددة، والأصل ما زال في القائمة.' : `❌ ${(result.data && result.data.error) || 'فشل التعديل.'}`, ok ? 'ok' : 'error');
    renderResults();
    if (ok) recomposite();
    return ok;
  };

  generateBtn.addEventListener('click', async () => {
    if (state.busy) return;
    if (state.referencesReady) await state.referencesReady;
    if (state.busy) return;
    const text = prompt.value.trim();
    // v3.10.89 (Hasan): no generation without a description — a reference image alone is not enough.
    if (text.length < 3) { setStatus(state.reference ? 'اكتب وصفاً للمشهد — الصورة المرجعية وحدها لا تكفي.' : 'اكتب وصفاً للمشهد المطلوب.', 'error'); prompt.focus(); return; }
    if (!providerSelect.value) { setStatus('لا يوجد مزود توليد متاح على هذا الخادم.', 'error'); return; }
    if (state.composition === 'twoCities' && (!cityA.value.trim() || !cityB.value.trim())) {
      setStatus('اكتب اسم المدينة أو الدولة الأولى والثانية.', 'error');
      (cityA.value.trim() ? cityB : cityA).focus();
      return;
    }
    state.busy = true;
    state.busyStarted = Date.now(); // v3.10.91: for the minimized chip timer
    if (editPanel) editPanel.refresh();
    generateBtn.disabled = true;
    saveBtn.disabled = true;
    // v3.10.84: progress with a timer inside the preview while generating.
    if (quickBtn) quickBtn.hidden = true;
    if (uploadBtn) uploadBtn.hidden = true;
    const progress = typeof QNA.startAiBackgroundProgress === 'function'
      ? QNA.startAiBackgroundProgress({ container: preview, checkingSources: officialCheck.checked }) : { stop() {} };
    setStatus(officialCheck.checked
      ? '⏳ جارٍ التحقق من المصادر الرسمية ثم التوليد… قد يستغرق حتى دقيقة ونصف.'
      : '⏳ جارٍ التوليد… قد يستغرق من 20 إلى 60 ثانية.', 'busy');
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/generate', {
      prompt: text,
      provider: providerSelect.value,
      count: Number(countSelect.value) || 1,
      backdropHex: state.colour.promptHex,
      backdropName: state.colour.nameEn,
      position: state.position,
      layout: state.layout,
      band: Number(bandSlider.input.value) / 100,
      checkOfficialSources: officialCheck.checked,
      researchModel: researchModel ? researchModel.select.value : undefined,
      styles: [state.style, state.light, state.theme, state.symbol, state.pattern],
      composition: state.composition,
      cityA: cityA.value.trim(),
      cityB: cityB.value.trim(),
      portraitSide: state.portraitSide,
      allowFlags: flagsCheck.checked,
      referenceImage: state.reference || undefined,
      referenceImages: state.references || undefined
    });
    state.busy = false;
    generateBtn.disabled = false;
    if (editPanel) editPanel.refresh();
    progress.stop();
    if (overlay.hidden) { readyWhileMinimized = true; updateChip(); } // v3.10.91
    if (quickBtn) quickBtn.hidden = Boolean(state.selected) || Boolean(result.ok && result.data && result.data.success);
    if (uploadBtn && quickBtn) uploadBtn.hidden = quickBtn.hidden;
    if (!overlay.isConnected) return;
    showOfficial(result.data && result.data.officialCheck);
    if (!result.ok || !result.data.success) {
      setStatus(`❌ ${result.data.error || 'فشل التوليد.'}`, 'error');
      saveBtn.disabled = !state.plate;
      return;
    }
    const usedLayout = result.data.layout === 'strip' ? 'strip' : 'full';
    const usedPosition = state.position;
    const usedBand = Number(bandSlider.input.value) / 100;
    result.data.images.forEach((image) => {
      image.officialSources = state.officialSources.slice();
      image.layout = usedLayout;
      image.position = usedPosition;
      image.band = usedBand;
    });
    state.images = result.data.images.concat(state.images).slice(0, 12);
    state.provider = result.data.provider;
    state.model = result.data.model;
    state.selected = result.data.images[0];
    // v3.10.84: measure how tall the model really drew the subject; the plate is fitted to the asked height.
    if (usedLayout === 'full' && typeof QNA.measureAiBackgroundSubjectBand === 'function') {
      await Promise.all(result.data.images.map(async (image) => {
        try {
          const measured = await QNA.measureAiBackgroundSubjectBand({ src: image.url, position: usedPosition });
          if (measured.found) image.measuredBand = measured.band;
        } catch (error) { console.warn('[QNA] ai-background height measure failed', error); }
      }));
    }
    if (!nameInput.value.trim()) nameInput.value = text.slice(0, 60);
    const partial = result.data.errors && result.data.errors.length
      ? ` (تعذر ${result.data.errors.length === 1 ? 'خيار واحد' : 'بعض الخيارات'}: ${result.data.errors[0]})` : '';
    // v3.10.84: say when the model drew the subject taller / shorter than asked (the plate is fitted).
    const drawn = state.selected.measuredBand;
    const heightNote = usedLayout === 'full' && drawn && Math.abs(drawn - usedBand) >= 0.05
      ? ` النموذج رسم الصورة بارتفاع ${Math.round(drawn * 100)}% — تم ضبطها على ${Math.round(usedBand * 100)}%.` : '';
    setStatus(`✅ تم توليد ${result.data.images.length} — اختر واحداً واضبطه ثم احفظه.${heightNote}${partial}`, partial ? 'warn' : 'ok');
    renderResults();
    recomposite();
  });

  saveBtn.addEventListener('click', async () => {
    if (!state.plate || state.busy) return;
    state.busy = true;
    saveBtn.disabled = true;
    setStatus('⏳ جارٍ حفظ الخلفية…', 'busy');
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/save', {
      imageData: state.plate,
      nameAr: nameInput.value.trim() || prompt.value.trim().slice(0, 60),
      prompt: prompt.value.trim(),
      provider: state.provider,
      model: state.model,
      officialSources: (state.selected && state.selected.officialSources) || []
    });
    state.busy = false;
    if (!result.ok || !result.data.success) {
      saveBtn.disabled = false;
      setStatus(`❌ ${result.data.error || 'تعذر حفظ الخلفية.'}`, 'error');
      return;
    }
    const item = QNA.applyGeneratedBackgroundChoice(result.data.background);
    if (typeof opts.onApplied === 'function') {
      try { opts.onApplied(item); } catch (error) { console.warn('[QNA] ai-background onApplied failed', error); }
    }
    shut();
  });

  setStatus('… جارٍ فحص مزودي التوليد', 'busy');
  generateBtn.disabled = true;
  const access = await QNA.checkAiBackgroundAccess({ force: true });
  if (!overlay.isConnected) return;
  if (!access.allowed) {
    setStatus(`⛔ ${access.error || 'التوليد متاح للمسؤول فقط.'}`, 'error');
    return;
  }
  const fillChips = (row, group, key) => {
    row.textContent = '';
    (access.styles || []).filter((item) => item.group === group).forEach((item) => {
      const chip = el('button', 'ai-bg-gen__chip' + (state[key] === item.id ? ' is-active' : ''), item.nameAr);
      chip.type = 'button';
      chip.dataset.effect = item.id;
      chip.addEventListener('click', () => {
        state[key] = item.id;
        if (group === 'theme' && item.colour) {
          state.colour = colours.find((colour) => colour.id === item.colour) || state.colour;
          markColour();
        }
        row.querySelectorAll('.ai-bg-gen__chip').forEach((other) => other.classList.toggle('is-active', other === chip));
      });
      row.appendChild(chip);
    });
  };
  fillChips(styleRow, 'style', 'style');
  fillChips(lightRow, 'light', 'light');
  fillChips(themeRow, 'theme', 'theme');
  fillChips(symbolRow, 'symbol', 'symbol');
  fillChips(patternRow, 'pattern', 'pattern');
  showGuide(); // v3.10.84: preview shows the image place and height before generating
  const markComposition = () => {
    compositionRow.querySelectorAll('.ai-bg-gen__chip').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.composition === state.composition));
    sideRow.querySelectorAll('.ai-bg-gen__chip').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.side === state.portraitSide));
    cityBox.hidden = state.composition !== 'twoCities';
    portraitBox.hidden = state.composition !== 'portrait';
  };
  compositionRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__chip');
    if (!chip) return;
    state.composition = chip.dataset.composition;
    markComposition();
  });
  sideRow.addEventListener('click', (event) => {
    const chip = event.target.closest('.ai-bg-gen__chip');
    if (!chip) return;
    state.portraitSide = chip.dataset.side;
    markComposition();
  });
  markComposition();
  QNA.compactAiBackgroundControl(symbolRow, 'effect');
  QNA.compactAiBackgroundControl(compositionRow, 'composition');
  QNA.compactAiBackgroundControl(positionRow, 'position');
  providerSelect.textContent = '';
  access.providers.forEach((provider) => {
    const option = el('option', '', provider.available ? provider.nameAr : `${provider.nameAr} — غير متاح`);
    option.value = provider.available ? provider.id : '';
    option.disabled = !provider.available;
    providerSelect.appendChild(option);
  });
  const firstAvailable = access.providers.find((provider) => provider.available);
  if (firstAvailable) {
    providerSelect.value = firstAvailable.id;
    generateBtn.disabled = false;
    setStatus('', '');
  } else {
    const reason = (access.providers[0] && access.providers[0].reasonAr) || 'لا يوجد مزود توليد مفعّل على هذا الخادم.';
    setStatus(`⚠️ ${reason}`, 'error');
  }
  prompt.focus();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openAiBackgroundGenerator = openAiBackgroundGenerator;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openAiBackgroundGenerator;

;if (typeof openAiBackgroundGenerator === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'openAiBackgroundGenerator')) window.openAiBackgroundGenerator = openAiBackgroundGenerator; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/open-ai-background-generator.js:", qnaErr); }
;try {
// v3.10.70 — Wiring only: wraps window.renderInfographicBackgroundSelector. After the original
// draws «خلفية الإنفوجرافيك» (called unchanged), the AI plates get their own group and a
// «🪄 توليد صورة الخلفية» button (label renamed by Hasan, v3.10.74) is added above the dropdown (v3.10.88; under it before). The button is shown only
// when the server says this user may generate (admin only for now). Runs once on load.
function installAiBackgroundGeneratorButton() {
  const original = window.renderInfographicBackgroundSelector;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: background selector missing'); return; }
  if (original.qnaAiWrapped) return;
  const wrapped = function renderInfographicBackgroundSelectorWithAi(container, meta) {
    const result = original.apply(this, arguments);
    try {
      const section = document.getElementById('infographicBackgroundSection');
      if (!section) return result;
      const QNA = window.QNA || {};
      QNA.groupGeneratedBackgroundOptions(document.getElementById('infographicBackgroundSelect'));
      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'aiBackgroundGeneratorButton';
      button.className = 'ai-bg-gen-open';
      button.textContent = '🪄 توليد صورة الخلفية';
      button.hidden = true;
      button.addEventListener('click', () => QNA.openAiBackgroundGenerator());
      // v3.10.88 (Hasan): the button sits ABOVE the backgrounds dropdown.
      const select = document.getElementById('infographicBackgroundSelect');
      if (select && section.contains(select)) section.insertBefore(button, select.closest('.infographic-image-library-box') || select);
      else section.appendChild(button);
      QNA.checkAiBackgroundAccess().then((access) => {
        if (access && access.allowed && button.isConnected) button.hidden = false;
      });
    } catch (error) {
      console.warn('[QNA] ai-background button failed; background selector left as it was', error);
    }
    return result;
  };
  wrapped.qnaAiWrapped = true;
  window.renderInfographicBackgroundSelector = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBackgroundSelector = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundGeneratorButton = installAiBackgroundGeneratorButton;
  installAiBackgroundGeneratorButton();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundGeneratorButton;

;if (typeof installAiBackgroundGeneratorButton === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiBackgroundGeneratorButton')) window.installAiBackgroundGeneratorButton = installAiBackgroundGeneratorButton; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-ai-background-generator-button.js:", qnaErr); }
;try {
// v3.10.70 — Records an AI plate as the choice for the builder's «الجزء السفلي» (area id 'base'),
// redraws the builder card and fires the same `qna:infographic-builder-change` event as the chooser.
function chooseBuilderBaseGeneratedBackground(item) {
  const QNA = window.QNA || {};
  if (!item || typeof QNA.getInfographicBuilderState !== 'function') return;
  const state = QNA.getInfographicBuilderState();
  state.choices.base = { id: `ai-background:${item.id}`, nameAr: item.nameAr, backgroundId: item.id };
  const card = document.getElementById('infographicBuilderCard');
  if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') {
    QNA.renderInfographicBuilderCard(card.parentElement);
  }
  document.dispatchEvent(new CustomEvent('qna:infographic-builder-change', {
    detail: { part: 'base', layout: state.choices.base.id, choices: Object.assign({}, state.choices) }
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.chooseBuilderBaseGeneratedBackground = chooseBuilderBaseGeneratedBackground;
}
if (typeof module !== 'undefined' && module.exports) module.exports = chooseBuilderBaseGeneratedBackground;

;if (typeof chooseBuilderBaseGeneratedBackground === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'chooseBuilderBaseGeneratedBackground')) window.chooseBuilderBaseGeneratedBackground = chooseBuilderBaseGeneratedBackground; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/choose-builder-base-generated-background.js:", qnaErr); }
;try {
// v3.10.70 — Wiring only: wraps window.QNA.openInfographicBuilderPartChooser. When the chooser
// of «الجزء السفلي» (area 'base') is open, a first tile «🪄 توليد صورة الخلفية» is added
// (admin only); it opens the generator and, once saved, records the plate as the lower-area choice.
// The original chooser is called unchanged. Load after open-infographic-builder-part-chooser.js.
function installBuilderBaseAiTile() {
  window.QNA = window.QNA || {};
  const original = window.QNA.openInfographicBuilderPartChooser;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: builder chooser missing'); return; }
  if (original.qnaAiWrapped) return;
  const wrapped = async function openInfographicBuilderPartChooserWithAi(partId) {
    const result = await original.apply(this, arguments);
    try {
      if (partId !== 'base') return result;
      const QNA = window.QNA;
      const grid = document.querySelector('#infographicBuilderChooser .infographic-builder-chooser__grid');
      if (!grid || grid.querySelector('.ai-bg-gen-tile')) return result;
      const access = await QNA.checkAiBackgroundAccess();
      if (!access || !access.allowed || !grid.isConnected) return result;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'infographic-builder-chooser__tile ai-bg-gen-tile';
      tile.appendChild(Object.assign(document.createElement('span'), { className: 'ai-bg-gen-tile__icon', textContent: '🪄' }));
      tile.appendChild(Object.assign(document.createElement('span'), { textContent: 'توليد صورة الخلفية' }));
      tile.addEventListener('click', () => {
        const chooser = document.getElementById('infographicBuilderChooser');
        if (chooser) chooser.remove();
        QNA.openAiBackgroundGenerator({ onApplied: (item) => QNA.chooseBuilderBaseGeneratedBackground(item) });
      });
      grid.insertBefore(tile, grid.firstChild);
    } catch (error) {
      console.warn('[QNA] ai-background builder tile failed', error);
    }
    return result;
  };
  wrapped.qnaAiWrapped = true;
  window.QNA.openInfographicBuilderPartChooser = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderBaseAiTile = installBuilderBaseAiTile;
  installBuilderBaseAiTile();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderBaseAiTile;

;if (typeof installBuilderBaseAiTile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderBaseAiTile')) window.installBuilderBaseAiTile = installBuilderBaseAiTile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-builder-base-ai-tile.js:", qnaErr); }
;try {
// v3.11.23 — Hasan (2026-10-19): the «🪄 توليد صورة الخلفية» window keeps its work for the whole session —
// closing (✕, Esc, a click outside) or minimizing never resets it, a generation keeps running, and opening
// the window again shows it exactly as it was (results, settings, description). Only a page reload resets.
// Closing = the window's own minimize; the small chip stays only while something is generating or a result
// arrived since (it then says «⏳ جارٍ التوليد» / «✅ الصور جاهزة»). Saving / using a background hides the
// window instead of deleting it (overlay.remove is replaced by «hide»).
function keepAiBackgroundGeneratorWindow(overlay) {
  if (!overlay || overlay.qnaPersistent) return;
  overlay.qnaPersistent = true;
  const hide = () => {
    const minimize = overlay.querySelector('#aiBgMinimize');
    if (minimize) minimize.click(); else { overlay.hidden = true; overlay.setAttribute('aria-modal', 'false'); }
    const chip = document.getElementById('aiBgMinimizedChip');
    if (chip && !chip.dataset.kind) chip.remove(); // idle: no chip, the generator button reopens the window
  };
  overlay.remove = function hideInsteadOfRemove() {
    overlay.hidden = true;
    overlay.setAttribute('aria-modal', 'false');
    const chip = document.getElementById('aiBgMinimizedChip');
    if (chip) chip.remove();
  };
  const close = overlay.querySelector('.ai-bg-gen__close:not(.ai-bg-gen__minimize)');
  if (close) close.addEventListener('click', (event) => { event.preventDefault(); event.stopImmediatePropagation(); hide(); }, true);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) { event.stopImmediatePropagation(); hide(); } }, true);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || overlay.hidden || !overlay.isConnected) return;
    event.stopImmediatePropagation();
    hide();
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.keepAiBackgroundGeneratorWindow = keepAiBackgroundGeneratorWindow;
}
if (typeof module !== 'undefined' && module.exports) module.exports = keepAiBackgroundGeneratorWindow;

;if (typeof keepAiBackgroundGeneratorWindow === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'keepAiBackgroundGeneratorWindow')) window.keepAiBackgroundGeneratorWindow = keepAiBackgroundGeneratorWindow; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/keep-ai-background-generator-window.js:", qnaErr); }
;try {
// v3.11.23 — Wiring only: wraps window.QNA.openAiBackgroundGenerator (original unchanged). The first call
// builds the window as before and makes it persistent (keep-ai-background-generator-window.js); every
// later call in the same page session shows that same window again. «onApplied» always goes to the caller
// that opened it last (the background section or the «الجزء السفلي» tile).
function installAiBackgroundGeneratorPersistence() {
  const QNA = window.QNA = window.QNA || {};
  const original = QNA.openAiBackgroundGenerator;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: generator missing'); return; }
  if (original.qnaPersist) return;
  const current = { onApplied: null };
  const wrapped = async function openAiBackgroundGeneratorKept(options) {
    current.onApplied = (options && options.onApplied) || null;
    const kept = document.getElementById('aiBackgroundGenerator');
    if (kept && kept.qnaPersistent) {
      if (typeof kept.qnaRestore === 'function') kept.qnaRestore();
      kept.hidden = false;
      kept.setAttribute('aria-modal', 'true');
      return undefined;
    }
    const pending = original.call(this, Object.assign({}, options, {
      onApplied: (item) => { if (typeof current.onApplied === 'function') current.onApplied(item); }
    }));
    const overlay = document.getElementById('aiBackgroundGenerator');
    if (overlay) QNA.keepAiBackgroundGeneratorWindow(overlay);
    return pending;
  };
  wrapped.qnaPersist = true;
  QNA.openAiBackgroundGenerator = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundGeneratorPersistence = installAiBackgroundGeneratorPersistence;
  installAiBackgroundGeneratorPersistence();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundGeneratorPersistence;

;if (typeof installAiBackgroundGeneratorPersistence === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiBackgroundGeneratorPersistence')) window.installAiBackgroundGeneratorPersistence = installAiBackgroundGeneratorPersistence; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-ai-background-generator-persistence.js:", qnaErr); }
;try {
// v3.11.75 — Hasan (2026-10-20): «زخرفة خفيفة للمساحة النظيفة» → «أخرى / رسومات أخرى»: a text box, right under the
// chips, where the editor types what to draw (shown only while that chip is chosen). Idempotent: creates the box once,
// then only shows / hides it. Returns the input, or null when the window / chip is not there (older server).
function ensureAiBackgroundCustomPatternInput() {
  const row = document.getElementById('aiBgPatterns');
  if (!row) return null;
  const chip = row.querySelector('[data-effect="custompattern"]');
  if (!chip) return null;
  let input = document.getElementById('aiBgPatternText');
  if (!input) {
    input = document.createElement('input');
    input.type = 'text';
    input.id = 'aiBgPatternText';
    input.className = 'ai-bg-gen__input';
    input.maxLength = 80;
    input.dir = 'auto';
    input.placeholder = 'ماذا نرسم؟ مثل: نخيل، سفن شراعية، أمواج، قهوة عربية…';
    input.style.cssText = 'margin-top:8px;width:100%;box-sizing:border-box;';
    row.after(input);
  }
  const chosen = chip.classList.contains('is-active');
  input.hidden = !chosen;
  if (chosen && document.activeElement === chip) input.focus();
  return input;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureAiBackgroundCustomPatternInput = ensureAiBackgroundCustomPatternInput;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureAiBackgroundCustomPatternInput;

;if (typeof ensureAiBackgroundCustomPatternInput === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureAiBackgroundCustomPatternInput')) window.ensureAiBackgroundCustomPatternInput = ensureAiBackgroundCustomPatternInput; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/ensure-ai-background-custom-pattern-input.js:", qnaErr); }
;try {
// v3.11.75 — wiring for «أخرى / رسومات أخرى» (ensure-ai-background-custom-pattern-input.js). Originals unchanged:
//   - after the generator window opens and after any click in its «زخرفة خفيفة» chips → show / hide the text box;
//   - wraps QNA.requestAiBackgroundJson: a generate request with «custompattern» gets the typed text as `patternText`;
//     nothing typed → answered here with the same error shape, no request is sent (nothing generated, nothing paid).
//     Every other request is passed through untouched.
function installAiBackgroundCustomPattern() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.aiBackgroundCustomPatternInstalled) return;
  if (typeof QNA.requestAiBackgroundJson !== 'function' || typeof QNA.openAiBackgroundGenerator !== 'function') {
    console.warn('[QNA] custom pattern: generator helpers missing');
    return;
  }
  QNA.aiBackgroundCustomPatternInstalled = true;
  const sync = () => { try { QNA.ensureAiBackgroundCustomPatternInput?.(); } catch (error) { console.warn('[QNA] custom pattern input failed', error); } };
  const open = QNA.openAiBackgroundGenerator;
  QNA.openAiBackgroundGenerator = function openAiBackgroundGeneratorWithCustomPattern() {
    const result = open.apply(this, arguments);
    Promise.resolve(result).then(sync, () => {});
    return result;
  };
  document.addEventListener('click', (event) => {
    if (event.target && event.target.closest && event.target.closest('#aiBgPatterns')) setTimeout(sync, 0);
  }, true);
  const request = QNA.requestAiBackgroundJson;
  QNA.requestAiBackgroundJson = function requestAiBackgroundJsonWithCustomPattern(url, body) {
    const wantsCustom = /\/ai-background\/generate$/.test(String(url || '')) && body && Array.isArray(body.styles) && body.styles.includes('custompattern');
    if (!wantsCustom) return request.apply(this, arguments);
    const text = String(document.getElementById('aiBgPatternText')?.value || '').trim();
    if (text.length < 2) {
      document.getElementById('aiBgPatternText')?.focus();
      return Promise.resolve({ ok: false, status: 400, data: { success: false, error: 'اكتب ما تريد رسمه في «أخرى / رسومات أخرى» (مثل: نخيل، سفن شراعية).' } });
    }
    return request.call(this, url, { ...body, patternText: text });
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundCustomPattern = installAiBackgroundCustomPattern;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAiBackgroundCustomPattern, { once: true });
  else installAiBackgroundCustomPattern();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundCustomPattern;

;if (typeof installAiBackgroundCustomPattern === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiBackgroundCustomPattern')) window.installAiBackgroundCustomPattern = installAiBackgroundCustomPattern; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-ai-background-custom-pattern.js:", qnaErr); }
;try {
// v3.11.80 — Hasan (2026-10-20): a «✨ إنشاء / توليد الصورة» button above «النمط الفني» in the generator window, so
// the editor can generate right after the description / reference images without scrolling to the bottom.
// It only presses the window's own «✨ توليد» (#aiBgGenerate) — same checks, same rules, same request — and is
// disabled whenever that button is (while generating). Idempotent: added once per window. Returns the button.
function addAiBackgroundGenerateShortcut() {
  const generate = document.getElementById('aiBgGenerate');
  const styles = document.getElementById('aiBgStyles');
  if (!generate || !styles) return null;
  let button = document.getElementById('aiBgGenerateTop');
  if (button) return button;
  const field = styles.closest('.ai-bg-gen__field') || styles;
  button = document.createElement('button');
  button.type = 'button';
  button.id = 'aiBgGenerateTop';
  button.className = 'ai-bg-gen__btn ai-bg-gen__btn--primary';
  button.textContent = '✨ إنشاء / توليد الصورة';
  button.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:4px 0 14px;';
  button.disabled = generate.disabled;
  button.addEventListener('click', () => { if (!generate.disabled) generate.click(); });
  new MutationObserver(() => { button.disabled = generate.disabled; }).observe(generate, { attributes: true, attributeFilter: ['disabled'] });
  field.before(button); // outside the field's <label>, so clicks are not passed to the style chips
  return button;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addAiBackgroundGenerateShortcut = addAiBackgroundGenerateShortcut;
}
if (typeof module !== 'undefined' && module.exports) module.exports = addAiBackgroundGenerateShortcut;

;if (typeof addAiBackgroundGenerateShortcut === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'addAiBackgroundGenerateShortcut')) window.addAiBackgroundGenerateShortcut = addAiBackgroundGenerateShortcut; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/add-ai-background-generate-shortcut.js:", qnaErr); }
;try {
// v3.11.80 — wiring for «✨ إنشاء / توليد الصورة» above «النمط الفني» (add-ai-background-generate-shortcut.js):
// wraps QNA.openAiBackgroundGenerator (original unchanged) and adds the button once the window is built.
function installAiBackgroundGenerateShortcut() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.aiBackgroundGenerateShortcutInstalled) return;
  if (typeof QNA.openAiBackgroundGenerator !== 'function') { console.warn('[QNA] generate shortcut: generator missing'); return; }
  QNA.aiBackgroundGenerateShortcutInstalled = true;
  const open = QNA.openAiBackgroundGenerator;
  QNA.openAiBackgroundGenerator = function openAiBackgroundGeneratorWithShortcut() {
    const result = open.apply(this, arguments);
    Promise.resolve(result).then(() => { try { QNA.addAiBackgroundGenerateShortcut?.(); } catch (error) { console.warn('[QNA] generate shortcut failed', error); } }, () => {});
    return result;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundGenerateShortcut = installAiBackgroundGenerateShortcut;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAiBackgroundGenerateShortcut, { once: true });
  else installAiBackgroundGenerateShortcut();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundGenerateShortcut;

;if (typeof installAiBackgroundGenerateShortcut === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiBackgroundGenerateShortcut')) window.installAiBackgroundGenerateShortcut = installAiBackgroundGenerateShortcut; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-ai-background-generate-shortcut.js:", qnaErr); }
;try {
// v3.11.23 — Wiring only: wraps window.QNA.requestAiBackgroundJson (original unchanged) and keeps every
// background this page generated («generated», the raw pictures of each generation) or saved («saved», the
// finished 1080×1350 plate) in QNA.generatedBackgroundsSession (newest first), for the downloads list on the
// left panel. Fires «qna:generated-backgrounds-changed».
function installGeneratedBackgroundsSessionCapture() {
  const QNA = window.QNA = window.QNA || {};
  const original = QNA.requestAiBackgroundJson;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: request helper missing'); return; }
  if (original.qnaCapture) return;
  QNA.generatedBackgroundsSession ||= [];
  const wrapped = async function requestAiBackgroundJsonCaptured(url, body) {
    const result = await original.apply(this, arguments);
    try {
      const list = QNA.generatedBackgroundsSession;
      const at = Date.now();
      if (/\/ai-background\/generate$/.test(url) && result.ok && result.data && result.data.success) {
        for (const image of result.data.images || []) {
          list.unshift({ url: image.url, kind: 'generated', label: String((body && body.prompt) || '').slice(0, 80), at });
        }
      } else if (/\/ai-background\/save$/.test(url) && result.ok && result.data && result.data.background) {
        const bg = result.data.background;
        list.unshift({ url: bg.url, kind: 'saved', label: String(bg.nameAr || (body && body.nameAr) || '').slice(0, 80), at });
      } else return result;
      list.splice(40);
      document.dispatchEvent(new CustomEvent('qna:generated-backgrounds-changed'));
    } catch (error) { console.warn('[QNA] generated backgrounds capture failed', error); }
    return result;
  };
  wrapped.qnaCapture = true;
  QNA.requestAiBackgroundJson = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneratedBackgroundsSessionCapture = installGeneratedBackgroundsSessionCapture;
  installGeneratedBackgroundsSessionCapture();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneratedBackgroundsSessionCapture;

;if (typeof installGeneratedBackgroundsSessionCapture === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installGeneratedBackgroundsSessionCapture')) window.installGeneratedBackgroundsSessionCapture = installGeneratedBackgroundsSessionCapture; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-generated-backgrounds-session-capture.js:", qnaErr); }
;try {
// v3.11.23 — Downloads one generated / saved background to the user's computer with a readable name
// («qna-background-2026-10-19-0012-1.png»). Fetches the file first so the browser saves it instead of
// opening it. Returns true when the download started.
async function downloadGeneratedBackground(item, index) {
  if (!item || !item.url) return false;
  try {
    const res = await fetch(item.url, { credentials: 'same-origin' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const blob = await res.blob();
    const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
    const d = new Date(item.at || Date.now());
    const pad = (n) => String(n).padStart(2, '0');
    const name = `qna-background-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}-${(index || 0) + 1}.${ext}`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return true;
  } catch (error) {
    console.warn('[QNA] background download failed', item.url, error);
    alert('تعذر تنزيل الصورة — ربما انتهت صلاحية الصور المولّدة (تُحفظ 24 ساعة).');
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.downloadGeneratedBackground = downloadGeneratedBackground;
}
if (typeof module !== 'undefined' && module.exports) module.exports = downloadGeneratedBackground;

;if (typeof downloadGeneratedBackground === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'downloadGeneratedBackground')) window.downloadGeneratedBackground = downloadGeneratedBackground; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/download-generated-background.js:", qnaErr); }
;try {
// v3.11.23 — Hasan (2026-10-19): generated backgrounds can be downloaded from the left panel.
// «🪄 الخلفيات المولّدة — تنزيل» under the infographic fields: every picture generated or saved in this page
// session, newest first (thumbnail, description, «مولّدة» / «محفوظة», ⬇️ تنزيل). Infographics only; hidden
// while the list is empty. Placed after #weeklyBriefingInputsSection (redrawn panels never remove it).
function renderGeneratedBackgroundsDownloads() {
  const QNA = window.QNA || {};
  const anchor = document.getElementById('weeklyBriefingInputsSection');
  let box = document.getElementById('qnaGeneratedBackgroundsDownloads');
  const list = QNA.generatedBackgroundsSession || [];
  const isInfo = String((window.state && window.state.template) || '').startsWith('infographic-');
  if (!anchor || !anchor.parentElement || !list.length || !isInfo) { if (box) box.hidden = true; return null; }
  if (!box) {
    box = document.createElement('section');
    box.id = 'qnaGeneratedBackgroundsDownloads';
    box.className = 'qna-gen-bg-dl';
    box.dir = 'rtl';
  }
  if (box.previousElementSibling !== anchor) anchor.after(box);
  box.hidden = false;
  const signature = list.map((i) => i.url).join('|');
  if (box.dataset.signature === signature) return box;
  box.dataset.signature = signature;
  box.replaceChildren();
  const title = document.createElement('div');
  title.className = 'qna-gen-bg-dl__title';
  title.textContent = `🪄 الخلفيات المولّدة — تنزيل (${list.length})`;
  const grid = document.createElement('div');
  grid.className = 'qna-gen-bg-dl__grid';
  list.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'qna-gen-bg-dl__item';
    const img = document.createElement('img');
    img.src = item.url;
    img.alt = '';
    img.loading = 'lazy';
    const meta = document.createElement('div');
    meta.className = 'qna-gen-bg-dl__meta';
    const tag = document.createElement('span');
    tag.className = 'qna-gen-bg-dl__tag' + (item.kind === 'saved' ? ' is-saved' : '');
    tag.textContent = item.kind === 'saved' ? 'محفوظة' : 'مولّدة';
    const text = document.createElement('span');
    text.className = 'qna-gen-bg-dl__text';
    text.textContent = item.label || '';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qna-gen-bg-dl__btn';
    btn.textContent = '⬇️ تنزيل';
    btn.addEventListener('click', () => QNA.downloadGeneratedBackground(item, index));
    meta.append(tag, text);
    card.append(img, meta, btn);
    grid.append(card);
  });
  box.append(title, grid);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderGeneratedBackgroundsDownloads = renderGeneratedBackgroundsDownloads;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderGeneratedBackgroundsDownloads;

;if (typeof renderGeneratedBackgroundsDownloads === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderGeneratedBackgroundsDownloads')) window.renderGeneratedBackgroundsDownloads = renderGeneratedBackgroundsDownloads; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/render-generated-backgrounds-downloads.js:", qnaErr); }
;try {
// v3.11.30 — Search inside «🪄 الخلفيات المولّدة — تنزيل» (right panel dropdown). Shows only the rows whose
// description, «مولّدة / محفوظة», time or number contain every word typed (case and tatweel ignored).
// Returns how many rows are shown; the «لا توجد نتائج» line follows it.
function filterGeneratedBackgroundsDropdown(box, query) {
  if (!box) return 0;
  const clean = (text) => String(text || '').replace(/ـ/g, '').toLowerCase().trim();
  const words = clean(query).split(/\s+/).filter(Boolean);
  let shown = 0;
  box.querySelectorAll('.qna-gen-bg-dd__row').forEach((row) => {
    const haystack = clean(row.dataset.search);
    const match = words.every((word) => haystack.includes(word));
    row.hidden = !match;
    if (match) shown += 1;
  });
  const empty = box.querySelector('.qna-gen-bg-dd__empty');
  if (empty) empty.hidden = shown > 0;
  return shown;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterGeneratedBackgroundsDropdown = filterGeneratedBackgroundsDropdown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = filterGeneratedBackgroundsDropdown;

;if (typeof filterGeneratedBackgroundsDropdown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'filterGeneratedBackgroundsDropdown')) window.filterGeneratedBackgroundsDropdown = filterGeneratedBackgroundsDropdown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/filter-generated-backgrounds-dropdown.js:", qnaErr); }
;try {
// v3.11.35 — Hasan (2026-10-19): «🖼️ استخدام» in «🪄 الخلفيات المولّدة — تنزيل» puts that picture on the
// infographic as its background.
//   • «محفوظة» (a saved 1080×1350 plate) → applied as it is (applyInfographicBackground).
//   • «مولّدة» (a raw generated picture, not saved yet) → drawn at 1080×1350 (cover, centred), saved to the
//     shared list like the generator's «حفظ», then applied (applyGeneratedBackgroundChoice).
// In the 3-part builder the picture becomes the lower part («صورة الخلفية كاملة») — a lower part is never
// drawn on a picture (keep-builder-lower-part-off-image.js). Resolves true when applied.
async function useGeneratedBackgroundInInfographic(item) {
  const QNA = window.QNA || {};
  if (!item || !item.url) return false;
  if (!String((window.state && window.state.template) || '').startsWith('infographic-')) {
    window.alert('افتح إنفوجرافيك أولاً ثم اختر «استخدام».');
    return false;
  }
  if (item.kind === 'saved') {
    let bg = typeof window.findInfographicBackground === 'function' ? window.findInfographicBackground(item.url) : null;
    if ((!bg || bg.url !== item.url) && typeof QNA.fetchGeneratedBackgrounds === 'function') {
      try { await QNA.fetchGeneratedBackgrounds(); } catch (error) { /* keep going */ }
      bg = window.findInfographicBackground(item.url);
    }
    if (!bg || bg.url !== item.url) { window.alert('تعذر العثور على الخلفية المحفوظة.'); return false; }
    window.applyInfographicBackground(bg.id);
    if (typeof QNA.keepBuilderLowerPartOffImage === 'function') await QNA.keepBuilderLowerPartOffImage('background');
    return true;
  }
  let dataUrl;
  try {
    const blob = await (await fetch(item.url, { credentials: 'same-origin' })).blob();
    const objectUrl = URL.createObjectURL(blob);
    const img = await QNA.loadImageElement(objectUrl);
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    const scale = Math.max(1080 / img.naturalWidth, 1350 / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (1080 - w) / 2, (1350 - h) / 2, w, h);
    URL.revokeObjectURL(objectUrl);
    dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  } catch (error) {
    console.warn('[QNA] use generated background: picture not readable', error);
    window.alert('تعذرت قراءة الصورة (قد تكون حُذفت بعد 24 ساعة).');
    return false;
  }
  const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/save', {
    imageData: dataUrl,
    nameAr: String(item.label || 'خلفية مولّدة').slice(0, 60),
    prompt: String(item.label || ''),
    provider: 'generated',
    model: 'generated',
    officialSources: []
  });
  if (!result.ok || !result.data || !result.data.success) {
    window.alert((result.data && result.data.error) || 'تعذر حفظ الخلفية.');
    return false;
  }
  QNA.applyGeneratedBackgroundChoice(result.data.background);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.useGeneratedBackgroundInInfographic = useGeneratedBackgroundInInfographic;
}
if (typeof module !== 'undefined' && module.exports) module.exports = useGeneratedBackgroundInInfographic;

;if (typeof useGeneratedBackgroundInInfographic === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'useGeneratedBackgroundInInfographic')) window.useGeneratedBackgroundInInfographic = useGeneratedBackgroundInInfographic; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/use-generated-background-in-infographic.js:", qnaErr); }
;try {
// v3.11.30 — Hasan (2026-10-19): «🪄 الخلفيات المولّدة — تنزيل» moves to the RIGHT panel as a compact
// dropdown with search (it took a lot of room on the left). Placed in «خلفية الإنفوجرافيك» right under the
// backgrounds dropdown. Closed: one line «🪄 الخلفيات المولّدة — تنزيل (N) ▾». Open: a search box + the list
// (thumbnail, description, «مولّدة» / «محفوظة», time, ⬇️). Same list and same download as v3.11.23.
// Infographics only; hidden while nothing was generated in this page session. The open state and the
// typed search survive a redraw of the list (a new picture arriving).
function renderGeneratedBackgroundsDropdown() {
  const QNA = window.QNA || {};
  const section = document.getElementById('infographicBackgroundSection');
  const list = QNA.generatedBackgroundsSession || [];
  const isInfo = String((window.state && window.state.template) || '').startsWith('infographic-');
  let box = document.getElementById('qnaGeneratedBackgroundsDropdown');
  if (!section || !list.length || !isInfo) { if (box) box.hidden = true; return null; }
  if (!box || box.parentElement !== section) {
    if (box) box.remove();
    box = document.createElement('div');
    box.id = 'qnaGeneratedBackgroundsDropdown';
    box.className = 'qna-gen-bg-dd';
    box.dir = 'rtl';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'qna-gen-bg-dd__toggle';
    toggle.setAttribute('aria-expanded', 'false');
    const menu = document.createElement('div');
    menu.className = 'qna-gen-bg-dd__menu';
    menu.hidden = true;
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'qna-gen-bg-dd__search';
    search.placeholder = '🔍 ابحث في الخلفيات المولّدة…';
    search.addEventListener('input', () => QNA.filterGeneratedBackgroundsDropdown(box, search.value));
    const rows = document.createElement('div');
    rows.className = 'qna-gen-bg-dd__list';
    const empty = document.createElement('div');
    empty.className = 'qna-gen-bg-dd__empty';
    empty.textContent = 'لا توجد نتائج';
    empty.hidden = true;
    menu.append(search, rows, empty);
    toggle.addEventListener('click', () => {
      menu.hidden = !menu.hidden;
      toggle.setAttribute('aria-expanded', String(!menu.hidden));
      box.classList.toggle('is-open', !menu.hidden);
      if (!menu.hidden) search.focus();
    });
    box.append(toggle, menu);
    const select = document.getElementById('infographicBackgroundSelect');
    // v3.11.77 bug fix: since v3.11.70 the select sits inside the image-library search box — go right after
    // whichever of its ancestors is a direct child of the section (was: appended at the end, below the colours)
    let anchor = select;
    while (anchor && anchor.parentElement !== section) anchor = anchor.parentElement;
    if (anchor) anchor.after(box);
    else section.appendChild(box);
  }
  box.hidden = false;
  box.querySelector('.qna-gen-bg-dd__toggle').textContent = `🪄 الخلفيات المولّدة — تنزيل (${list.length}) ▾`;
  const signature = list.map((i) => i.url).join('|');
  if (box.dataset.signature === signature) return box;
  box.dataset.signature = signature;
  const rows = box.querySelector('.qna-gen-bg-dd__list');
  rows.replaceChildren();
  list.forEach((item, index) => {
    const kind = item.kind === 'saved' ? 'محفوظة' : 'مولّدة';
    const d = new Date(item.at || Date.now());
    const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const row = document.createElement('div');
    row.className = 'qna-gen-bg-dd__row';
    row.dataset.search = `${item.label || ''} ${kind} ${time} ${list.length - index}`;
    const img = document.createElement('img');
    img.src = item.url;
    img.alt = '';
    img.loading = 'lazy';
    const meta = document.createElement('div');
    meta.className = 'qna-gen-bg-dd__meta';
    const text = document.createElement('span');
    text.className = 'qna-gen-bg-dd__text';
    text.textContent = item.label || 'خلفية بلا وصف';
    text.title = item.label || '';
    const info = document.createElement('span');
    info.className = 'qna-gen-bg-dd__info';
    const tag = document.createElement('span');
    tag.className = 'qna-gen-bg-dd__tag' + (item.kind === 'saved' ? ' is-saved' : '');
    tag.textContent = kind;
    info.append(tag, ` ${time} · #${list.length - index}`);
    meta.append(text, info);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qna-gen-bg-dd__btn';
    btn.textContent = '⬇️';
    btn.title = 'تنزيل';
    btn.setAttribute('aria-label', 'تنزيل');
    btn.addEventListener('click', () => QNA.downloadGeneratedBackground(item, index));
    // v3.11.35: «🖼️ استخدام» — put this picture on the infographic (use-generated-background-in-infographic.js)
    const use = document.createElement('button');
    use.type = 'button';
    use.className = 'qna-gen-bg-dd__btn qna-gen-bg-dd__use';
    use.textContent = '🖼️ استخدام';
    use.title = 'استخدام هذه الصورة خلفيةً للإنفوجرافيك';
    use.addEventListener('click', async () => {
      use.disabled = true;
      use.textContent = '⏳';
      const ok = await QNA.useGeneratedBackgroundInInfographic(item);
      use.disabled = false;
      use.textContent = ok ? '✅ مستخدمة' : '🖼️ استخدام';
      if (ok) setTimeout(() => { use.textContent = '🖼️ استخدام'; }, 2500);
    });
    row.append(img, meta, use, btn);
    rows.append(row);
  });
  QNA.filterGeneratedBackgroundsDropdown(box, box.querySelector('.qna-gen-bg-dd__search').value);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderGeneratedBackgroundsDropdown = renderGeneratedBackgroundsDropdown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderGeneratedBackgroundsDropdown;

;if (typeof renderGeneratedBackgroundsDropdown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderGeneratedBackgroundsDropdown')) window.renderGeneratedBackgroundsDropdown = renderGeneratedBackgroundsDropdown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/render-generated-backgrounds-dropdown.js:", qnaErr); }
;try {
// v3.11.23 — Wiring only: keeps the generated backgrounds downloads up to date — on every new
// generated / saved background and every second (template changes, panels redrawn).
// v3.11.30 (Hasan): shown as a dropdown with search on the RIGHT panel (render-generated-backgrounds-dropdown.js);
// the v3.11.23 left-panel list is no longer drawn (any box already on the page is hidden). Click outside
// or Escape closes the dropdown.
function installGeneratedBackgroundsDownloadsPanel() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.generatedBackgroundsDownloadsInstalled) return;
  QNA.generatedBackgroundsDownloadsInstalled = true;
  const draw = () => {
    try {
      const old = document.getElementById('qnaGeneratedBackgroundsDownloads');
      if (old) old.hidden = true;
      QNA.renderGeneratedBackgroundsDropdown();
    } catch (error) { console.warn('[QNA] downloads dropdown failed', error); }
  };
  const close = (event) => {
    const box = document.getElementById('qnaGeneratedBackgroundsDropdown');
    const menu = box && box.querySelector('.qna-gen-bg-dd__menu');
    if (!menu || menu.hidden) return;
    if (event.type === 'keydown' ? event.key !== 'Escape' : box.contains(event.target)) return;
    menu.hidden = true;
    box.classList.remove('is-open');
    box.querySelector('.qna-gen-bg-dd__toggle').setAttribute('aria-expanded', 'false');
  };
  document.addEventListener('qna:generated-backgrounds-changed', draw);
  document.addEventListener('mousedown', close);
  document.addEventListener('keydown', close);
  setInterval(draw, 1000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneratedBackgroundsDownloadsPanel = installGeneratedBackgroundsDownloadsPanel;
  installGeneratedBackgroundsDownloadsPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneratedBackgroundsDownloadsPanel;

;if (typeof installGeneratedBackgroundsDownloadsPanel === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installGeneratedBackgroundsDownloadsPanel')) window.installGeneratedBackgroundsDownloadsPanel = installGeneratedBackgroundsDownloadsPanel; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ai-background/install-generated-backgrounds-downloads-panel.js:", qnaErr); }
;try {
// v3.11.24 — Saves the QNA footer choice ('auto' | 'anabi' | 'white') like any infographic value (export,
// archive, editable copy keep it) and redraws the preview.
function setBuilderFooterColor(mode) {
  const v = (window.infographicValues ||= {});
  v.footerColor = mode === 'anabi' || mode === 'white' ? mode : 'auto';
  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id].footerColor = v.footerColor;
  }
  window.QNA?.pushInfographicBuilderValuesToFrame?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setBuilderFooterColor = setBuilderFooterColor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = setBuilderFooterColor;

;if (typeof setBuilderFooterColor === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setBuilderFooterColor')) window.setBuilderFooterColor = setBuilderFooterColor; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/footer-color/set-builder-footer-color.js:", qnaErr); }
;try {
function setBuilderFooterShadow(mode) {
  if (!['auto','show','hide'].includes(mode) || window.state?.template !== 'infographic-builder') { console.warn('[QNA] invalid footer shadow choice'); return; }
  window.infographicValues ||= {};
  window.infographicValues.footerShadow=mode;
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate['infographic-builder']={...window.infographicValues};
  window.QNA.pushInfographicBuilderValuesToFrame?.();
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.setBuilderFooterShadow=setBuilderFooterShadow;}

;if (typeof setBuilderFooterShadow === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setBuilderFooterShadow')) window.setBuilderFooterShadow = setBuilderFooterShadow; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/footer-shadow/set-builder-footer-shadow.js:", qnaErr); }
;try {
function renderBuilderFooterShadowControl() {
  const parent=document.getElementById('qnaFooterColorControl');
  let row=document.getElementById('qnaFooterShadowControl');
  if (!parent || window.state?.template !== 'infographic-builder') { row?.remove();return null; }
  if (!row || row.parentElement!==parent) {
    row?.remove();row=document.createElement('label');row.id='qnaFooterShadowControl';
    row.style.cssText='display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12px';
    const text=document.createElement('span');text.textContent='ظل تذييل قنا';
    const select=document.createElement('select');select.id='qnaFooterShadowSelect';select.setAttribute('aria-label','ظل تذييل قنا');
    select.style.cssText='flex:1;padding:6px;border:1px solid #ccc;border-radius:6px;font:inherit';
    for(const [value,label]of [['auto','تلقائي'],['show','إظهار'],['hide','إخفاء']]){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);}
    select.addEventListener('change',()=>window.QNA.setBuilderFooterShadow(select.value));
    row.append(text,select);parent.append(row);
  }
  const mode=window.infographicValues?.footerShadow;
  row.querySelector('select').value=['show','hide'].includes(mode)?mode:'auto';
  return row;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.renderBuilderFooterShadowControl=renderBuilderFooterShadowControl;}

;if (typeof renderBuilderFooterShadowControl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderFooterShadowControl')) window.renderBuilderFooterShadowControl = renderBuilderFooterShadowControl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/footer-shadow/render-builder-footer-shadow-control.js:", qnaErr); }
;try {
// v3.11.24 — «تذييل قنا» in the right panel's background section (3-part builder): «تلقائي» (white on a dark
// background, anabi on a light one — shows what it picked), «عنابي», «أبيض». Redrawn every second by the
// installer so «تلقائي (أبيض)» follows a new background.
function renderBuilderFooterColorControl() {
  const section = document.getElementById('infographicBackgroundSection');
  let box = document.getElementById('qnaFooterColorControl');
  const isBuilder = window.state && window.state.template === 'infographic-builder';
  if (!section || !isBuilder) { if (box) box.remove(); return null; }
  if (!box) {
    box = document.createElement('div');
    box.id = 'qnaFooterColorControl';
    box.className = 'qna-footer-color';
    box.dir = 'rtl';
    const label = document.createElement('div');
    label.className = 'qna-footer-color__label';
    label.textContent = 'تذييل قنا (الحسابات أسفل الإنفوجرافيك)';
    const row = document.createElement('div');
    row.className = 'qna-footer-color__row';
    for (const [mode, text] of [['auto', 'تلقائي'], ['anabi', 'عنابي'], ['white', 'أبيض']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.mode = mode;
      b.textContent = text;
      b.addEventListener('click', () => { window.QNA.setBuilderFooterColor(mode); renderBuilderFooterColorControl(); });
      row.append(b);
    }
    box.append(label, row);
    section.append(box);
  } else if (box.parentElement !== section) section.append(box);
  const mode = (window.infographicValues || {}).footerColor === 'white' || (window.infographicValues || {}).footerColor === 'anabi'
    ? window.infographicValues.footerColor : 'auto';
  let auto = '';
  try { auto = document.getElementById('previewFrame')?.contentDocument?.querySelector('.builder-footer')?.dataset.auto || ''; } catch (e) { auto = ''; }
  for (const b of box.querySelectorAll('button')) {
    b.classList.toggle('is-active', b.dataset.mode === mode);
    if (b.dataset.mode === 'auto') b.textContent = auto ? `تلقائي (${auto === 'white' ? 'أبيض' : 'عنابي'})` : 'تلقائي';
  }
  window.QNA.renderBuilderFooterShadowControl?.();
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderFooterColorControl = renderBuilderFooterColorControl;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderFooterColorControl;

;if (typeof renderBuilderFooterColorControl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderFooterColorControl')) window.renderBuilderFooterColorControl = renderBuilderFooterColorControl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/footer-color/render-builder-footer-color-control.js:", qnaErr); }
;try {
// v3.11.24 — Wiring only: keeps «تذييل قنا» in the builder's background section (every second: template
// changes, panels redrawn, «تلقائي» result after a new background).
function installBuilderFooterColorControl() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.footerColorControlInstalled) return;
  QNA.footerColorControlInstalled = true;
  setInterval(() => { try { QNA.renderBuilderFooterColorControl(); } catch (e) { console.warn('[QNA] footer colour control failed', e); } }, 1000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderFooterColorControl = installBuilderFooterColorControl;
  installBuilderFooterColorControl();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderFooterColorControl;

;if (typeof installBuilderFooterColorControl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderFooterColorControl')) window.installBuilderFooterColorControl = installBuilderFooterColorControl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/footer-color/install-builder-footer-color-control.js:", qnaErr); }
;try {
// v3.11.18 — Hasan (2026-10-18): "allow each part to be blank, add blank choice, can be used while
// editing, then the user will choose another part; no export with any blank part".
// The «⬜ فارغ» tile of a part chooser window: an empty dashed frame + its name. Marked active when
// the area has no part. onPick runs on click.
function createInfographicBuilderBlankTile(isActive, onPick) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'infographic-builder-chooser__tile infographic-builder-blank-tile' + (isActive ? ' is-active' : '');
  tile.dataset.blank = '1'; // not data-layout: «[data-layout]» lists the real designs
  const frame = document.createElement('span');
  frame.className = 'infographic-builder-blank-tile__frame';
  frame.textContent = 'بدون تصميم مؤقتاً';
  const label = document.createElement('span');
  label.textContent = '⬜ فارغ';
  tile.append(frame, label);
  tile.title = 'يُترك هذا الجزء فارغاً أثناء التحرير — لا يُصدَّر الإنفوجرافيك قبل اختيار تصميم له.';
  tile.addEventListener('click', () => { if (typeof onPick === 'function') onPick(); });
  return tile;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createInfographicBuilderBlankTile = createInfographicBuilderBlankTile;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createInfographicBuilderBlankTile;

;if (typeof createInfographicBuilderBlankTile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createInfographicBuilderBlankTile')) window.createInfographicBuilderBlankTile = createInfographicBuilderBlankTile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/create-infographic-builder-blank-tile.js:", qnaErr); }
;try {
// v3.11.18 — «⬜ فارغ» picked in a part chooser: closes the window, empties that area (nothing drawn
// there, its texts leave the left panel; text already typed stays in the values and comes back if the
// same part is chosen again) and refreshes the card. The export check then stops the export until a
// part is chosen for it (find-infographic-builder-blank-areas.js).
async function chooseInfographicBuilderBlankPart(area) {
  const QNA = window.QNA || {};
  if (!/^(head|body|base)$/.test(String(area))) return;
  const chooser = document.getElementById('infographicBuilderChooser');
  if (chooser) chooser.remove();
  const state = QNA.getInfographicBuilderState && QNA.getInfographicBuilderState();
  if (state) state.choices[area] = null;
  const card = document.getElementById('infographicBuilderCard');
  if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') {
    QNA.renderInfographicBuilderCard(card.parentElement);
  }
  try { await QNA.activateInfographicBuilder({ [area]: '' }); }
  catch (error) { console.warn('[QNA] builder blank part failed', error); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.chooseInfographicBuilderBlankPart = chooseInfographicBuilderBlankPart;
}
if (typeof module !== 'undefined' && module.exports) module.exports = chooseInfographicBuilderBlankPart;

;if (typeof chooseInfographicBuilderBlankPart === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'chooseInfographicBuilderBlankPart')) window.chooseInfographicBuilderBlankPart = chooseInfographicBuilderBlankPart; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/choose-infographic-builder-blank-part.js:", qnaErr); }
;try {
// v3.11.18 — Wiring only: wraps window.QNA.openInfographicBuilderPartChooser (original unchanged) and
// puts a first tile «⬜ فارغ» in the chooser of every area (العلوي / الأوسط / السفلي).
// Load after install-builder-base-ai-tile.js, so «فارغ» comes before «🪄 توليد صورة الخلفية».
function installInfographicBuilderBlankTile() {
  window.QNA = window.QNA || {};
  const original = window.QNA.openInfographicBuilderPartChooser;
  if (typeof original !== 'function') { console.warn('[QNA] builder blank tile: chooser missing'); return; }
  if (original.qnaBlankWrapped) return;
  const wrapped = async function openInfographicBuilderPartChooserWithBlank(partId) {
    const result = await original.apply(this, arguments);
    try {
      const grid = document.querySelector('#infographicBuilderChooser .infographic-builder-chooser__grid');
      if (!grid || grid.querySelector('.infographic-builder-blank-tile')) return result;
      if (grid.querySelector('.infographic-builder-chooser__empty')) return result; // no designs for this area yet
      const state = window.QNA.getInfographicBuilderState();
      const tile = window.QNA.createInfographicBuilderBlankTile(!state.choices[partId],
        () => window.QNA.chooseInfographicBuilderBlankPart(partId));
      grid.insertBefore(tile, grid.firstChild);
    } catch (error) {
      console.warn('[QNA] builder blank tile failed', error);
    }
    return result;
  };
  wrapped.qnaBlankWrapped = true;
  wrapped.qnaAiWrapped = original.qnaAiWrapped;
  window.QNA.openInfographicBuilderPartChooser = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderBlankTile = installInfographicBuilderBlankTile;
  installInfographicBuilderBlankTile();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderBlankTile;

;if (typeof installInfographicBuilderBlankTile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderBlankTile')) window.installInfographicBuilderBlankTile = installInfographicBuilderBlankTile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-blank-tile.js:", qnaErr); }
;try {
// v3.11.59 — Hasan (2026-10-20): «صورة الخلفية كاملة» is not offered in the «الجزء السفلي» chooser any more.
// Wiring only: wraps window.QNA.openInfographicBuilderPartChooser (original unchanged) and removes that one tile.
// The part itself stays: a picture background / generated plate still switches the lower area to
// 'base-background' by itself (keep-builder-lower-part-off-image.js), «🗑️ إزالة صورة الخلفية» still resets it,
// and saved infographics that use it reopen as before. Load after install-infographic-builder-blank-tile.js.
function installHideFullBackgroundBaseTile() {
  window.QNA = window.QNA || {};
  const original = window.QNA.openInfographicBuilderPartChooser;
  if (typeof original !== 'function') { console.warn('[QNA] hide full-background tile: chooser missing'); return; }
  if (original.qnaFullBackgroundHidden) return;
  const wrapped = async function openInfographicBuilderPartChooserWithoutFullBackground(partId) {
    const result = await original.apply(this, arguments);
    if (partId !== 'base') return result;
    const tile = document.querySelector('#infographicBuilderChooser .infographic-builder-chooser__tile[data-layout="base-background"]');
    if (tile) tile.remove();
    return result;
  };
  wrapped.qnaFullBackgroundHidden = true;
  wrapped.qnaBlankWrapped = original.qnaBlankWrapped;
  wrapped.qnaAiWrapped = original.qnaAiWrapped;
  window.QNA.openInfographicBuilderPartChooser = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installHideFullBackgroundBaseTile = installHideFullBackgroundBaseTile;
  installHideFullBackgroundBaseTile();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installHideFullBackgroundBaseTile;

;if (typeof installHideFullBackgroundBaseTile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installHideFullBackgroundBaseTile')) window.installHideFullBackgroundBaseTile = installHideFullBackgroundBaseTile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-hide-full-background-base-tile.js:", qnaErr); }
;try {
function renderGeneralInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();
  const label = document.createElement('label');
  label.textContent = 'قوالب إنفوجرافيك «عام»';
  label.htmlFor = 'generalInfographicTemplateSelect';
  const select = document.createElement('select');
  select.id = 'generalInfographicTemplateSelect';
  select.style.cssText = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';
  for (const [id, name] of [['infographic-weekly-briefing','الإحاطة الأسبوعية'],['infographic-special-interview','حوار خاص']]) {
    const option = document.createElement('option');
    option.value = id; option.textContent = name; select.appendChild(option);
  }
  select.value = activeId || 'infographic-weekly-briefing';
  select.addEventListener('change', () => onSelect(select.value));
  container.append(label, select);
}
window.renderGeneralInfographicsMenu = renderGeneralInfographicsMenu;


;if (typeof renderGeneralInfographicsMenu === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderGeneralInfographicsMenu')) window.renderGeneralInfographicsMenu = renderGeneralInfographicsMenu; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-general-infographics-menu.js:", qnaErr); }
;try {
function renderWeeklyBriefingInputs(container, values, onFieldChange) {
  if (!container) return;
  container.innerHTML = '';

  const currentValues = values || {};

  const fieldsConfig = [
    { key: 'speakerCategory', label: 'الصفة / الجهة العليا للمتحدث', type: 'text', rows: 1, default: 'الصفة الصفة الصفة الصفة الصفة الصفة الصفة' },
    { key: 'headline', label: 'العنوان الرئيسي', type: 'textarea', rows: 2, default: 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي' },
    { key: 'highlightQuote', label: 'النص البارز (الاقتباس)', type: 'textarea', rows: 3, default: 'التصريح الأول التصريح الأول\nالتصريح الأول التصريح الأول\nالتصريح الأول' },
    { key: 'speakerTitle', label: 'اللقب', type: 'text', rows: 1, default: 'اللقب' },
    { key: 'speakerName', label: 'اسم المتحدث', type: 'text', rows: 1, default: 'الاسم الاسم الاسم' },
    { key: 'speakerRole', label: 'منصب المتحدث', type: 'textarea', rows: 2, default: 'المنصب المنصب المنصب المنصب\nالمنصب المنصب' },
    { key: 'card1', label: 'البطاقة 1 (أعلى يمين)', type: 'textarea', rows: 2, default: 'التصريح الثاني التصريح الثاني التصريح الثاني التصريح الثاني التصريح الثاني التصريح الثاني' },
    { key: 'card2', label: 'البطاقة 2 (أعلى يسار)', type: 'textarea', rows: 2, default: 'التصريح الثالث التصريح الثالث التصريح الثالث التصريح الثالث التصريح الثالث التصريح الثالث' },
    { key: 'card3', label: 'البطاقة 3 (وسط يمين)', type: 'textarea', rows: 2, default: 'التصريح الرابع التصريح الرابع التصريح الرابع التصريح الرابع التصريح الرابع' },
    { key: 'card4', label: 'البطاقة 4 (وسط يسار)', type: 'textarea', rows: 2, default: 'التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس' },
    { key: 'card5', label: 'البطاقة 5 (أسفل وسط)', type: 'textarea', rows: 2, default: 'التصريح السادس التصريح السادس التصريح السادس التصريح السادس التصريح السادس التصريح السادس' }
  ];

  const header = document.createElement('div');
  header.style.cssText = 'padding: 8px 0 14px 0; border-bottom: 1.5px solid rgba(138, 21, 56, 0.15); margin-bottom: 16px;';
  header.innerHTML = '<span style=\"font-weight: bold; color: var(--qna-maroon, #8A1538); font-size: 14.5px;\">📝 حقول نص الإحاطة الأسبوعية</span>';
  container.appendChild(header);

  fieldsConfig.forEach(field => {
    const group = document.createElement('div');
    group.className = 'field-group-infographic';
    group.style.cssText = 'margin-bottom: 14px;';

    const lbl = document.createElement('label');
    lbl.className = 'field-label';
    lbl.style.cssText = 'font-weight: 600; font-size: 12.5px; color: #333333; margin-bottom: 5px; display: block;';
    lbl.textContent = field.label;

    let inputEl;
    const initialVal = currentValues[field.key] !== undefined ? currentValues[field.key] : field.default;

    if (field.type === 'textarea') {
      inputEl = document.createElement('textarea');
      inputEl.rows = field.rows || 2;
    } else {
      inputEl = document.createElement('input');
      inputEl.type = 'text';
    }

    inputEl.id = 'info_field_' + field.key;
    inputEl.className = 'input-infographic';
    inputEl.dir = 'rtl';
    inputEl.value = initialVal;
    inputEl.style.cssText = 'width: 100%; border: 1px solid #d0d0d8; border-radius: 8px; padding: 8px 10px; font-family: inherit; font-size: 13.5px; line-height: 1.4; box-sizing: border-box; transition: border-color 0.15s; resize: vertical;';

    inputEl.addEventListener('input', () => {
      if (typeof onFieldChange === 'function') {
        onFieldChange(field.key, inputEl.value);
      }
    });

    group.appendChild(lbl);
    group.appendChild(inputEl);
    container.appendChild(group);
  });
}

if (typeof window !== 'undefined') {
  window.renderWeeklyBriefingInputs = renderWeeklyBriefingInputs;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderWeeklyBriefingInputs = renderWeeklyBriefingInputs;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderWeeklyBriefingInputs };
}

;if (typeof renderWeeklyBriefingInputs === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderWeeklyBriefingInputs')) window.renderWeeklyBriefingInputs = renderWeeklyBriefingInputs; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-weekly-briefing-inputs.js:", qnaErr); }
;try {
function installInfographicsDropdown() {
  const templateSelect = document.getElementById('templateSelect');
  if (!templateSelect) return;

  const templatePicker = templateSelect.closest('.template-picker');
  if (!templatePicker) return;

  // Prevent duplicate insertion
  if (document.getElementById('infographicSectionSelect')) return;

  const infoPicker = document.createElement('label');
  infoPicker.className = 'template-picker infographics-picker';
  infoPicker.id = 'infographicsPickerWrap';
  infoPicker.style.cssText = 'display: inline-flex; align-items: center; gap: 8px;';

  const label = document.createElement('span');
  label.className = 'template-picker-label';
  label.id = 'infographicsPickerLabel';
  label.setAttribute('data-i18n', 'infographicsLabel');
  const isEn = (document.documentElement.lang === 'en' || document.body.classList.contains('ui-en'));
  label.textContent = isEn ? 'Infographics:' : 'الانفوجرافيك:';

  const select = document.createElement('select');
  select.id = 'infographicSectionSelect';
  select.setAttribute('aria-label', isEn ? 'Infographics' : 'الانفوجرافيك');

  const sections = [
    { value: 'general', emoji: '🔵', ar: 'عام', en: 'General' },
    { value: 'fixed', emoji: '⚪️', ar: 'الثوابت', en: 'Fixed' },
    { value: 'local', emoji: '🔴', ar: 'المحليات', en: 'Local' },
    { value: 'economy', emoji: '🟡', ar: 'الاقتصاد', en: 'Economy' },
    { value: 'culture', emoji: '🟤', ar: 'الثقافة', en: 'Culture' },
    { value: 'sports', emoji: '🟢', ar: 'الرياضة', en: 'Sports' }
  ];

  sections.forEach(sec => {
    const opt = document.createElement('option');
    opt.value = sec.value;
    opt.dataset.ar = sec.ar;
    opt.dataset.en = sec.en;
    opt.dataset.emoji = sec.emoji;
    opt.textContent = isEn ? `${sec.emoji}  ${sec.en}` : `${sec.emoji}  ${sec.ar}`;
    select.appendChild(opt);
  });
  select.value = 'general';

  infoPicker.appendChild(label);
  infoPicker.appendChild(select);

  // Insert next to the template picker
  templatePicker.parentNode.insertBefore(infoPicker, templatePicker.nextSibling);

  function triggerInfographicSelection(val) {
    if (!val) return;
    if (val === 'fixed') {
      if (typeof window.selectGeneralInfographic === 'function') {
        // v3.13.01: default from get-default-fixed-infographic-id.js («أسعار المعادن اليوم», new template).
        window.selectGeneralInfographic(window.QNA?.getDefaultFixedInfographicId?.() || 'infographic-prayer-times');
      }
      return;
    }

    if (val === 'general') {
      if (typeof window.selectGeneralInfographic === 'function') {
        // v3.10.83: default «عام» template from get-default-general-infographic-id.js («نموذج ١»).
        window.selectGeneralInfographic(window.QNA?.getDefaultGeneralInfographicId?.() || 'infographic-single-statement');
        return;
      }
    } else if (val === 'sports') {
      // «رياضة» -> competition -> template. Nothing is auto-loaded: no infographic is ever a
      // default preview, so the preview only changes once a template is actually chosen.
      const host = document.getElementById('generalInfographicsSection');
      if (host && typeof window.renderSportInfographicsMenu === 'function') {
        host.style.display = '';
        window.renderSportInfographicsMenu(host, window.state?.template || '', window.selectGeneralInfographic);
      }
    } else if (val === 'economy') {
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic('infographic-economy-statement');
      }
    } else if (val === 'local') {
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic('infographic-local-statement');
      }
    } else {
      const secName = select.options[select.selectedIndex]?.text || val;
      alert('قسم «' + secName + '» قيد التجهيز وسيتم إضافة قوالبه قريباً.');
      // v3.13.01: any الثوابت template (old or new), not only «مواقيت الصلاة», keeps «الثوابت» selected.
      const current = window.state?.template;
      const isFixed = current === 'infographic-prayer-times' || !!window.QNA?.findFixedNewTemplate?.(current) || !!window.QNA?.findFixedTemplate?.(current);
      select.value = isFixed ? 'fixed' : 'general';
    }
  }

  // Handle section selection
  select.addEventListener('change', () => {
    triggerInfographicSelection(select.value);
  });

  // Enable selecting the current option even when already selected (e.g. switching back to general)
  let lastInfographicVal = select.value || 'general';
  select.addEventListener('pointerdown', () => {
    lastInfographicVal = select.value || 'general';
    if (!window.state?.template?.startsWith('infographic-')) {
      select.selectedIndex = -1;
    }
  });
  select.addEventListener('blur', () => {
    if (select.selectedIndex === -1) {
      select.value = lastInfographicVal;
    }
  });

  // Ensure templateSelect also triggers smoothly if clicked while in infographic mode
  let lastTemplateVal = templateSelect.value;
  templateSelect.addEventListener('pointerdown', () => {
    lastTemplateVal = templateSelect.value;
    if (window.state?.template?.startsWith('infographic-')) {
      templateSelect.selectedIndex = -1;
    }
  });
  templateSelect.addEventListener('blur', () => {
    if (templateSelect.selectedIndex === -1) {
      templateSelect.value = lastTemplateVal;
    }
  });

  templateSelect.addEventListener('change', () => {
    if (typeof window.applyInfographicsControlsAvailability === 'function') {
      window.applyInfographicsControlsAvailability(templateSelect.value);
    }
  });
}

if (typeof window !== 'undefined') {
  window.installInfographicsDropdown = installInfographicsDropdown;
  if (!window.QNA) window.QNA = {};
  window.QNA.installInfographicsDropdown = installInfographicsDropdown;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { installInfographicsDropdown };
}

;if (typeof installInfographicsDropdown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicsDropdown')) window.installInfographicsDropdown = installInfographicsDropdown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-infographics-dropdown.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.48 — the topbar «الانفوجرافيك» menu shows «اختيار» (EN "Choose") while no infographic
// section is in use (the Post section is active), instead of a misleading «عام».
// Adds the hidden placeholder option once; picks it when the active template is not an
// infographic and the editor has not just picked a section (data-qna-section-chosen, e.g. «الرياضة»
// before a competition template is chosen). Returns false if the menu is not drawn yet.
window.QNA.syncInfographicsSectionPlaceholder = function syncInfographicsSectionPlaceholder() {
  const select = document.getElementById('infographicSectionSelect');
  if (!select) return false;
  const isEn = document.body.classList.contains('ui-en') || document.documentElement.lang === 'en';
  const text = isEn ? 'Choose' : 'اختيار';
  let placeholder = select.querySelector('option[data-qna-placeholder="1"]');
  if (!placeholder) {
    placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.dataset.qnaPlaceholder = '1';
    placeholder.hidden = true;
    select.insertBefore(placeholder, select.firstChild);
  }
  if (placeholder.textContent !== text) placeholder.textContent = text;
  const template = (window.state && window.state.template) || '';
  const isInfographic = template.indexOf('infographic-') === 0;
  if (!isInfographic && select.dataset.qnaSectionChosen !== '1' &&
      document.activeElement !== select && select.value !== '') {
    select.value = '';
  }
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/sync-infographics-section-placeholder.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.48 — keeps «اختيار» in the «الانفوجرافيك» menu while the Post section is active.
// Waits for the menu (drawn by installInfographicsDropdown), then re-checks on menu/template
// changes and every 700 ms (templates can also change from the archive, Amir X, etc.).
window.QNA.installInfographicsSectionPlaceholder = function installInfographicsSectionPlaceholder() {
  if (window.QNA.infographicsSectionPlaceholderInstalled) return;
  if (typeof window.QNA.syncInfographicsSectionPlaceholder !== 'function') {
    console.warn('[QNA] syncInfographicsSectionPlaceholder missing');
    return;
  }
  let tries = 0;
  const wire = () => {
    const select = document.getElementById('infographicSectionSelect');
    if (!select) {
      tries += 1;
      if (tries === 80) console.warn('[QNA] #infographicSectionSelect not found — «اختيار» placeholder not installed');
      if (tries < 80) setTimeout(wire, 250);
      return;
    }
    window.QNA.infographicsSectionPlaceholderInstalled = true;
    const sync = () => window.QNA.syncInfographicsSectionPlaceholder();
    let lastTemplate = (window.state && window.state.template) || '';
    // «الرياضة» opens a competition menu without loading a template yet, so it must stay shown.
    // The other sections load a template at once (or show «قيد التجهيز»), so no flag is needed.
    select.addEventListener('change', () => {
      if (select.value === 'sports') select.dataset.qnaSectionChosen = '1';
      else delete select.dataset.qnaSectionChosen;
    });
    select.addEventListener('blur', () => setTimeout(sync, 0));
    const templateSelect = document.getElementById('templateSelect');
    if (templateSelect) {
      templateSelect.addEventListener('change', () => {
        delete select.dataset.qnaSectionChosen;
        setTimeout(sync, 0);
      });
    }
    setInterval(() => {
      const template = (window.state && window.state.template) || '';
      // Leaving the infographics for a post (archive, Amir X, …) forgets the last section.
      if (template !== lastTemplate && lastTemplate.indexOf('infographic-') === 0 &&
          template.indexOf('infographic-') !== 0) {
        delete select.dataset.qnaSectionChosen;
      }
      lastTemplate = template;
      sync();
    }, 700);
    sync();
  };
  wire();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-infographics-section-placeholder.js:", qnaErr); }
;try {
// Builder-only URL transport; archived/editor values remain ordinary JSON.
function packBuilderPreviewFields(fields, template) {
  if (template!=='infographic-builder' || !fields || typeof fields!=='object' || Array.isArray(fields)) return fields;
  if (Object.hasOwn(fields,'builderPacked')) return fields;
  const json=JSON.stringify(fields);
  if (encodeURIComponent(json).length<4000) return fields;
  const bytes=new TextEncoder().encode(json);
  const dictionary=new Map();for(let i=0;i<256;i++)dictionary.set(String.fromCharCode(i),i);
  let word='',next=256;const codes=[];
  for(const byte of bytes){const char=String.fromCharCode(byte),joined=word+char;if(dictionary.has(joined))word=joined;else{codes.push(dictionary.get(word));if(next<65535)dictionary.set(joined,next++);word=char;}}
  if(word)codes.push(dictionary.get(word));
  let raw='';for(const code of codes)raw+=String.fromCharCode(code&255,code>>>8);
  const packed='lzw1:'+btoa(raw).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  const result={builderPacked:packed};
  return encodeURIComponent(JSON.stringify(result)).length<encodeURIComponent(json).length?result:fields;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.packBuilderPreviewFields=packBuilderPreviewFields;}
if(typeof module!=='undefined'&&module.exports)module.exports=packBuilderPreviewFields;

;if (typeof packBuilderPreviewFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'packBuilderPreviewFields')) window.packBuilderPreviewFields = packBuilderPreviewFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/pack-builder-preview-fields.js:", qnaErr); }
;try {
function writeInfographicPreviewParams(params, item = {}, state = {}) {
  const templateId = item.template || state.template || '';
  if (!params || !templateId.startsWith('infographic-')) return;
  const values = window.infographicValues || {};
  const merged = { ...values, ...(item.infographicFields || {}) };
  params.set('infographicFields', JSON.stringify(window.QNA?.packBuilderPreviewFields?.(merged,templateId) || merged));
  for (const key of ['speakerCategory','headline','highlightQuote','speakerTitle','speakerName','speakerRole','card1','card2','card3','card4','card5','card6','flagsImage','round']) {
    const value = merged[key] !== undefined ? merged[key] : item[key];
    if (value !== undefined && value !== null) params.set(key, String(value));
  }
  params.set('image', merged.image || item.imageUrl || values.image || '');
}
window.writeInfographicPreviewParams = writeInfographicPreviewParams;
window.QNA = window.QNA || {};
window.QNA.writeInfographicPreviewParams = writeInfographicPreviewParams;

;if (typeof writeInfographicPreviewParams === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'writeInfographicPreviewParams')) window.writeInfographicPreviewParams = writeInfographicPreviewParams; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/write-infographic-preview-params.js:", qnaErr); }
;try {
// A QNA closing bulletin gives market totals but may omit company rankings.
// Reject untouched sample percentages so they cannot be exported as market data.
function validateStockClosingExportRows(values) {
  if (!values || typeof values !== 'object') {
    console.warn('[QNA] Stock closing export fields missing');
    return false;
  }
  for (let index = 0; index < 5; index++) {
    for (const kind of ['gainer', 'loser']) {
      const name = String(values[kind + '_name_' + index] || '').trim();
      const percentage = String(values[kind + '_pct_' + index] || '').trim();
      const numeric = Number(percentage.replace(/[+%\s]/g, '').replace(/−/g, '-'));
      if (!name || !percentage || !Number.isFinite(numeric) || numeric === 0) {
        console.warn('[QNA] Stock closing ranking needs verification: ' + kind + ' ' + (index + 1));
        return false;
      }
    }
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.validateStockClosingExportRows = validateStockClosingExportRows;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = validateStockClosingExportRows;
}

;if (typeof validateStockClosingExportRows === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'validateStockClosingExportRows')) window.validateStockClosingExportRows = validateStockClosingExportRows; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/validate-stock-closing-export-rows.js:", qnaErr); }
;try {
function attachInfographicExportFields(item, state) {
  if (!item) return;
  const templateId = item.template || (state && state.template) || '';
  if (!templateId || !templateId.startsWith('infographic-')) return;

  const baseValues = (typeof window !== 'undefined' && window.infographicValues) ? window.infographicValues : {};
  const values = { ...baseValues, ...(item.infographicFields || {}) };

  // Read latest live values from DOM inputs if in browser environment
  if (typeof document !== 'undefined') {
    // 1. Any input or textarea with an id starting with info_field_
    const infoInputs = document.querySelectorAll('#weeklyBriefingInputsSection [id^="info_field_"], [id^="info_field_"]');
    infoInputs.forEach(el => {
      const key = el.id.replace('info_field_', '');
      if (key && el.value !== undefined) {
        const currencyRate = (templateId === 'infographic-daily-currency' || templateId === 'infographic-currency-rates')
          && /^(buy|sell)(?:_|\d)/.test(key);
        // Currency auto-fill updates state first. A stale sidebar field must not erase it.
        if (!currencyRate || baseValues[key] === undefined || String(baseValues[key]) === el.value) {
          values[key] = el.value;
        } else {
          values[key] = baseValues[key];
        }
      }
    });

    // 2. Any element with a data-field attribute
    const dataInputs = document.querySelectorAll('#weeklyBriefingInputsSection [data-field]');
    dataInputs.forEach(el => {
      const key = el.dataset.field;
      if (key && el.value !== undefined) {
        const currencyRate = (templateId === 'infographic-daily-currency' || templateId === 'infographic-currency-rates')
          && /^(buy|sell)(?:_|\d)/.test(key);
        if (!currencyRate || baseValues[key] === undefined || String(baseValues[key]) === el.value) {
          values[key] = el.value;
        } else {
          values[key] = baseValues[key];
        }
      }
    });

    // Company pickers have a visible select plus an optional text box. Their
    // selected value lives in the controller, not in select.value for custom names.
    if (templateId === 'infographic-stock-closing') {
      const controllers = window.QNA?.stockClosingControllers;
      if (Array.isArray(controllers)) {
        controllers.forEach(controller => {
          if (controller && controller.fieldKey && typeof controller.getValue === 'function') {
            values[controller.fieldKey] = controller.getValue();
          }
        });
      }
    }

    // 3. Sport standings round input
    const roundInput = document.getElementById('standingsRound');
    if (roundInput && roundInput.value !== undefined) {
      values.round = roundInput.value;
    }

    // 4. Manual date input
    const dateInput = document.getElementById('manualDateInput');
    if (dateInput && dateInput.value) {
      values.date = dateInput.value;
    }
  }

  // Preserve sports standings rows
  if (!values.standings && typeof window !== 'undefined' && window.infographicValues && window.infographicValues.standings) {
    values.standings = window.infographicValues.standings;
  }

  // Assign the complete, updated values object
  if (templateId === 'infographic-stock-closing' &&
      !window.QNA?.validateStockClosingExportRows?.(values)) {
    console.warn('[QNA] Stock closing export rows contain sample or unverified rankings.');
  }
  item.infographicFields = { ...values };

  if (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function') {
    if (Object.hasOwn(item.infographicFields, 'date') && !item.infographicFields.date) {
      item.infographicFields.date = window.getInfographicAutoDate(templateId);
    }
  }

  item.flagsImage = values.flagsImage || '';
  item.imageUrl = values.image || values.imageUrl || '';
  item.speakerCategory = values.speakerCategory !== undefined ? values.speakerCategory : '';
  item.headline = values.headline !== undefined ? values.headline : '';
  item.highlightQuote = values.highlightQuote !== undefined ? values.highlightQuote : '';
  item.speakerTitle = values.speakerTitle !== undefined ? values.speakerTitle : (item.speakerTitle || '');
  item.speakerName = values.speakerName !== undefined ? values.speakerName : (item.speakerName || '');
  item.speakerRole = values.speakerRole !== undefined ? values.speakerRole : (item.speakerRole || '');

  if (templateId === 'infographic-prayer-times' && typeof window !== 'undefined' && typeof window.formatPrayerSelectedDate === 'function') {
    item.speakerRole = window.formatPrayerSelectedDate(values);
  }

  for (let i = 1; i <= 6; i++) {
    const k = 'card' + i;
    if (values[k] !== undefined) item[k] = values[k];
  }

  if (typeof window !== 'undefined' && typeof window.filenameFromHeadline === 'function' && item.headline) {
    item.filename = window.filenameFromHeadline(item.headline);
  }
}

if (typeof window !== 'undefined') {
  window.attachInfographicExportFields = attachInfographicExportFields;
  if (!window.QNA) window.QNA = {};
  window.QNA.attachInfographicExportFields = attachInfographicExportFields;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { attachInfographicExportFields };
}

;if (typeof attachInfographicExportFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'attachInfographicExportFields')) window.attachInfographicExportFields = attachInfographicExportFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/attach-infographic-export-fields.js:", qnaErr); }
;try {
function collectInfographicRenderPayload(item) {
  if (!item) return {};
  const templateId = item.template || '';
  if (!templateId || !templateId.startsWith('infographic-')) return {};

  const payload = { flagsImage: item.flagsImage || '', infographicFields: item.infographicFields || {} };
  const fields = ['speakerCategory', 'highlightQuote', 'speakerTitle', 'speakerName', 'speakerRole', 'card1', 'card2', 'card3', 'card4', 'card5', 'card6'];
  fields.forEach(f => {
    if (item[f] !== undefined) {
      payload[f] = item[f];
    }
  });
  return payload;
}

if (typeof window !== 'undefined') {
  window.collectInfographicRenderPayload = collectInfographicRenderPayload;
  if (!window.QNA) window.QNA = {};
  window.QNA.collectInfographicRenderPayload = collectInfographicRenderPayload;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { collectInfographicRenderPayload };
}

;if (typeof collectInfographicRenderPayload === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'collectInfographicRenderPayload')) window.collectInfographicRenderPayload = collectInfographicRenderPayload; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/collect-infographic-render-payload.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion Story size (1080x1920) export item when exporting the
// main Instagram infographic-stock-closing template, ensuring both sizes render,
// archive, and download together with identical data.
window.QNA.appendStockClosingStoryExport = function appendStockClosingStoryExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-closing') return items;
  if (items.some(item => item && item.template === 'infographic-stock-closing-story')) return items;

  const baseFilename = mainItem.filename || 'qna_stock_closing';
  const storyFilename = baseFilename.endsWith('_story') ? baseFilename : `${baseFilename}_story`;

  const storyItem = {
    ...mainItem,
    template: 'infographic-stock-closing-story',
    filename: storyFilename,
    isStory: true,
    infographicFields: { ...(mainItem.infographicFields || {}) }
  };

  items.push(storyItem);
  return items;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-stock-closing-story-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};
// November closing: Story follows the Instagram snapshot, including manual company edits (never secondary).
window.QNA.appendQseClosingStoryExport = function appendQseClosingStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] Closing Story export items missing'); return items; }
  let main = null;
  for (const item of items) {
    if (item && item.template === 'infographic-qse-closing-story') return items;
    if (item && item.template === 'infographic-qse-closing' && !item.secondary && !main) main = item;
  }
  if (!main) return items;
  const baseName = String(main.filename || 'qna_qse_closing').replace(/_(story|en)$/, '');
  items.push({ ...main, template: 'infographic-qse-closing-story',
    filename: baseName + '_story', isStory: true, secondary: false,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-qse-closing-story-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};
// New November template only: one shared data snapshot, two export sizes (never secondary).
window.QNA.appendQseIndexStoryExport = function appendQseIndexStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] Opening Story export items missing'); return items; }
  let main = null;
  for (const item of items) {
    if (item && item.template === 'infographic-qse-index-story') return items;
    if (item && item.template === 'infographic-qse-index' && !item.secondary && !main) main = item;
  }
  if (!main) return items;
  const baseName = String(main.filename || 'qna_qse_index').replace(/_(story|en)$/, '');
  items.push({ ...main, template: 'infographic-qse-index-story',
    filename: baseName + '_story', isStory: true, secondary: false,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-qse-index-story-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion Story size (1080x1920) export item when exporting the
// main Instagram infographic-stock-opening template, ensuring both sizes render,
// archive, and download together with identical data.
// One function per file (QNA rule).
window.QNA.appendStockOpeningStoryExport = function appendStockOpeningStoryExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-opening') return items;
  if (items.some(item => item && item.template === 'infographic-stock-opening-story')) return items;

  const baseFilename = mainItem.filename || 'qna_stock_opening';
  const storyFilename = baseFilename.endsWith('_story') ? baseFilename : `${baseFilename}_story`;

  const storyItem = {
    ...mainItem,
    template: 'infographic-stock-opening-story',
    filename: storyFilename,
    isStory: true,
    infographicFields: { ...(mainItem.infographicFields || {}) }
  };

  items.push(storyItem);
  return items;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-stock-opening-story-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion Story size (1080x1920) export item when exporting the
// main Instagram infographic-metal-prices template, ensuring both sizes render,
// archive, and download together with identical data.
// One function per file (QNA rule).
window.QNA.appendMetalPricesStoryExport = function appendMetalPricesStoryExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-metal-prices') return items;
  if (items.some(item => item && item.template === 'infographic-metal-prices-story')) return items;

  const baseFilename = mainItem.filename || 'qna_metal_prices';
  const storyFilename = baseFilename.endsWith('_story') ? baseFilename : `${baseFilename}_story`;

  const storyItem = {
    ...mainItem,
    template: 'infographic-metal-prices-story',
    filename: storyFilename,
    isStory: true,
    infographicFields: { ...(mainItem.infographicFields || {}) }
  };

  items.push(storyItem);
  return items;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-metal-prices-story-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion Story size (1080x1920) export item when exporting the
// main Instagram infographic-fuel-prices template, ensuring both sizes render,
// archive, and download together with identical data.
// One function per file (QNA rule).
window.QNA.appendFuelPricesStoryExport = function appendFuelPricesStoryExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-fuel-prices') return items;
  if (items.some(item => item && item.template === 'infographic-fuel-prices-story')) return items;

  const baseFilename = mainItem.filename || 'qna_fuel_prices';
  const storyFilename = baseFilename.endsWith('_story') ? baseFilename : `${baseFilename}_story`;

  const storyItem = {
    ...mainItem,
    template: 'infographic-fuel-prices-story',
    filename: storyFilename,
    isStory: true,
    infographicFields: { ...(mainItem.infographicFields || {}) }
  };

  items.push(storyItem);
  return items;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-fuel-prices-story-export.js:", qnaErr); }
;try {
// Translates Arabic month names or announcement phrases for Fuel Prices into English (e.g. "April 2026").
// One function per file (QNA rule).

function translateFuelPricesMonthToEnglish(text) {
  // v3.10.24 — no guessing: an empty or unrecognised month returns '' so the English copy is skipped
  // with a warning, instead of silently printing "next month" on an official price post.
  if (!text || typeof text !== 'string') return '';
  var raw = text.trim();

  // If already predominantly English month (e.g. 'April 2026' or 'August')
  var enMonthMatch = raw.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i);
  if (enMonthMatch) {
    var yearMatch = raw.match(/\b(20\d\d)\b/);
    var year = yearMatch ? yearMatch[1] : (new Date().getFullYear());
    return enMonthMatch[1].charAt(0).toUpperCase() + enMonthMatch[1].slice(1).toLowerCase() + ' ' + year;
  }

  var monthMap = {
    'يناير': 'January',
    'فبراير': 'February',
    'مارس': 'March',
    'أبريل': 'April',
    'ابريل': 'April',
    'مايو': 'May',
    'يونيو': 'June',
    'يوليو': 'July',
    'أغسطس': 'August',
    'اغسطس': 'August',
    'سبتمبر': 'September',
    'أكتوبر': 'October',
    'اكتوبر': 'October',
    'نوفمبر': 'November',
    'ديسمبر': 'December'
  };

  var matchedEnMonth = '';
  for (var ar in monthMap) {
    if (raw.indexOf(ar) !== -1) {
      matchedEnMonth = monthMap[ar];
      break;
    }
  }

  if (!matchedEnMonth) return '';

  var yMatch = raw.match(/\b(20\d\d)\b/);
  var currentYear = new Date().getFullYear();
  var finalYear = yMatch ? yMatch[1] : currentYear;

  return matchedEnMonth + ' ' + finalYear;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateFuelPricesMonthToEnglish = translateFuelPricesMonthToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateFuelPricesMonthToEnglish;
}

;if (typeof translateFuelPricesMonthToEnglish === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'translateFuelPricesMonthToEnglish')) window.translateFuelPricesMonthToEnglish = translateFuelPricesMonthToEnglish; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/translate-fuel-prices-month-to-english.js:", qnaErr); }
;try {
// Translates Arabic fuel prices summary statements into official QatarEnergy English phrasing.
// One function per file (QNA rule).

function translateFuelPricesSummaryToEnglish(text) {
  if (!text || typeof text !== 'string') return '';
  var raw = text.trim();

  // If already predominantly English, keep as-is
  var latinChars = (raw.match(/[a-zA-Z]/g) || []).length;
  var arabicChars = (raw.match(/[\u0600-\u06FF]/g) || []).length;
  if (latinChars > 10 && latinChars > arabicChars) return raw;

  var clauses = raw
    .replace(/[،,;\n\r]+/g, ' | ')
    .replace(/(?:^|\s)(و?(?:ارتفاع[اًا]?|انخفاض[اًا]?|استقرار[اًا]?|ثبات|بينما|في حين|فيما)(?:\s|$))/g, ' | $1')
    .split('|')
    .map(function(s) { return s.trim(); })
    .filter(Boolean);

  // v3.10.24 — 0 = not mentioned. Was 1 (stable), so a fuel the sentence never mentioned was
  // announced as "stable" — e.g. «ارتفاع أسعار الديزل» came out as "Diesel prices remained stable."
  var states = { diesel: 0, g95: 0, g91: 0 };

  // A clause with no verb of its own continues the previous one's list: in
  // «استقرارا للديزل والجازولين 95 والجازولين ممتاز» the three fuels all share «استقرارا».
  var lastState = 0;
  clauses.forEach(function(clause) {
    var c = clause;
    var isStable = /استقرار|ثبات|مستويات/.test(c);
    var isInc = /ارتفاع|ارتفع|زيادة/.test(c);
    var isDec = /انخفاض|انخفض|تراجع/.test(c);

    var targetState = isDec ? 3 : (isInc ? 2 : (isStable ? 1 : 0));
    if (targetState === 0) targetState = lastState;
    if (targetState === 0) return;
    lastState = targetState;

    if (/ديزل/.test(c)) states.diesel = targetState; // v3.10.24: «للديزل» has no «الديزل» in it
    if (/95|سوبر/.test(c)) states.g95 = targetState;
    if (/91|ممتاز/.test(c)) states.g91 = targetState;
  });

  // 1: stable, 2: increase, 3: decrease
  if (states.diesel === 1 && states.g91 === 2 && states.g95 === 2) {
    return 'Diesel prices remained stable and Premium Gasoline 91 and Super Gasoline 95 increased.';
  }
  if (states.diesel === 1 && states.g91 === 3 && states.g95 === 3) {
    return 'Diesel prices remained stable and Premium Gasoline 91 and Super Gasoline 95 decreased.';
  }
  if (states.diesel === 1 && states.g95 === 1 && states.g91 === 3) {
    return 'Prices witnessed stability for diesel and gasoline 95 (Super), and a decrease in gasoline 91 (Premium)';
  }
  if (states.diesel === 1 && states.g95 === 1 && states.g91 === 2) {
    return 'Prices witnessed stability for diesel and gasoline 95 (Super), and an increase in gasoline 91 (Premium)';
  }
  if (states.diesel === 1 && states.g91 === 1 && states.g95 === 2) {
    return 'Prices witnessed stability for diesel and gasoline 91 (Premium), and an increase in gasoline 95 (Super)';
  }
  if (states.diesel === 1 && states.g91 === 1 && states.g95 === 3) {
    return 'Prices witnessed stability for diesel and gasoline 91 (Premium), and a decrease in gasoline 95 (Super)';
  }
  if (states.diesel === 1 && states.g91 === 1 && states.g95 === 1) {
    return 'Prices remained stable for diesel, Super Gasoline 95, and Premium Gasoline 91.';
  }

  // v3.10.24 — no matching official pattern (or a fuel not mentioned): return '' so the English copy is
  // skipped with a warning and the editor types the sentence, instead of publishing a guess.
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateFuelPricesSummaryToEnglish = translateFuelPricesSummaryToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateFuelPricesSummaryToEnglish;
}

;if (typeof translateFuelPricesSummaryToEnglish === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'translateFuelPricesSummaryToEnglish')) window.translateFuelPricesSummaryToEnglish = translateFuelPricesSummaryToEnglish; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/translate-fuel-prices-summary-to-english.js:", qnaErr); }
;try {
// v3.10.24 — Tells the editor the English fuel prices copy was NOT exported, and why.
// Shown when the English month or summary could not be translated reliably (see
// append-fuel-prices-english-export.js). The Arabic and Story copies still export.
// One function per file (QNA rule).

function warnFuelPricesEnglishSkipped(missing) {
  var parts = [];
  if ((missing || []).indexOf('month') !== -1) parts.push('الشهر');
  if ((missing || []).indexOf('summary') !== -1) parts.push('البيان السفلي');
  var text = '⚠️ لم تُصدَّر النسخة الإنجليزية لأسعار الوقود: تعذّرت ترجمة ' + (parts.join(' و') || 'النص') +
    ' بشكل موثوق. أدخل النص الإنجليزي يدوياً في حقول النسخة الإنجليزية ثم صدّر مرة أخرى. (تم تصدير النسخة العربية والستوري)';
  var old = document.getElementById('qnaFuelEnglishSkippedWarning');
  if (old) old.remove();
  var box = document.createElement('div');
  box.id = 'qnaFuelEnglishSkippedWarning';
  box.setAttribute('role', 'alert');
  box.dir = 'rtl';
  box.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100000;max-width:min(560px,92vw);' +
    'background:#fde8e8;color:#8A1538;border:2px solid #8A1538;border-radius:10px;padding:12px 40px 12px 16px;' +
    'font-weight:600;font-size:14px;line-height:1.6;font-family:inherit;box-shadow:0 6px 24px rgba(0,0,0,.18)';
  box.textContent = text;
  var close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'إغلاق');
  close.style.cssText = 'position:absolute;top:6px;right:10px;border:0;background:transparent;color:#8A1538;font-size:20px;cursor:pointer';
  close.onclick = function() { box.remove(); };
  box.appendChild(close);
  document.body.appendChild(box);
  console.warn('[QNA Fuel Prices] English copy skipped — untranslated: ' + (missing || []).join(', '));
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.warnFuelPricesEnglishSkipped = warnFuelPricesEnglishSkipped;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = warnFuelPricesEnglishSkipped;
}

;if (typeof warnFuelPricesEnglishSkipped === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'warnFuelPricesEnglishSkipped')) window.warnFuelPricesEnglishSkipped = warnFuelPricesEnglishSkipped; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/warn-fuel-prices-english-skipped.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion English Instagram size (1080x1080) export item when exporting the
// main Arabic infographic-fuel-prices template, translating month and summary to English.
// One function per file (QNA rule).
window.QNA.appendFuelPricesEnglishExport = function appendFuelPricesEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-fuel-prices') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(item => item && item.template === 'infographic-fuel-prices-en')) return items;

  const fields = mainItem.infographicFields || {};
  // v3.10.24 — no invented fallbacks ("April 2026", "Diesel prices remained stable."): if the English
  // month or summary cannot be produced reliably, the English copy is SKIPPED and the editor is warned;
  // the Arabic 1080×1080 and Story copies export normally.
  const translateMonth = window.QNA?.translateFuelPricesMonthToEnglish;
  const translateSummary = window.QNA?.translateFuelPricesSummaryToEnglish;
  const monthEn = (fields.monthEn && String(fields.monthEn).trim())
    ? String(fields.monthEn).trim()
    : (typeof translateMonth === 'function' ? String(translateMonth(fields.month) || '').trim() : '');
  const summaryEn = (fields.summaryEn && String(fields.summaryEn).trim())
    ? String(fields.summaryEn).trim()
    : (typeof translateSummary === 'function' ? String(translateSummary(fields.summary) || '').trim() : '');

  if (!monthEn || !summaryEn) {
    const missing = [!monthEn ? 'month' : '', !summaryEn ? 'summary' : ''].filter(Boolean);
    if (typeof window.QNA?.warnFuelPricesEnglishSkipped === 'function') {
      window.QNA.warnFuelPricesEnglishSkipped(missing);
    }
    return items;
  }

  const baseFilename = mainItem.filename || 'qna_fuel_prices';
  const enFilename = baseFilename.endsWith('_en') ? baseFilename : `${baseFilename}_en`;

  const englishItem = {
    ...mainItem,
    template: 'infographic-fuel-prices-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: false,
    infographicFields: {
      ...fields,
      monthEn: monthEn,
      summaryEn: summaryEn,
      price95: fields.price95 || '',
      price91: fields.price91 || '',
      priceDiesel: fields.priceDiesel || ''
    }
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendFuelPricesEnglishExport;
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-fuel-prices-english-export.js:", qnaErr); }
;try {
// v3.10.40 — Translates Arabic daily infographic date string to standard English format.
// Matches official QNA sample format (e.g. "Wednesday, September 23, 2026").
// One function per file (Rule A1).

function translateDailyDateToEnglish(dateText) {
  var now = new Date();
  // v3.10.42 (Claude) — no guessing: when the Arabic date cannot be read, return '' (the caller skips
  // the English copy and warns). Gemini's v3.10.40 returned TODAY's date here, which could put the
  // wrong day on the English copy without anyone noticing.
  var fallback = '';

  if (!dateText || typeof dateText !== 'string') return fallback;
  var raw = dateText.trim();
  if (!raw) return fallback;

  // If already contains English weekday or month, return cleaned English string
  if (/\b(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\b/i.test(raw) ||
      /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i.test(raw)) {
    return raw.replace(/\s+/g, ' ').replace(/\s+,/g, ',');
  }

  // Convert Arabic-Indic digits to Latin
  var latin = raw.replace(/[٠-٩]/g, function (d) {
    return String(d.charCodeAt(0) - 0x0660);
  }).replace(/[۰-۹]/g, function (d) {
    return String(d.charCodeAt(0) - 0x06f0);
  });

  var daysMap = [
    { ar: 'الأحد', en: 'Sunday' },
    { ar: 'الاحد', en: 'Sunday' },
    { ar: 'الإثنين', en: 'Monday' },
    { ar: 'الاثنين', en: 'Monday' },
    { ar: 'الثلاثاء', en: 'Tuesday' },
    { ar: 'الأربعاء', en: 'Wednesday' },
    { ar: 'الاربعاء', en: 'Wednesday' },
    { ar: 'الخميس', en: 'Thursday' },
    { ar: 'الجمعة', en: 'Friday' },
    { ar: 'السبت', en: 'Saturday' }
  ];

  var monthsMap = [
    { ar: 'يناير', en: 'January' },
    { ar: 'فبراير', en: 'February' },
    { ar: 'مارس', en: 'March' },
    { ar: 'أبريل', en: 'April' },
    { ar: 'ابريل', en: 'April' },
    { ar: 'مايو', en: 'May' },
    { ar: 'يونيو', en: 'June' },
    { ar: 'يوليو', en: 'July' },
    { ar: 'أغسطس', en: 'August' },
    { ar: 'اغسطس', en: 'August' },
    { ar: 'سبتمبر', en: 'September' },
    { ar: 'أكتوبر', en: 'October' },
    { ar: 'اكتوبر', en: 'October' },
    { ar: 'نوفمبر', en: 'November' },
    { ar: 'ديسمبر', en: 'December' }
  ];

  var matchedDay = '';
  for (var i = 0; i < daysMap.length; i++) {
    if (latin.indexOf(daysMap[i].ar) !== -1) {
      matchedDay = daysMap[i].en;
      break;
    }
  }

  var matchedMonth = '';
  for (var j = 0; j < monthsMap.length; j++) {
    if (latin.indexOf(monthsMap[j].ar) !== -1) {
      matchedMonth = monthsMap[j].en;
      break;
    }
  }

  var yearMatch = latin.match(/\b(20\d\d)\b/);
  var currentYear = now.getFullYear();
  var year = yearMatch ? yearMatch[1] : String(currentYear);

  var dayNumMatch = latin.replace(year, '').match(/\b([12]\d|3[01]|0?[1-9])\b/);
  var dayNum = dayNumMatch ? String(parseInt(dayNumMatch[1], 10)) : '';

  if (matchedDay && matchedMonth && dayNum) {
    return matchedDay + ', ' + matchedMonth + ' ' + dayNum + ', ' + year;
  }
  if (matchedMonth && dayNum) {
    return matchedMonth + ' ' + dayNum + ', ' + year;
  }

  return fallback;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateDailyDateToEnglish = translateDailyDateToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateDailyDateToEnglish;
}

;if (typeof translateDailyDateToEnglish === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'translateDailyDateToEnglish')) window.translateDailyDateToEnglish = translateDailyDateToEnglish; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/translate-daily-date-to-english.js:", qnaErr); }
;try {
// v3.10.42 — True when the text contains any Arabic letter.
// Used to stop Arabic text leaking into the English companion copies.
// One function per file (Rule A1).

function hasArabicLetters(text) {
  return /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/.test(String(text == null ? '' : text));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.hasArabicLetters = hasArabicLetters;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = hasArabicLetters;
}

;if (typeof hasArabicLetters === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'hasArabicLetters')) window.hasArabicLetters = hasArabicLetters; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/has-arabic-letters.js:", qnaErr); }
;try {
// v3.10.42 — English date for a companion English copy, or '' when it cannot be read reliably.
// - Arabic date empty  -> the Arabic copy showed today's auto date, so the English copy uses the
//   English auto date of today (same day, not a guess).
// - Arabic date filled -> translated exactly (day name, day, month, year). If it cannot be read,
//   returns '' and the caller SKIPS the English copy and warns the editor (no today's-date guess).
// One function per file (Rule A1).

function resolveCompanionEnglishDate(arabicDate, enTemplateId) {
  var hasArabic = (typeof window !== 'undefined' && window.QNA && window.QNA.hasArabicLetters) ||
    (typeof require === 'function' ? require('./has-arabic-letters.js') : null);
  var raw = String(arabicDate == null ? '' : arabicDate).trim();
  if (!raw) {
    var auto = (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function')
      ? String(window.getInfographicAutoDate(enTemplateId) || '').trim()
      : '';
    return auto && !(hasArabic && hasArabic(auto)) ? auto : '';
  }
  var translate = (typeof window !== 'undefined' && window.QNA && window.QNA.translateDailyDateToEnglish) ||
    (typeof require === 'function' ? require('./translate-daily-date-to-english.js') : null);
  var en = typeof translate === 'function' ? String(translate(raw) || '').trim() : '';
  if (!en || (hasArabic && hasArabic(en))) return '';
  // The day name must match the date (e.g. «الخميس 2 أكتوبر 2026» is a typo -> no English copy).
  var m = en.match(/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (\w+ \d{1,2}, \d{4})$/);
  if (m) {
    var d = new Date(m[2] + ' 12:00:00 UTC');
    var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    if (isNaN(d.getTime()) || names[d.getUTCDay()] !== m[1]) return '';
  }
  return en;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveCompanionEnglishDate = resolveCompanionEnglishDate;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveCompanionEnglishDate;
}

;if (typeof resolveCompanionEnglishDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resolveCompanionEnglishDate')) window.resolveCompanionEnglishDate = resolveCompanionEnglishDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/resolve-companion-english-date.js:", qnaErr); }
;try {
// v3.10.42 — English movement word for the stock opening companion: 'Gains', 'Loses' or ''.
// Mirrors the Arabic copy exactly:
// - Arabic «ربح» (or its forms) / a '+' change -> 'Gains'; «خسر» (or its forms) / a '-' change -> 'Loses'.
// - Empty direction and unsigned change -> 'Gains', because the Arabic copy shows its default «ربح».
// - Unknown word, or word and sign that disagree -> '' (caller skips the English copy and warns).
// One function per file (Rule A1).

function detectStockOpeningDirectionEn(direction, change) {
  var dir = String(direction == null ? '' : direction).trim();
  var chg = String(change == null ? '' : change).trim();
  var gainWord = /ربح|يربح|ارتفع|يرتفع|صعد|يصعد|مكاسب|gain|rise|up/i;
  var lossWord = /خسر|يخسر|خسار|تراجع|يتراجع|هبط|يهبط|انخفض|ينخفض|lose|loss|fall|down/i;
  var bySign = /^[-−]/.test(chg) ? 'Loses' : (/^\+/.test(chg) ? 'Gains' : '');
  var byWord = '';
  if (dir) {
    var isGain = gainWord.test(dir);
    var isLoss = lossWord.test(dir);
    if (isGain === isLoss) return '';
    byWord = isGain ? 'Gains' : 'Loses';
  }
  if (byWord && bySign && byWord !== bySign) return '';
  return byWord || bySign || 'Gains';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.detectStockOpeningDirectionEn = detectStockOpeningDirectionEn;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = detectStockOpeningDirectionEn;
}

;if (typeof detectStockOpeningDirectionEn === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'detectStockOpeningDirectionEn')) window.detectStockOpeningDirectionEn = detectStockOpeningDirectionEn; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/detect-stock-opening-direction-en.js:", qnaErr); }
;try {
// v3.10.42 — Tells the editor that an English companion copy was NOT exported, and why.
// Same rule as fuel prices (v3.10.24): no guessing — the Arabic copies still export.
// One function per file (Rule A1).

function warnCompanionEnglishSkipped(templateLabelAr, reasonsAr) {
  var reasons = (reasonsAr || []).filter(Boolean);
  var text = '⚠️ لم تُصدَّر النسخة الإنجليزية من «' + (templateLabelAr || 'الإنفوجرافيك') + '»: ' +
    (reasons.join('، ') || 'تعذّرت قراءة البيانات بشكل موثوق') +
    '. صحّح البيانات في النسخة العربية ثم صدّر مرة أخرى. (تم تصدير النسخة العربية)';
  if (typeof console !== 'undefined') console.warn('[QNA English companion] skipped — ' + text);
  if (typeof document === 'undefined' || !document.body) return text;
  var old = document.getElementById('qnaCompanionEnglishSkippedWarning');
  if (old) old.remove();
  var box = document.createElement('div');
  box.id = 'qnaCompanionEnglishSkippedWarning';
  box.setAttribute('role', 'alert');
  box.dir = 'rtl';
  box.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100000;max-width:min(560px,92vw);' +
    'background:#fde8e8;color:#8A1538;border:2px solid #8A1538;border-radius:10px;padding:12px 40px 12px 16px;' +
    'font-weight:600;font-size:14px;line-height:1.6;box-shadow:0 6px 24px rgba(0,0,0,.18)';
  box.textContent = text;
  var close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'إغلاق');
  close.style.cssText = 'position:absolute;top:6px;right:10px;border:0;background:transparent;color:#8A1538;font-size:20px;cursor:pointer';
  close.onclick = function () { box.remove(); };
  box.appendChild(close);
  document.body.appendChild(box);
  return text;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.warnCompanionEnglishSkipped = warnCompanionEnglishSkipped;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = warnCompanionEnglishSkipped;
}

;if (typeof warnCompanionEnglishSkipped === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'warnCompanionEnglishSkipped')) window.warnCompanionEnglishSkipped = warnCompanionEnglishSkipped; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/warn-companion-english-skipped.js:", qnaErr); }
;try {
// v3.10.51 — The 54 companies listed on the Qatar Stock Exchange with their OFFICIAL English names.
// Source: Qatar Stock Exchange market watch (qe.com.qa/wp/mw/data/MarketWatch.txt, fields CompanyEN /
// CompanyAR, and the daily Top5 report SYMBOL_NAME / SYMBOL_NAME_2 / SYMBOL_NAME_3), read 2 Oct 2026.
// `en` is the exchange's own English short name — the exact name QNA uses on its English «ختام البورصة»
// infographics (checked against the September 2026 QNA English samples: 23 of 23 names identical).
// `ar` is the exchange's Arabic short name; `aliases` are other Arabic forms seen in QSE reports, QNA news
// and the editor's dropdown. Never add a name here that is not taken from an official source.
// v3.14.51 — 55 companies: + DNDY «داندي» / Dandy, listed 16 Nov 2026. Names from the exchange's own daily Top5 report of
// 16 Nov 2026 (SYMBOL_NAME «داندي», SYMBOL_NAME_2 «شركة داندي المحدودة», SYMBOL_NAME_3 «Dandy»). When the exchange lists a new
// company: add its row here + get-stock-closing-companies.js + match-stock-closing-company.js + fetch-stock-closing-live.js
// (docs/QSE-NEW-COMPANY.md).
// One function per file (Rule A1).

function getQseListedCompanies() {
  return [
    { symbol: 'QNBK', en: 'QNB', ar: 'QNB', aliases: ['بنك قطر الوطني', 'مجموعة QNB', 'كيو إن بي', 'كيو ان بي'] },
    { symbol: 'QIBK', en: 'Qatar Islamic Bank', ar: 'المصرف', aliases: ['مصرف قطر الإسلامي', 'مصرف قطر الاسلامي'] },
    { symbol: 'CBQK', en: 'Comm. Bank of Qatar', ar: 'التجاري', aliases: ['البنك التجاري', 'البنك التجاري القطري'] },
    { symbol: 'DHBK', en: 'Doha Bank', ar: 'بنك الدوحة', aliases: [] },
    { symbol: 'ABQK', en: 'Ahli Bank', ar: 'الاهلي', aliases: ['البنك الأهلي', 'البنك الاهلي', 'الأهلي'] },
    { symbol: 'QIIK', en: 'Intl. Islamic Bank', ar: 'الدولي', aliases: ['بنك قطر الدولي الإسلامي', 'بنك قطر الدولي الاسلامي', 'الدولي الإسلامي'] },
    { symbol: 'MARK', en: 'Rayan', ar: 'الريان', aliases: ['بنك الريان', 'مصرف الريان'] },
    { symbol: 'QFBQ', en: 'Lesha Bank (QFC)', ar: 'بنك لشا QFC', aliases: ['QFC بنك لشا', 'بنك لشا (QFC)', 'بنك لشا'] },
    { symbol: 'DUBK', en: 'Dukhan Bank', ar: 'بنك دخان', aliases: [] },
    { symbol: 'QATI', en: 'Qatar Insurance', ar: 'قطر', aliases: ['قطر للتأمين', 'قطر للتامين', 'شركة قطر للتأمين'] },
    { symbol: 'DOHI', en: 'Doha Insurance Group', ar: 'مجموعة الدوحة للتامين', aliases: ['مجموعة الدوحة للتأمين', 'الدوحة للتأمين', 'الدوحة للتامين'] },
    { symbol: 'QLMI', en: 'QLM', ar: 'كيو إل إم', aliases: ['كيو ال ام', 'كيو ال إم', 'كيو إل إم لتأمينات الحياة والتأمين الصحي'] },
    { symbol: 'QGRI', en: 'General Insurance', ar: 'العامة', aliases: ['الشركة القطرية العامة للتامين وإعادة التأمين', 'الشركة القطرية العامة للتأمين وإعادة التأمين', 'العامة للتأمين', 'الشركة العامة للتأمين'] },
    { symbol: 'AKHI', en: 'Alkhaleej Takaful', ar: 'الخليج التكافلي', aliases: ['مجموعة الخليج التكافلي', 'شركة الخليج التكافلي'] },
    { symbol: 'QISI', en: 'Islamic Insurance', ar: 'الاسلامية', aliases: ['الإسلامية', 'القطرية الإسلامية للتأمين', 'الإسلامية للتأمين', 'الاسلامية للتأمين'] },
    { symbol: 'BEMA', en: 'Beema', ar: 'بيمه', aliases: ['بيمة', 'الضمان للتأمين الإسلامي'] },
    { symbol: 'QAMC', en: 'QAMCO', ar: 'قامكو', aliases: ['قطر لصناعة الألمنيوم', 'قطر لصناعة الالمنيوم'] },
    { symbol: 'QIMD', en: 'Ind. Manf. Co.', ar: 'التحويلية', aliases: ['الشركة القطرية للصناعات التحويلية', 'القطرية للصناعات التحويلية'] },
    { symbol: 'QNCD', en: 'National Cement Co.', ar: 'الاسمنت', aliases: ['الإسمنت', 'قطر الوطنية لصناعة الاسمنت', 'قطر الوطنية لصناعة الإسمنت'] },
    { symbol: 'ZHCD', en: 'Zad Holding Company', ar: 'زاد', aliases: ['زاد القابضة'] },
    { symbol: 'IQCD', en: 'Industries Qatar', ar: 'صناعات قطر', aliases: ['صناعات'] },
    { symbol: 'UDCD', en: 'United Dev. Company', ar: 'المتحدة للتنمية', aliases: ['الشركة المتحدة للتنمية'] },
    { symbol: 'QGMD', en: 'Qatar German Co. Med', ar: 'الطبية', aliases: ['القطرية الألمانية للمستلزمات الطبية'] },
    { symbol: 'QIGD', en: 'The Investors', ar: 'المستثمرين', aliases: ['مجموعة المستثمرين القطريين', 'المستثمرين القطريين'] },
    { symbol: 'ORDS', en: 'Ooredoo', ar: 'Ooredoo', aliases: ['أوريدو', 'اوريدو', 'أريدُ', 'أريد'] },
    { symbol: 'QEWS', en: 'Nebras Energy', ar: 'نبراس للطاقة', aliases: ['نبراس', 'الكهرباء والماء', 'شركة الكهرباء والماء القطرية'] },
    { symbol: 'SIIS', en: 'Salam International', ar: 'السلام', aliases: ['السلام العالمية'] },
    { symbol: 'BLDN', en: 'Baladna', ar: 'بلدنا', aliases: ['شركة بلدنا'] },
    { symbol: 'NLCS', en: 'National Leasing', ar: 'الاجارة', aliases: ['الإجارة', 'الإجارة القابضة', 'الاجارة القابضة'] },
    { symbol: 'QNNS', en: 'Qatar Navigation', ar: 'الملاحة', aliases: ['الملاحة القطرية', 'ملاحة'] },
    { symbol: 'MCGS', en: 'Medicare', ar: 'الرعاية', aliases: ['المجموعة للرعاية الطبية', 'الرعاية الطبية'] },
    { symbol: 'QCFS', en: 'Cinema', ar: 'السينما', aliases: ['قطر للسينما', 'قطر للسينما وتوزيع الأفلام'] },
    { symbol: 'QFLS', en: 'Qatar Fuel', ar: 'قطر للوقود', aliases: ['شركة قطر للوقود', 'وقود'] },
    { symbol: 'WDAM', en: 'Widam', ar: 'ودام', aliases: ['ودام الغذائية', 'شركة ودام الغذائية'] },
    { symbol: 'GWCS', en: 'Gulf warehousing Co', ar: 'مخازن', aliases: ['شركة الخليج للمخازن', 'الخليج للمخازن'] },
    { symbol: 'QGTS', en: 'Nakilat', ar: 'ناقلات', aliases: ['قطر لنقل الغاز', 'شركة قطر لنقل الغاز'] },
    { symbol: 'DBIS', en: 'Dlala', ar: 'دلالة', aliases: ['شركة دلالة للوساطة والاستثمار القابضة', 'دلالة للوساطة'] },
    { symbol: 'BRES', en: 'Barwa', ar: 'بروة', aliases: ['بروة العقارية'] },
    { symbol: 'MCCS', en: 'Mannai Corp.', ar: 'مجمع المناعي', aliases: ['مجمع شركات المناعي', 'المناعي'] },
    { symbol: 'AHCS', en: 'Aamal', ar: 'أعمال', aliases: ['اعمال', 'شركة أعمال'] },
    { symbol: 'QOIS', en: 'Qatar Oman', ar: 'قطروعمان', aliases: ['قطر وعمان', 'قطر وعمان للاستثمار'] },
    { symbol: 'ERES', en: 'Ezdan Holding', ar: 'إزدان القابضة', aliases: ['مجموعة إزدان القابضة', 'إزدان', 'ازدان القابضة', 'ازدان'] },
    { symbol: 'IHGS', en: 'Inma', ar: 'إنماء', aliases: ['إنماء القابضة', 'انماء'] },
    { symbol: 'GISS', en: 'Gulf International', ar: 'الخليج الدولية', aliases: ['الخليج الدولية للخدمات'] },
    { symbol: 'MPHC', en: 'Mesaieed', ar: 'مسيعيد', aliases: ['شركة مسيعيد للبتروكيماويات القابضة', 'مسيعيد للبتروكيماويات'] },
    { symbol: 'IGRD', en: 'Estithmar Holding', ar: 'استثمار القابضة', aliases: ['مجموعة استثمار القابضة', 'استثمار'] },
    { symbol: 'VFQS', en: 'Vodafone Qatar', ar: 'فودافون قطر', aliases: ['فودافون'] },
    { symbol: 'MERS', en: 'Al Meera', ar: 'الميرة', aliases: ['الميرة للمواد الاستهلاكية'] },
    { symbol: 'MRDS', en: 'Mazaya', ar: 'مزايا', aliases: ['مزايا للتطوير العقاري', 'مزايا قطر'] },
    { symbol: 'MKDM', en: 'Mekdam', ar: 'مقدام', aliases: ['مجموعة مقدام', 'مقدام القابضة'] },
    { symbol: 'MEZA', en: 'MEEZA QSTP', ar: 'ميزة', aliases: ['شركة ميزة'] },
    { symbol: 'FALH', en: 'Faleh', ar: 'الفالح', aliases: ['الفالح التعليمية'] },
    { symbol: 'MHAR', en: 'Al Mahhar', ar: 'المحار', aliases: ['المحار القابضة'] },
    { symbol: 'MFMS', en: 'Mosanada', ar: 'مساندة', aliases: [] },
    { symbol: 'DNDY', en: 'Dandy', ar: 'داندي', aliases: ['شركة داندي المحدودة', 'داندي المحدودة', 'شركة داندي'] }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getQseListedCompanies = getQseListedCompanies;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getQseListedCompanies;

;if (typeof getQseListedCompanies === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getQseListedCompanies')) window.getQseListedCompanies = getQseListedCompanies; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-qse-listed-companies.js:", qnaErr); }
;try {
// v3.10.51 — Normalises a company name so the same company always compares equal, whatever source
// wrote it (QSE feed «ميـزة» with tatweel, «قطروعمان» without a space, «الأهلي» / «الاهلي», «بيمة» / «بيمه»,
// trailing spaces, bidi marks, Latin case). Used only to COMPARE names, never to display them.
// One function per file (Rule A1).

function normalizeArabicCompanyName(name) {
  return String(name == null ? '' : name)
    .replace(/[‌-‏‪-‮⁦-⁩ـ]/g, '') // bidi marks, tatweel
    .replace(/[ً-ٰٟ]/g, '')                            // harakat
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[()\[\]«»"'.,،:\-–]/g, ' ')
    .replace(/\s+/g, '')
    .toLowerCase();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.normalizeArabicCompanyName = normalizeArabicCompanyName;
}
if (typeof module !== 'undefined' && module.exports) module.exports = normalizeArabicCompanyName;

;if (typeof normalizeArabicCompanyName === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'normalizeArabicCompanyName')) window.normalizeArabicCompanyName = normalizeArabicCompanyName; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/normalize-arabic-company-name.js:", qnaErr); }
;try {
// v3.10.51 — Official English name (Qatar Stock Exchange) of a listed company written in Arabic or English.
// 1) exact match (normalised) on the QSE Arabic name, an alias, or the official English name;
// 2) otherwise the «ختام البورصة» news-alias matcher (e.g. «سهم بنك قطر الوطني») gives the canonical
//    dropdown name, which is looked up the same way.
// Returns '' when the company is not recognised — the caller must skip + warn, never guess.
// One function per file (Rule A1).

function findQseCompanyOfficialEnglish(name) {
  var raw = String(name == null ? '' : name).trim();
  if (!raw) return '';
  var load = function (globalName, file) {
    if (typeof window !== 'undefined' && window.QNA && typeof window.QNA[globalName] === 'function') return window.QNA[globalName];
    if (typeof require === 'function') { try { return require('./' + file); } catch (e) { return null; } }
    return null;
  };
  var list = load('getQseListedCompanies', 'get-qse-listed-companies.js');
  var norm = load('normalizeArabicCompanyName', 'normalize-arabic-company-name.js');
  var matcher = load('matchStockClosingCompany', 'match-stock-closing-company.js');
  if (typeof list !== 'function' || typeof norm !== 'function') {
    console.warn('[QNA] official company list missing — English company name left empty');
    return '';
  }
  var companies = list();
  var lookup = function (text) {
    var key = norm(text);
    if (!key) return '';
    for (var i = 0; i < companies.length; i++) {
      var c = companies[i];
      var forms = [c.ar, c.en].concat(c.aliases || []);
      for (var j = 0; j < forms.length; j++) {
        if (norm(forms[j]) === key) return c.en;
      }
    }
    return '';
  };
  var found = lookup(raw);
  if (found) return found;
  if (typeof matcher === 'function') {
    var canonical = matcher(raw);
    if (canonical) return lookup(canonical);
  }
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findQseCompanyOfficialEnglish = findQseCompanyOfficialEnglish;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findQseCompanyOfficialEnglish;

;if (typeof findQseCompanyOfficialEnglish === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findQseCompanyOfficialEnglish')) window.findQseCompanyOfficialEnglish = findQseCompanyOfficialEnglish; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/find-qse-company-official-english.js:", qnaErr); }
;try {
// v3.10.40 — Translates Qatar Stock Exchange listed company names to their official English names.
// v3.10.51 (Claude, bug fix) — the old list here was partly guessed («Ahlibank», «Masraf Al Rayan»,
// «Mesaieed Petrochemical», «Qatar Gas Transport», «Nebras Qatar»…) and missed forms the exchange itself
// uses («ميـزة», «قطروعمان», «مساندة»), so the English copy was skipped and the warning listed Arabic names.
// Now the name comes ONLY from the official QSE list (get-qse-listed-companies.js) via
// findQseCompanyOfficialEnglish(). Unknown company → the original text is returned unchanged, so the
// callers' Arabic-text checks skip the English copy and warn (never a guessed or Arabic name in English).
// One function per file (Rule A1).

function translateStockClosingCompanyToEnglish(companyName) {
  if (!companyName || typeof companyName !== 'string') return '';
  var raw = companyName.trim();
  if (!raw) return '';
  var find = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.findQseCompanyOfficialEnglish === 'function')
    ? window.QNA.findQseCompanyOfficialEnglish
    : (typeof require === 'function' ? (function () {
        try { return require('./find-qse-company-official-english.js'); } catch (e) { return null; }
      })() : null);
  if (typeof find !== 'function') {
    console.warn('[QNA] findQseCompanyOfficialEnglish missing — company name not translated');
    return raw;
  }
  return find(raw) || raw;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateStockClosingCompanyToEnglish = translateStockClosingCompanyToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateStockClosingCompanyToEnglish;
}

;if (typeof translateStockClosingCompanyToEnglish === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'translateStockClosingCompanyToEnglish')) window.translateStockClosingCompanyToEnglish = translateStockClosingCompanyToEnglish; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/translate-stock-closing-company-to-english.js:", qnaErr); }
;try {
// v3.10.51 — Writes one linked number of an English الثوابت template in English (LTR) order, as on the
// official QNA English samples: sign BEFORE the number, % AFTER it, no space:
//   «ختام البورصة»  change_points «103.500-» → «-103.500», change_percent «%1.100-» → «-1.100%»,
//                   gainers «3.226+» → «+3.226», losers «4.706-» → «-4.706»
//   «افتتاحية البورصة» sectors «0.07- %» → «-0.07%», «0.58 %» → «0.58%»; general index «9,238» → «9238»
// Arabic-Indic digits become Latin digits. Anything that is not a plain number is returned unchanged
// (the Arabic-text checks then skip + warn). Empty stays empty.
// One function per file (Rule A1).

function formatFixedEnglishNumber(enTemplateId, key, value) {
  if (value == null) return value;
  var original = String(value);
  var s = original
    .replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); })
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/٪/g, '%').replace(/−/g, '-')
    .trim();
  if (!s) return '';
  if (!/^[-+%\s]*\d[\d,]*(?:\.\d+)?[-+%\s]*$/.test(s)) return original;
  var digits = s.match(/\d[\d,]*(?:\.\d+)?/)[0];
  var negative = s.indexOf('-') !== -1;
  var plus = !negative && s.indexOf('+') !== -1;
  var percent = s.indexOf('%') !== -1;
  var isOpening = enTemplateId === 'infographic-stock-opening-story-en';
  var isClosing = enTemplateId === 'infographic-stock-closing-en';
  if (isOpening && /^sector\d$/.test(key)) percent = true;
  if (isClosing && key === 'change_percent') percent = true;
  if (isClosing && /^(gainer|loser)_pct_\d$/.test(key)) percent = false; // QNA samples: «+3.135» (the header says Change%)
  if (isOpening && key === 'index') digits = digits.replace(/,/g, '');  // QNA samples: «9395»
  if (isOpening && key === 'change') { negative = false; plus = false; } // the headline word carries the direction
  return (negative ? '-' : (plus ? '+' : '')) + digits + (percent ? '%' : '');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatFixedEnglishNumber = formatFixedEnglishNumber;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatFixedEnglishNumber;

;if (typeof formatFixedEnglishNumber === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'formatFixedEnglishNumber')) window.formatFixedEnglishNumber = formatFixedEnglishNumber; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/format-fixed-english-number.js:", qnaErr); }
;try {
// v3.10.51 — The reverse of formatFixedEnglishNumber: when a number edited on the English (LTR) view is
// copied back to the Arabic الثوابت post, write it the way the Arabic template expects it:
//   «ختام البورصة»  change_points «-103.500» → «103.500-», change_percent «-1.100%» → «%1.100-»,
//                   gainers / losers keep «+3.226» / «-4.706» (that is how the exchange feed writes them)
//   «افتتاحية البورصة» sectors «-0.07%» → «0.07- %», «0.58%» → «0.58 %»
// Every other field, and anything that is not a plain number, is returned unchanged.
// One function per file (Rule A1).

function formatFixedArabicNumber(arTemplateId, key, value) {
  if (value == null) return value;
  var original = String(value);
  var s = original.replace(/[‎‏‪-‮⁦-⁩]/g, '').replace(/−/g, '-').trim();
  if (!s || !/^[-+%\s]*\d[\d,]*(?:\.\d+)?[-+%\s]*$/.test(s)) return original;
  var digits = s.match(/\d[\d,]*(?:\.\d+)?/)[0];
  var negative = s.indexOf('-') !== -1;
  if (arTemplateId === 'infographic-stock-closing' && key === 'change_points') return digits + (negative ? '-' : '');
  if (arTemplateId === 'infographic-stock-closing' && key === 'change_percent') return '%' + digits + (negative ? '-' : '');
  if (arTemplateId === 'infographic-stock-opening' && /^sector\d$/.test(key)) return digits + (negative ? '-' : '') + ' %';
  return original;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatFixedArabicNumber = formatFixedArabicNumber;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatFixedArabicNumber;

;if (typeof formatFixedArabicNumber === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'formatFixedArabicNumber')) window.formatFixedArabicNumber = formatFixedArabicNumber; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/format-fixed-arabic-number.js:", qnaErr); }
;try {
// v3.10.51 — Returns a copy of an English الثوابت template's fields with every linked number written in
// English (LTR) order (see format-fixed-english-number.js). Text fields are not touched.
// One function per file (Rule A1).

function applyFixedEnglishNumberFormat(enTemplateId, fields) {
  var out = Object.assign({}, fields || {});
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var keysOf = Q.getFixedEnglishNumberKeys || (typeof require === 'function' ? require('./get-fixed-english-number-keys.js') : null);
  var format = Q.formatFixedEnglishNumber || (typeof require === 'function' ? require('./format-fixed-english-number.js') : null);
  if (typeof keysOf !== 'function' || typeof format !== 'function') {
    console.warn('[QNA] English number format helpers missing — numbers left as they are');
    return out;
  }
  keysOf(enTemplateId).forEach(function (k) {
    if (out[k] !== undefined && out[k] !== null) out[k] = format(enTemplateId, k, out[k]);
  });
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyFixedEnglishNumberFormat = applyFixedEnglishNumberFormat;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyFixedEnglishNumberFormat;

;if (typeof applyFixedEnglishNumberFormat === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyFixedEnglishNumberFormat')) window.applyFixedEnglishNumberFormat = applyFixedEnglishNumberFormat; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/apply-fixed-english-number-format.js:", qnaErr); }
;try {
// v3.10.51 — Last step of buildExportItems(): every English الثوابت copy in the export list (automatic
// companion or edited English) gets its numbers in English (LTR) order — sign before, % after.
// The Arabic items are not touched. Returns the same array.
// One function per file (Rule A1).

function formatEnglishFixedExportItems(items) {
  if (!Array.isArray(items)) return items;
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  if (typeof Q.isEnglishFixedTemplate !== 'function' || typeof Q.applyFixedEnglishNumberFormat !== 'function') {
    console.warn('[QNA] English number format not applied (helpers missing)');
    return items;
  }
  items.forEach(function (item) {
    if (!item || !item.template || !Q.isEnglishFixedTemplate(item.template)) return;
    item.infographicFields = Q.applyFixedEnglishNumberFormat(item.template, item.infographicFields || {});
  });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatEnglishFixedExportItems = formatEnglishFixedExportItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatEnglishFixedExportItems;

;if (typeof formatEnglishFixedExportItems === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'formatEnglishFixedExportItems')) window.formatEnglishFixedExportItems = formatEnglishFixedExportItems; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/format-english-fixed-export-items.js:", qnaErr); }
;try {
// v3.10.51 — The linked TEXT fields of each English الثوابت template (translated from the Arabic post).
// resolveEditedEnglishFixedFields() walks these keys explicitly: the fuel fields «monthEn» / «summaryEn»
// exist only on the English template, so walking the Arabic / stored keys alone never filled them and the
// English fuel view showed an empty month and summary.
// One function per file (Rule A1).

function getFixedEnglishLinkedTextKeys(enTemplateId) {
  var map = {
    'infographic-stock-closing-en': ['gainer_name_0', 'gainer_name_1', 'gainer_name_2', 'gainer_name_3', 'gainer_name_4',
      'loser_name_0', 'loser_name_1', 'loser_name_2', 'loser_name_3', 'loser_name_4'],
    'infographic-stock-opening-story-en': ['direction'],
    'infographic-fuel-prices-en': ['monthEn', 'summaryEn'],
    'infographic-metal-prices-en': []
  };
  return (map[enTemplateId] || []).slice();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedEnglishLinkedTextKeys = getFixedEnglishLinkedTextKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedEnglishLinkedTextKeys;

;if (typeof getFixedEnglishLinkedTextKeys === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getFixedEnglishLinkedTextKeys')) window.getFixedEnglishLinkedTextKeys = getFixedEnglishLinkedTextKeys; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-fixed-english-linked-text-keys.js:", qnaErr); }
;try {
// v3.10.55 — «افتتاحية البورصة»: when the export list holds the English Story copy
// (infographic-stock-opening-story-en — automatic companion or edited English), add the English
// Instagram copy (infographic-stock-opening-en, 1080x1350) with the SAME English fields, placed just
// before the Story. No English Story (skipped + warned) → no English Instagram either.
// Runs after formatEnglishFixedExportItems, so the numbers are already in English (LTR) order.
// One function per file (Rule A1).

function appendStockOpeningEnglishInstaExport(items) {
  if (!Array.isArray(items)) return items;
  if (items.some(function (item) { return item && item.template === 'infographic-stock-opening-en'; })) return items;
  var storyIndex = -1;
  items.forEach(function (item, i) { if (storyIndex === -1 && item && item.template === 'infographic-stock-opening-story-en') storyIndex = i; });
  if (storyIndex === -1) return items;
  var story = items[storyIndex];
  var base = String(story.filename || 'qna_stock_opening_story_en').replace(/_story_en$/, '').replace(/_en$/, '').replace(/_story$/, '');
  var insta = Object.assign({}, story, {
    template: 'infographic-stock-opening-en',
    filename: base + '_en',
    orientation: 'ltr',
    isStory: false,
    infographicFields: Object.assign({}, story.infographicFields || {})
  });
  items.splice(storyIndex, 0, insta);
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendStockOpeningEnglishInstaExport = appendStockOpeningEnglishInstaExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendStockOpeningEnglishInstaExport;

;if (typeof appendStockOpeningEnglishInstaExport === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'appendStockOpeningEnglishInstaExport')) window.appendStockOpeningEnglishInstaExport = appendStockOpeningEnglishInstaExport; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-stock-opening-english-insta-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion English Instagram size (1080x1350) export item when exporting the
// main Arabic infographic-metal-prices template, ensuring English edition renders, archives,
// and downloads together with identical daily figures.
// One function per file (Rule A1).
window.QNA.appendMetalPricesEnglishExport = function appendMetalPricesEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-metal-prices') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(function (item) { return item && item.template === 'infographic-metal-prices-en'; })) return items;

  var fields = mainItem.infographicFields || {};
  // v3.10.42 (Claude) — no guessing: the English copy is SKIPPED (and the editor warned) when the date
  // cannot be read or a price is empty / still the 0000 placeholder / contains Arabic text.
  var Q = window.QNA || {};
  var dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-metal-prices-en') : '';
  var priceKeys = ['buy1', 'sell1', 'buy0', 'sell0', 'buy2', 'sell2'];
  var badPrice = priceKeys.some(function (k) {
    var v = String(fields[k] == null ? '' : fields[k]).trim();
    return !v || /^[0.,\s]+$/.test(v) || (typeof Q.hasArabicLetters === 'function' && Q.hasArabicLetters(v));
  });
  if (!dateEn || badPrice) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('أسعار المعادن', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        badPrice ? 'أحد الأسعار فارغ أو غير مكتمل' : ''
      ]);
    }
    return items;
  }

  var baseFilename = mainItem.filename || 'qna_metal_prices';
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var enFilename = cleanBase + '_en';

  var englishItem = {
    ...mainItem,
    template: 'infographic-metal-prices-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: false,
    infographicFields: {
      ...fields,
      date: dateEn || '',
      buy0: fields.buy0 || '',
      sell0: fields.sell0 || '',
      buy1: fields.buy1 || '',
      sell1: fields.sell1 || '',
      buy2: fields.buy2 || '',
      sell2: fields.sell2 || ''
    }
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendMetalPricesEnglishExport;
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-metal-prices-english-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion English Story size (1080x1920) export item when exporting the
// main Arabic infographic-stock-opening template, ensuring English Story renders, archives,
// and downloads together with identical daily index and sector performance.
// One function per file (Rule A1).
window.QNA.appendStockOpeningEnglishExport = function appendStockOpeningEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-opening') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(function (item) { return item && item.template === 'infographic-stock-opening-story-en'; })) return items;

  var fields = mainItem.infographicFields || {};
  // v3.10.42 (Claude) — no guessing: skip + warn when the date or the movement word cannot be read,
  // or a number still contains Arabic text.
  var Q = window.QNA || {};
  var dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-stock-opening-story-en') : '';
  var baseFilename = mainItem.filename || 'qna_stock_opening';
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var enFilename = cleanBase + '_story_en';

  var rawChg = String(fields.change || '').trim();
  var cleanChange = rawChg.replace(/[-+\u2212]/g, '').trim();
  var dirEn = typeof Q.detectStockOpeningDirectionEn === 'function'
    ? Q.detectStockOpeningDirectionEn(fields.direction, rawChg) : '';
  var numberKeys = ['change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6'];
  var arabicNumber = typeof Q.hasArabicLetters === 'function' && numberKeys.some(function (k) {
    return Q.hasArabicLetters(fields[k]);
  });
  if (!dateEn || !dirEn || arabicNumber) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('افتتاحية البورصة', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        !dirEn ? 'تعذّر تحديد الحركة (ربح / خسر)' : '',
        arabicNumber ? 'أحد الأرقام يحتوي على نص عربي' : ''
      ]);
    }
    return items;
  }

  var englishItem = {
    ...mainItem,
    template: 'infographic-stock-opening-story-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: true,
    infographicFields: {
      ...fields,
      date: dateEn || '',
      direction: dirEn,
      change: cleanChange || fields.change || '',
      index: fields.index || '',
      sector0: fields.sector0 || '',
      sector1: fields.sector1 || '',
      sector2: fields.sector2 || '',
      sector3: fields.sector3 || '',
      sector4: fields.sector4 || '',
      sector5: fields.sector5 || '',
      sector6: fields.sector6 || ''
    }
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendStockOpeningEnglishExport;
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-stock-opening-english-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Appends the companion English Instagram size (1080x1350) export item when exporting the
// main Arabic infographic-stock-closing template, ensuring English edition renders, archives,
// and downloads together with identical trading figures and translated company names.
// One function per file (Rule A1).
window.QNA.appendStockClosingEnglishExport = function appendStockClosingEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-closing') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(function (item) { return item && item.template === 'infographic-stock-closing-en'; })) return items;

  var fields = mainItem.infographicFields || {};
  var translateCompany = window.QNA?.translateStockClosingCompanyToEnglish;

  // v3.10.42 (Claude) — no guessing: skip + warn when the date cannot be read.
  var Q = window.QNA || {};
  var dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-stock-closing-en') : '';

  var baseFilename = mainItem.filename || 'qna_stock_closing';
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var enFilename = cleanBase + '_en';

  var enFields = {
    ...fields,
    date: dateEn || '',
    index: fields.index || '',
    change_points: fields.change_points || '',
    change_percent: fields.change_percent || '',
    volume: fields.volume || '',
    value: fields.value || '',
    trades: fields.trades || '',
    gainers_count: fields.gainers_count || '',
    losers_count: fields.losers_count || '',
    unchanged_count: fields.unchanged_count || ''
  };

  for (var i = 0; i < 5; i++) {
    var gKey = 'gainer_name_' + i;
    var gPctKey = 'gainer_pct_' + i;
    var lKey = 'loser_name_' + i;
    var lPctKey = 'loser_pct_' + i;

    var rawGName = fields[gKey] || '';
    var rawLName = fields[lKey] || '';

    enFields[gKey] = (typeof translateCompany === 'function') ? translateCompany(rawGName) : rawGName;
    enFields[gPctKey] = fields[gPctKey] || '';
    enFields[lKey] = (typeof translateCompany === 'function') ? translateCompany(rawLName) : rawLName;
    enFields[lPctKey] = fields[lPctKey] || '';
  }

  // v3.10.42 (Claude) — a company with no official English name stayed in Arabic on the English copy.
  // Now: skip + warn, naming the companies, so nothing Arabic or invented is published.
  var untranslated = [];
  var hasArabic = Q.hasArabicLetters;
  if (typeof hasArabic === 'function') {
    Object.keys(enFields).forEach(function (k) {
      if (!/^(gainer|loser)_(name|pct)_\d$|^(index|change_points|change_percent|volume|value|trades|gainers_count|losers_count|unchanged_count)$/.test(k)) return;
      if (hasArabic(enFields[k])) untranslated.push(String(enFields[k]).trim());
    });
  }
  if (!dateEn || untranslated.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('ختام البورصة', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        untranslated.length ? 'لا يوجد اسم إنجليزي معتمد لـ: ' + untranslated.join('، ') : ''
      ]);
    }
    return items;
  }

  var englishItem = {
    ...mainItem,
    template: 'infographic-stock-closing-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: false,
    infographicFields: enFields
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendStockClosingEnglishExport;
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-stock-closing-english-export.js:", qnaErr); }
;try {
// v3.10.45 — The number fields of each English الثوابت template. These are ALWAYS taken from the
// Arabic post (linked); the English copy never keeps its own older numbers.
// One function per file (Rule A1).

function getFixedEnglishNumberKeys(enTemplateId) {
  var map = {
    'infographic-metal-prices-en': ['buy0', 'sell0', 'buy1', 'sell1', 'buy2', 'sell2'],
    'infographic-stock-opening-story-en': ['change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6'],
    'infographic-stock-closing-en': ['index', 'change_points', 'change_percent', 'volume', 'value', 'trades', 'gainers_count', 'losers_count', 'unchanged_count',
      'gainer_pct_0', 'gainer_pct_1', 'gainer_pct_2', 'gainer_pct_3', 'gainer_pct_4',
      'loser_pct_0', 'loser_pct_1', 'loser_pct_2', 'loser_pct_3', 'loser_pct_4'],
    'infographic-fuel-prices-en': ['price95', 'price91', 'priceDiesel']
  };
  return (map[enTemplateId] || []).slice();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedEnglishNumberKeys = getFixedEnglishNumberKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedEnglishNumberKeys;

;if (typeof getFixedEnglishNumberKeys === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getFixedEnglishNumberKeys')) window.getFixedEnglishNumberKeys = getFixedEnglishNumberKeys; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-fixed-english-number-keys.js:", qnaErr); }
;try {
// v3.10.45 — Automatic English for ONE linked text field of an English الثوابت template, from the
// Arabic values. Returns '' when it cannot be produced reliably (never Arabic, never a default).
// Linked text fields: stock closing company names, stock opening movement word, fuel month and summary.
// Returns null when the field is not a linked text field (the editor's English text is kept as typed).
// One function per file (Rule A1).

function translateFixedEnglishTextField(enTemplateId, key, arabic) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var a = arabic || {};
  var clean = function (v) {
    var s = String(v == null ? '' : v).trim();
    return (!s || /[؀-ۿ]/.test(s)) ? '' : s;
  };
  if (enTemplateId === 'infographic-stock-closing-en' && /^(gainer|loser)_name_\d$/.test(key)) {
    if (!String(a[key] || '').trim()) return '';
    return clean(typeof Q.translateStockClosingCompanyToEnglish === 'function' ? Q.translateStockClosingCompanyToEnglish(a[key]) : '');
  }
  if (enTemplateId === 'infographic-stock-opening-story-en' && key === 'direction') {
    return clean(typeof Q.detectStockOpeningDirectionEn === 'function' ? Q.detectStockOpeningDirectionEn(a.direction, a.change) : '');
  }
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'monthEn') {
    return clean(typeof Q.translateFuelPricesMonthToEnglish === 'function' ? Q.translateFuelPricesMonthToEnglish(a.month) : '');
  }
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'summaryEn') {
    return clean(typeof Q.translateFuelPricesSummaryToEnglish === 'function' ? Q.translateFuelPricesSummaryToEnglish(a.summary) : '');
  }
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateFixedEnglishTextField = translateFixedEnglishTextField;
}
if (typeof module !== 'undefined' && module.exports) module.exports = translateFixedEnglishTextField;

;if (typeof translateFixedEnglishTextField === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'translateFixedEnglishTextField')) window.translateFixedEnglishTextField = translateFixedEnglishTextField; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/translate-fixed-english-text-field.js:", qnaErr); }
;try {
// v3.10.45 — The Arabic value(s) a linked English text field is translated from, as one string.
// Used to tell whether the editor's English text still belongs to the current Arabic data:
// if the Arabic source changed since the English was edited, the old English text is dropped.
// One function per file (Rule A1).

function getFixedEnglishTextSource(enTemplateId, key, arabic) {
  var a = arabic || {};
  if (enTemplateId === 'infographic-stock-closing-en' && /^(gainer|loser)_name_\d$/.test(key)) return String(a[key] || '').trim();
  if (enTemplateId === 'infographic-stock-opening-story-en' && key === 'direction') return String(a.direction || '').trim() + '|' + String(a.change || '').trim();
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'monthEn') return String(a.month || '').trim();
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'summaryEn') return String(a.summary || '').trim();
  if (key === 'date') return String(a.date || '').trim();
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedEnglishTextSource = getFixedEnglishTextSource;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedEnglishTextSource;

;if (typeof getFixedEnglishTextSource === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getFixedEnglishTextSource')) window.getFixedEnglishTextSource = getFixedEnglishTextSource; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-fixed-english-text-source.js:", qnaErr); }
;try {
// v3.10.45 — Remembers the Arabic values at the moment the editor switches to the English view.
// English text typed after that belongs to THIS Arabic data; at export, if the Arabic changed
// (new day, other companies, other movement), the old English text is dropped and re-translated.
// One function per file (Rule A1).

function snapshotFixedEnglishArabicSource(enTemplateId, arabicValues) {
  if (typeof window === 'undefined' || !enTemplateId) return null;
  window.QNA = window.QNA || {};
  window.QNA.fixedEnglishArabicSource = window.QNA.fixedEnglishArabicSource || {};
  window.QNA.fixedEnglishArabicSource[enTemplateId] = Object.assign({}, arabicValues || {});
  return window.QNA.fixedEnglishArabicSource[enTemplateId];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.snapshotFixedEnglishArabicSource = snapshotFixedEnglishArabicSource;
}
if (typeof module !== 'undefined' && module.exports) module.exports = snapshotFixedEnglishArabicSource;

;if (typeof snapshotFixedEnglishArabicSource === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'snapshotFixedEnglishArabicSource')) window.snapshotFixedEnglishArabicSource = snapshotFixedEnglishArabicSource; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/snapshot-fixed-english-arabic-source.js:", qnaErr); }
;try {
// v3.10.45 — Final English fields for an EDITED English الثوابت copy, linked to the Arabic post:
// - numbers: always the current Arabic numbers;
// - date: the Arabic date translated exactly; if it cannot be read, the editor's own English date
//   (only if the Arabic date did not change since it was typed); otherwise a problem;
// - linked text (company names, movement, fuel month/summary): the editor's English text if the Arabic
//   source is unchanged since it was typed, else re-translated from the Arabic; empty -> a problem;
// - any other English text: kept as typed.
// Returns { fields, problems } — problems (Arabic) mean: skip the English copy and warn.
// One function per file (Rule A1).

function resolveEditedEnglishFixedFields(enTemplateId, arabicFields, englishValues) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var ar = arabicFields || {};
  var en = Object.assign({}, englishValues || {});
  var snap = (Q.fixedEnglishArabicSource && Q.fixedEnglishArabicSource[enTemplateId]) || null;
  var problems = [];
  var sourceOf = Q.getFixedEnglishTextSource;
  var unchanged = function (key) {
    if (!snap || typeof sourceOf !== 'function') return false;
    return sourceOf(enTemplateId, key, snap) === sourceOf(enTemplateId, key, ar);
  };

  (typeof Q.getFixedEnglishNumberKeys === 'function' ? Q.getFixedEnglishNumberKeys(enTemplateId) : []).forEach(function (k) {
    if (ar[k] !== undefined) en[k] = ar[k];
  });
  // v3.10.51 (Claude) — the linked numbers come from the Arabic post in Arabic (RTL) order («0.07- %», «103.500-»);
  // on the English copy the sign goes before and % after («-0.07%», «-103.500»), as on the QNA English samples.
  if (typeof Q.applyFixedEnglishNumberFormat === 'function') en = Q.applyFixedEnglishNumberFormat(enTemplateId, en);

  if (enTemplateId !== 'infographic-fuel-prices-en') {
    var dateEn = typeof Q.resolveCompanionEnglishDate === 'function' ? Q.resolveCompanionEnglishDate(ar.date, enTemplateId) : '';
    if (!dateEn) {
      var typed = String(en.date || '').trim();
      dateEn = (typed && !/[؀-ۿ]/.test(typed) && unchanged('date')) ? typed : '';
    }
    if (!dateEn) problems.push('تعذّرت قراءة التاريخ');
    en.date = dateEn;
  }

  var translate = Q.translateFixedEnglishTextField;
  // v3.10.51 (Claude) — also walk the English-only linked keys (fuel «monthEn» / «summaryEn» are in neither
  // the Arabic nor a fresh English copy, so they were never filled and the English fuel view stayed empty).
  var linkedKeys = typeof Q.getFixedEnglishLinkedTextKeys === 'function' ? Q.getFixedEnglishLinkedTextKeys(enTemplateId) : [];
  var allKeys = Object.keys(Object.assign({}, en, ar));
  linkedKeys.forEach(function (k) { if (allKeys.indexOf(k) === -1) allKeys.push(k); });
  allKeys.forEach(function (k) {
    if (typeof translate !== 'function') return;
    var auto = translate(enTemplateId, k, ar);
    if (auto === null) return; // not a linked text field
    var typedText = String(en[k] == null ? '' : en[k]).trim();
    var keepTyped = typedText && !/[؀-ۿ]/.test(typedText) && unchanged(k);
    en[k] = keepTyped ? typedText : auto;
    var needsValue = !/_name_\d$/.test(k) || String(ar[k] || '').trim();
    if (!en[k] && needsValue) problems.push('لا يوجد نص إنجليزي لـ «' + (String(ar[k] || '').trim() || k) + '»');
  });

  Object.keys(en).forEach(function (k) {
    if (k === 'date' || problems.length > 5) return;
    if (/[؀-ۿ]/.test(String(en[k] == null ? '' : en[k])) && Object.prototype.hasOwnProperty.call(englishValues || {}, k)) {
      problems.push('الحقل «' + k + '» يحتوي على نص عربي');
    }
  });
  return { fields: en, problems: problems };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveEditedEnglishFixedFields = resolveEditedEnglishFixedFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = resolveEditedEnglishFixedFields;

;if (typeof resolveEditedEnglishFixedFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resolveEditedEnglishFixedFields')) window.resolveEditedEnglishFixedFields = resolveEditedEnglishFixedFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/resolve-edited-english-fixed-fields.js:", qnaErr); }
;try {
// v3.10.55 — The Arabic text for one linked number when the English (LTR) view's number is copied back to the
// Arabic الثوابت post: the Arabic text is kept when it is the same number («0.07- %» ↔ «-0.07%», «9,238» ↔ «9238»);
// a number changed on the English view is written in Arabic order («-0.50%» → «0.50- %»).
// One function per file (Rule A1).

function getArabicNumberFromEnglish(arTemplateId, enTemplateId, key, englishValue, arabicValue) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var toEn = Q.formatFixedEnglishNumber || (typeof require === 'function' ? require('./format-fixed-english-number.js') : null);
  var toAr = Q.formatFixedArabicNumber || (typeof require === 'function' ? require('./format-fixed-arabic-number.js') : null);
  if (arabicValue !== undefined && arabicValue !== null && String(arabicValue).trim() !== '' && typeof toEn === 'function' &&
      toEn(enTemplateId, key, arabicValue) === toEn(enTemplateId, key, englishValue)) {
    return arabicValue;
  }
  return typeof toAr === 'function' ? toAr(arTemplateId, key, englishValue) : englishValue;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getArabicNumberFromEnglish = getArabicNumberFromEnglish;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getArabicNumberFromEnglish;

;if (typeof getArabicNumberFromEnglish === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getArabicNumberFromEnglish')) window.getArabicNumberFromEnglish = getArabicNumberFromEnglish; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-arabic-number-from-english.js:", qnaErr); }
;try {
// v3.10.45 — «جميع اللغات والمقاسات المرتبطة» chosen on the ENGLISH view of a الثوابت infographic:
// turns the export list into the Arabic main item (Arabic values + the numbers as they are now), so the
// usual appenders add the Arabic Story size and the English copy — exactly like exporting from Arabic.
// The English on screen is stored and marked edited, so it is the English copy that exports (through the
// v3.10.45 linked checks). Returns the new items array, or the original one (English only) when the Arabic
// data is not available. One function per file (Rule A1).

function buildArabicItemsFromEnglishFixed(items, state) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  if (!Array.isArray(items) || !items[0] || !state) return items;
  var enId = state.template;
  var arId = typeof Q.getBaseArabicTemplateId === 'function' ? Q.getBaseArabicTemplateId(enId) : null;
  var store = window.infographicValuesByTemplate || {};
  var arValues = arId ? store[arId] : null;
  if (!arId || !arValues) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('النسخة العربية', ['لا توجد بيانات عربية لهذا القالب، فتم تصدير النسخة الإنجليزية فقط']);
    }
    return items;
  }
  var enFields = Object.assign({}, items[0].infographicFields || {});
  store[enId] = Object.assign({}, enFields);
  window.infographicValuesByTemplate = store;
  if (typeof Q.markFixedInfographicEnglishEdited === 'function') Q.markFixedInfographicEnglishEdited(enId, '*');

  var arFields = Object.assign({}, arValues);
  (typeof Q.getFixedEnglishNumberKeys === 'function' ? Q.getFixedEnglishNumberKeys(enId) : []).forEach(function (k) {
    if (enFields[k] === undefined || String(enFields[k]).trim() === '') return;
    // v3.10.55 (bug fix) — the English numbers are in LTR order since v3.10.51; the Arabic files must keep
    // Arabic order («0.07- %», «9,238»), not «-0.07%» / «9238».
    arFields[k] = typeof Q.getArabicNumberFromEnglish === 'function' ? Q.getArabicNumberFromEnglish(arId, enId, k, enFields[k], arFields[k]) : enFields[k];
  });
  store[arId] = Object.assign({}, arFields);

  var arItem = Object.assign({}, items[0], {
    template: arId,
    contentLang: 'ar',
    isStory: false,
    infographicFields: arFields,
    filename: String(items[0].filename || ('qna_' + arId.replace(/^infographic-/, ''))).replace(/_story$/, '').replace(/_en$/, '')
  });
  delete arItem.orientation;
  return [arItem];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildArabicItemsFromEnglishFixed = buildArabicItemsFromEnglishFixed;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildArabicItemsFromEnglishFixed;

;if (typeof buildArabicItemsFromEnglishFixed === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'buildArabicItemsFromEnglishFixed')) window.buildArabicItemsFromEnglishFixed = buildArabicItemsFromEnglishFixed; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/build-arabic-items-from-english-fixed.js:", qnaErr); }
;try {
// v3.10.45 — Window shown when saving/exporting from the ENGLISH view of a الثوابت infographic (Hasan 2026-10-02):
//   1 «حفظ / تصدير جميع اللغات والمقاسات المرتبطة» → 'all' (Arabic + its sizes + this English copy, same as from Arabic)
//   2 «حفظ / تصدير النسخة الإنجليزية فقط»          → 'en'
//   3 «إلغاء»                                       → null
// Returns a Promise. Esc / clicking outside = cancel. One function per file (Rule A1).

function askFixedEnglishExportScope() {
  return new Promise(function (resolve) {
    var old = document.getElementById('qnaFixedEnglishScopeModal');
    if (old) old.remove();
    var overlay = document.createElement('div');
    overlay.id = 'qnaFixedEnglishScopeModal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dir = 'rtl';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:100002;background:rgba(10,12,20,.55);display:flex;align-items:center;justify-content:center;padding:16px';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#1b1b1f;border-radius:14px;max-width:560px;width:100%;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-weight:600;font-size:15px;line-height:1.6;';
    var title = document.createElement('div');
    title.textContent = 'حفظ / تصدير من النسخة الإنجليزية';
    title.style.cssText = 'font-size:15px;font-weight:700;color:#8A1538;margin-bottom:10px;opacity:.9';
    box.appendChild(title);
    var onKey;
    var done = function (value) {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      resolve(value);
    };
    onKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); done(null); } };
    var addButton = function (text, sub, bg, fg, value) {
      var b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'display:block;width:100%;text-align:right;margin:8px 0;padding:12px 14px;border-radius:10px;cursor:pointer;font-weight:700;font-size:15px;line-height:1.5;' +
        'background:' + bg + ';color:' + fg + ';border:' + (bg === '#fff' ? '1px solid #cfd3dc' : '0');
      var main = document.createElement('div');
      main.textContent = text;
      main.style.cssText = 'font-size:' + (value ? '18px' : '16px') + ';font-weight:' + (value ? '800' : '700') + ';line-height:1.5';
      b.appendChild(main);
      if (sub) {
        var s = document.createElement('div');
        s.textContent = sub;
        s.style.cssText = 'font-weight:500;font-size:13px;line-height:1.5;opacity:.85;margin-top:3px';
        b.appendChild(s);
      }
      b.onclick = function () { done(value); };
      box.appendChild(b);
      return b;
    };
    var first = addButton('🌐 جميع اللغات والمقاسات المرتبطة', 'العربية بكل مقاساتها + هذه النسخة الإنجليزية — كما عند التصدير من العربية', '#8A1538', '#fff', 'all');
    addButton('🇬🇧 النسخة الإنجليزية فقط', 'تُحفظ / تُصدَّر الصورة الإنجليزية المعروضة فقط', '#eef0f4', '#1b1b1f', 'en');
    addButton('إلغاء', '', '#fff', '#555', null);
    overlay.appendChild(box);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) done(null); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    try { first.focus(); } catch (_) {}
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.askFixedEnglishExportScope = askFixedEnglishExportScope;
}
if (typeof module !== 'undefined' && module.exports) module.exports = askFixedEnglishExportScope;

;if (typeof askFixedEnglishExportScope === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'askFixedEnglishExportScope')) window.askFixedEnglishExportScope = askFixedEnglishExportScope; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/ask-fixed-english-export-scope.js:", qnaErr); }
;try {
// v3.10.53 — الثوابت: ONE click on «تصدير / حفظ» exports everything, from the Arabic OR the English view
// (Hasan 2026-10-02: "the exported should be arabic all available sizes, and english with available sizes,
// the one hit to export / save for all").
// Replaces the v3.10.45 window «جميع اللغات والمقاسات المرتبطة / النسخة الإنجليزية فقط / إلغاء»
// (install-fixed-english-export-scope-gate.js is no longer loaded by index.html; its files are kept).
// On the English view it sets window.QNA.fixedEnglishExportScope = 'all', so buildExportItems builds the Arabic
// post + its other sizes + this (edited) English copy — the same set as exporting from the Arabic view.
// On any other template the scope is cleared. Capture listener on window → runs before the approval window
// (document listener), which then follows as usual. One function per file (Rule A1).

function installFixedEnglishExportAlwaysAll() {
  if (!window.QNA) window.QNA = {};
  if (window.QNA.fixedEnglishAlwaysAllInstalled) return true;
  window.QNA.fixedEnglishAlwaysAllInstalled = true;
  window.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!target) return;
    var tpl = (window.state && window.state.template) || document.body.getAttribute('data-template') || '';
    var isEnglishFixed = typeof window.QNA.isEnglishFixedTemplate === 'function' && window.QNA.isEnglishFixedTemplate(tpl);
    window.QNA.fixedEnglishExportScope = isEnglishFixed ? 'all' : '';
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedEnglishExportAlwaysAll = installFixedEnglishExportAlwaysAll;
  if (typeof document !== 'undefined') installFixedEnglishExportAlwaysAll();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFixedEnglishExportAlwaysAll;

;if (typeof installFixedEnglishExportAlwaysAll === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installFixedEnglishExportAlwaysAll')) window.installFixedEnglishExportAlwaysAll = installFixedEnglishExportAlwaysAll; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-fixed-english-export-always-all.js:", qnaErr); }
;try {
function isFixedInfographicEnglishEdited(templateId) {
  if (!templateId || typeof templateId !== 'string') return false;
  if (typeof window === 'undefined') return false;
  window.fixedInfographicsEnglishEdited = window.fixedInfographicsEnglishEdited || {};
  return Boolean(window.fixedInfographicsEnglishEdited[templateId]);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isFixedInfographicEnglishEdited = isFixedInfographicEnglishEdited;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isFixedInfographicEnglishEdited;
}

;if (typeof isFixedInfographicEnglishEdited === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isFixedInfographicEnglishEdited')) window.isFixedInfographicEnglishEdited = isFixedInfographicEnglishEdited; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/is-fixed-infographic-english-edited.js:", qnaErr); }
;try {
function markFixedInfographicEnglishEdited(templateId, fieldKey) {
  if (!templateId || typeof templateId !== 'string') return;
  if (typeof window === 'undefined') return;
  var isEn = (window.QNA && typeof window.QNA.isEnglishFixedTemplate === 'function')
    ? window.QNA.isEnglishFixedTemplate(templateId)
    : /-(?:en|story-en)$/.test(templateId);
  if (!isEn) return;
  window.fixedInfographicsEnglishEdited = window.fixedInfographicsEnglishEdited || {};
  window.fixedInfographicsEnglishEdited[templateId] = true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markFixedInfographicEnglishEdited = markFixedInfographicEnglishEdited;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = markFixedInfographicEnglishEdited;
}

;if (typeof markFixedInfographicEnglishEdited === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'markFixedInfographicEnglishEdited')) window.markFixedInfographicEnglishEdited = markFixedInfographicEnglishEdited; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/mark-fixed-infographic-english-edited.js:", qnaErr); }
;try {
function syncFixedInfographicFieldsOnLanguageSwitch(fromTemplateId, toTemplateId) {
  if (!fromTemplateId || !toTemplateId || typeof window === 'undefined') return;
  window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
  var Q = window.QNA || {};

  var isFromEn = (typeof Q.isEnglishFixedTemplate === 'function')
    ? Q.isEnglishFixedTemplate(fromTemplateId)
    : /-(?:en|story-en)$/.test(fromTemplateId);
  var isToEn = (typeof Q.isEnglishFixedTemplate === 'function')
    ? Q.isEnglishFixedTemplate(toTemplateId)
    : /-(?:en|story-en)$/.test(toTemplateId);

  // v3.10.45 (Claude) — the template being left is the one on screen: its LIVE values are the current ones
  // (the stored copy is from the last time it was left, so it can be older).
  var isOnScreen = window.state && window.state.template === fromTemplateId && window.infographicValues;
  var fromValues = (isOnScreen ? window.infographicValues : window.infographicValuesByTemplate[fromTemplateId]) || window.infographicValues || {};
  var toValues = window.infographicValuesByTemplate[toTemplateId] || {};

  if (!isFromEn && isToEn) {
    // Switching Arabic -> English.
    // v3.10.45 (Claude) — numbers and date always follow the CURRENT Arabic post; linked text (company names,
    // movement, fuel month/summary) keeps the editor's English only while its Arabic source is unchanged;
    // nothing is guessed (no default "Gains", no Arabic names) — an unknown value stays empty for the editor.
    // Gemini v3.10.44 kept older English numbers once the English was edited and defaulted the movement to "Gains".
    if (typeof Q.resolveEditedEnglishFixedFields === 'function') {
      toValues = Q.resolveEditedEnglishFixedFields(toTemplateId, fromValues, toValues).fields;
    }
    if (typeof Q.snapshotFixedEnglishArabicSource === 'function') {
      Q.snapshotFixedEnglishArabicSource(toTemplateId, fromValues);
    }
    window.infographicValuesByTemplate[toTemplateId] = toValues;
  } else if (isFromEn && !isToEn) {
    // Switching English -> Arabic: numbers stay linked
    var numberFields = [
      'buy0', 'sell0', 'buy1', 'sell1', 'buy2', 'sell2',
      'change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6',
      'change_points', 'change_percent', 'volume', 'value', 'trades', 'gainers_count', 'losers_count', 'unchanged_count',
      'gainer_pct_0', 'gainer_pct_1', 'gainer_pct_2', 'gainer_pct_3', 'gainer_pct_4',
      'loser_pct_0', 'loser_pct_1', 'loser_pct_2', 'loser_pct_3', 'loser_pct_4',
      'price95', 'price91', 'priceDiesel'
    ];
    numberFields.forEach(function (k) {
      if (fromValues[k] !== undefined && fromValues[k] !== '') {
        // v3.10.51 (Claude) — numbers typed on the English (LTR) view go back in Arabic order («-0.07%» → «0.07- %»).
        // Unchanged numbers (the English is just the Arabic number in LTR order) keep the Arabic text as it was.
        var sameNumber = typeof Q.formatFixedEnglishNumber === 'function' && toValues[k] !== undefined &&
          Q.formatFixedEnglishNumber(fromTemplateId, k, toValues[k]) === Q.formatFixedEnglishNumber(fromTemplateId, k, fromValues[k]);
        if (!sameNumber) {
          toValues[k] = (typeof Q.formatFixedArabicNumber === 'function') ? Q.formatFixedArabicNumber(toTemplateId, k, fromValues[k]) : fromValues[k];
        }
      }
    });
    window.infographicValuesByTemplate[toTemplateId] = toValues;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncFixedInfographicFieldsOnLanguageSwitch = syncFixedInfographicFieldsOnLanguageSwitch;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = syncFixedInfographicFieldsOnLanguageSwitch;
}

;if (typeof syncFixedInfographicFieldsOnLanguageSwitch === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'syncFixedInfographicFieldsOnLanguageSwitch')) window.syncFixedInfographicFieldsOnLanguageSwitch = syncFixedInfographicFieldsOnLanguageSwitch; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/sync-fixed-infographic-fields-on-language-switch.js:", qnaErr); }
;try {
function switchFixedInfographicLanguage(state, targetLang) {
  if (!state || !state.template || typeof window === 'undefined') return;
  var Q = window.QNA || {};
  var tpl = state.template;
  var lang = (targetLang || 'ar').toLowerCase();

  if (lang === 'en') {
    var enId = (typeof Q.getCompanionEnglishTemplateId === 'function')
      ? Q.getCompanionEnglishTemplateId(tpl)
      : null;
    if (enId && enId !== tpl) {
      if (typeof Q.syncFixedInfographicFieldsOnLanguageSwitch === 'function') {
        Q.syncFixedInfographicFieldsOnLanguageSwitch(tpl, enId);
      }
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic(enId);
      }
    }
  } else if (lang === 'ar') {
    var arId = (typeof Q.getBaseArabicTemplateId === 'function')
      ? Q.getBaseArabicTemplateId(tpl)
      : null;
    if (arId && arId !== tpl) {
      if (typeof Q.syncFixedInfographicFieldsOnLanguageSwitch === 'function') {
        Q.syncFixedInfographicFieldsOnLanguageSwitch(tpl, arId);
      }
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic(arId);
      }
    }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.switchFixedInfographicLanguage = switchFixedInfographicLanguage;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = switchFixedInfographicLanguage;
}

;if (typeof switchFixedInfographicLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'switchFixedInfographicLanguage')) window.switchFixedInfographicLanguage = switchFixedInfographicLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/switch-fixed-infographic-language.js:", qnaErr); }
;try {
// v3.10.62 — «عام» infographics follow the editor language.
// Called from the two language hooks in editor.js, next to switchFixedInfographicLanguage.
// LTR content language (en, fr, de, es, ru) → the template's LTR edition, Arabic → the
// Arabic template. Templates without an LTR edition are left alone.
//
// The text is NOT carried across: each edition keeps its own text (the Arabic text would
// be wrong in the English layout and vice versa), and selectGeneralInfographic already
// restores each template's last values. The speaker photo and its size / position ARE
// carried, because it is the same person in both editions.
function switchGeneralInfographicLanguage(state, targetLang) {
  if (!state || typeof state.template !== 'string' || typeof window === 'undefined') return;
  var Q = window.QNA || {};
  var tpl = state.template;
  if (tpl.indexOf('infographic-') !== 0) return;
  if (typeof window.selectGeneralInfographic !== 'function') {
    console.warn('[QNA] switchGeneralInfographicLanguage: selectGeneralInfographic missing');
    return;
  }

  var isLtr = typeof Q.isLtrContent === 'function'
    ? Q.isLtrContent(targetLang)
    : String(targetLang || '').toLowerCase() === 'en';
  var target = isLtr
    ? (typeof Q.getGeneralLtrInfographicId === 'function' ? Q.getGeneralLtrInfographicId(tpl) : null)
    : (typeof Q.getGeneralRtlInfographicId === 'function' ? Q.getGeneralRtlInfographicId(tpl) : null);
  if (!target || target === tpl) return;

  var current = window.infographicValues || {};
  window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
  var saved = Object.assign({}, window.infographicValuesByTemplate[target] || {});
  ['image', 'imageScale', 'imageOffsetY'].forEach(function (key) {
    if (current[key] !== undefined && current[key] !== '') saved[key] = current[key];
  });
  window.infographicValuesByTemplate[target] = saved;

  window.selectGeneralInfographic(target);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.switchGeneralInfographicLanguage = switchGeneralInfographicLanguage;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = switchGeneralInfographicLanguage;
}

;if (typeof switchGeneralInfographicLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'switchGeneralInfographicLanguage')) window.switchGeneralInfographicLanguage = switchGeneralInfographicLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/switch-general-infographic-language.js:", qnaErr); }
;try {
function appendEditedEnglishFixedExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem) return items;
  var Q = window.QNA || {};
  var tpl = mainItem.template;
  Q.fixedEnglishSkippedFor = ''; // v3.10.45 — reset for this export
  var enTemplateId = (typeof Q.getCompanionEnglishTemplateId === 'function')
    ? Q.getCompanionEnglishTemplateId(tpl)
    : null;
  if (!enTemplateId) return items;

  var isEdited = (typeof Q.isFixedInfographicEnglishEdited === 'function')
    ? Q.isFixedInfographicEnglishEdited(enTemplateId)
    : false;
  if (!isEdited) return items;

  if (items.some(function (item) { return item && item.template === enTemplateId; })) {
    return items;
  }

  var enValues = (typeof window !== 'undefined' && window.infographicValuesByTemplate && window.infographicValuesByTemplate[enTemplateId]) || {};
  // v3.10.45 (Claude) — the edited English stays linked to the Arabic being exported now: numbers and date from
  // the Arabic, linked text re-translated if its Arabic changed, and skipped + warned when anything is missing.
  // (Gemini v3.10.44 exported the stored English as-is: older prices/dates after the Arabic was changed.)
  if (typeof Q.resolveEditedEnglishFixedFields === 'function') {
    var resolved = Q.resolveEditedEnglishFixedFields(enTemplateId, mainItem.infographicFields || {}, enValues);
    if (resolved.problems.length) {
      if (typeof Q.warnCompanionEnglishSkipped === 'function') {
        var names = { 'infographic-metal-prices-en': 'أسعار المعادن', 'infographic-stock-opening-story-en': 'افتتاحية البورصة', 'infographic-stock-closing-en': 'ختام البورصة', 'infographic-fuel-prices-en': 'أسعار الوقود' };
        Q.warnCompanionEnglishSkipped(names[enTemplateId] || 'الإنفوجرافيك', resolved.problems);
      }
      Q.fixedEnglishSkippedFor = tpl;
      return items;
    }
    enValues = resolved.fields;
  }
  var baseFilename = mainItem.filename || ('qna_' + tpl.replace(/^infographic-/, ''));
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var isStory = (enTemplateId === 'infographic-stock-opening-story-en');
  var enFilename = cleanBase + (isStory ? '_story_en' : '_en');

  var englishItem = {
    ...mainItem,
    template: enTemplateId,
    filename: enFilename,
    orientation: 'ltr',
    isStory: isStory,
    infographicFields: {
      ...enValues
    }
  };

  items.push(englishItem);
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendEditedEnglishFixedExport = appendEditedEnglishFixedExport;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = appendEditedEnglishFixedExport;
}

;if (typeof appendEditedEnglishFixedExport === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'appendEditedEnglishFixedExport')) window.appendEditedEnglishFixedExport = appendEditedEnglishFixedExport; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/append-edited-english-fixed-export.js:", qnaErr); }
;try {
function installFixedInfographicsEnglishListener() {
  if (typeof document === 'undefined') return;
  if (window.fixedInfographicsEnglishListenerInstalled) return;
  window.fixedInfographicsEnglishListenerInstalled = true;

  document.addEventListener('input', function (event) {
    var target = event.target;
    if (!target || !target.dataset || !target.dataset.field) return;
    var tpl = (window.state && window.state.template) || '';
    var isEn = (window.QNA && typeof window.QNA.isEnglishFixedTemplate === 'function')
      ? window.QNA.isEnglishFixedTemplate(tpl)
      : /-(?:en|story-en)$/.test(tpl);
    if (!isEn) return;

    if (window.QNA && typeof window.QNA.markFixedInfographicEnglishEdited === 'function') {
      window.QNA.markFixedInfographicEnglishEdited(tpl, target.dataset.field);
    }
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedInfographicsEnglishListener = installFixedInfographicsEnglishListener;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installFixedInfographicsEnglishListener);
    } else {
      installFixedInfographicsEnglishListener();
    }
  }
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = installFixedInfographicsEnglishListener;
}

;if (typeof installFixedInfographicsEnglishListener === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installFixedInfographicsEnglishListener')) window.installFixedInfographicsEnglishListener = installFixedInfographicsEnglishListener; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-fixed-infographics-english-listener.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// «حفظ نسخة على جهازك» — the version of the editable-copy FILE format (not the editor version).
// Bump it only when the file layout changes, and teach upgrade-editable-copy.js how to lift the
// previous layout to the new one, so copies already sitting on people's devices keep opening.
// One function per file (QNA rule).
window.QNA.getEditableCopyFormatVersion = function getEditableCopyFormatVersion() {
  return 1;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/get-editable-copy-format-version.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Reads the running editor's version (version.json via /api/version) for the editable copy.
// Cached after the first successful read; returns '' when the server cannot be reached so saving
// and opening never block on it. One function per file (QNA rule).
window.QNA.getCurrentEditorVersion = async function getCurrentEditorVersion() {
  if (window.QNA.currentEditorVersionCache) return window.QNA.currentEditorVersionCache;
  try {
    const res = await fetch(`/api/version-lite?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return '';
    const data = await res.json();
    window.QNA.currentEditorVersionCache = String((data && data.version) || '');
    return window.QNA.currentEditorVersionCache;
  } catch (_) {
    return '';
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/get-current-editor-version.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Compares two editor versions such as "3.10.14" and "3.9.5" part by part.
// Returns 1 when a is newer, -1 when b is newer, 0 when equal or when either is missing.
// One function per file (QNA rule).
window.QNA.compareEditorVersions = function compareEditorVersions(a, b) {
  if (!a || !b) return 0;
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const x = pa[i] || 0;
    const y = pb[i] || 0;
    if (x > y) return 1;
    if (x < y) return -1;
  }
  return 0;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/compare-editor-versions.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Interface strings for «حفظ نسخة على جهازك» / «فتح نسخة من جهازك», in the editor's UI language.
// Kept here (not in editor.js I18N) so the feature stays self-contained. One function per file.
window.QNA.getEditableCopyLabels = function getEditableCopyLabels() {
  const lang = (document.documentElement.lang || 'ar') === 'en' ? 'en' : 'ar';
  const ar = {
    boxTitle: 'نسخة قابلة للتعديل على جهازك',
    save: '💾 حفظ نسخة على جهازك',
    open: '📂 فتح نسخة من جهازك',
    saveTitle: 'حفظ ملف قابل للتعديل (المنشور أو الإنفوجرافيك بكل إعداداته وصوره) على جهازك، لفتحه لاحقاً ومتابعة العمل عليه',
    openTitle: 'فتح ملف نسخة محفوظ على جهازك ومتابعة تعديله',
    saving: 'جارٍ تجهيز النسخة…',
    saved: '✓ تم حفظ نسخة قابلة للتعديل على جهازك',
    saveCancelled: 'تم إلغاء الحفظ',
    opening: 'جارٍ فتح النسخة…',
    uploadingImages: 'جارٍ رفع صور النسخة…',
    opened: '✓ تم فتح النسخة من جهازك — يمكنك متابعة التعديل',
    openedUpgraded: '✓ تم فتح النسخة وترقيتها من إصدار أقدم — راجعها قبل التصدير',
    notACopy: 'هذا الملف ليس نسخة من محرر قنا',
    failed: 'تعذر فتح النسخة',
    saveFailed: 'تعذر حفظ النسخة',
    infographicsOff: 'الإنفوجرافيك غير مفعّل حالياً، لذلك لا يمكن فتح هذه النسخة',
    newerTitle: 'نسخة من إصدار أحدث',
    newerBody: 'هذه النسخة حُفظت بإصدار أحدث من المحرر ({copy}) بينما الإصدار الحالي هو {current}. قد لا تظهر بعض الإعدادات الجديدة كما كانت. هل تريد فتحها على أي حال؟',
    openAnyway: 'فتح على أي حال',
    cancel: 'إلغاء',
    imagesMissing: 'تعذر إرفاق {n} من الصور في النسخة'
  };
  const en = {
    boxTitle: 'Editable copy on your device',
    save: '💾 Save a copy on your device',
    open: '📂 Open a copy from your device',
    saveTitle: 'Save an editable file (the post or infographic with all its settings and images) to your device, to reopen later and keep editing',
    openTitle: 'Open a copy saved on your device and keep editing it',
    saving: 'Preparing the copy…',
    saved: '✓ Editable copy saved on your device',
    saveCancelled: 'Save cancelled',
    opening: 'Opening the copy…',
    uploadingImages: 'Uploading the copy\'s images…',
    opened: '✓ Copy opened from your device — you can keep editing',
    openedUpgraded: '✓ Copy opened and upgraded from an older version — review it before exporting',
    notACopy: 'This file is not a QNA editor copy',
    failed: 'Could not open the copy',
    saveFailed: 'Could not save the copy',
    infographicsOff: 'Infographics are currently disabled, so this copy cannot be opened',
    newerTitle: 'Copy from a newer version',
    newerBody: 'This copy was saved with a newer editor version ({copy}); this editor is {current}. Some newer settings may not show as they were. Open it anyway?',
    openAnyway: 'Open anyway',
    cancel: 'Cancel',
    imagesMissing: '{n} image(s) could not be included in the copy'
  };
  return lang === 'en' ? en : ar;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/get-editable-copy-labels.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Builds the post part of «حفظ نسخة على جهازك» in the SAME shape the cloud archive stores
// (create-cloud-archive.js → metadataFrom), so reopening goes through the proven
// loadArchivedPostIntoEditor path. A few extra keys the archive does not keep
// (frame colour/offset, image size) ride along for the open step to restore.
// One function per file (QNA rule).
window.QNA.buildEditableCopyPostMetadata = function buildEditableCopyPostMetadata(state) {
  const s = state || window.state || {};
  const profile = window.QNA.editorProfile || {};
  const template = s.template || 'post';
  const is51 = template.startsWith('new-templates-51');
  return {
    template,
    section: is51 ? template.replace('new-templates-51-', '') : '',
    headline: s.headline || '',
    date: s.date || '',
    pickedDate: s.pickedDate || null,
    dateOffset: Number(s.dateOffset || 0),
    photoHeight: s.photoHeight,
    photoHeightManual: Boolean(s.photoHeightManual), // v3.14.117 (Carbon): keep the hand-set «ارتفاع الإطار» so a reopened post keeps its full-width cropped frame
    picScale: s.picScale,
    imageY: s.imageY,
    imageX: s.imageX,
    mainboxY: s.mainboxY,
    textGap: s.textGap,
    textSize: s.textSize,
    headlineYOffset: s.headlineYOffset,
    t2Size: s.t2Size,
    t2Text: s.t2 || '',
    t2YOffset: s.t2YOffset,
    t2Hide: Boolean(s.t2Hide),
    callT1: s.callT1 || '',
    callT2: s.callT2 || '',
    callT3: s.callT3 || '',
    callLineHeight: s.callLineHeight,
    callerXOffset: s.callerXOffset,
    imageFit: s.imageFit || 'cover',
    exT1: s.exT1 || '',
    exT2: s.exT2 || '',
    exT3: s.exT3 || '',
    exLineHeight: s.exLineHeight,
    exCallerXOffset: s.exCallerXOffset,
    exImageFit: s.exImageFit || 'cover',
    qnaLogoXOffset: s.qnaLogoXOffset,
    qnaLogoHide: Boolean(s.qnaLogoHide),
    logoVariant: s.logoVariant || 'anabi',
    logoMode: s.logoMode !== undefined ? s.logoMode : false,
    frameColor: s.frameColor || '#ffffff',
    frameOffsetY: Number(s.frameOffsetY || 0),
    imageWidth: s.imageWidth || 0,
    imageHeight: s.imageHeight || 0,
    imageAspectRatio: s.imageAspectRatio || 0,
    generatedFields: (typeof window.QNA.getGeneratedFieldValuesForArchive === 'function')
      ? window.QNA.getGeneratedFieldValuesForArchive()
      : null,
    imageUrl: s.imageUrl || '',
    originalImageUrl: s.imageUrl || '',
    editorName: profile.name || '',
    editorEmail: profile.email || '',
    ...(typeof window.QNA.getCurrentPostLanguages === 'function' ? window.QNA.getCurrentPostLanguages() : {})
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/build-editable-copy-post-metadata.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Builds the infographic part of «حفظ نسخة على جهازك» in the SAME shape the infographics
// archive stores (create-infographics-archive.js → metadataFrom), so reopening goes through
// loadArchivedInfographicIntoEditor. Live sidebar values are read with the export helper
// attachInfographicExportFields, exactly as an export would see them.
// One function per file (QNA rule).
window.QNA.buildEditableCopyInfographicMetadata = function buildEditableCopyInfographicMetadata(state) {
  const s = state || window.state || {};
  const profile = window.QNA.editorProfile || {};
  const item = { template: s.template };
  if (typeof window.QNA.attachInfographicExportFields === 'function') {
    window.QNA.attachInfographicExportFields(item, s);
  }
  const values = window.infographicValues || {};
  const fields = { ...values, ...(item.infographicFields || {}) };
  const pick = key => (item[key] !== undefined ? item[key] : (values[key] !== undefined ? values[key] : ''));
  return {
    template: s.template,
    section: s.infographicSection || '',
    headline: pick('headline'),
    date: fields.date || s.date || '',
    pickedDate: s.pickedDate || null,
    dateOffset: Number(s.dateOffset || 0),
    speakerCategory: pick('speakerCategory'),
    highlightQuote: pick('highlightQuote'),
    speakerTitle: pick('speakerTitle'),
    speakerName: pick('speakerName'),
    speakerRole: pick('speakerRole'),
    card1: pick('card1'),
    card2: pick('card2'),
    card3: pick('card3'),
    card4: pick('card4'),
    card5: pick('card5'),
    card6: pick('card6'),
    imageUrl: item.imageUrl || values.imageUrl || values.image || '',
    originalImageUrl: item.imageUrl || values.imageUrl || values.image || '',
    flagsImage: item.flagsImage || values.flagsImage || '',
    backgroundId: values.backgroundId || '',
    backgroundImage: values.backgroundImage || '',
    infographicFields: fields,
    editorName: profile.name || '',
    editorEmail: profile.email || ''
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/build-editable-copy-infographic-metadata.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// True for images that belong to THIS post and may not exist on another server or later on
// (uploads, archive files, blob: previews). Those are embedded into the copy. Shared server
// assets (templates, logos, portraits, fonts) are left as links — every QNA server has them.
// One function per file (QNA rule).
window.QNA.isEditableCopyEmbeddableUrl = function isEditableCopyEmbeddableUrl(value) {
  if (typeof value !== 'string' || !value) return false;
  if (value.startsWith('blob:')) return true;
  if (value.startsWith('data:')) return false;
  let url;
  try { url = new URL(value, window.location.href); } catch (_) { return false; }
  if (url.origin !== window.location.origin) return false;
  return /^\/(uploads|archive|infographics-archive|design-archive-file)\//.test(url.pathname);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/is-editable-copy-embeddable-url.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Walks the copy's metadata (nested fields included, e.g. infographicFields and
// generatedFields) and lists every image link that must be embedded in the file.
// One function per file (QNA rule).
window.QNA.collectEditableCopyImageUrls = function collectEditableCopyImageUrls(metadata) {
  const found = new Set();
  const stack = [metadata];
  while (stack.length) {
    const node = stack.pop();
    if (typeof node === 'string') {
      if (window.QNA.isEditableCopyEmbeddableUrl(node)) found.add(node);
    } else if (node && typeof node === 'object') {
      for (const value of Object.values(node)) stack.push(value);
    }
  }
  return Array.from(found);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/collect-editable-copy-image-urls.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Downloads each listed image and returns { assets: { url: dataUrl }, missing: [url] }.
// A purged or unreachable image is reported, never allowed to fail the whole save.
// One function per file (QNA rule).
window.QNA.embedEditableCopyImages = async function embedEditableCopyImages(urls) {
  const assets = {};
  const missing = [];
  for (const url of urls || []) {
    try {
      const res = await fetch(url, { cache: 'force-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      assets[url] = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error || new Error('read failed'));
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.warn('[QNA] Editable copy: image not embedded', url, error);
      missing.push(url);
    }
  }
  return { assets, missing };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/embed-editable-copy-images.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Assembles the whole editable copy for the current post or infographic:
//   { format, formatVersion, kind, editorVersion, savedAt, savedBy, metadata, assets }
// `assets` maps each original image link to its embedded data URL, so the copy still opens
// after the server's uploads are cleaned up, or on another QNA server.
// One function per file (QNA rule).
window.QNA.buildEditableCopyFile = async function buildEditableCopyFile(state) {
  const s = state || window.state || {};
  const isInfographic = typeof window.QNA.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(s.template)
    : String(s.template || '').startsWith('infographic-');
  const metadata = isInfographic
    ? window.QNA.buildEditableCopyInfographicMetadata(s)
    : window.QNA.buildEditableCopyPostMetadata(s);
  const urls = window.QNA.collectEditableCopyImageUrls(metadata);
  const { assets, missing } = await window.QNA.embedEditableCopyImages(urls);
  const profile = window.QNA.editorProfile || {};
  return {
    format: 'qna-editable-copy',
    formatVersion: window.QNA.getEditableCopyFormatVersion(),
    kind: isInfographic ? 'infographic' : 'post',
    editorVersion: await window.QNA.getCurrentEditorVersion(),
    savedAt: new Date().toISOString(),
    savedBy: { name: profile.name || '', email: profile.email || '' },
    metadata,
    assets,
    missingAssets: missing
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/build-editable-copy-file.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// File name for «حفظ نسخة على جهازك»: headline-based (same cleaning as exports), then the
// Qatar date-time, then .qnap for a post or .qnai for an infographic.
// One function per file (QNA rule).
window.QNA.getEditableCopyFilename = function getEditableCopyFilename(kind, metadata) {
  const m = metadata || {};
  let base = '';
  if (m.headline && typeof window.filenameFromHeadline === 'function') {
    base = window.filenameFromHeadline(m.headline) || '';
  }
  if (!base) base = String(m.template || 'qna').replace(/[^\w؀-ۿ-]+/g, '_');
  base = base.replace(/\.(png|jpe?g|webp)$/i, '').slice(0, 60);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Qatar', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false
  }).formatToParts(new Date()).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
  const stamp = `${parts.year}-${parts.month}-${parts.day}_${parts.hour}${parts.minute}`;
  return `${base}_${stamp}.${kind === 'infographic' ? 'qnai' : 'qnap'}`;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/get-editable-copy-filename.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// «حفظ نسخة على جهازك»: builds the editable copy and writes it to the user's device.
// Chrome/Edge get a real "Save as" dialog (showSaveFilePicker, opened FIRST while the click
// still counts as a user gesture); Safari/Firefox/phones fall back to a normal download.
// One function per file (QNA rule).
window.QNA.saveEditableCopyToDevice = async function saveEditableCopyToDevice() {
  const L = window.QNA.getEditableCopyLabels();
  const say = (msg, kind) => (typeof window.setStatus === 'function' ? window.setStatus(msg, kind) : console.log(msg));
  const s = window.state || {};
  const isInfographic = String(s.template || '').startsWith('infographic-');
  const kind = isInfographic ? 'infographic' : 'post';
  const draftMeta = isInfographic
    ? { headline: (window.infographicValues || {}).headline || '', template: s.template }
    : { headline: s.headline, template: s.template };
  const draftName = window.QNA.getEditableCopyFilename(kind, draftMeta);
  let handle = null;
  if (typeof window.showSaveFilePicker === 'function' && window.self === window.top) {
    try {
      handle = await window.showSaveFilePicker({
        suggestedName: draftName,
        types: [{
          description: isInfographic ? 'QNA infographic copy' : 'QNA post copy',
          accept: { 'application/json': [isInfographic ? '.qnai' : '.qnap'] }
        }]
      });
    } catch (error) {
      if (error && error.name === 'AbortError') { say(L.saveCancelled); return null; }
      handle = null; // picker blocked (e.g. iframe/policy) → plain download below
    }
  }
  try {
    say(L.saving);
    const copy = await window.QNA.buildEditableCopyFile(s);
    const filename = handle ? handle.name : window.QNA.getEditableCopyFilename(copy.kind, copy.metadata);
    const blob = new Blob([JSON.stringify(copy)], { type: 'application/json' });
    if (handle) {
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    const missingNote = copy.missingAssets && copy.missingAssets.length
      ? ' — ' + L.imagesMissing.replace('{n}', String(copy.missingAssets.length))
      : '';
    say(L.saved + missingNote, missingNote ? 'error' : 'success');
    return { copy, filename };
  } catch (error) {
    console.error('[QNA] Editable copy save failed', error);
    say(`${L.saveFailed}: ${error.message}`, 'error');
    return null;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/save-editable-copy-to-device.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Opens the device's file chooser for «فتح نسخة من جهازك» and resolves with the chosen File,
// or null when the user closes the chooser. Accepts .qnap (post), .qnai (infographic) and .json.
// One function per file (QNA rule).
window.QNA.pickEditableCopyFile = function pickEditableCopyFile() {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.qnap,.qnai,.json,application/json';
    input.style.display = 'none';
    let settled = false;
    const finish = (file) => {
      if (settled) return;
      settled = true;
      input.remove();
      resolve(file || null);
    };
    input.addEventListener('change', () => finish(input.files && input.files[0]));
    input.addEventListener('cancel', () => finish(null));
    document.body.appendChild(input);
    input.click();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/pick-editable-copy-file.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Reads a chosen file and returns the parsed editable copy, or throws a readable error.
// Also accepts a bare archive metadata JSON (no wrapper): it is returned as formatVersion 0
// so upgrade-editable-copy.js lifts it like any older copy.
// One function per file (QNA rule).
window.QNA.readEditableCopyFile = async function readEditableCopyFile(file) {
  const L = window.QNA.getEditableCopyLabels();
  if (!file) throw new Error(L.notACopy);
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch (_) {
    throw new Error(L.notACopy);
  }
  if (!data || typeof data !== 'object') throw new Error(L.notACopy);
  if (data.format === 'qna-editable-copy' && data.metadata && typeof data.metadata === 'object') {
    return data;
  }
  if (typeof data.template === 'string' && data.template) {
    return { format: 'qna-editable-copy', formatVersion: 0, metadata: data, assets: {} };
  }
  throw new Error(L.notACopy);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/read-editable-copy-file.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Lifts a copy saved by an OLDER editor to the current copy format, one step at a time, so
// every copy ever saved keeps opening. Add a new `if (v === N)` step whenever
// get-editable-copy-format-version.js is bumped — never edit the existing steps.
// Returns { copy, upgraded, fromVersion }. One function per file (QNA rule).
window.QNA.upgradeEditableCopy = function upgradeEditableCopy(input) {
  const current = window.QNA.getEditableCopyFormatVersion();
  const copy = JSON.parse(JSON.stringify(input || {}));
  const fromVersion = Number(copy.formatVersion) || 0;
  let v = fromVersion;

  // 0 → 1: a bare archive-metadata JSON, or a hand-made file without the wrapper fields.
  if (v === 0) {
    const m = copy.metadata || {};
    if (m.template === 'new-templates-51' && m.section) m.template = `new-templates-51-${m.section}`;
    if (m.template === 'new-templates-51-statements-post') m.template = 'statements-post';
    if (m.t2Text === undefined && typeof m.t2 === 'string') m.t2Text = m.t2;
    if (!m.imageUrl && m.originalImageUrl) m.imageUrl = m.originalImageUrl;
    copy.metadata = m;
    copy.kind = copy.kind || (String(m.template || '').startsWith('infographic-') ? 'infographic' : 'post');
    copy.assets = copy.assets && typeof copy.assets === 'object' ? copy.assets : {};
    copy.editorVersion = copy.editorVersion || '';
    v = 1;
  }

  copy.formatVersion = Math.max(v, Number(copy.formatVersion) || 0);
  return { copy, upgraded: fromVersion < current, fromVersion };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/upgrade-editable-copy.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Warning shown when a copy was saved by a NEWER editor than the one running (or with a newer
// copy format). The copy is not refused: the editor chooses «فتح على أي حال» or «إلغاء».
// Resolves true to open, false to cancel. One function per file (QNA rule).
window.QNA.confirmEditableCopyNewerVersion = function confirmEditableCopyNewerVersion(copyVersion, currentVersion) {
  const L = window.QNA.getEditableCopyLabels();
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'qna-editable-copy-modal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dir = (document.documentElement.lang || 'ar') === 'en' ? 'ltr' : 'rtl';
    const box = document.createElement('div');
    box.className = 'qna-editable-copy-modal-box';
    const title = document.createElement('h3');
    title.textContent = '⚠️ ' + L.newerTitle;
    const body = document.createElement('p');
    body.textContent = L.newerBody
      .replace('{copy}', copyVersion || '?')
      .replace('{current}', currentVersion || '?');
    const actions = document.createElement('div');
    actions.className = 'qna-editable-copy-modal-actions';
    const ok = document.createElement('button');
    ok.type = 'button';
    ok.className = 'btn btn-anabi';
    ok.dataset.editableCopyAction = 'open';
    ok.textContent = L.openAnyway;
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'btn btn-ghost';
    cancel.dataset.editableCopyAction = 'cancel';
    cancel.textContent = L.cancel;
    actions.append(ok, cancel);
    box.append(title, body, actions);
    overlay.appendChild(box);
    const close = (answer) => { overlay.remove(); resolve(answer); };
    ok.addEventListener('click', () => close(true));
    cancel.addEventListener('click', () => close(false));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
    document.body.appendChild(overlay);
    ok.focus();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/confirm-editable-copy-newer-version.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Uploads each embedded image of an opened copy back to THIS server (/api/upload, the same
// endpoint the photo picker uses) and returns { originalUrl: newServerUrl }. An image that
// fails to upload keeps its data URL, so the post still shows it.
// One function per file (QNA rule).
window.QNA.uploadEditableCopyAssets = async function uploadEditableCopyAssets(assets) {
  const map = {};
  const profile = window.QNA.editorProfile || {};
  let index = 0;
  for (const [originalUrl, dataUrl] of Object.entries(assets || {})) {
    index += 1;
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) continue;
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '');
      const fd = new FormData();
      fd.append('photo', new File([blob], `qna_copy_${Date.now()}_${index}.${ext}`, { type: blob.type || 'image/png' }));
      fd.append('editorName', profile.name || '');
      fd.append('editorEmail', profile.email || '');
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      map[originalUrl] = data.url || dataUrl;
    } catch (error) {
      console.warn('[QNA] Editable copy: image re-upload failed, keeping inline copy', originalUrl, error);
      map[originalUrl] = dataUrl;
    }
  }
  return map;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/upload-editable-copy-assets.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Returns a deep copy of `value` with every string that exactly matches a key of `urlMap`
// replaced by its new link (nested fields such as infographicFields included).
// One function per file (QNA rule).
window.QNA.replaceEditableCopyUrls = function replaceEditableCopyUrls(value, urlMap) {
  const map = urlMap || {};
  return JSON.parse(JSON.stringify(value === undefined ? null : value), (_key, v) => (
    typeof v === 'string' && Object.prototype.hasOwnProperty.call(map, v) ? map[v] : v
  ));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/replace-editable-copy-urls.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Restores the «الأمير ومعاليه» image-frame colour and vertical offset from a copy. The archive
// never stored these, so the archive loader does not restore them; here they are applied
// through the frame controls' own inputs so the UI, state and preview stay in step.
// One function per file (QNA rule).
window.QNA.applyEditableCopyFrameSettings = function applyEditableCopyFrameSettings(metadata) {
  const m = metadata || {};
  const s = window.state || {};
  if (typeof m.frameColor === 'string' && m.frameColor) {
    s.frameColor = m.frameColor.toLowerCase();
    const input = document.getElementById('frameColor');
    if (input) { input.value = s.frameColor; input.dispatchEvent(new Event('input')); }
  }
  if (m.frameOffsetY !== undefined && Number.isFinite(Number(m.frameOffsetY))) {
    s.frameOffsetY = Number(m.frameOffsetY);
    const input = document.getElementById('frameOffsetY');
    if (input) { input.value = String(s.frameOffsetY); input.dispatchEvent(new Event('input')); }
  }
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/apply-editable-copy-frame-settings.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Makes sure an opened post copy keeps ITS slider values (photo height, image scale/position,
// text size/gap, headline and T2 offsets).
// Why: when the copy's template differs from the one on screen, the template switch finishes
// loading its rules AFTER the archive loader has cleared isLoadingFromArchive, and the
// «preserve / restore last 51 layout» step then overwrites the restored sliders. This watches
// for ~3 s after the preview is ready and re-applies the copy's values if they drift, stopping
// early once the user changes template. Also restores the frame colour/offset.
// One function per file (QNA rule).
window.QNA.applyEditableCopyPostLayout = function applyEditableCopyPostLayout(metadata) {
  const m = metadata || {};
  const s = window.state || {};
  const template = s.template;
  const pairs = [
    ['photoHeight', m.photoHeightManual === true && typeof window.setPhotoHeight === 'function' ? (v) => window.setPhotoHeight(v, { user: true }) : window.setPhotoHeight], // v3.14.117 hand-set frame height
    ['picScale', window.setPicScale],
    ['imageY', window.setImageY],
    ['imageX', window.setImageX],
    ['textGap', window.setTextGap],
    ['textSize', window.setTextSize],
    ['headlineYOffset', window.setHeadlineYOffset],
    ['t2Size', window.setT2Size]
  ].filter(([key, fn]) => m[key] !== undefined && m[key] !== null && typeof fn === 'function');
  let checks = 0;
  const tick = () => {
    if (s.template !== template) return;
    for (const [key, fn] of pairs) {
      if (Number(s[key]) !== Number(m[key])) fn(Number(m[key]));
    }
    // v3.14.117 (Carbon): the hand-set flag can drift while the height number stays the same
    if (Boolean(s.photoHeightManual) !== (m.photoHeightManual === true)) { // no field (old post) = auto
      if (m.photoHeightManual === true && typeof window.setPhotoHeight === 'function' && m.photoHeight != null) window.setPhotoHeight(Number(m.photoHeight), { user: true });
      else { s.photoHeightManual = m.photoHeightManual === true; if (typeof window.syncPreview === 'function') window.syncPreview(); }
    }
    checks += 1;
    if (checks < 12) setTimeout(tick, 250);
    else if (typeof window.syncPreview === 'function') window.syncPreview();
  };
  tick();
  window.QNA.applyEditableCopyFrameSettings(m);
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/apply-editable-copy-post-layout.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// «فتح نسخة من جهازك»: reads a .qnap/.qnai copy, warns (never refuses) when it comes from a
// newer editor, upgrades copies from older editors, re-uploads its embedded images to this
// server, then reopens it through the SAME loaders the archive uses:
//   post        → loadArchivedPostIntoEditor
//   infographic → loadArchivedInfographicIntoEditor
// `file` is optional — without it the device's file chooser opens. One function per file.
window.QNA.openEditableCopyFromDevice = async function openEditableCopyFromDevice(file) {
  const L = window.QNA.getEditableCopyLabels();
  const say = (msg, kind) => (typeof window.setStatus === 'function' ? window.setStatus(msg, kind) : console.log(msg));
  const chosen = file || await window.QNA.pickEditableCopyFile();
  if (!chosen) return null;
  try {
    say(L.opening);
    const raw = await window.QNA.readEditableCopyFile(chosen);
    const currentVersion = await window.QNA.getCurrentEditorVersion();
    const currentFormat = window.QNA.getEditableCopyFormatVersion();
    const newerEditor = window.QNA.compareEditorVersions(raw.editorVersion, currentVersion) > 0;
    const newerFormat = (Number(raw.formatVersion) || 0) > currentFormat;
    if (newerEditor || newerFormat) {
      const go = await window.QNA.confirmEditableCopyNewerVersion(raw.editorVersion || `format ${raw.formatVersion}`, currentVersion);
      if (!go) { say(L.cancel); return null; }
    }
    const { copy, upgraded } = window.QNA.upgradeEditableCopy(raw);
    const isInfographic = copy.kind === 'infographic' || String(copy.metadata.template || '').startsWith('infographic-');
    if (isInfographic && typeof window.QNA.fetchInfographicsEnabled === 'function'
      && (await window.QNA.fetchInfographicsEnabled()) === false) {
      throw new Error(L.infographicsOff);
    }
    if (copy.assets && Object.keys(copy.assets).length) say(L.uploadingImages);
    const urlMap = await window.QNA.uploadEditableCopyAssets(copy.assets);
    const metadata = window.QNA.replaceEditableCopyUrls(copy.metadata, urlMap);
    metadata.openedFromDeviceCopy = chosen.name || true;

    if (isInfographic) {
      await window.QNA.loadArchivedInfographicIntoEditor(metadata, window.state, window.syncPreview);
    } else {
      window.QNA.loadArchivedPostIntoEditor(
        metadata, window.state,
        window.setPhotoHeight, window.setPicScale, window.setImageY, window.setImageX,
        window.setTextGap, window.setTextSize, window.setHeadlineYOffset, window.setT2Size,
        window.setLogoVariantState, window.applyDateState, window.setHeadlineFromInput, window.syncPreview
      );
      const frame = document.getElementById('previewFrame');
      if (frame && typeof window.QNA.waitForPreviewFrameReady === 'function') {
        window.QNA.waitForPreviewFrameReady(frame, () => window.QNA.applyEditableCopyPostLayout(metadata));
      } else {
        window.QNA.applyEditableCopyPostLayout(metadata);
      }
    }
    say(upgraded ? L.openedUpgraded : L.opened, 'success');
    // The template switch posts its own «Switched to template» status a moment later; say it again.
    setTimeout(() => say(upgraded ? L.openedUpgraded : L.opened, 'success'), 3300);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return { metadata, upgraded, isInfographic };
  } catch (error) {
    console.error('[QNA] Editable copy open failed', error);
    say(`${L.failed}: ${error.message}`, 'error');
    return null;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/open-editable-copy-from-device.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Adds «💾 حفظ نسخة على جهازك» and «📂 فتح نسخة من جهازك» in the archive section, directly
// below «ارشيف الانفوجرافيك» (v3.10.15 — Hasan moved them there from the top bar), and keeps
// (v3.10.16: inside their own box with a title) their labels in the interface language (follows <html lang>). Falls back to the top bar,
// after the export button, only if the archive link is missing.
// A .qnap/.qnai file can also be dropped onto the open button.
// Installed once; does nothing if the top bar is absent. One function per file (QNA rule).
window.QNA.installEditableCopyButtons = function installEditableCopyButtons() {
  if (window.QNA.editableCopyButtonsInstalled) return false;
  const archiveLink = document.getElementById('btnOpenInfographicsArchivePage');
  const anchor = archiveLink || document.getElementById('btnExportMethod1');
  if (!anchor || !anchor.parentNode) return false;
  window.QNA.editableCopyButtonsInstalled = true;

  const group = document.createElement('div');
  group.className = archiveLink ? 'qna-editable-copy-actions is-archive-section' : 'qna-editable-copy-actions';
  group.id = 'editableCopyActions';
  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.id = 'btnSaveEditableCopy';
  saveBtn.className = 'btn btn-ghost qna-editable-copy-btn';
  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.id = 'btnOpenEditableCopy';
  openBtn.className = 'btn btn-ghost qna-editable-copy-btn';
  const title = document.createElement('div');
  title.className = 'qna-editable-copy-box-title';
  if (archiveLink) group.append(title);
  group.append(saveBtn, openBtn);
  // v3.14.171 (Hasan, 2026-12-12: «put نسخة قابلة للتعديل على جهازك above the date function … so the 4 archives are above
  // each other») — directly above the date box; the old place (below an archive link) only if that box is missing.
  const dateSection = document.getElementById('mainDateSection');
  if (archiveLink && dateSection && dateSection.parentNode) {
    group.classList.add('is-above-date');
    dateSection.insertAdjacentElement('beforebegin', group);
  } else {
    // no date box: after the whole archive section (never between the archive buttons), else after the anchor
    const archiveSection = archiveLink && archiveLink.closest('section');
    (archiveSection || anchor).insertAdjacentElement('afterend', group);
  }

  const relabel = () => {
    const L = window.QNA.getEditableCopyLabels();
    title.textContent = L.boxTitle;
    saveBtn.textContent = L.save;
    saveBtn.title = L.saveTitle;
    openBtn.textContent = L.open;
    openBtn.title = L.openTitle;
  };
  relabel();
  new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const runBusy = async (btn, task) => {
    if (btn.disabled) return;
    btn.disabled = true;
    try { await task(); } finally { btn.disabled = false; }
  };
  saveBtn.addEventListener('click', () => runBusy(saveBtn, () => window.QNA.saveEditableCopyToDevice()));
  openBtn.addEventListener('click', () => runBusy(openBtn, () => window.QNA.openEditableCopyFromDevice()));

  // Drop a .qnap/.qnai file onto «فتح نسخة من جهازك» to open it. Scoped to the button on
  // purpose: a page-wide dragover handler would let a stray image dropped elsewhere open in the
  // tab and lose the post being edited.
  openBtn.addEventListener('dragover', (e) => { e.preventDefault(); openBtn.classList.add('is-drop-target'); });
  openBtn.addEventListener('dragleave', () => openBtn.classList.remove('is-drop-target'));
  openBtn.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openBtn.classList.remove('is-drop-target');
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) runBusy(openBtn, () => window.QNA.openEditableCopyFromDevice(f));
  });
  return true;
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.QNA.installEditableCopyButtons);
} else {
  window.QNA.installEditableCopyButtons();
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/editable-copy/install-editable-copy-buttons.js:", qnaErr); }
;try {
function updateInfographicTextField(event) {
  window.markPrayerManualEdit?.(event);
  window.infographicValues[event.target.dataset.field] = event.target.value;
  const templateId = window.state?.template;
  if (templateId) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[templateId] ||= {};
    window.infographicValuesByTemplate[templateId][event.target.dataset.field] = event.target.value;
  }
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
}
window.updateInfographicTextField = updateInfographicTextField;

;if (typeof updateInfographicTextField === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'updateInfographicTextField')) window.updateInfographicTextField = updateInfographicTextField; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/update-infographic-text-field.js:", qnaErr); }
;try {
function renderInfographicTextFields(container, meta) {
  if (!container) return;
  container.replaceChildren();
  for (const [key, field] of Object.entries(meta.fields)) {
    if (field.type === 'image' || field.type === 'auto-date' || key === 'date') continue;
    const label = document.createElement('label');
    label.textContent = field.label; label.htmlFor = 'info_field_' + key;
    label.style.cssText = 'display:block;margin:12px 0 5px;font-weight:bold';
    const input = document.createElement(field.type === 'time' ? 'input' : 'textarea');
    if (field.type === 'time') { input.type = 'time'; input.step = '60'; input.lang = 'en-GB'; }
    input.id = 'info_field_' + key; input.dataset.field = key;
    const isLtrTemplate = meta.orientation === 'ltr';
    const isNumericOrSigned = /(_pct_|change|index|volume|value|trades|_count|sector\d|rate|price)/i.test(key);
    input.rows = field.multiline ? 3 : 1;
    input.dir = (isLtrTemplate || isNumericOrSigned) ? 'ltr' : 'rtl';
    input.value = window.infographicValues[key] ?? '';
    const dirStyle = (isLtrTemplate || isNumericOrSigned) ? 'direction:ltr;' : 'direction:rtl;';
    const alignStyle = (isNumericOrSigned ? 'text-align:right;' : (isLtrTemplate ? 'text-align:left;' : 'text-align:right;'));
    input.style.cssText = 'width:100%;padding:8px;border:1px solid #b8dabc;border-radius:8px;background:#f2fff4;font:inherit;resize:vertical;' + dirStyle + alignStyle;
    input.addEventListener('input', window.updateInfographicTextField);
    container.append(label,input);
    window.QNA?.autosizeInfographicTextInput?.(input);
  }
  if (meta.name === 'infographic-stock-closing' && window.QNA && typeof window.QNA.installStockClosingDropdowns === 'function') {
    window.QNA.installStockClosingDropdowns(container);
  }
}

window.renderInfographicTextFields = renderInfographicTextFields;

;if (typeof renderInfographicTextFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicTextFields')) window.renderInfographicTextFields = renderInfographicTextFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-text-fields.js:", qnaErr); }
;try {
// v3.10.99 — words of the «⚙️ خيارات» text box menu (Arabic, or English on LTR templates).
function getInfographicTextBoxMenuWords(isLtr) {
  return isLtr ? {
    menu: '⚙️ Options', shown: '👁️ Shown', hidden: '🚫 Hidden', changed: '✎ Adjusted',
    visibility: 'Show on the design', size: 'Box size', x: 'Horizontal (left / right)', y: 'Vertical (up / down)',
    reset: '↺ Default', hint: 'Only when needed — the default layout fits most posts.', dbl: 'Double-click to reset'
  } : {
    menu: '⚙️ خيارات', shown: '👁️ ظاهر', hidden: '🚫 مخفي', changed: '✎ معدّل',
    visibility: 'إظهار على التصميم', size: 'حجم المربع', x: 'الموضع الأفقي (يسار / يمين)', y: 'الموضع العمودي (أعلى / أسفل)',
    reset: '↺ الافتراضي', hint: 'عند الحاجة فقط — الإعداد الافتراضي يناسب أغلب التصاميم.', dbl: 'انقر مرتين للإرجاع'
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicTextBoxMenuWords = getInfographicTextBoxMenuWords;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicTextBoxMenuWords;

;if (typeof getInfographicTextBoxMenuWords === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicTextBoxMenuWords')) window.getInfographicTextBoxMenuWords = getInfographicTextBoxMenuWords; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/get-infographic-text-box-menu-words.js:", qnaErr); }
;try {
// v3.10.99 — stores one text box option (<key>Hidden / BoxSize / BoxX / BoxY) like any other
// infographic value and redraws the preview. '' = back to the template default.
function setInfographicTextBoxOption(key, suffix, value) {
  if (!key || !suffix || !window.infographicValues) { console.warn('[QNA] text box option: missing key / values'); return; }
  const name = key + suffix;
  const v = value === null || value === undefined ? '' : String(value);
  window.infographicValues[name] = v;
  const templateId = window.state?.template;
  if (templateId) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[templateId] ||= {};
    window.infographicValuesByTemplate[templateId][name] = v;
  }
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
  else console.warn('[QNA] text box option: preview frame not ready');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setInfographicTextBoxOption = setInfographicTextBoxOption;
}
if (typeof module !== 'undefined' && module.exports) module.exports = setInfographicTextBoxOption;

;if (typeof setInfographicTextBoxOption === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setInfographicTextBoxOption')) window.setInfographicTextBoxOption = setInfographicTextBoxOption; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/set-infographic-text-box-option.js:", qnaErr); }
;try {
// v3.10.99 — «⚙️ خيارات» drop-down menu for ONE «عام» text box (Hasan 2026-10-17: one menu per
// title / text box with show / hide, position and box size — closed by default, used only when needed).
//   toggle  (before the label)  «⚙️ خيارات ▾» + a badge while the box is hidden («🚫 مخفي») or adjusted («✎ معدّل»)
//   panel   (after the input)   show / hide · box size · horizontal · vertical · «↺ الافتراضي»
// Values: <key>Hidden ('1' / ''), <key>BoxSize (%), <key>BoxX / <key>BoxY (px) — '' = template default.
// A field that already has its own sliders (meta "textControls", e.g. the weekly quote) keeps them:
// the installer moves them into this panel's .qna-tbm__extra slot and no second size / position set is added.
// Nothing here carries data-field (the export reads every [data-field] in the panel as text).
function renderInfographicTextBoxMenu(container, meta, key) {
  const field = meta && meta.fields && meta.fields[key];
  const input = container && container.querySelector('#info_field_' + CSS.escape(key));
  const label = container && container.querySelector('label[for="info_field_' + CSS.escape(key) + '"]');
  if (!field || !input || !label) { console.warn('[QNA] text box menu: field missing', key); return; }
  if (container.querySelector('.qna-tbm[data-tbm-key="' + CSS.escape(key) + '"]')) return;
  const QNA = window.QNA || {};
  const w = QNA.getInfographicTextBoxMenuWords(meta.orientation === 'ltr');
  const v = () => window.infographicValues || {};
  const openKey = (window.state?.template || '') + ':' + key;
  QNA._textBoxMenuOpen ||= new Set();

  const head = document.createElement('div');
  head.className = 'qna-tbm';
  head.dataset.tbmKey = key;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'qna-tbm__toggle';
  const badge = document.createElement('span');
  badge.className = 'qna-tbm__badge';
  head.append(badge, toggle);

  const panel = document.createElement('div');
  panel.className = 'qna-tbm__panel';
  panel.dataset.tbmKey = key;
  panel.hidden = !QNA._textBoxMenuOpen.has(openKey);

  const visRow = document.createElement('div');
  visRow.className = 'qna-tbm__row';
  const visLabel = document.createElement('span');
  visLabel.textContent = w.visibility;
  const vis = document.createElement('button');
  vis.type = 'button';
  vis.className = 'qna-tbm__vis';
  vis.dataset.hideField = key;
  visRow.append(visLabel, vis);
  panel.append(visRow);

  const sliders = [];
  if (!field.textControls) {
    for (const s of [
      { suffix: 'BoxSize', label: w.size, min: 60, max: 150, base: 100, unit: '%' },
      { suffix: 'BoxX', label: w.x, min: -200, max: 200, base: 0, unit: 'px' },
      { suffix: 'BoxY', label: w.y, min: -200, max: 200, base: 0, unit: 'px' }
    ]) {
      const row = document.createElement('div');
      row.className = 'qna-tbm__row';
      const l = document.createElement('label');
      l.textContent = s.label;
      l.htmlFor = 'info_tbm_' + key + s.suffix;
      const r = document.createElement('input');
      r.type = 'range';
      r.id = 'info_tbm_' + key + s.suffix;
      r.dataset.tbmField = key;
      r.dataset.tbmControl = s.suffix;
      r.min = String(s.min); r.max = String(s.max); r.step = '1'; r.dir = 'ltr';
      r.title = w.dbl;
      const out = document.createElement('span');
      out.className = 'qna-tbm__out';
      const read = () => { const n = Number(v()[key + s.suffix]); return v()[key + s.suffix] === '' || v()[key + s.suffix] == null || !Number.isFinite(n) ? s.base : n; };
      const store = (n) => QNA.setInfographicTextBoxOption(key, s.suffix, n === s.base ? '' : n);
      r.addEventListener('input', () => { store(Number(r.value)); paint(); });
      r.addEventListener('dblclick', () => { r.value = String(s.base); store(s.base); paint(); });
      row.append(l, r, out);
      panel.append(row);
      sliders.push({ s, r, out, read });
    }
  }
  const extra = document.createElement('div');
  extra.className = 'qna-tbm__extra';
  const foot = document.createElement('div');
  foot.className = 'qna-tbm__foot';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'qna-tbm__reset';
  reset.textContent = w.reset;
  const hint = document.createElement('span');
  hint.className = 'qna-tbm__hint';
  hint.textContent = w.hint;
  foot.append(reset, hint);
  panel.append(extra, foot);

  const isHidden = () => v()[key + 'Hidden'] === '1' || v()[key + 'Hidden'] === true;
  const isAdjusted = () => {
    const off = (s, base) => { const x = v()[key + s]; return x !== undefined && x !== null && x !== '' && Number(x) !== base; };
    return off('BoxSize', 100) || off('BoxX', 0) || off('BoxY', 0)
      || (field.textControls ? off('Scale', 100) || off('X', 0) || off('Y', 0) : false);
  };
  const paint = () => {
    const hidden = isHidden();
    const adjusted = isAdjusted();
    toggle.textContent = w.menu + (panel.hidden ? ' ▾' : ' ▴');
    toggle.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
    badge.textContent = hidden ? w.hidden : (adjusted ? w.changed : '');
    badge.hidden = !hidden && !adjusted;
    badge.classList.toggle('is-hidden', hidden);
    vis.textContent = hidden ? w.hidden : w.shown;
    vis.classList.toggle('is-hidden', hidden);
    vis.setAttribute('aria-pressed', hidden ? 'true' : 'false');
    input.classList.toggle('qna-text-input-hidden', hidden);
    label.classList.toggle('qna-text-label-hidden', hidden);
    for (const x of sliders) {
      const n = x.read();
      x.r.value = String(n);
      x.out.textContent = x.s.unit === '%' ? n + '%' : (n > 0 ? '+' : '') + n + ' px';
    }
  };

  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    if (panel.hidden) QNA._textBoxMenuOpen.delete(openKey); else QNA._textBoxMenuOpen.add(openKey);
    paint();
  });
  vis.addEventListener('click', () => {
    QNA.setInfographicTextBoxOption(key, 'Hidden', isHidden() ? '' : '1');
    label.closest('section, div')?.querySelectorAll('.qna-export-missing').forEach((el) => el.classList.remove('qna-export-missing'));
    paint();
  });
  reset.addEventListener('click', () => {
    for (const s of ['Hidden', 'BoxSize', 'BoxX', 'BoxY']) QNA.setInfographicTextBoxOption(key, s, '');
    // The template's own sliders reset themselves on double-click (render-infographic-text-controls.js).
    extra.querySelectorAll('input[type="range"]').forEach((r) => r.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })));
    paint();
  });
  extra.addEventListener('input', () => paint());
  panel.addEventListener('qna-tbm-repaint', () => paint());

  label.before(head);
  input.after(panel);
  paint();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextBoxMenu = renderInfographicTextBoxMenu;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicTextBoxMenu;

;if (typeof renderInfographicTextBoxMenu === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicTextBoxMenu')) window.renderInfographicTextBoxMenu = renderInfographicTextBoxMenu; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/render-infographic-text-box-menu.js:", qnaErr); }
;try {
// v3.11.00 — one framed box per «عام» text field (Hasan 2026-10-17: a border around each text input
// with its «⚙️ خيارات», so the title, its buttons and its text read as one block). Moves the field's
// own elements — menu toggle, label, input, everything up to and including its menu panel (word-limit
// notes, the weekly quote's sliders) — into <div class="qna-tbm-field">. Ids are unchanged.
function wrapInfographicTextBoxField(container, key) {
  if (!container || !key) return;
  const head = container.querySelector('.qna-tbm[data-tbm-key="' + CSS.escape(key) + '"]');
  const panel = container.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]');
  if (!head || !panel || head.parentElement !== panel.parentElement) { console.warn('[QNA] text box frame: field parts missing', key); return; }
  if (head.parentElement.classList.contains('qna-tbm-field')) return;
  const box = document.createElement('div');
  box.className = 'qna-tbm-field';
  box.dataset.tbmKey = key;
  head.before(box);
  let node = head;
  while (node) {
    const next = node.nextSibling;
    box.append(node);
    if (node === panel) break;
    node = next;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.wrapInfographicTextBoxField = wrapInfographicTextBoxField;
}
if (typeof module !== 'undefined' && module.exports) module.exports = wrapInfographicTextBoxField;

;if (typeof wrapInfographicTextBoxField === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'wrapInfographicTextBoxField')) window.wrapInfographicTextBoxField = wrapInfographicTextBoxField; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/wrap-infographic-text-box-field.js:", qnaErr); }
;try {
// v3.11.07 — Hasan (2026-10-17): in the left panel a number and its title are ONE block — the number,
// then its title under it, in the same frame («الرقم 1» + «نص الرقم 1», then «الرقم 2» + …), never all
// numbers first and the titles after. A field whose meta says hiddenWith: '<number key>' (builder
// number groups) is moved, with its label, «⚙️ خيارات» and menu, into the frame of that number.
// Ids are unchanged, so the export, archive and export check read the fields exactly as before.
function groupInfographicTextBoxFields(container, meta) {
  if (!container || !meta || !meta.fields) return;
  for (const [key, field] of Object.entries(meta.fields)) {
    if (!field || !field.hiddenWith || field.hiddenWith === key) continue;
    const lead = container.querySelector('.qna-tbm-field[data-tbm-key="' + CSS.escape(field.hiddenWith) + '"]');
    const own = container.querySelector('.qna-tbm-field[data-tbm-key="' + CSS.escape(key) + '"]');
    if (!lead || !own || own === lead || lead.contains(own)) continue;
    const member = document.createElement('div');
    member.className = 'qna-tbm-field__member';
    member.dataset.tbmKey = key;
    while (own.firstChild) member.append(own.firstChild);
    own.remove();
    lead.append(member);
    lead.classList.add('has-members');
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.groupInfographicTextBoxFields = groupInfographicTextBoxFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = groupInfographicTextBoxFields;

;if (typeof groupInfographicTextBoxFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'groupInfographicTextBoxFields')) window.groupInfographicTextBoxFields = groupInfographicTextBoxFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/group-infographic-text-box-fields.js:", qnaErr); }
;try {
// v3.12.04 — Hasan (2026-10-24): «لون النص» and «لون الخلفية» inside the «⚙️ خيارات» menu of every «عام» text that
// has its own background. Each row: 6 house colours (Anabi first), a free colour picker and «↺» (as designed).
// Values <key>TextColor / <key>BgColor ('#RRGGBB', '' = as designed) through setInfographicTextBoxOption, so the
// archive / editable copy / export keep them. The designed colours come from the meta (field.textBackground) or,
// for a part's picture background, from the preview (data-bg-default, set by apply-builder-text-colors.js).
// Nothing here carries data-field (the export reads every [data-field] in the panel as text).
function renderInfographicTextBoxColors(container, meta, key) {
  const field = meta && meta.fields && meta.fields[key];
  const panel = container && container.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]');
  if (!field || !field.textBackground || !panel) return;
  if (panel.querySelector('.qna-tbc')) return;
  const QNA = window.QNA || {};
  const ltr = meta.orientation === 'ltr';
  const words = ltr
    ? { text: 'Text colour', bg: 'Background colour', reset: '↺', resetTitle: 'As designed', pick: 'Other colour' }
    : { text: 'لون النص', bg: 'لون الخلفية', reset: '↺', resetTitle: 'كما في التصميم', pick: 'لون آخر' };
  const colors = [
    ['#8A1538', ltr ? 'Anabi' : 'عنابي'], ['#FFFFFF', ltr ? 'White' : 'أبيض'], ['#000000', ltr ? 'Black' : 'أسود'],
    ['#4D4D4F', ltr ? 'Dark grey' : 'رمادي غامق'], ['#BEC7CE', ltr ? 'Light grey' : 'رمادي فاتح'], ['#CEA289', ltr ? 'Beige' : 'بيج']
  ];
  const v = () => window.infographicValues || {};
  const ok = (x) => (typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x) ? x.toUpperCase() : '');
  const previewDefault = () => {
    try {
      const doc = document.getElementById('previewFrame')?.contentDocument;
      return ok(doc?.querySelector('.builder-unit[data-key="' + CSS.escape(key) + '"]')?.dataset.bgDefault || '');
    } catch (error) { return ''; }
  };
  const rows = [];
  const box = document.createElement('div');
  box.className = 'qna-tbc';
  for (const r of [
    { suffix: 'TextColor', label: words.text, base: () => ok(field.textBackground.text) },
    { suffix: 'BgColor', label: words.bg, base: () => ok(field.textBackground.bg) || previewDefault() }
  ]) {
    const row = document.createElement('div');
    row.className = 'qna-tbm__row qna-tbc__row';
    const label = document.createElement('span');
    label.textContent = r.label;
    const list = document.createElement('div');
    list.className = 'qna-tbc__list';
    const store = (hex) => { QNA.setInfographicTextBoxOption(key, r.suffix, hex); paint(); };
    const swatches = colors.map(([hex, name]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'qna-tbc__swatch';
      b.style.background = hex;
      b.title = name;
      b.setAttribute('aria-label', r.label + ': ' + name);
      b.dataset.color = hex;
      b.addEventListener('click', () => store(hex));
      list.append(b);
      return b;
    });
    const pick = document.createElement('input');
    pick.type = 'color';
    pick.className = 'qna-tbc__pick';
    pick.title = words.pick;
    pick.setAttribute('aria-label', r.label + ': ' + words.pick);
    pick.addEventListener('input', () => store(pick.value.toUpperCase()));
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'qna-tbc__reset';
    reset.textContent = words.reset;
    reset.title = words.resetTitle;
    reset.addEventListener('click', () => store(''));
    list.append(pick, reset);
    row.append(label, list);
    box.append(row);
    rows.push({ r, swatches, pick, reset });
  }
  const paint = () => {
    for (const { r, swatches, pick, reset } of rows) {
      const chosen = ok(v()[key + r.suffix]);
      const shown = chosen || r.base();
      for (const s of swatches) s.classList.toggle('is-active', s.dataset.color === shown);
      pick.value = (shown || '#8A1538').toLowerCase();
      pick.classList.toggle('is-active', !!shown && !swatches.some((s) => s.dataset.color === shown));
      reset.disabled = !chosen;
    }
  };
  const extra = panel.querySelector('.qna-tbm__extra');
  if (extra) extra.before(box); else panel.append(box);
  panel.addEventListener('qna-tbm-repaint', paint);
  // a part's picture colour is known only after the preview drew it: repaint when the menu opens
  container.querySelector('.qna-tbm[data-tbm-key="' + CSS.escape(key) + '"] .qna-tbm__toggle')?.addEventListener('click', () => setTimeout(paint, 0));
  paint();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextBoxColors = renderInfographicTextBoxColors;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicTextBoxColors;

;if (typeof renderInfographicTextBoxColors === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicTextBoxColors')) window.renderInfographicTextBoxColors = renderInfographicTextBoxColors; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-colors/render-infographic-text-box-colors.js:", qnaErr); }
;try {
// v3.10.99 — one «⚙️ خيارات» menu per text box of a «عام» infographic panel.
function renderInfographicTextBoxMenus(container, meta) {
  if (!container || !meta || !meta.fields) return;
  for (const [key, field] of Object.entries(meta.fields)) {
    if (!field || field.type === 'image' || field.type === 'auto-date' || field.type === 'time' || key === 'date') continue;
    window.QNA.renderInfographicTextBoxMenu(container, meta, key);
    window.QNA.renderInfographicTextBoxColors?.(container, meta, key); // v3.12.04: text / background colour
    window.QNA.wrapInfographicTextBoxField?.(container, key); // v3.11.00: framed box per field
  }
  window.QNA.groupInfographicTextBoxFields?.(container, meta); // v3.11.07: number + its title in one frame
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextBoxMenus = renderInfographicTextBoxMenus;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicTextBoxMenus;

;if (typeof renderInfographicTextBoxMenus === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicTextBoxMenus')) window.renderInfographicTextBoxMenus = renderInfographicTextBoxMenus; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/render-infographic-text-box-menus.js:", qnaErr); }
;try {
// v3.10.63 — breaks text into lines of at most `maxWords` words.
//
// Shared by the editor panel (word-limit warning) and by the الإحاطة الأسبوعية
// templates (المنصب: 5 words a line, البطاقة 5: 8 words a line), so the preview,
// the export and the warning always count words the same way.
//
// Line breaks the editor typed are kept: each typed line is split on its own,
// so a typed break never joins two lines. Empty typed lines are dropped.
// Returns an array of lines (never null). maxWords < 1 leaves each line whole.
function splitTextIntoWordLines(text, maxWords) {
  const limit = Math.floor(Number(maxWords));
  const lines = [];
  String(text == null ? '' : text).split(/\r?\n/).forEach(typedLine => {
    const words = typedLine.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    if (!(limit >= 1)) { lines.push(words.join(' ')); return; }
    for (let i = 0; i < words.length; i += limit) lines.push(words.slice(i, i + limit).join(' '));
  });
  return lines;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.splitTextIntoWordLines = splitTextIntoWordLines;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = splitTextIntoWordLines;
}

;if (typeof splitTextIntoWordLines === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'splitTextIntoWordLines')) window.splitTextIntoWordLines = splitTextIntoWordLines; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/split-text-into-word-lines.js:", qnaErr); }
;try {
// v3.10.63 — size / vertical / horizontal sliders under an infographic text field.
//
// Driven by meta.json: a field with
//   "textControls": { "scale": 20, "x": 20, "y": 20 }
// gets three sliders right under its textarea:
//   size        100 ± scale %   → '<key>Scale' (percent, default 100)
//   vertical      0 ± y %       → '<key>Y'     (percent of the text box's own height, + = down)
//   horizontal    0 ± x %       → '<key>X'     (percent of the text box's own width,  + = right)
// The values live in window.infographicValues like every other field, so they reach the
// preview through setAll() and the export through infographicFields with no extra plumbing.
// Labels follow the template's direction (meta.orientation "ltr" → English).
function renderInfographicTextControls(container, meta) {
  if (!container || !meta || !meta.fields) return;
  const isLtr = meta.orientation === 'ltr';
  const values = window.infographicValues || {};

  for (const [key, field] of Object.entries(meta.fields)) {
    const spec = field && field.textControls;
    if (!spec) continue;
    const input = container.querySelector('#info_field_' + key);
    if (!input) { console.warn('[QNA] renderInfographicTextControls: input missing for', key); continue; }

    const old = document.getElementById('info_text_controls_' + key);
    if (old) old.remove();

    const box = document.createElement('div');
    box.id = 'info_text_controls_' + key;
    box.className = 'infographic-text-controls';
    box.style.cssText = 'margin:6px 0 4px;padding:8px 10px;border:1px dashed #d8b7c3;border-radius:8px;background:#fdf8fa';

    const rows = [
      { suffix: 'Scale', range: Number(spec.scale) || 0, base: 100, unit: '%', label: isLtr ? 'Font size' : 'حجم الخط' },
      { suffix: 'Y', range: Number(spec.y) || 0, base: 0, unit: '%', label: isLtr ? 'Vertical (up / down)' : 'الموضع العمودي (أعلى / أسفل)' },
      { suffix: 'X', range: Number(spec.x) || 0, base: 0, unit: '%', label: isLtr ? 'Horizontal (left / right)' : 'الموضع الأفقي (يسار / يمين)' }
    ];

    for (const r of rows) {
      if (!(r.range > 0)) continue;
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:8px;margin:3px 0';

      const label = document.createElement('label');
      label.htmlFor = 'info_text_control_' + key + r.suffix;
      label.textContent = r.label;
      label.style.cssText = 'font-size:12px;color:#8A1538;white-space:nowrap;min-width:120px';

      const slider = document.createElement('input');
      slider.type = 'range';
      slider.id = 'info_text_control_' + key + r.suffix;
      // Not data-field: the export collects every [data-field] element in this panel as a
      // text value (attach-infographic-export-fields.js), which would overwrite the quote.
      slider.dataset.textControlField = key;
      slider.dataset.control = r.suffix;
      slider.dataset.base = String(r.base);
      slider.dataset.range = String(r.range);
      slider.dataset.unit = r.unit;
      slider.min = String(r.base - r.range);
      slider.max = String(r.base + r.range);
      slider.step = '1';
      // Always left-to-right, so dragging right moves the text right / makes it bigger,
      // whatever the interface direction is.
      slider.dir = 'ltr';
      slider.style.cssText = 'flex:1';
      const saved = Number(values[key + r.suffix]);
      slider.value = String(values[key + r.suffix] === '' || values[key + r.suffix] == null || !Number.isFinite(saved) ? r.base : saved);

      const readout = document.createElement('span');
      readout.id = 'info_text_control_value_' + key + r.suffix;
      readout.style.cssText = 'font-size:12px;min-width:44px;text-align:left;color:#555;direction:ltr';
      const shown = Number(slider.value);
      readout.textContent = r.suffix === 'Scale' ? shown + '%' : (shown > 0 ? '+' : '') + shown + '%';

      slider.addEventListener('input', event => window.QNA?.changeInfographicTextControl?.(event));
      slider.addEventListener('dblclick', event => {
        event.currentTarget.value = event.currentTarget.dataset.base;
        window.QNA?.changeInfographicTextControl?.(event);
      });
      slider.title = isLtr ? 'Double-click to reset' : 'انقر مرتين للإرجاع';

      row.append(label, slider, readout);
      box.append(row);
    }
    input.after(box);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextControls = renderInfographicTextControls;
}

;if (typeof renderInfographicTextControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicTextControls')) window.renderInfographicTextControls = renderInfographicTextControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-text-controls.js:", qnaErr); }
;try {
// v3.10.63 — handles a drag on one of the text-field sliders made by
// renderInfographicTextControls: clamps to the slider's own range, stores the value as
// '<field><Scale|X|Y>' in window.infographicValues (and the per-template copy), updates the
// readout and pushes the values into the preview frame — the same path every field uses.
function changeInfographicTextControl(event) {
  const slider = event && event.currentTarget;
  if (!slider || !slider.dataset || !slider.dataset.textControlField || !slider.dataset.control) return;
  const base = Number(slider.dataset.base) || 0;
  const range = Number(slider.dataset.range) || 0;
  const value = Math.min(base + range, Math.max(base - range, Math.round(Number(slider.value) || base)));
  const key = slider.dataset.textControlField + slider.dataset.control;

  window.infographicValues = window.infographicValues || {};
  window.infographicValues[key] = value;
  const id = window.state && window.state.template;
  if (id) {
    window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
    window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  }

  const readout = document.getElementById('info_text_control_value_' + key);
  if (readout) readout.textContent = slider.dataset.control === 'Scale' ? value + '%' : (value > 0 ? '+' : '') + value + '%';

  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api && typeof api.setAll === 'function') api.setAll(window.infographicValues);

  // Protection area: a template that limits this text publishes the values it really used
  // (window.QNA._textControlsApplied[field]). The sliders stop there, and the stored values
  // follow, so the export shows exactly what the preview shows.
  const field = slider.dataset.textControlField;
  const applied = api && api._textControlsApplied && api._textControlsApplied[field];
  const box = document.getElementById('info_text_controls_' + field);
  if (!applied) { if (box) box.dataset.limited = ''; return; }
  for (const control of ['Scale', 'X', 'Y']) {
    const used = Number(applied[control]);
    const s = document.getElementById('info_text_control_' + field + control);
    if (!s || !Number.isFinite(used) || Number(s.value) === used) continue;
    s.value = String(used);
    window.infographicValues[field + control] = used;
    const out = document.getElementById('info_text_control_value_' + field + control);
    if (out) out.textContent = control === 'Scale' ? used + '%' : (used > 0 ? '+' : '') + used + '%';
  }
  if (id) window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  let hint = document.getElementById('info_text_controls_hint_' + field);
  if (box && !hint) {
    hint = document.createElement('div');
    hint.id = 'info_text_controls_hint_' + field;
    hint.style.cssText = 'font-size:11.5px;color:#8A1538;margin-top:4px';
    box.append(hint);
  }
  if (hint) {
    const en = document.getElementById('previewFrame')?.contentDocument?.documentElement?.lang?.startsWith('en');
    hint.textContent = applied.limited
      ? (en ? '🛡️ Stopped at the protection area (20 px from other text and boxes).' : '🛡️ توقّف عند حدّ منطقة الحماية (20 بكسل من النصوص والمربعات الأخرى).')
      : '';
    hint.style.display = applied.limited ? 'block' : 'none';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.changeInfographicTextControl = changeInfographicTextControl;
}

;if (typeof changeInfographicTextControl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'changeInfographicTextControl')) window.changeInfographicTextControl = changeInfographicTextControl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/change-infographic-text-control.js:", qnaErr); }
;try {
// v3.10.63 — puts every text-field slider (size / vertical / horizontal) back to its
// default and refreshes the word-limit warnings.
//
// resetInfographicFields blanks every value, and a blank reads as the default in the
// template (100 % size, no move), so the PREVIEW resets on its own. Without this the panel
// would still show the old numbers, and a warning for text that is no longer there.
function resetInfographicTextControls() {
  document.querySelectorAll('.infographic-text-controls input[type="range"]').forEach(slider => {
    slider.value = slider.dataset.base || '0';
    const key = slider.dataset.textControlField + slider.dataset.control;
    const readout = document.getElementById('info_text_control_value_' + key);
    if (readout) readout.textContent = slider.dataset.control === 'Scale' ? slider.value + '%' : slider.value + '%';
  });
  document.querySelectorAll('[id^="info_text_controls_hint_"]').forEach(hint => { hint.textContent = ''; hint.style.display = 'none'; });
  document.getElementById('info_safe_area_warning')?.remove();
  document.querySelectorAll('.infographic-word-limit-warning').forEach(note => {
    note.style.display = 'none';
    note.textContent = '';
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resetInfographicTextControls = resetInfographicTextControls;
}

;if (typeof resetInfographicTextControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resetInfographicTextControls')) window.resetInfographicTextControls = resetInfographicTextControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/reset-infographic-text-controls.js:", qnaErr); }
;try {
// v3.10.63 — shows or hides one word-limit note (see render-infographic-word-limit-warnings.js).
// Counts lines exactly as the template lays them out (splitTextIntoWordLines), so the note
// appears precisely when the preview shows more lines than allowed. Returns true when over.
function checkInfographicWordLimit(text, limit, note, isLtr) {
  if (!note || !limit) return false;
  const split = window.QNA && window.QNA.splitTextIntoWordLines;
  if (typeof split !== 'function') {
    console.warn('[QNA] checkInfographicWordLimit: splitTextIntoWordLines missing');
    return false;
  }
  const maxLines = Number(limit.maxLines);
  const perLine = Number(limit.maxWordsPerLine);
  const lines = split(text, perLine);
  const words = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const over = maxLines >= 1 && lines.length > maxLines;
  if (over) {
    note.textContent = isLtr
      ? `⚠️ Max ${maxLines} lines, ${perLine} words each (${maxLines * perLine} words). Now: ${words} words → ${lines.length} lines. Shorten the text.`
      : `⚠️ الحد الأقصى ${maxLines === 2 ? 'سطران' : maxLines + ' أسطر'}، ${perLine} كلمات في كل سطر (${maxLines * perLine} كلمات). الحالي: ${words} كلمة ← ${lines.length} أسطر. اختصر النص.`;
    note.style.display = 'block';
  } else {
    note.textContent = '';
    note.style.display = 'none';
  }
  return over;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkInfographicWordLimit = checkInfographicWordLimit;
}

;if (typeof checkInfographicWordLimit === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'checkInfographicWordLimit')) window.checkInfographicWordLimit = checkInfographicWordLimit; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/check-infographic-word-limit.js:", qnaErr); }
;try {
// v3.10.63 — a red note under a text field that has a line / word limit in meta.json:
//   "wordLimit": { "maxLines": 2, "maxWordsPerLine": 5 }
// The template itself breaks the text every maxWordsPerLine words; this note appears only
// when the text needs MORE than maxLines lines, so nothing is cut silently — the editor sees
// the extra line in the preview and a warning here. Fields without maxLines get no note.
function renderInfographicWordLimitWarnings(container, meta) {
  if (!container || !meta || !meta.fields) return;
  for (const [key, field] of Object.entries(meta.fields)) {
    const limit = field && field.wordLimit;
    if (!limit || !(Number(limit.maxLines) >= 1)) continue;
    const input = container.querySelector('#info_field_' + key);
    if (!input) { console.warn('[QNA] renderInfographicWordLimitWarnings: input missing for', key); continue; }

    const old = document.getElementById('info_word_limit_' + key);
    if (old) old.remove();
    const note = document.createElement('div');
    note.id = 'info_word_limit_' + key;
    note.className = 'infographic-word-limit-warning';
    note.style.cssText = 'display:none;margin:4px 0 0;padding:6px 8px;border-radius:6px;background:#fdecef;color:#b00020;font-size:12px;font-weight:bold';
    input.after(note);

    const isLtr = meta.orientation === 'ltr';
    const check = () => window.QNA?.checkInfographicWordLimit?.(input.value, limit, note, isLtr);
    input.addEventListener('input', check);
    check();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicWordLimitWarnings = renderInfographicWordLimitWarnings;
}

;if (typeof renderInfographicWordLimitWarnings === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicWordLimitWarnings')) window.renderInfographicWordLimitWarnings = renderInfographicWordLimitWarnings; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-word-limit-warnings.js:", qnaErr); }
;try {
// v3.10.99 — wiring only: after the text boxes of a «عام» infographic are drawn
// (window.renderInfographicTextFields), each gets its «⚙️ خيارات» menu; after a template's own
// sliders are drawn (window.QNA.renderInfographicTextControls, e.g. the weekly quote), they are
// moved into that box's menu so the panel stays short. الثوابت / sport / posts are untouched.
function installInfographicTextBoxMenus() {
  const QNA = (window.QNA = window.QNA || {});
  const fields = window.renderInfographicTextFields;
  if (typeof fields === 'function' && !fields.__qnaTextBoxMenus) {
    const wrappedFields = function (container, meta) {
      const result = fields.apply(this, arguments);
      if (meta && meta.section === 'عام') QNA.renderInfographicTextBoxMenus?.(container, meta);
      return result;
    };
    wrappedFields.__qnaTextBoxMenus = true;
    window.renderInfographicTextFields = wrappedFields;
  } else if (typeof fields !== 'function') console.warn('[QNA] text box menus: renderInfographicTextFields missing');
  const controls = QNA.renderInfographicTextControls;
  if (typeof controls === 'function' && !controls.__qnaTextBoxMenus) {
    const wrappedControls = function (container, meta) {
      const result = controls.apply(this, arguments);
      if (container && meta && meta.section === 'عام') {
        for (const box of container.querySelectorAll('.infographic-text-controls[id^="info_text_controls_"]')) {
          const key = box.id.slice('info_text_controls_'.length);
          const panel = container.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]');
          if (!panel) continue;
          panel.querySelector('.qna-tbm__extra')?.append(box);
          panel.dispatchEvent(new Event('qna-tbm-repaint'));
        }
      }
      return result;
    };
    wrappedControls.__qnaTextBoxMenus = true;
    QNA.renderInfographicTextControls = wrappedControls;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicTextBoxMenus = installInfographicTextBoxMenus;
  installInfographicTextBoxMenus();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicTextBoxMenus;

;if (typeof installInfographicTextBoxMenus === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicTextBoxMenus')) window.installInfographicTextBoxMenus = installInfographicTextBoxMenus; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-box-menu/install-infographic-text-box-menus.js:", qnaErr); }
;try {
// v3.10.63 — the protection-area note at the top of the infographic text fields.
// Asks the preview template which texts are too close to another text or box
// (window.QNA.findSafeAreaCollisions inside the frame — only templates that have a protection
// area define it) and lists them in red. No list, or a template without the check → no note.
// Nothing in the design is changed here.
function refreshInfographicSafeAreaWarning() {
  const section = document.getElementById('weeklyBriefingInputsSection');
  if (!section) return;
  let note = document.getElementById('info_safe_area_warning');
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  const id = window.state && window.state.template;
  let list = [];
  if (id && id.startsWith('infographic-') && api && typeof api.findSafeAreaCollisions === 'function') {
    try { list = api.findSafeAreaCollisions() || []; } catch (err) { console.warn('[QNA] safe-area check failed', err); list = []; }
  }
  if (!list.length) { if (note) note.remove(); return; }

  if (!note) {
    note = document.createElement('div');
    note.id = 'info_safe_area_warning';
    note.className = 'infographic-safe-area-warning';
    note.style.cssText = 'margin:0 0 10px;padding:8px 10px;border:1px solid #f1b4bf;border-radius:8px;background:#fdecef;color:#b00020;font-size:12.5px;line-height:1.5';
  }
  if (note.parentNode !== section || section.firstChild !== note) section.prepend(note);
  const en = document.getElementById('previewFrame')?.contentDocument?.documentElement?.lang?.startsWith('en');
  note.dir = en ? 'ltr' : 'rtl';
  note.replaceChildren();
  const title = document.createElement('div');
  title.style.fontWeight = 'bold';
  title.textContent = en ? '🛡️ Protection area — shorten or move these texts:' : '🛡️ منطقة الحماية — اختصر أو حرّك هذه النصوص:';
  note.append(title);
  for (const item of list) {
    const line = document.createElement('div');
    line.textContent = '• ' + item.text;
    note.append(line);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshInfographicSafeAreaWarning = refreshInfographicSafeAreaWarning;
}

;if (typeof refreshInfographicSafeAreaWarning === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'refreshInfographicSafeAreaWarning')) window.refreshInfographicSafeAreaWarning = refreshInfographicSafeAreaWarning; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/refresh-infographic-safe-area-warning.js:", qnaErr); }
;try {
// v3.10.63 — keeps the protection-area note (refresh-infographic-safe-area-warning.js) up to
// date: after any typing or slider move in the infographic panel, and whenever the preview
// frame (re)loads — e.g. a template switch, a language switch or an archive reopen.
// The check runs a moment later so the template has laid out the new text first.
function installInfographicSafeAreaWatch() {
  if (typeof document === 'undefined' || window.QNA?.safeAreaWatchInstalled) return;
  window.QNA = window.QNA || {};
  window.QNA.safeAreaWatchInstalled = true;
  let timer = null;
  const later = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(() => window.QNA?.refreshInfographicSafeAreaWarning?.(), ms);
  };
  document.addEventListener('input', event => {
    const t = event.target;
    if (t && t.closest && (t.closest('#weeklyBriefingInputsSection') || t.closest('#generalInfographicsSection'))) later(120);
  }, true);
  const frame = document.getElementById('previewFrame');
  if (frame) {
    frame.addEventListener('load', async () => {
      try { await frame.contentWindow?.QNA?.ready?.(); } catch (_) { /* fonts/images still loading */ }
      later(300);
    });
  } else {
    console.warn('[QNA] installInfographicSafeAreaWatch: #previewFrame missing');
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicSafeAreaWatch = installInfographicSafeAreaWatch;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installInfographicSafeAreaWatch);
  else installInfographicSafeAreaWatch();
}

;if (typeof installInfographicSafeAreaWatch === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicSafeAreaWatch')) window.installInfographicSafeAreaWatch = installInfographicSafeAreaWatch; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/install-infographic-safe-area-watch.js:", qnaErr); }
;try {
// v3.10.54 (Claude, bug fix) — May the editor push its CURRENT values (window.infographicValues / a date) into the
// preview frame right now?
// NO while an export is running: the frame then holds each export file in turn (Arabic, Arabic story, English…)
// with that file's own values in its URL. A sync that fired mid-export (data fill, date refresh, 30-second timers)
// wrote the Arabic values into the English file → English «ختام البورصة» exported with Arabic company names,
// English «افتتاحية البورصة» with «0.07- %» instead of «-0.07%» (Hasan, 2026-10-02, beta archive 00:36 / 00:46).
// NO when the frame shows another infographic template than the one being edited (e.g. still loading).
// Returns true otherwise (and for any frame it cannot read, as before). One function per file (Rule A1).

function canPushValuesToPreviewFrame(frame) {
  var state = (typeof window !== 'undefined' && window.state) || {};
  if (state.isExporting) return false;
  var path = '';
  try { path = (frame && frame.contentWindow && frame.contentWindow.location.pathname) || ''; } catch (_) { return true; }
  var m = /\/preview\/([^/?#]+)/.exec(path);
  var frameTemplate = m ? decodeURIComponent(m[1]) : '';
  if (frameTemplate.indexOf('infographic-') === 0 && state.template && frameTemplate !== state.template) return false;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.canPushValuesToPreviewFrame = canPushValuesToPreviewFrame;
}
if (typeof module !== 'undefined' && module.exports) module.exports = canPushValuesToPreviewFrame;

;if (typeof canPushValuesToPreviewFrame === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'canPushValuesToPreviewFrame')) window.canPushValuesToPreviewFrame = canPushValuesToPreviewFrame; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/can-push-values-to-preview-frame.js:", qnaErr); }
;try {
async function syncInfographicFrame() {
  if (!window.state?.template?.startsWith('infographic-')) return;
  if (typeof window.applyMainDateToInfographics === 'function') {
    window.applyMainDateToInfographics();
  }
  const frame = document.getElementById('previewFrame');
  for (let attempt = 0; attempt < 40; attempt++) {
    const api = frame?.contentWindow?.QNA;
    // v3.10.54 bug fix — never write the current values into an export file / another template's frame.
    if (api?.setAll && window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) return;
    if (api?.setAll) {
      const values = window.infographicValues || {};
      api.setAll(values);
      if (typeof api.setImage === 'function') api.setImage(values.image || '');
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
}
window.syncInfographicFrame = syncInfographicFrame;

;if (typeof syncInfographicFrame === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'syncInfographicFrame')) window.syncInfographicFrame = syncInfographicFrame; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/sync-infographic-frame.js:", qnaErr); }
;try {
async function selectGeneralInfographic(id) {
  const sportEntry = window.QNA && window.QNA.findSportTemplate ? window.QNA.findSportTemplate(id) : null;
  if (!id || typeof id !== 'string' || !id.startsWith('infographic-')) return;
  if (sportEntry && sportEntry.template.ready === false) return;
  window.QNA = window.QNA || {};
  const selectionSeq = (window.QNA.infographicSelectionSeq || 0) + 1;
  window.QNA.infographicSelectionSeq = selectionSeq;
  window.infographicValuesByTemplate ||= {};
  const previous = window.state?.template;
  if (previous?.startsWith('infographic-')) {
    window.infographicValuesByTemplate[previous] = { ...window.infographicValues };
  } else if (previous && window.QNA && typeof window.QNA.savePostStateSnapshot === 'function') {
    window.QNA.savePostStateSnapshot(window.state);
  }
  let meta;
  try {
    const res = await fetch('/sos-qna-editor/templates/' + id + '/meta.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    meta = await res.json();
  } catch (err) {
    console.warn('[QNA] Failed to load infographic meta.json for ' + id + ':', err);
    if (selectionSeq === window.QNA.infographicSelectionSeq) {
      const currentTpl = window.state && window.state.template;
      if (!currentTpl || !currentTpl.startsWith('infographic-')) {
        window.QNA?.restorePostStateSnapshot?.(window.state);
        if (typeof window.syncPreview === 'function') window.syncPreview();
      }
      const isEn = document.documentElement && document.documentElement.lang === 'en';
      if (typeof window.setStatus === 'function') {
        window.setStatus(
          isEn
            ? 'Could not load infographic template — check internet connection'
            : 'تعذر تحميل قالب الإنفوجرافيك — تحقق من الاتصال بالإنترنت',
          'error'
        );
      }
    }
    return;
  }
  if (selectionSeq !== window.QNA.infographicSelectionSeq) return;
  const defaults = {};
  for (const [key, field] of Object.entries(meta.fields)) defaults[key] = field.default || '';
  if (id === 'infographic-fuel-prices' && typeof window.getInfographicAutoDate === 'function') {
    defaults.month = window.getInfographicAutoDate(id);
  }
  window.infographicValues = { ...defaults, ...window.infographicValuesByTemplate[id] };
  if (id === 'infographic-prayer-times') window.infographicValues.speakerRole = window.formatPrayerSelectedDate(window.infographicValues);
  window.state.template = id;
  window.refreshInfographicAutoDate();
  if (window.loadTemplateRules) await window.loadTemplateRules(id);
  if (selectionSeq !== window.QNA.infographicSelectionSeq) return;
  if (window.applyTemplateUi) window.applyTemplateUi();
  const fixed = meta.section === 'الثوابت';
  const rightSection = document.getElementById('generalInfographicsSection');

  if (sportEntry) {
    window.renderSportInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
  } else if (fixed) {
    window.renderFixedInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
  } else if (meta.section === 'الاقتصاد' || meta.section === 'اقتصاد') {
    window.clearInfographicsMenuContainer?.(rightSection);
    if (typeof window.renderEconomyInfographicsMenu === 'function') {
      window.renderEconomyInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
    }
  } else if (meta.section === 'المحليات' || meta.section === 'محلي') {
    window.clearInfographicsMenuContainer?.(rightSection);
    if (typeof window.renderLocalInfographicsMenu === 'function') {
      window.renderLocalInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
    }
  } else {
    // The «عام» submenu only removes its own box, so clear whatever «الثوابت» or
    // «الرياضة» left behind first - those two menus clear the container themselves.
    window.clearInfographicsMenuContainer?.(rightSection);
    if (typeof window.renderInfographicsTemplatesSubmenu === 'function') {
      window.renderInfographicsTemplatesSubmenu(rightSection, id, window.selectGeneralInfographic);
    } else if (typeof window.renderGeneralInfographicsMenu === 'function') {
      window.renderGeneralInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
    }
  }

  // Render Background Selector in the right panel
  if (typeof window.renderInfographicBackgroundSelector === 'function') {
    window.renderInfographicBackgroundSelector(rightSection, meta);
  }
  // v3.10.83: the «مع / بدون صورة أسفل» buttons were drawn before the default background was set.
  window.QNA?.syncLowerImageModeButtons?.();

  // Render Image Inputs (speaker photos, ministry logo) in the right panel
  window.renderInfographicImageInputs(rightSection, meta);

  if (window.QNA && window.QNA.isMatchStateTemplate && window.QNA.isMatchStateTemplate(id) && window.QNA.renderMatchStatePanel) {
    await window.QNA.renderMatchStatePanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-sport-standings' && window.QNA && window.QNA.renderStandingsPanel) {
    // Its own panel: club pickers, five inputs per team, computed columns and the sync button.
    await window.QNA.renderStandingsPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-gulf-cup-standings' && window.QNA && window.QNA.renderGulfStandingsPanel) {
    await window.QNA.renderGulfStandingsPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-mojaz-daily' && window.QNA && window.QNA.renderMojazDailyPanel) {
    window.QNA.renderMojazDailyPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-editorials-daily' && window.QNA && window.QNA.renderEditorialsDailyPanel) {
    window.QNA.renderEditorialsDailyPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else {
    window.renderInfographicTextFields(document.getElementById('weeklyBriefingInputsSection'), meta);
    // v3.10.63 — meta-driven size / position sliders and word-limit notes under text fields.
    window.QNA?.renderInfographicTextControls?.(document.getElementById('weeklyBriefingInputsSection'), meta);
    window.QNA?.renderInfographicWordLimitWarnings?.(document.getElementById('weeklyBriefingInputsSection'), meta);
  }
  if (id === 'infographic-prayer-times') window.refreshPrayerDate();
  const section = document.getElementById('infographicSectionSelect');
  if (section) {
    if (sportEntry) {
      section.value = 'sports';
    } else if (fixed) {
      section.value = 'fixed';
    } else if (meta.section === 'المحليات' || meta.section === 'محلي') {
      section.value = 'local';
    } else if (meta.section === 'الاقتصاد' || meta.section === 'اقتصاد') {
      section.value = 'economy';
    } else {
      section.value = 'general';
    }
  }
  window.applyInfographicsControlsAvailability(id);
  // v3.12.08 — «القوالب الجديدة» card (الثوابت, above «تصنيف الثوابت»): wiring only.
  window.QNA?.renderFixedNewTemplatesPanel?.(id, fixed && !sportEntry, window.selectGeneralInfographic);
  // Image sliders and «إظهار الصورة كاملة» only make sense on a template that takes a photo.
  window.QNA?.applyInfographicImageControls?.(meta);
  // A square template must not be letterboxed in the 1080x1350 post preview.
  window.QNA?.applyTemplateCanvasSize?.(meta);
  // Sport standings tables need the wider left panel to fit all data inputs.
  window.QNA?.applySportStandingsPanelWidth?.(id);
  const frame = document.getElementById('previewFrame');
  if (frame) frame.src = '/sos-qna-editor/preview/' + id + '?v=' + Date.now();
  window.QNA?.positionReadyMadeAboveDate?.();
}
window.selectGeneralInfographic = selectGeneralInfographic;

;if (typeof selectGeneralInfographic === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'selectGeneralInfographic')) window.selectGeneralInfographic = selectGeneralInfographic; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/select-general-infographic.js:", qnaErr); }
;try {
function fixArabicMondayHamza(text) {
  return String(text == null ? '' : text).replace(/الاثنين/g, 'الإثنين');
}
if (typeof window !== 'undefined') window.fixArabicMondayHamza = fixArabicMondayHamza;
if (typeof module !== 'undefined') module.exports = fixArabicMondayHamza;

;if (typeof fixArabicMondayHamza === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fixArabicMondayHamza')) window.fixArabicMondayHamza = fixArabicMondayHamza; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/fix-arabic-monday-hamza.js:", qnaErr); }
;try {
function getNextPrayerDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Qatar', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const date = {};
  for (const part of parts) date[part.type] = part.value;
  const tomorrow = new Date(Date.UTC(Number(date.year), Number(date.month) - 1, Number(date.day) + 1, 12));
  return ((typeof window !== 'undefined' && window.fixArabicMondayHamza) || (typeof require === 'function' && require('./fix-arabic-monday-hamza.js')) || (s => s))(new Intl.DateTimeFormat('ar-QA-u-nu-latn', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(tomorrow).replace(/،/g, '').replace(/\s+/g, ' ').trim());
}
if (typeof window !== 'undefined') window.getNextPrayerDate = getNextPrayerDate;
if (typeof module !== 'undefined') module.exports = getNextPrayerDate;

;if (typeof getNextPrayerDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getNextPrayerDate')) window.getNextPrayerDate = getNextPrayerDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-next-prayer-date.js:", qnaErr); }
;try {
function getPrayerSelectedDate(values = {}, now = new Date()) {
  const selected = values.prayerDate;
  if (typeof selected==='string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(selected) && Number.isFinite(Date.parse(selected)) && new Date(selected).toISOString().slice(0,10)===selected) return selected;
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Qatar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const p={};for(const item of parts)p[item.type]=item.value;
  return new Date(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)+1)).toISOString().slice(0,10);
}
if(typeof window!=='undefined')window.getPrayerSelectedDate=getPrayerSelectedDate;
if(typeof module!=='undefined')module.exports=getPrayerSelectedDate;

;if (typeof getPrayerSelectedDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getPrayerSelectedDate')) window.getPrayerSelectedDate = getPrayerSelectedDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-prayer-selected-date.js:", qnaErr); }
;try {
function formatPrayerSelectedDate(values = {}) {
  return ((typeof window !== 'undefined' && window.fixArabicMondayHamza) || (typeof require === 'function' && require('./fix-arabic-monday-hamza.js')) || (s => s))(new Intl.DateTimeFormat('ar-QA-u-nu-latn',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date(window.getPrayerSelectedDate(values)+'T12:00:00Z')).replace(/،/g,''));
}
window.formatPrayerSelectedDate=formatPrayerSelectedDate;

;if (typeof formatPrayerSelectedDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'formatPrayerSelectedDate')) window.formatPrayerSelectedDate = formatPrayerSelectedDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/format-prayer-selected-date.js:", qnaErr); }
;try {
async function syncOfficialPrayerTimes(event) {
  if(window.state?.template!=='infographic-prayer-times')return;
  const values=window.infographicValues;
  const date=window.getPrayerSelectedDate(values);
  const force=!!event;
  if(!force && values.prayerTimesDate===date)return;
  // After a failed fetch the automatic 30 s refresh retries this date at most every 5 minutes.
  if(!force && values.prayerRetryDate===date && Date.now()<(values.prayerRetryAt||0))return;
  const revision=window.prayerSyncRevision=(window.prayerSyncRevision||0)+1;
  values.prayerTimesDate=date;
  const status=document.getElementById('prayerSourceStatus');
  if(status)status.textContent='جارٍ تحميل مواقيت الدوحة من التقويم القطري…';
  try {
    const response=await fetch('/api/official-prayer-times?date='+encodeURIComponent(date));
    const result=await response.json();
    if(!response.ok || result.date!==date)throw new Error('Unavailable');
    if(revision!==window.prayerSyncRevision || window.state?.template!=='infographic-prayer-times' || window.getPrayerSelectedDate(window.infographicValues)!==date)return;
    for(let i=1;i<=6;i++){
      const key='card'+i,value=result.times[key];
      if(!/^[0-9]{2}:[0-9]{2}$/.test(value))throw new Error('Invalid time');
    }
    Object.assign(window.infographicValues,result.times,{prayerRetryAt:0,prayerTimesDate:date,prayerSource:result.source,prayerSourcePage:String(result.sourcePage),prayerManual:false});
    for(let i=1;i<=6;i++){const input=document.getElementById('info_field_card'+i);if(input)input.value=result.times['card'+i];}
    document.getElementById('previewFrame')?.contentWindow?.QNA?.setAll(window.infographicValues);
    if(status)status.textContent='تمت المزامنة — الدوحة — '+date+' — يمكنك تعديل الأوقات يدويًا';
  }catch{
    if(revision===window.prayerSyncRevision){
      // Not marked as synced, so the auto refresh tries again (throttled above) instead of staying blank all day.
      if(values.prayerTimesDate===date && !values.prayerManual)values.prayerTimesDate='';
      values.prayerRetryDate=date;values.prayerRetryAt=Date.now()+300000;
      if(status)status.textContent='لم تتوفر مواقيت رسمية لهذا التاريخ. يمكنك إدخالها يدويًا أو إعادة المحاولة.';
    }
  }
}
window.syncOfficialPrayerTimes=syncOfficialPrayerTimes;

;if (typeof syncOfficialPrayerTimes === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'syncOfficialPrayerTimes')) window.syncOfficialPrayerTimes = syncOfficialPrayerTimes; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/sync-official-prayer-times.js:", qnaErr); }
;try {
function changePrayerSyncDate(event) {
  window.prayerSyncRevision=(window.prayerSyncRevision||0)+1;
  const values=window.infographicValues;
  values.prayerDate=event.currentTarget.dataset.tomorrow ? '' : event.currentTarget.value;
  values.prayerTimesDate='';values.prayerSource='';values.prayerManual=false;
  for(let i=1;i<=6;i++){values['card'+i]='';const input=document.getElementById('info_field_card'+i);if(input)input.value='';}
  const picker=document.getElementById('prayerSyncDate');if(picker)picker.value=window.getPrayerSelectedDate(values);
  values.speakerRole=window.formatPrayerSelectedDate(values);
  document.getElementById('previewFrame')?.contentWindow?.QNA?.setAll(values);
  window.syncMainDateFromPrayer?.(); // main «التاريخ» panel follows the prayer date
  window.syncOfficialPrayerTimes();
}
window.changePrayerSyncDate=changePrayerSyncDate;

;if (typeof changePrayerSyncDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'changePrayerSyncDate')) window.changePrayerSyncDate = changePrayerSyncDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/change-prayer-sync-date.js:", qnaErr); }
;try {
function markPrayerManualEdit(event) {
  if(window.state?.template!=='infographic-prayer-times' || !/^card[1-6]$/.test(event.target.dataset.field||''))return;
  window.prayerSyncRevision=(window.prayerSyncRevision||0)+1;
  window.infographicValues.prayerManual=true;
  window.infographicValues.prayerTimesDate=window.getPrayerSelectedDate(window.infographicValues);
  const status=document.getElementById('prayerSourceStatus');
  if(status)status.textContent='تعديل يدوي — لن تُستبدل الأوقات إلا عند إعادة المزامنة أو تغيير التاريخ';
}
window.markPrayerManualEdit=markPrayerManualEdit;

;if (typeof markPrayerManualEdit === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'markPrayerManualEdit')) window.markPrayerManualEdit = markPrayerManualEdit; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/mark-prayer-manual-edit.js:", qnaErr); }
;try {
function renderPrayerSyncControls(container) {
  // Styles: public/css/prayer-sync-controls.css (QNA anabi / grey theme).
  const section=document.createElement('section');section.className='prayer-sync-card';
  const label=document.createElement('label');label.className='prayer-sync-title';label.textContent='تاريخ مواقيت الصلاة — الدوحة';label.htmlFor='prayerSyncDate';
  const picker=document.createElement('input');picker.id='prayerSyncDate';picker.type='date';picker.className='prayer-sync-date';picker.value=window.getPrayerSelectedDate(window.infographicValues);picker.addEventListener('change',window.changePrayerSyncDate);
  const actions=document.createElement('div');actions.className='prayer-sync-actions';
  const reload=document.createElement('button');reload.type='button';reload.className='prayer-sync-btn prayer-sync-btn-anabi';reload.textContent='⟳ استيراد المواقيت';reload.title='استيراد المواقيت الرسمية من دار التقويم القطري';reload.addEventListener('click',window.syncOfficialPrayerTimes);
  const tomorrow=document.createElement('button');tomorrow.type='button';tomorrow.className='prayer-sync-btn prayer-sync-btn-grey';tomorrow.dataset.tomorrow='1';tomorrow.textContent='📅 غدًا تلقائيًا';tomorrow.addEventListener('click',window.changePrayerSyncDate);
  actions.append(reload,tomorrow);
  const link=document.createElement('a');link.className='prayer-sync-source';link.href='https://www.qatarch.com/cal';link.target='_blank';link.rel='noopener';link.textContent='🔗 المصدر: دار التقويم القطري';
  const status=document.createElement('p');status.id='prayerSourceStatus';status.className='prayer-sync-status';status.setAttribute('role','status');status.textContent=window.infographicValues.prayerManual?'الأوقات معدلة يدويًا':'المواقيت وفق التقويم الرسمي؛ الأوقات قابلة للتعديل';
  section.append(label,picker,actions,link,status);container.prepend(section);
  window.syncOfficialPrayerTimes();
}
window.renderPrayerSyncControls=renderPrayerSyncControls;

;if (typeof renderPrayerSyncControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderPrayerSyncControls')) window.renderPrayerSyncControls = renderPrayerSyncControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-prayer-sync-controls.js:", qnaErr); }
;try {
// Fetches current fuel prices monitoring status and schedule metadata from server
async function fetchFuelPricesStatus() {
  try {
    const res = await fetch('/api/fuel-prices/status', {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[fuel-prices] Failed to fetch status:', err.message);
    return null;
  }
}

window.fetchFuelPricesStatus = fetchFuelPricesStatus;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchFuelPricesStatus;
}

;if (typeof fetchFuelPricesStatus === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fetchFuelPricesStatus')) window.fetchFuelPricesStatus = fetchFuelPricesStatus; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/fetch-fuel-prices-status.js:", qnaErr); }
;try {
// Triggers an on-demand live check against QatarEnergy on X
async function triggerFuelPricesCheck() {
  try {
    const res = await fetch('/api/fuel-prices/check-now', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('[fuel-prices] Live check trigger failed:', err.message);
    return null;
  }
}

window.triggerFuelPricesCheck = triggerFuelPricesCheck;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = triggerFuelPricesCheck;
}

;if (typeof triggerFuelPricesCheck === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'triggerFuelPricesCheck')) window.triggerFuelPricesCheck = triggerFuelPricesCheck; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/trigger-fuel-prices-check.js:", qnaErr); }
;try {
// Renders the official fuel prices monitoring card in the editor's right panel
// Displays official source links, monthly release schedule guidance, current monitoring status,
// and latest detected QatarEnergy announcement post.
function renderFuelPricesSourcePanel(container) {
  if (!container) return;

  // Avoid duplicate injection
  const existing = container.querySelector('.fuel-source-card');
  if (existing) existing.remove();

  const card = document.createElement('section');
  card.className = 'fuel-source-card';

  // 1. Header
  const header = document.createElement('div');
  header.className = 'fuel-source-header';

  const titleGroup = document.createElement('div');
  titleGroup.className = 'fuel-source-title-group';

  const icon = document.createElement('span');
  icon.className = 'fuel-source-icon';
  icon.textContent = '⛽';

  const title = document.createElement('h3');
  title.className = 'fuel-source-title';
  title.textContent = 'المصدر الرسمي — أسعار الوقود';

  titleGroup.append(icon, title);

  const accountBadge = document.createElement('a');
  accountBadge.className = 'fuel-source-account-badge';
  accountBadge.href = 'https://x.com/qatarenergy';
  accountBadge.target = '_blank';
  accountBadge.rel = 'noopener noreferrer';
  accountBadge.innerHTML = '<span>قطر للطاقة</span> <span style="direction:ltr;font-family:sans-serif">@qatarenergy</span>';
  accountBadge.title = 'فتح الحساب الرسمي لقطر للطاقة على منصة X';

  header.append(titleGroup, accountBadge);

  // 2. Schedule Banner (Monthly info, last day of month, 1:00 PM)
  const scheduleBanner = document.createElement('div');
  scheduleBanner.className = 'fuel-source-schedule-banner';
  scheduleBanner.innerHTML = '<span>ℹ️</span> <div>تُعلن أسعار الوقود شهرياً في <strong>اليوم الأخير من كل شهر</strong> بدءاً من الساعة <strong>1:00 ظهراً</strong> بتوقيت الدوحة.</div>';

  // 3. Timing & Live Monitoring Row
  const timingRow = document.createElement('div');
  timingRow.className = 'fuel-source-timing-row';

  const timingBadge = document.createElement('div');
  timingBadge.className = 'fuel-source-timing-badge';
  timingBadge.innerHTML = '<span class="fuel-source-pulse"></span> <span id="fuelScheduleText">جاري تحميل موعد الإعلان...</span>';

  const checkStatusText = document.createElement('div');
  checkStatusText.id = 'fuelLastCheckText';
  checkStatusText.style.cssText = 'font-size:11px;color:#777;margin-top:2px;';
  checkStatusText.textContent = 'الجلب يدوي: اضغط «فحص المصدر الآن» أو زر «قطر للطاقة (X)» لجلب أحدث إعلان.';

  timingRow.append(timingBadge, checkStatusText);

  // 4. Latest Detected Post Box
  const postBox = document.createElement('div');
  postBox.className = 'fuel-source-post-box';
  postBox.id = 'fuelLatestPostBox';

  const postMeta = document.createElement('div');
  postMeta.className = 'fuel-source-post-meta';
  postMeta.innerHTML = '<span>آخر إعلان رُصد على X</span> <span id="fuelPostTime">--</span>';

  const postText = document.createElement('p');
  postText.className = 'fuel-source-post-text';
  postText.id = 'fuelPostText';
  postText.textContent = 'جاري التحقق من آخر إعلان...';

  const postThumb = document.createElement('img');
  postThumb.id = 'fuelPostThumb';
  postThumb.className = 'fuel-source-post-img-thumb';
  postThumb.style.display = 'none';
  postThumb.alt = 'إنفوجرافيك أسعار الوقود الرسمي';

  postBox.append(postMeta, postText, postThumb);

  // 5. Actions Row
  const actions = document.createElement('div');
  actions.className = 'fuel-source-actions';

  const refreshBtn = document.createElement('button');
  refreshBtn.type = 'button';
  refreshBtn.className = 'fuel-source-btn fuel-source-btn-refresh';
  refreshBtn.id = 'fuelCheckNowBtn';
  refreshBtn.textContent = '🔄 فحص المصدر الآن';

  const visitPostBtn = document.createElement('a');
  visitPostBtn.className = 'fuel-source-btn fuel-source-btn-visit';
  visitPostBtn.id = 'fuelVisitPostBtn';
  visitPostBtn.href = 'https://x.com/qatarenergy'; // v3.14.89: the account until a real post is found (was the September sample)
  visitPostBtn.target = '_blank';
  visitPostBtn.rel = 'noopener noreferrer';
  visitPostBtn.textContent = 'عرض الإعلان على X ↗';

  actions.append(refreshBtn, visitPostBtn);

  card.append(header, scheduleBanner, timingRow, postBox, actions);
  container.append(card);

  // Helper to update card content from API response
  function updateCardUI(data) {
    if (!data) return;
    const { state, schedule } = data;

    if (schedule && schedule.statusTextAr) {
      const scheduleElem = document.getElementById('fuelScheduleText');
      if (scheduleElem) {
        scheduleElem.textContent = schedule.statusTextAr;
      }
      if (schedule.isAnnouncementWindow) {
        timingBadge.classList.add('is-urgent');
      } else {
        timingBadge.classList.remove('is-urgent');
      }
    }

    if (state && state.lastCheckedAt) {
      const checkElem = document.getElementById('fuelLastCheckText');
      if (checkElem) {
        const checkDate = new Date(state.lastCheckedAt);
        const timeStr = checkDate.toLocaleTimeString('ar-QA', { hour: '2-digit', minute: '2-digit' });
        checkElem.textContent = `آخر فحص يدوي: ${timeStr}`;
      }
    }

    if (state && state.lastAnnouncement) {
      const ann = state.lastAnnouncement;
      const textElem = document.getElementById('fuelPostText');
      const timeElem = document.getElementById('fuelPostTime');
      const thumbElem = document.getElementById('fuelPostThumb');
      const linkElem = document.getElementById('fuelVisitPostBtn');

      if (textElem) textElem.textContent = ann.text;
      if (timeElem && ann.publishedAt) {
        timeElem.textContent = ann.month ? `لشهر ${ann.month}` : '';
      }
      if (linkElem && ann.url) {
        linkElem.href = ann.url;
      }
      if (thumbElem && ann.photoUrl) {
        thumbElem.src = ann.photoUrl;
        thumbElem.style.display = 'block';
        thumbElem.onclick = () => window.open(ann.url, '_blank');
      }
    } else if (state) {
      // v3.14.89: no real X post saved yet (was: a built-in September sample) — say so instead of «جاري التحقق…».
      const textElem = document.getElementById('fuelPostText');
      const timeElem = document.getElementById('fuelPostTime');
      const thumbElem = document.getElementById('fuelPostThumb');
      if (textElem) textElem.textContent = 'لم يُرصد إعلان أسعار وقود ضمن آخر منشورات قطر للطاقة على X بعد — اضغط «فحص المصدر الآن» بعد نشر الإعلان، أو استخدم نشرة قنا.';
      if (timeElem) timeElem.textContent = '--';
      if (thumbElem) thumbElem.style.display = 'none';
    }
  }

  // Load initial status
  if (typeof window.fetchFuelPricesStatus === 'function') {
    window.fetchFuelPricesStatus().then(updateCardUI);
  }

  // Bind live check button
  refreshBtn.addEventListener('click', async () => {
    refreshBtn.disabled = true;
    const oldText = refreshBtn.textContent;
    refreshBtn.textContent = '⏳ جاري الفحص...';
    try {
      if (typeof window.triggerFuelPricesCheck === 'function') {
        const res = await window.triggerFuelPricesCheck();
        updateCardUI(res);
      }
    } finally {
      refreshBtn.disabled = false;
      refreshBtn.textContent = oldText;
    }
  });
}

window.renderFuelPricesSourcePanel = renderFuelPricesSourcePanel;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderFuelPricesSourcePanel;
}

;if (typeof renderFuelPricesSourcePanel === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderFuelPricesSourcePanel')) window.renderFuelPricesSourcePanel = renderFuelPricesSourcePanel; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-fuel-prices-source-panel.js:", qnaErr); }
;try {
// v3.10.42 — English auto date for the English daily templates (-en), e.g. "Thursday, October 1, 2026".
// Moved out of get-infographic-auto-date.js (Gemini v3.10.41 added it inside the existing function;
// QNA rule: new behaviour goes in a new file, the existing function only wires it).
// One function per file (Rule A1).

function getEnglishDailyAutoDate(now) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Qatar'
  }).format(now || new Date());
}

if (typeof window !== 'undefined') window.getEnglishDailyAutoDate = getEnglishDailyAutoDate;
if (typeof module !== 'undefined' && module.exports) module.exports = getEnglishDailyAutoDate;

;if (typeof getEnglishDailyAutoDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getEnglishDailyAutoDate')) window.getEnglishDailyAutoDate = getEnglishDailyAutoDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-english-daily-auto-date.js:", qnaErr); }
;try {
function getInfographicAutoDate(templateId, now = new Date()) {
  if (templateId === 'infographic-prayer-times') return window.getNextPrayerDate(now);
  if (templateId === 'infographic-fuel-prices' || templateId === 'infographic-fuel-prices-story') {
    const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 15);
    return new Intl.DateTimeFormat('ar-QA', { month: 'long', timeZone: 'Asia/Qatar' }).format(nextMonthDate);
  }
  if (templateId === 'infographic-fuel-prices-en') {
    const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 15);
    return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'Asia/Qatar' }).format(nextMonthDate);
  }
  if (templateId && templateId.endsWith('-en')) {
    const getEn = (typeof window !== 'undefined' && window.getEnglishDailyAutoDate) || (typeof require === 'function' && require('./get-english-daily-auto-date.js'));
    if (getEn) return getEn(now);
  }
  const options = { timeZone: 'Asia/Qatar', year: 'numeric', month: 'long' };
  if (templateId !== 'infographic-monthly-realestate') Object.assign(options, { weekday: 'long', day: 'numeric' });
  return ((typeof window !== 'undefined' && window.fixArabicMondayHamza) || (typeof require === 'function' && require('./fix-arabic-monday-hamza.js')) || (s => s))(new Intl.DateTimeFormat('ar-QA-u-nu-latn', options).format(now).replace(/،/g, '').replace(/\s+/g, ' ').trim());
}
if (typeof window !== 'undefined') window.getInfographicAutoDate = getInfographicAutoDate;
if (typeof module !== 'undefined') module.exports = getInfographicAutoDate;

;if (typeof getInfographicAutoDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicAutoDate')) window.getInfographicAutoDate = getInfographicAutoDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-infographic-auto-date.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.shouldPreserveArchivedInfographicDate = function shouldPreserveArchivedInfographicDate(state, templateId) {
  const saved = state && state.archivedInfographicDateSelection;
  if (!saved || saved.template !== templateId) return false;
  if ((state.pickedDate || null) === saved.pickedDate
    && Number(state.dateOffset || 0) === saved.dateOffset) return true;
  delete state.archivedInfographicDateSelection;
  return false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/should-preserve-archived-infographic-date.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.waitForInfographicArchivePreview = async function waitForInfographicArchivePreview(frame, templateId, timeoutMs = 8000, expectedSearch = '') {
  if (!frame || !templateId) {
    console.warn('[QNA] Archived infographic preview frame or template missing');
    throw new Error('Archived infographic preview is unavailable');
  }
  const expectedPath = `/sos-qna-editor/preview/${templateId}`;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const win = frame.contentWindow;
      if (win && win.location.pathname === expectedPath
        && (!expectedSearch || win.location.search === expectedSearch)
        && win.document.readyState === 'complete'
        && win.performance.getEntriesByType('navigation')[0]?.loadEventEnd > 0
        && typeof win.QNA?.setAll === 'function') return;
    } catch (_) { /* Wait for the new iframe document. */ }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error('Archived infographic preview did not finish loading');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/wait-for-infographic-archive-preview.js:", qnaErr); }
;try {
function refreshInfographicAutoDate() {
  const id = window.state?.template;
  if (!id?.startsWith('infographic-')) return;
  if (window.QNA?.shouldPreserveArchivedInfographicDate?.(window.state, id)) return;
  if (id === 'infographic-prayer-times') { window.refreshPrayerDate(); return; }
  const key = id === 'infographic-prayer-times' ? 'speakerRole' : 'date';
  if (!Object.hasOwn(window.infographicValues || {}, key)) return;
  const d = window.state?.pickedDate
    ? new Date(window.state.pickedDate + 'T12:00:00')
    : (typeof window.dateFromOffset === 'function' ? window.dateFromOffset(window.state?.dateOffset || 0) : new Date());
  const date = window.getInfographicAutoDate(id, d);
  window.infographicValues[key] = date;
  if (window.infographicValuesByTemplate?.[id]) window.infographicValuesByTemplate[id][key] = date;
  const frame = document.getElementById('previewFrame');
  if (window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) return; // v3.10.54 bug fix — not during export
  frame?.contentWindow?.QNA?.setAll({ [key]: date });
}
window.refreshInfographicAutoDate = refreshInfographicAutoDate;
setInterval(refreshInfographicAutoDate, 30000);

;if (typeof refreshInfographicAutoDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'refreshInfographicAutoDate')) window.refreshInfographicAutoDate = refreshInfographicAutoDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/refresh-infographic-auto-date.js:", qnaErr); }
;try {
function refreshPrayerDate() {
  if (window.state?.template !== 'infographic-prayer-times') return;
  const date = window.formatPrayerSelectedDate(window.infographicValues);
  const iso = window.getPrayerSelectedDate(window.infographicValues);
  const previous = window.infographicValues.prayerTimesDate;
  if (previous && previous !== iso) {
    for (let i=1;i<=6;i++) { window.infographicValues['card'+i]=''; const el=document.getElementById('info_field_card'+i); if(el)el.value=''; }
    window.infographicValues.prayerTimesDate='';
    window.infographicValues.prayerManual=false;
  }
  window.infographicValues.speakerRole = date;
  const input = document.getElementById('info_field_speakerRole');
  if (input) { input.value = date; input.readOnly = true; }
  document.getElementById('previewFrame')?.contentWindow?.QNA?.setAll(window.infographicValues);
  const picker=document.getElementById('prayerSyncDate');if(picker)picker.value=iso;
  window.syncMainDateFromPrayer?.(); // main «التاريخ» panel follows the prayer date
  if (document.getElementById('prayerSourceStatus')) window.syncOfficialPrayerTimes();
}
window.refreshPrayerDate = refreshPrayerDate;
setInterval(refreshPrayerDate, 30000);

;if (typeof refreshPrayerDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'refreshPrayerDate')) window.refreshPrayerDate = refreshPrayerDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/refresh-prayer-date.js:", qnaErr); }
;try {
async function uploadInfographicImage(event) {
  const input = event.target;
  const file = input.files?.[0]; if (!file) return;
  if (window.QNA?.filterAllowedUploadTypes && !window.QNA.filterAllowedUploadTypes([file]).length) { input.value = ''; return; } // v3.14.115 (Hasan): only JPG / PNG / WEBP / PDF
  const id = window.state.template; const key = input.dataset.field;
  window.infographicImageVersions ||= {};
  const versionKey = id + ':' + key;
  const version = (window.infographicImageVersions[versionKey] || 0) + 1;
  window.infographicImageVersions[versionKey] = version;
  const status = document.getElementById('info_image_status_' + key);
  input.disabled = true; status.textContent = 'جارٍ تحميل الصورة…';
  try {
    const body = new FormData(); body.append('photo', file);
    const response = await fetch('/api/upload', { method: 'POST', body });
    if (!response.ok) throw new Error('تعذر تحميل الصورة');
    const data = await response.json();
    if (!data.url) throw new Error('رابط الصورة غير متاح');
    if (window.infographicImageVersions[versionKey] !== version) return;
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id][key] = data.url;
    if (window.state.template === id) {
      window.infographicValues[key] = data.url;
      const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
      if (api?.setAll) api.setAll(window.infographicValues);
      if (key === 'image' && api?.setImage) api.setImage(data.url);
      window.updateInfographicImagePreview(key);
    }
    status.textContent = 'تم استبدال الصورة';
  } catch (error) { status.textContent = error.message; }
  finally { input.disabled = false; input.value = ''; }
}
window.uploadInfographicImage = uploadInfographicImage;

;if (typeof uploadInfographicImage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'uploadInfographicImage')) window.uploadInfographicImage = uploadInfographicImage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/upload-infographic-image.js:", qnaErr); }
;try {
function renderInfographicImageInputs(container, meta) {
  if (!container) return;
  const existingWrap = document.getElementById('infographicImageInputsWrap');
  if (existingWrap) existingWrap.remove();

  if (!meta || !meta.fields) return;

  const imageFields = Object.entries(meta.fields).filter(([, f]) => f.type === 'image');
  if (imageFields.length === 0) return;

  const wrap = document.createElement('div');
  wrap.id = 'infographicImageInputsWrap';
  wrap.className = 'infographic-image-inputs-wrap';

  for (const [key, field] of imageFields) {
    const label = document.createElement('label'); label.textContent = field.label;
    label.style.cssText = 'display:block;margin-top:16px;font-weight:bold;color:#8A1538';
    const input = document.createElement('input'); input.type = 'file';
    input.accept = 'image/jpeg,image/png,image/webp,application/pdf,.jpg,.jpeg,.png,.webp,.pdf'; // v3.14.115 (Hasan): only JPG / PNG / WEBP / PDF
    input.id = 'info_image_' + key; input.dataset.field = key;
    label.htmlFor = input.id; input.hidden = true;
    input.addEventListener('change', window.uploadInfographicImage);
    const status = document.createElement('div'); status.id = 'info_image_status_' + key;
    status.setAttribute('aria-live','polite'); status.style.fontSize = '12px';
    status.textContent = window.infographicValues?.[key] ? 'تم اختيار صورة' : '';
    const box = document.createElement('div'); box.style.cssText = 'position:relative;margin-top:6px';
    const zone = document.createElement('label'); zone.htmlFor = input.id; zone.className = 'dropzone';
    zone.style.cssText = 'padding:12px;min-height:150px';
    const hint = document.createElement('span'); hint.id = 'info_image_hint_' + key; hint.className = 'dropzone-text'; hint.textContent = '📷 اضغط لاختيار صورة (PNG, PSD, PDF, EPS)';
    const viewport = document.createElement('span'); viewport.id = 'info_image_viewport_' + key;
    const preview = document.createElement('img'); preview.id = 'info_image_preview_' + key; preview.alt = field.label;
    viewport.append(preview); zone.append(input,hint,viewport);
    const remove = document.createElement('button'); remove.type = 'button'; remove.id = 'info_image_remove_' + key;
    remove.dataset.field = key; remove.textContent = '×'; remove.title = 'حذف ' + field.label; remove.setAttribute('aria-label', remove.title);
    remove.style.cssText = 'position:absolute;top:8px;left:8px;z-index:2;width:30px;height:30px;border:0;border-radius:50%;background:#8A1538;color:white;font-size:24px;line-height:1;cursor:pointer';
    remove.addEventListener('click', window.removeInfographicImage);
    box.append(zone,remove); wrap.append(label,box,status);
    // Size control for the portrait PNG, directly under its own input:
    // the infographic section deliberately has no canvas sliders.
    window.renderInfographicImageScale?.(wrap, key, field);
    // Vertical nudge, only for fields whose meta declares supportsOffsetY.
    window.renderInfographicImageOffset?.(wrap, key, field);
    window.updateInfographicImagePreview(key);
  }

  container.append(wrap);
}
window.renderInfographicImageInputs = renderInfographicImageInputs;

;if (typeof renderInfographicImageInputs === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicImageInputs')) window.renderInfographicImageInputs = renderInfographicImageInputs; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-image-inputs.js:", qnaErr); }
;try {
function updateInfographicImagePreview(key) {
  const src = window.infographicValues?.[key] || '';
  const image = document.getElementById('info_image_preview_' + key);
  const remove = document.getElementById('info_image_remove_' + key);
  const hint = document.getElementById('info_image_hint_' + key);
  const viewport = document.getElementById('info_image_viewport_' + key);
  if (!image || !viewport) return;
  viewport.style.display = src ? 'block' : 'none';
  hint.style.display = src ? 'none' : '';
  remove.style.display = src ? '' : 'none';
  if (!src) { image.removeAttribute('src'); return; }
  image.src = src;
  viewport.style.cssText = 'position:relative;height:140px;width:100%;overflow:hidden;display:block';
  image.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
  if (src.endsWith('/infographic-special-interview/assets/reference.jpeg')) {
    const portrait = key === 'image';
    const scale = 140 / (portrait ? 201 : 340);
    viewport.style.width = (portrait ? 270 : 185) * scale + 'px';
    image.style.cssText = 'position:absolute;max-width:none;width:' + (1080 * scale) + 'px;height:auto;left:' + (-(portrait ? 712 : 435) * scale) + 'px;top:' + (-(portrait ? 397 : 816) * scale) + 'px';
  }
}
window.updateInfographicImagePreview = updateInfographicImagePreview;

;if (typeof updateInfographicImagePreview === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'updateInfographicImagePreview')) window.updateInfographicImagePreview = updateInfographicImagePreview; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/update-infographic-image-preview.js:", qnaErr); }
;try {
// Reads the stored scale percentage for one infographic image field.
// Anything missing or unusable reads as 100 (original size), so a template that
// has never been scaled behaves exactly as it did before the control existed.
function getInfographicImageScale(key) {
  const raw = window.infographicValues?.[key + 'Scale'];
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) return 100;
  return Math.min(250, Math.max(50, Math.round(value)));
}
window.getInfographicImageScale = getInfographicImageScale;
window.QNA ||= {};
window.QNA.getInfographicImageScale = getInfographicImageScale;

;if (typeof getInfographicImageScale === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicImageScale')) window.getInfographicImageScale = getInfographicImageScale; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-infographic-image-scale.js:", qnaErr); }
;try {
// Handles a drag on the «حجم الصورة» slider: stores the percentage next to the
// image itself ('<key>Scale') and pushes the whole value set into the preview
// frame, which is the same path every other infographic field uses.
function changeInfographicImageScale(event) {
  const slider = event?.currentTarget;
  if (!slider) return;
  const key = slider.dataset.field;
  if (!key) return;

  const value = Math.min(250, Math.max(50, Math.round(Number(slider.value) || 100)));
  window.infographicValues ||= {};
  window.infographicValues[key + 'Scale'] = value;

  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  }

  const readout = document.getElementById('info_image_scale_value_' + key);
  if (readout) readout.textContent = value + '%';

  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
}
window.changeInfographicImageScale = changeInfographicImageScale;
window.QNA ||= {};
window.QNA.changeInfographicImageScale = changeInfographicImageScale;

;if (typeof changeInfographicImageScale === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'changeInfographicImageScale')) window.changeInfographicImageScale = changeInfographicImageScale; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/change-infographic-image-scale.js:", qnaErr); }
;try {
// Renders the «حجم الصورة» scale control that sits directly under an infographic
// image input in the right panel.
//
// Portrait PNG cut-outs arrive at wildly different crops, so the circle needs a
// size control of its own. The infographic section has no canvas sliders
// (apply-infographic-image-controls.js hides them), which is why the control
// lives in the panel next to the input it belongs to rather than over the preview.
//
// The value is a percentage kept in window.infographicValues under '<key>Scale',
// so it rides to the preview inside infographicFields with no extra plumbing.
function renderInfographicImageScale(parent, key, field) {
  if (!parent) return null;

  const existing = document.getElementById('info_image_scale_row_' + key);
  if (existing) existing.remove();

  const row = document.createElement('div');
  row.id = 'info_image_scale_row_' + key;
  row.className = 'infographic-image-scale-row';
  row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:8px';

  const label = document.createElement('label');
  label.htmlFor = 'info_image_scale_' + key;
  label.textContent = 'حجم الصورة';
  label.style.cssText = 'font-size:12px;color:#8A1538;white-space:nowrap';

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.id = 'info_image_scale_' + key;
  slider.dataset.field = key;
  slider.min = '50';
  slider.max = '250';
  slider.step = '1';
  slider.style.cssText = 'flex:1';
  slider.value = String(window.QNA?.getInfographicImageScale?.(key) ?? 100);
  slider.setAttribute('aria-label', 'حجم ' + ((field && field.label) || 'الصورة'));

  const readout = document.createElement('span');
  readout.id = 'info_image_scale_value_' + key;
  readout.textContent = slider.value + '%';
  readout.style.cssText = 'font-size:12px;min-width:42px;text-align:left;color:#555';

  slider.addEventListener('input', window.changeInfographicImageScale);

  row.append(label, slider, readout);
  parent.append(row);
  return row;
}
window.renderInfographicImageScale = renderInfographicImageScale;
window.QNA ||= {};
window.QNA.renderInfographicImageScale = renderInfographicImageScale;

;if (typeof renderInfographicImageScale === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicImageScale')) window.renderInfographicImageScale = renderInfographicImageScale; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-image-scale.js:", qnaErr); }
;try {
// Puts every «حجم الصورة» slider in the right panel back to 100%.
//
// resetInfographicFields blanks '<key>Scale' along with every other value, and a
// blank reads as 100 in the template (get-infographic-image-scale.js), so the
// PREVIEW already returns to full size on its own. Without this the panel would
// still show the old percentage next to a portrait that is no longer scaled.
function resetInfographicImageScales() {
  for (const slider of document.querySelectorAll('.infographic-image-scale-row input[type="range"]')) {
    slider.value = '100';
    const readout = document.getElementById('info_image_scale_value_' + slider.dataset.field);
    if (readout) readout.textContent = '100%';
  }
}
window.resetInfographicImageScales = resetInfographicImageScales;
window.QNA ||= {};
window.QNA.resetInfographicImageScales = resetInfographicImageScales;

;if (typeof resetInfographicImageScales === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resetInfographicImageScales')) window.resetInfographicImageScales = resetInfographicImageScales; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/reset-infographic-image-scales.js:", qnaErr); }
;try {
// Reads the stored vertical offset, in pixels, for one infographic image field.
// Anything missing or unusable reads as 0 (no shift), so an image that has never
// been nudged sits exactly where the template puts it.
function getInfographicImageOffset(key) {
  const raw = window.infographicValues?.[key + 'OffsetY'];
  const value = Number(raw);
  if (!Number.isFinite(value)) return 0;
  return Math.min(200, Math.max(-200, Math.round(value)));
}
window.getInfographicImageOffset = getInfographicImageOffset;
window.QNA ||= {};
window.QNA.getInfographicImageOffset = getInfographicImageOffset;

;if (typeof getInfographicImageOffset === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicImageOffset')) window.getInfographicImageOffset = getInfographicImageOffset; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/get-infographic-image-offset.js:", qnaErr); }
;try {
// Handles a drag on the «موضع الصورة» slider: stores the pixel offset next to the
// image itself ('<key>OffsetY') and pushes the whole value set into the preview,
// the same path every other infographic field uses.
function changeInfographicImageOffset(event) {
  const slider = event?.currentTarget;
  if (!slider) return;
  const key = slider.dataset.field;
  if (!key) return;

  const value = Math.min(200, Math.max(-200, Math.round(Number(slider.value) || 0)));
  window.infographicValues ||= {};
  window.infographicValues[key + 'OffsetY'] = value;

  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  }

  const readout = document.getElementById('info_image_offset_value_' + key);
  if (readout) readout.textContent = value + 'px';

  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
}
window.changeInfographicImageOffset = changeInfographicImageOffset;
window.QNA ||= {};
window.QNA.changeInfographicImageOffset = changeInfographicImageOffset;

;if (typeof changeInfographicImageOffset === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'changeInfographicImageOffset')) window.changeInfographicImageOffset = changeInfographicImageOffset; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/change-infographic-image-offset.js:", qnaErr); }
;try {
// Renders the «موضع الصورة» up/down control, directly under «حجم الصورة».
//
// Rendered ONLY for image fields whose meta.json says "supportsOffsetY": true.
// That gate is deliberate: a slider on a template that does not read the value is
// indistinguishable from a broken one, which is exactly the bug this section kept
// hitting. Adding it to another template is a one-line meta change plus a setter
// in that template.
//
// The value is a pixel offset kept in window.infographicValues under '<key>OffsetY',
// so it rides to the preview inside infographicFields with no extra plumbing.
function renderInfographicImageOffset(parent, key, field) {
  if (!parent || !field || !field.supportsOffsetY) return null;

  const existing = document.getElementById('info_image_offset_row_' + key);
  if (existing) existing.remove();

  const row = document.createElement('div');
  row.id = 'info_image_offset_row_' + key;
  row.className = 'infographic-image-offset-row';
  row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:6px';

  const label = document.createElement('label');
  label.htmlFor = 'info_image_offset_' + key;
  label.textContent = 'موضع الصورة';
  label.style.cssText = 'font-size:12px;color:#8a1538;white-space:nowrap';

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.id = 'info_image_offset_' + key;
  slider.dataset.field = key;
  slider.min = '-200';
  slider.max = '200';
  slider.step = '1';
  slider.style.cssText = 'flex:1';
  slider.value = String(window.QNA?.getInfographicImageOffset?.(key) ?? 0);
  slider.setAttribute('aria-label', 'موضع ' + (field.label || 'الصورة') + ' عمودياً');

  const readout = document.createElement('span');
  readout.id = 'info_image_offset_value_' + key;
  readout.textContent = slider.value + 'px';
  readout.style.cssText = 'font-size:12px;min-width:42px;text-align:left;color:#555';

  slider.addEventListener('input', window.changeInfographicImageOffset);

  row.append(label, slider, readout);
  parent.append(row);
  return row;
}
window.renderInfographicImageOffset = renderInfographicImageOffset;
window.QNA ||= {};
window.QNA.renderInfographicImageOffset = renderInfographicImageOffset;

;if (typeof renderInfographicImageOffset === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicImageOffset')) window.renderInfographicImageOffset = renderInfographicImageOffset; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-infographic-image-offset.js:", qnaErr); }
;try {
// Puts every «موضع الصورة» slider in the right panel back to 0.
// resetInfographicFields blanks '<key>OffsetY' with everything else and a blank
// reads as 0 in the template, so the PREVIEW already returns to its default
// position; without this the panel would still show the old offset.
function resetInfographicImageOffsets() {
  for (const slider of document.querySelectorAll('.infographic-image-offset-row input[type="range"]')) {
    slider.value = '0';
    const readout = document.getElementById('info_image_offset_value_' + slider.dataset.field);
    if (readout) readout.textContent = '0px';
  }
}
window.resetInfographicImageOffsets = resetInfographicImageOffsets;
window.QNA ||= {};
window.QNA.resetInfographicImageOffsets = resetInfographicImageOffsets;

;if (typeof resetInfographicImageOffsets === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resetInfographicImageOffsets')) window.resetInfographicImageOffsets = resetInfographicImageOffsets; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/reset-infographic-image-offsets.js:", qnaErr); }
;try {
function removeInfographicImage(event) {
  event.preventDefault(); event.stopPropagation();
  const key = event.currentTarget.dataset.field;
  const id = window.state.template;
  window.infographicImageVersions ||= {};
  const versionKey = id + ':' + key;
  window.infographicImageVersions[versionKey] = (window.infographicImageVersions[versionKey] || 0) + 1;
  window.infographicValues[key] = '';
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  const input = document.getElementById('info_image_' + key); if (input) input.value = '';
  document.getElementById('info_image_status_' + key).textContent = 'تم حذف الصورة من المنشور';
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
  if (key === 'image' && api?.setImage) api.setImage('');
  window.updateInfographicImagePreview(key);
}
window.removeInfographicImage = removeInfographicImage;

;if (typeof removeInfographicImage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'removeInfographicImage')) window.removeInfographicImage = removeInfographicImage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/remove-infographic-image.js:", qnaErr); }
;try {
function resetInfographicFields() {
  const id = window.state?.template;
  if (!id?.startsWith('infographic-')) return;
  const empty = {};
  for (const key of Object.keys(window.infographicValues || {})) empty[key] = '';
  empty.image = ''; empty.flagsImage = '';
  window.infographicImageVersions ||= {};
  for (const key of ['image','flagsImage']) {
    const versionKey = id + ':' + key;
    window.infographicImageVersions[versionKey] = (window.infographicImageVersions[versionKey] || 0) + 1;
  }
  window.infographicValues = empty;
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] = { ...empty };
  document.querySelectorAll('#weeklyBriefingInputsSection textarea, #weeklyBriefingInputsSection input[type=time]').forEach(input => { input.value = ''; });
  document.querySelectorAll('#generalInfographicsSection input[type=file]').forEach(input => { input.value = ''; });
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(empty);
  if (api?.setImage) api.setImage('');
  for (const key of ['image','flagsImage']) window.updateInfographicImagePreview?.(key);
  window.resetInfographicImageScales?.();
  window.resetInfographicImageOffsets?.();
  window.QNA?.resetInfographicTextControls?.();
  if (id === 'infographic-prayer-times') window.refreshPrayerDate();
  window.refreshInfographicAutoDate();
}
window.resetInfographicFields = resetInfographicFields;

;if (typeof resetInfographicFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resetInfographicFields')) window.resetInfographicFields = resetInfographicFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/reset-infographic-fields.js:", qnaErr); }
;try {
// v3.09.45 — clears the right-panel menu container before a menu is drawn into it.
//
// Why this exists: the «عام» submenu prepends its own box and only ever removes that
// box, while the «الثوابت» and «الرياضة» menus each call replaceChildren() on the
// container. So switching from a الثوابت template to a عام one left the الثوابت
// dropdown sitting underneath the عام list. The عام path now clears the container the
// same way the other two already do.
// One function per file (QNA rule).
function clearInfographicsMenuContainer(container) {
  if (!container) return;
  container.replaceChildren();
}
window.clearInfographicsMenuContainer = clearInfographicsMenuContainer;

;if (typeof clearInfographicsMenuContainer === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'clearInfographicsMenuContainer')) window.clearInfographicsMenuContainer = clearInfographicsMenuContainer; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/clear-infographics-menu-container.js:", qnaErr); }
;try {
function renderFixedInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();

  const categories = (window.QNA && typeof window.QNA.getFixedCategories === 'function')
    ? window.QNA.getFixedCategories()
    : ((window.QNA && window.QNA.fixedInfographicsCategories) || []);

  const found = (window.QNA && typeof window.QNA.findFixedTemplate === 'function')
    ? window.QNA.findFixedTemplate(activeId)
    : null;

  const activeCategory = found ? found.category : (categories[0] || { id: 'daily', titleAr: 'الثوابت اليومية', templates: [] });

  const categoryLabel = document.createElement('label');
  categoryLabel.textContent = 'تصنيف الثوابت';
  categoryLabel.htmlFor = 'fixedPeriodicitySelect';

  const categorySelect = document.createElement('select');
  categorySelect.id = 'fixedPeriodicitySelect';
  categorySelect.style.cssText = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';

  for (const cat of categories) {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = `${cat.emoji || ''} ${cat.titleAr}`.trim();
    categorySelect.append(opt);
  }
  categorySelect.value = activeCategory.id;

  const templateLabel = document.createElement('label');
  templateLabel.htmlFor = 'fixedInfographicTemplateSelect';
  templateLabel.style.cssText = 'display:block;margin-top:14px';

  const templateSelect = document.createElement('select');
  templateSelect.id = 'fixedInfographicTemplateSelect';
  templateSelect.style.cssText = categorySelect.style.cssText;

  const note = document.createElement('div');
  note.id = 'fixedTemplateNote';
  note.style.cssText = 'margin-top:8px;font-size:13px;color:#8A1538;display:none';

  function fillTemplates(categoryId) {
    const cat = categories.find(c => c.id === categoryId) || categories[0];
    templateLabel.textContent = 'قوالب «' + cat.titleAr + '»';
    templateSelect.replaceChildren();

    const isCurrentCategory = (found && found.category.id === cat.id);
    if (!isCurrentCategory) {
      const blank = document.createElement('option');
      blank.value = '';
      blank.textContent = '— اختر القالب —';
      templateSelect.append(blank);
    }

    for (const tpl of (cat.templates || [])) {
      const opt = document.createElement('option');
      opt.value = tpl.id;
      opt.textContent = tpl.ready === false ? tpl.titleAr + ' (قيد التجهيز)' : tpl.titleAr;
      templateSelect.append(opt);
    }

    if (isCurrentCategory) {
      const baseId = (window.QNA && typeof window.QNA.getBaseArabicTemplateId === 'function')
        ? (window.QNA.getBaseArabicTemplateId(activeId) || activeId)
        : activeId;
      templateSelect.value = baseId;
    } else {
      templateSelect.value = '';
    }
    note.style.display = 'none';
  }

  fillTemplates(activeCategory.id);

  categorySelect.addEventListener('change', () => {
    fillTemplates(categorySelect.value);
  });

  templateSelect.addEventListener('change', () => {
    const id = templateSelect.value;
    if (!id) return;
    const item = (window.QNA && typeof window.QNA.findFixedTemplate === 'function')
      ? window.QNA.findFixedTemplate(id)
      : null;
    if (item && item.template.ready === false) {
      note.textContent = 'قالب «' + item.template.titleAr + '» قيد التجهيز وسيُضاف قريباً.';
      note.style.display = 'block';
      templateSelect.value = '';
      return;
    }
    note.style.display = 'none';
    if (typeof onSelect === 'function') onSelect(id);
  });

  container.append(categoryLabel, categorySelect, templateLabel, templateSelect, note);
}

window.renderFixedInfographicsMenu = renderFixedInfographicsMenu;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderFixedInfographicsMenu };
}

;if (typeof renderFixedInfographicsMenu === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderFixedInfographicsMenu')) window.renderFixedInfographicsMenu = renderFixedInfographicsMenu; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/render-fixed-infographics-menu.js:", qnaErr); }
;try {
// v3.10.97 — Editor side: reads one part definition (fields, defaults, images) once per page.
async function loadInfographicBuilderPart(area, id) {
  window.QNA = window.QNA || {};
  window.QNA.infographicBuilderPartCache ||= {};
  const cache = window.QNA.infographicBuilderPartCache;
  if (!id) return null; // v3.11.06: area not chosen yet («اختيار»)
  const key = area + '/' + id;
  if (!/^(head|body|base)$/.test(String(area)) || !/^[a-z0-9-]+$/.test(String(id || ''))) {
    console.warn('[QNA] builder: bad part id', key);
    return null;
  }
  if (!cache[key]) {
    cache[key] = fetch(`/sos-qna-editor/public/infographic-parts/${area}/${id}/part.json`, { cache: 'no-cache' })
      .then((res) => { if (!res.ok) throw new Error(String(res.status)); return res.json(); })
      .catch((error) => { console.warn('[QNA] builder: part missing', key, error); delete cache[key]; return null; });
  }
  return cache[key];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadInfographicBuilderPart = loadInfographicBuilderPart;
}
if (typeof module !== 'undefined' && module.exports) module.exports = loadInfographicBuilderPart;

;if (typeof loadInfographicBuilderPart === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'loadInfographicBuilderPart')) window.loadInfographicBuilderPart = loadInfographicBuilderPart; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/load-infographic-builder-part.js:", qnaErr); }
;try {
// v3.10.97 — Starting combination for each group.
// v3.11.06 — Hasan (2026-10-17): no part is chosen automatically in any group; each area shows
// «اختيار» until the editor picks it (empty id = nothing drawn). The group argument is kept.
function getInfographicBuilderDefaultChoices(group) {
  return { head: '', body: '', base: '', group: group === 'general' ? 'general' : 'statements' };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderDefaultChoices = getInfographicBuilderDefaultChoices;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderDefaultChoices;

;if (typeof getInfographicBuilderDefaultChoices === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicBuilderDefaultChoices')) window.getInfographicBuilderDefaultChoices = getInfographicBuilderDefaultChoices; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/get-infographic-builder-default-choices.js:", qnaErr); }
;try {
// v3.10.97 — Current builder group: 'statements' («تصريحات / حوارات», with portraits) or 'general'
// («موضوعات عامة», no portraits).
function getInfographicBuilderGroup() {
  const fromValues = window.state && window.state.template === 'infographic-builder' && window.infographicValues
    ? window.infographicValues.builderGroup : null;
  const saved = window.infographicValuesByTemplate && window.infographicValuesByTemplate['infographic-builder'];
  const group = fromValues || (saved && saved.builderGroup) || '';
  return group === 'general' ? 'general' : 'statements';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderGroup = getInfographicBuilderGroup;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderGroup;

;if (typeof getInfographicBuilderGroup === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicBuilderGroup')) window.getInfographicBuilderGroup = getInfographicBuilderGroup; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/get-infographic-builder-group.js:", qnaErr); }
;try {
// v3.10.97 — Makes window.infographicValues complete for the chosen parts: group, the three part ids
// and every text default. A text the editor has not touched (still the sample of ANY part) is
// replaced by the sample of the part now chosen; typed text is kept when a part changes.
// Returns the three part definitions [head, body, base].
async function ensureInfographicBuilderValues() {
  const QNA = window.QNA || {};
  window.infographicValues ||= {};
  const v = window.infographicValues;
  if (v.builderGroup !== 'general') v.builderGroup = 'statements';
  const defaults = QNA.getInfographicBuilderDefaultChoices(v.builderGroup);
  v.builderHead ||= defaults.head;
  v.builderBody ||= defaults.body;
  v.builderBase ||= defaults.base;
  const loaded = await Promise.all([
    QNA.loadInfographicBuilderPart('head', v.builderHead),
    QNA.loadInfographicBuilderPart('body', v.builderBody),
    QNA.loadInfographicBuilderPart('base', v.builderBase)
  ]);
  // v3.11.21: canvas copies (Cmd/Ctrl+D) are items of their source's part
  const withObjects = await import('/sos-qna-editor/public/js/infographics/builder-objects/append-added-builder-objects.js?v=31205').then((m) => m.appendAddedBuilderObjects(loaded, v));
  const parts = typeof QNA.addBuilderExtrasToParts === 'function' ? QNA.addBuilderExtrasToParts(withObjects, v.builderExtras) : withObjects;
  QNA.infographicBuilderSamples ||= {};
  const samples = QNA.infographicBuilderSamples;
  for (const part of parts) {
    for (const t of (part && part.texts) || []) {
      samples[t.key] ||= new Set();
      samples[t.key].add(t.default);
    }
  }
  for (const part of parts) {
    for (const t of (part && part.texts) || []) {
      const current = v[t.key];
      if (current === undefined || current === null || (samples[t.key].has(current) && current !== t.default)) {
        v[t.key] = t.default;
      }
    }
  }
  // Archive cards and file names use «headline».
  if (typeof v.head_title === 'string') v.headline = v.head_title;
  return parts;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureInfographicBuilderValues = ensureInfographicBuilderValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureInfographicBuilderValues;

;if (typeof ensureInfographicBuilderValues === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureInfographicBuilderValues')) window.ensureInfographicBuilderValues = ensureInfographicBuilderValues; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/ensure-infographic-builder-values.js:", qnaErr); }
;try {
// Neutral composition shared by editor metadata and template/export rendering.
function addBuilderPortraitCopiesToParts(parts, extras) {
  const copies = extras.filter(entry=>entry?.kind==='portrait-unit');
  if (!copies.length) return parts;
  const out = parts.map(part=>part?{...part,texts:[...(part.texts||[])],images:[...(part.images||[])],objects:[...(part.objects||[])]}:part);
  for (const entry of copies) {
    const spec = entry.portrait, texts = entry.texts, keys = entry.captionKeys;
    if (!/^[a-zA-Z0-9_]+$/.test(entry.key||'') || spec?.kind!=='portrait' || !Array.isArray(spec.unit) || !spec.unit.length || !Array.isArray(texts) || !keys || !spec.unit.every(key=>texts.some(text=>text.key===key)&&/^[a-zA-Z0-9_]+$/.test(keys[key]||''))) { console.warn('[QNA] invalid linked portrait copy'); continue; }
    let part = out.find(part=>part?.area===entry.area);
    if (!part && entry.area==='free') {
      part={id:'free-objects',area:'free',nameAr:'عناصر مضافة',band:[150,1260],decor:'/sos-qna-editor/public/infographic-objects/empty.png',texts:[],images:[],objects:[]};
      out.push(part);
    }
    if (!part || part.images.some(image=>image.key===entry.key)) { console.warn('[QNA] linked portrait copy part missing or key repeated'); continue; }
    const dx=Number(entry.dx)||0,dy=Number(entry.dy)||0;
    const shift=box=>[box[0]+dx,box[1]+dy,box[2],box[3]];
    const corners=box=>[box[0]+dx,box[1]+dy,box[2]+dx,box[3]+dy];
    for (const text of texts) {
      const clone={...text,key:keys[text.key],label:text.label+' (نسخة)',box:shift(text.box),copyOf:text.key};
      if (text.shape) clone.shape={...text.shape,box:shift(text.shape.box)};
      if (text.shapes) clone.shapes=text.shapes.map(shape=>({...shape,box:shift(shape.box)}));
      if (text.group && keys[text.group]) clone.group=keys[text.group]; else delete clone.group;
      part.texts.push(clone);
    }
    part.images.push({...spec,key:entry.key,label:spec.label+' (نسخة)',box:corners(spec.box),...(spec.circle?{circle:corners(spec.circle)}:{}),unit:spec.unit.map(key=>keys[key]),cutoutObjects:(spec.cutoutObjects||[]).map(object=>({...object,box:shift(object.box)})),copyOf:entry.from});
  }
  return out;
}
if (typeof window!=='undefined') { window.QNA ||= {}; window.QNA.addBuilderPortraitCopiesToParts=addBuilderPortraitCopiesToParts; }
if (typeof module!=='undefined' && module.exports) module.exports=addBuilderPortraitCopiesToParts;

;if (typeof addBuilderPortraitCopiesToParts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'addBuilderPortraitCopiesToParts')) window.addBuilderPortraitCopiesToParts = addBuilderPortraitCopiesToParts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/add-builder-portrait-copies-to-parts.js:", qnaErr); }
;try {
// v3.11.21 — Copies made on the canvas (Cmd/Ctrl+D, «⧉ تكرار») become real items of the part their
// source belongs to. Used by the editor (fields, export check, archive) AND the preview page (drawing),
// so both always see the same copies. extras = builderExtras (JSON text or array):
//   [{ key: 'base_text1_c1', from: 'base_text1', dx: 24, dy: 24, group?: '<leader copy key>' }, …]
// A text copy keeps the source's font / size / box (moved by dx, dy) and its linked objects (shapes);
// an object copy keeps the image. Returns new part objects; the given parts are not changed.
function addBuilderExtrasToParts(parts, extras) {
  let list = extras;
  if (typeof list === 'string') { try { list = list ? JSON.parse(list) : []; } catch (e) { list = []; } }
  if (!Array.isArray(list) || !list.length) return parts;
  const shift = (box, dx, dy) => [box[0] + dx, box[1] + dy, box[2], box[3]];
  const out = (parts || []).map((p) => (p ? { ...p, texts: [...(p.texts || [])], objects: [...(p.objects || [])] } : p));
  for (const ex of list) {
    if (!ex || !ex.key || !ex.from) continue;
    const dx = Number(ex.dx) || 0, dy = Number(ex.dy) || 0;
    for (const p of out) {
      if (!p) continue;
      if (p.texts.some((t) => t.key === ex.key) || p.objects.some((o) => o.key === ex.key)) break;
      const t = p.texts.find((x) => x.key === ex.from);
      if (t) {
        const n = list.filter((e) => e.from === ex.from).indexOf(ex) + 1;
        const copy = { ...t, key: ex.key, label: `${t.label} (نسخة ${n})`, box: shift(t.box, dx, dy), copyOf: ex.from };
        delete copy.shape;
        copy.shapes = [...(t.shape ? [t.shape] : []), ...(t.shapes || [])].map((s) => ({ ...s, box: shift(s.box, dx, dy) }));
        if (ex.group) copy.group = ex.group; else delete copy.group;
        p.texts.push(copy);
        break;
      }
      const o = p.objects.find((x) => x.key === ex.from);
      if (o) {
        p.objects.push({ ...o, key: ex.key, label: `${o.label || 'عنصر'} (نسخة)`, box: shift(o.box, dx, dy), z: (o.z || 0) + 0.5, copyOf: ex.from });
        break;
      }
    }
  }
  return addBuilderExtrasToParts.portraitCopies ? addBuilderExtrasToParts.portraitCopies(out, list) : (typeof module !== 'undefined' && module.exports ? require('./add-builder-portrait-copies-to-parts')(out,list) : out);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  addBuilderExtrasToParts.portraitCopies = window.QNA.addBuilderPortraitCopiesToParts;
  window.QNA.addBuilderExtrasToParts = addBuilderExtrasToParts;
  window.addBuilderExtrasToParts = addBuilderExtrasToParts; // the preview page replaces window.QNA
}
if (typeof module !== 'undefined' && module.exports) module.exports = addBuilderExtrasToParts;

;if (typeof addBuilderExtrasToParts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'addBuilderExtrasToParts')) window.addBuilderExtrasToParts = addBuilderExtrasToParts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/add-builder-extras-to-parts.js:", qnaErr); }
;try {
// v3.11.18 — The builder areas left blank («⬜ فارغ» or never chosen), by name, for the export check.
// parts = the three part definitions in area order [head, body, base] (null = blank). Pure.
function findInfographicBuilderBlankAreas(parts) {
  const names = ['الجزء العلوي', 'الجزء الأوسط', 'الجزء السفلي'];
  const list = Array.isArray(parts) ? parts : [];
  if (list.length !== 3) return [];
  return names.filter((name, i) => !list[i]);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findInfographicBuilderBlankAreas = findInfographicBuilderBlankAreas;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findInfographicBuilderBlankAreas;

;if (typeof findInfographicBuilderBlankAreas === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findInfographicBuilderBlankAreas')) window.findInfographicBuilderBlankAreas = findInfographicBuilderBlankAreas; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/find-infographic-builder-blank-areas.js:", qnaErr); }
;try {
// v3.10.97 — Turns the chosen part definitions into the { fields } shape the existing panel
// renderers read (renderInfographicTextFields / renderInfographicImageInputs).
function buildInfographicBuilderMeta(parts, options = {}) {
  const fields = {};
  for (const part of parts || []) {
    if (!part) continue;
    if (options.area && part.area !== options.area) continue;
    if (options.kind !== 'images') {
      for (const t of part.texts || []) {
        fields[t.key] = { label: t.label, type: 'text', multiline: t.lines > 1, default: t.default };
        if (t.group) fields[t.key].hiddenWith = t.group; // v3.11.01: hidden together with its number
      }
    }
    if (options.kind !== 'texts') {
      for (const im of part.images || []) {
        fields[im.key] = { label: im.label, type: 'image', default: '', supportsOffsetY: true };
      }
    }
  }
  // v3.11.06: the export check stops an infographic with no part chosen at all
  const chosenParts = (parts || []).filter(Boolean).length;
  // v3.11.18: areas left «⬜ فارغ» — no export until every area has a part
  const blankAreas = !options.area && !options.kind && typeof window !== 'undefined' && window.QNA && window.QNA.findInfographicBuilderBlankAreas
    ? window.QNA.findInfographicBuilderBlankAreas(parts) : [];
  return { name: 'infographic-builder', section: 'عام', fields, chosenParts, blankAreas };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildInfographicBuilderMeta = buildInfographicBuilderMeta;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildInfographicBuilderMeta;

;if (typeof buildInfographicBuilderMeta === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'buildInfographicBuilderMeta')) window.buildInfographicBuilderMeta = buildInfographicBuilderMeta; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/build-infographic-builder-meta.js:", qnaErr); }
;try {
// v3.12.04 — Marks the «عام» fields whose text sits on its own background (a part's title box, a pill, a quote box,
// an added «إضافة عنصر» box): field.textBackground = { text: designed text colour, bg: designed fill or '' (picture
// backgrounds: read from the preview later) }. Same rule as the template: a shape that holds the text's centre.
// Standalone bullets / centred number groups (fit 'center') are not backgrounds. Returns the same meta.
function markBuilderMetaTextBackgrounds(meta, parts) {
  if (!meta || !meta.fields) return meta;
  for (const part of parts || []) {
    for (const t of (part && part.texts) || []) {
      const field = meta.fields[t.key];
      if (!field || t.fit === 'center' || !Array.isArray(t.box)) continue;
      const cx = t.box[0] + t.box[2] / 2, cy = t.box[1] + t.box[3] / 2;
      const bg = (t.shape ? [t.shape] : []).concat(t.shapes || []).find((s) => Array.isArray(s.box)
        && s.box[0] <= cx && cx <= s.box[0] + s.box[2] && s.box[1] <= cy && cy <= s.box[1] + s.box[3]);
      if (!bg) continue;
      let fill = '';
      if (bg.vector) {
        const pieces = (bg.vector.pieces || []).filter((p) => p.kind === 'rect' && p.fill && p.fill.hex);
        const big = pieces.sort((a, b) => b.box[2] * b.box[3] - a.box[2] * a.box[3])[0];
        fill = big ? big.fill.hex.toUpperCase() : '';
      }
      field.textBackground = { text: String(t.color || '').toUpperCase(), bg: fill };
    }
  }
  return meta;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markBuilderMetaTextBackgrounds = markBuilderMetaTextBackgrounds;
}
if (typeof module !== 'undefined' && module.exports) module.exports = markBuilderMetaTextBackgrounds;

;if (typeof markBuilderMetaTextBackgrounds === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'markBuilderMetaTextBackgrounds')) window.markBuilderMetaTextBackgrounds = markBuilderMetaTextBackgrounds; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-colors/mark-builder-meta-text-backgrounds.js:", qnaErr); }
;try {
// v3.12.04 — wiring only: every «عام» builder meta (QNA.buildInfographicBuilderMeta, unchanged) gets its
// text-background marks (mark-builder-meta-text-backgrounds.js), so the «⚙️ خيارات» menus know which fields
// can take «لون النص» / «لون الخلفية».
function installBuilderTextColorMeta() {
  const QNA = (window.QNA = window.QNA || {});
  const build = QNA.buildInfographicBuilderMeta;
  if (typeof build !== 'function') { console.warn('[QNA] text colours: buildInfographicBuilderMeta missing'); return; }
  if (build.__qnaTextColors) return;
  const wrapped = function (parts) {
    const meta = build.apply(this, arguments);
    return QNA.markBuilderMetaTextBackgrounds ? QNA.markBuilderMetaTextBackgrounds(meta, parts) : meta;
  };
  wrapped.__qnaTextColors = true;
  QNA.buildInfographicBuilderMeta = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderTextColorMeta = installBuilderTextColorMeta;
  installBuilderTextColorMeta();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderTextColorMeta;

;if (typeof installBuilderTextColorMeta === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderTextColorMeta')) window.installBuilderTextColorMeta = installBuilderTextColorMeta; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/text-colors/install-builder-text-color-meta.js:", qnaErr); }
;try {
// v3.10.97 — Sends the builder values to the preview (the template redraws the parts itself).
function pushInfographicBuilderValuesToFrame() {
  const frame = document.getElementById('previewFrame');
  const api = frame && frame.contentWindow && frame.contentWindow.QNA;
  if (!api || typeof api.setAll !== 'function') return false;
  if (window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) return false;
  api.setAll(window.infographicValues || {});
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pushInfographicBuilderValuesToFrame = pushInfographicBuilderValuesToFrame;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pushInfographicBuilderValuesToFrame;

;if (typeof pushInfographicBuilderValuesToFrame === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'pushInfographicBuilderValuesToFrame')) window.pushInfographicBuilderValuesToFrame = pushInfographicBuilderValuesToFrame; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/push-infographic-builder-values-to-frame.js:", qnaErr); }
;try {
// v3.11.61 — Wiring only: since a text on a drawn background now changes the size of its unit while typing
// (fit-builder-text-background.js), the canvas selection frame / outlines are redrawn after every redraw of the
// preview. Wraps window.QNA.pushInfographicBuilderValuesToFrame (original unchanged).
function installBuilderCanvasSelectionFollow() {
  window.QNA = window.QNA || {};
  const original = window.QNA.pushInfographicBuilderValuesToFrame;
  if (typeof original !== 'function') { console.warn('[QNA] selection follow: push function missing'); return; }
  if (original.qnaSelectionFollow) return;
  const wrapped = function pushInfographicBuilderValuesToFrameAndFollow() {
    const result = original.apply(this, arguments);
    const fw = document.getElementById('previewFrame')?.contentWindow;
    if (result && window.QNA.builderCanvasSelection) {
      Promise.resolve(fw && fw.__builderRendering).then(() => window.QNA.refreshBuilderCanvasSelection?.()).catch((error) => console.warn('[QNA] selection follow failed', error));
    }
    return result;
  };
  wrapped.qnaSelectionFollow = true;
  window.QNA.pushInfographicBuilderValuesToFrame = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderCanvasSelectionFollow = installBuilderCanvasSelectionFollow;
  installBuilderCanvasSelectionFollow();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderCanvasSelectionFollow;

;if (typeof installBuilderCanvasSelectionFollow === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderCanvasSelectionFollow')) window.installBuilderCanvasSelectionFollow = installBuilderCanvasSelectionFollow; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/install-builder-canvas-selection-follow.js:", qnaErr); }
;try {
// v3.10.97 — The builder card reads QNA.infographicBuilderState; the source of truth is
// window.infographicValues (it travels to export / archive). Copies the part ids + names across.
async function syncInfographicBuilderStateFromValues() {
  const QNA = window.QNA || {};
  const state = QNA.getInfographicBuilderState && QNA.getInfographicBuilderState();
  if (!state) return;
  const v = window.infographicValues || {};
  const ids = { head: v.builderHead, body: v.builderBody, base: v.builderBase };
  for (const area of ['head', 'body', 'base']) {
    if (!ids[area]) { state.choices[area] = null; continue; }
    const part = await QNA.loadInfographicBuilderPart(area, ids[area]);
    state.choices[area] = { id: ids[area], nameAr: (part && part.nameAr) || ids[area] };
    if (area === 'base' && part && part.needsBackgroundImage && v.backgroundId) state.choices.base.backgroundId = v.backgroundId;
  }
  state.group = v.builderGroup === 'general' ? 'general' : 'statements';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncInfographicBuilderStateFromValues = syncInfographicBuilderStateFromValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = syncInfographicBuilderStateFromValues;

;if (typeof syncInfographicBuilderStateFromValues === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'syncInfographicBuilderStateFromValues')) window.syncInfographicBuilderStateFromValues = syncInfographicBuilderStateFromValues; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/sync-infographic-builder-state-from-values.js:", qnaErr); }
;try {
// v3.10.97 — Hasan (2026-10-16): "any logo used beside the QNA logo: remove the white background,
// the logo fits its box, no whites". Draws the logo on a canvas, makes near-white pixels transparent
// (darkest-channel test with a soft band so anti-aliased edges keep no white fringe) and trims the
// empty margins, so the picture is exactly the mark. Returns a PNG Blob (null on failure).
async function processInfographicLogo(src, options = {}) {
  if (!src) return null;
  const tolerance = options.tolerance ?? 12;
  const softness = options.softness ?? 10;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = () => reject(new Error('logo failed to load')); img.src = src; });
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return null;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;
    const cut = 255 - (tolerance / 100) * 255;
    const band = (softness / 100) * 255;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (px[i + 3] !== 0) {
          const min = Math.min(px[i], px[i + 1], px[i + 2]);
          if (min >= cut) px[i + 3] = 0;
          else if (min >= cut - band) px[i + 3] = Math.round(px[i + 3] * (1 - (min - (cut - band)) / band));
        }
        if (px[i + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
    }
    if (x1 < 0) return null; // nothing left: a white-only picture
    ctx.putImageData(data, 0, 0);
    const out = document.createElement('canvas');
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(canvas, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
  } catch (error) {
    console.warn('[QNA] logo processing failed', src, error);
    return null;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.processInfographicLogo = processInfographicLogo;
}
if (typeof module !== 'undefined' && module.exports) module.exports = processInfographicLogo;

;if (typeof processInfographicLogo === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'processInfographicLogo')) window.processInfographicLogo = processInfographicLogo; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/process-infographic-logo.js:", qnaErr); }
;try {
// v3.11.50 — Hasan (2026-10-19): every logo beside QNA without any white — white areas removed / hidden, the logo keeps
// its real colours, no whites. Replaces the v3.10.97 cut (processInfographicLogo) for new choices: that cut made
// near-white pixels transparent but left the pale anti-aliased edge pixels light, so a white halo stayed around the
// shapes (measured on the 70 library logos: 60 kept 1–6 % light pixels).
// The background colour is measured on the picture's border (many library logos sit on light grey, e.g. #EAEAEA, not
// pure white); without a light border it is white. Each pixel is decided from its neighbourhood (radius 2): near-white
// (darkest channel ≥ 238) or close to the background colour, or light with only light pixels around it (JPEG noise),
// is background → transparent. Every other light pixel is an edge or
// a real colour: its "ink" = the darkest pixel around it; if it is about as dark as that ink it is a solid colour (kept
// exactly — light-grey or silver lettering stays grey), else it is ink mixed with white → it gets the ink's colour and the
// matching transparency against the background colour (no white / grey halo). Then the empty margins are trimmed.
// Returns a PNG Blob (null on failure or when nothing is left).
async function removeInfographicLogoWhite(src) {
  if (!src) return null;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = () => reject(new Error('logo failed to load')); img.src = src; });
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return null;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;
    const WHITE = 238;      // darkest channel at or above this = white
    const NEAR_BG = 18;     // this close to the measured background colour (largest channel difference) = background
    const NOISE = 30;       // this close to the background, with the whole neighbourhood this close = noise on it
    const R = 2;            // neighbourhood radius (px)
    const src0 = new Uint8ClampedArray(px); // decisions read the ORIGINAL pixels
    const mn = (i) => Math.min(src0[i], src0[i + 1], src0[i + 2]);
    // background colour from the border (light, opaque pixels); white when the border is mostly not light / transparent
    let bg = [255, 255, 255];
    {
      let n = 0, total = 0; const sum = [0, 0, 0];
      const take = (xx, yy) => { const j = (yy * w + xx) * 4; total++; if (src0[j + 3] >= 128 && mn(j) >= 200) { n++; sum[0] += src0[j]; sum[1] += src0[j + 1]; sum[2] += src0[j + 2]; } };
      for (let xx = 0; xx < w; xx++) { take(xx, 0); take(xx, h - 1); }
      for (let yy = 1; yy < h - 1; yy++) { take(0, yy); take(w - 1, yy); }
      if (n > total * 0.5) bg = sum.map((v) => Math.round(v / n));
    }
    const dist = (i) => Math.max(Math.abs(src0[i] - bg[0]), Math.abs(src0[i + 1] - bg[1]), Math.abs(src0[i + 2] - bg[2]));
    const bgMin = Math.min(bg[0], bg[1], bg[2]);
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (src0[i + 3] > 0) {
          const m = mn(i);
          if (m >= WHITE || dist(i) <= NEAR_BG) px[i + 3] = 0;
          else if (m >= Math.min(185, bgMin - 40)) {
            // darkest neighbour = the ink this pixel may be mixed from
            let best = i, bm = m;
            let allNear = dist(i) <= NOISE;
            for (let dy = -R; dy <= R; dy++) {
              const yy = y + dy; if (yy < 0 || yy >= h) continue;
              for (let dx = -R; dx <= R; dx++) {
                const xx = x + dx; if (xx < 0 || xx >= w) continue;
                const j = (yy * w + xx) * 4;
                if (src0[j + 3] < 128) continue;
                const mj = mn(j);
                if (mj < bm) { bm = mj; best = j; }
                if (allNear && dist(j) > NOISE && mn(j) < WHITE) allNear = false;
              }
            }
            if (allNear) px[i + 3] = 0; // noise on the background
            else if (m - bm > 12) {
              // ink mixed with the background: alpha from the channel with the most room, colour = the ink
              let a = 0;
              for (let c = 0; c < 3; c++) { const room = bg[c] - src0[best + c]; if (room > 20) a = Math.max(a, (bg[c] - src0[i + c]) / room); }
              a = Math.max(0, Math.min(1, a));
              if (a < 0.08) px[i + 3] = 0;
              else { px[i] = src0[best]; px[i + 1] = src0[best + 1]; px[i + 2] = src0[best + 2]; px[i + 3] = Math.round(src0[i + 3] * a); }
            }
            // else: a solid light colour of the logo — kept exactly
          }
        }
        if (px[i + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
    }
    if (x1 < 0) return null; // a white-only picture
    ctx.putImageData(data, 0, 0);
    const out = document.createElement('canvas');
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(canvas, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
    return await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
  } catch (error) {
    console.warn('[QNA] logo white removal failed', src, error);
    return null;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.removeInfographicLogoWhite = removeInfographicLogoWhite;
}
if (typeof module !== 'undefined' && module.exports) module.exports = removeInfographicLogoWhite;

;if (typeof removeInfographicLogoWhite === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'removeInfographicLogoWhite')) window.removeInfographicLogoWhite = removeInfographicLogoWhite; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/remove-infographic-logo-white.js:", qnaErr); }
;try {
// v3.10.97 — Turns a chosen library logo into the cleaned, trimmed PNG (process-infographic-logo.js)
// and uploads it, so the preview, the export and the archive all use the same picture.
// One upload per logo per page (cached). Falls back to the original URL when processing fails.
async function prepareInfographicSecondLogo(src) {
  if (!src) return '';
  window.QNA = window.QNA || {};
  window.QNA.infographicLogoCache ||= {};
  const cache = window.QNA.infographicLogoCache;
  if (!cache[src]) {
    cache[src] = (async () => {
      // v3.11.50: white removed without a halo, real colours kept (remove-infographic-logo-white.js); old cut as fallback
      const clean = window.QNA.removeInfographicLogoWhite || window.QNA.processInfographicLogo;
      const blob = await clean(src);
      if (!blob) return src;
      const body = new FormData();
      body.append('photo', new File([blob], 'logo.png', { type: 'image/png' }));
      const res = await fetch('/api/upload', { method: 'POST', body });
      if (!res.ok) throw new Error('upload ' + res.status);
      const data = await res.json();
      return data.url || src;
    })().catch((error) => {
      console.warn('[QNA] second logo: using the original file', error);
      delete cache[src];
      return src;
    });
  }
  return cache[src];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.prepareInfographicSecondLogo = prepareInfographicSecondLogo;
}
if (typeof module !== 'undefined' && module.exports) module.exports = prepareInfographicSecondLogo;

;if (typeof prepareInfographicSecondLogo === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'prepareInfographicSecondLogo')) window.prepareInfographicSecondLogo = prepareInfographicSecondLogo; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/prepare-infographic-second-logo.js:", qnaErr); }
;try {
// v3.11.66 — Hasan (2026-10-20): the header logos must fit the infographic width with its protection margins (1000 of
// 1080 px, 40 px each side) at their real size. Waits for the preview's logo fit (fit-builder-logos.js, started by the
// last push of the values) and answers its scale: 1 = fits, < 1 = too wide (the template would have to shrink them).
async function checkBuilderLogoWidth() {
  const fw = document.getElementById('previewFrame')?.contentWindow;
  if (!fw) { console.warn('[QNA] logo width: preview missing'); return 1; }
  try {
    const scale = await fw.__builderLogos;
    return typeof scale === 'number' && scale > 0 ? scale : 1;
  } catch (error) {
    console.warn('[QNA] logo width check failed', error);
    return 1;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkBuilderLogoWidth = checkBuilderLogoWidth;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkBuilderLogoWidth;

;if (typeof checkBuilderLogoWidth === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'checkBuilderLogoWidth')) window.checkBuilderLogoWidth = checkBuilderLogoWidth; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/check-builder-logo-width.js:", qnaErr); }
;try {
// v3.11.66 — The warning shown when a logo was NOT added because the header would be wider than the infographic
// (with its protection margins). Inside the logos box, red frame, stays 12 s (or until the next warning).
function showBuilderLogoWidthWarning() {
  const box = document.getElementById('infographicBuilderLogoBox') || document.getElementById('infographicBuilderExtraLogos');
  if (!box) { console.warn('[QNA] logo width warning: logos box missing'); window.alert('لا يتسع رأس الإنفوجرافيك لهذا الشعار — لم يُضف.'); return null; }
  let note = document.getElementById('qnaLogoWidthWarning');
  if (!note) {
    note = document.createElement('div');
    note.id = 'qnaLogoWidthWarning';
    note.setAttribute('role', 'alert');
    note.dir = 'rtl';
    note.style.cssText = 'margin:8px 0 0;padding:10px 12px;border:1px solid #c62828;border-radius:8px;background:#fdecea;color:#b71c1c;font-weight:700;font-size:13px;line-height:1.6;';
  }
  note.textContent = '⚠️ لم يُضف الشعار: مجموع عرض الشعارات يتجاوز عرض الإنفوجرافيك مع هوامش الحماية. احذف شعاراً أو اختر شعاراً أضيق.';
  box.append(note);
  clearTimeout(showBuilderLogoWidthWarning.timer);
  showBuilderLogoWidthWarning.timer = setTimeout(() => note.remove(), 12000);
  return note;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showBuilderLogoWidthWarning = showBuilderLogoWidthWarning;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showBuilderLogoWidthWarning;

;if (typeof showBuilderLogoWidthWarning === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'showBuilderLogoWidthWarning')) window.showBuilderLogoWidthWarning = showBuilderLogoWidthWarning; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/show-builder-logo-width-warning.js:", qnaErr); }
;try {
// v3.11.66 — The second logo («🏛️ الشعارات / الوزارات / أخرى») follows the same rule as the extra logos: if the
// newly chosen one makes the header wider than the infographic (with its protection margins), it is not accepted —
// the previous second logo comes back, the panel shows it again, and the warning appears.
// prev = { ministryLogo, ministryLogoSource } before the change.
async function revertBuilderSecondLogoIfTooWide(prev) {
  const scale = await window.QNA.checkBuilderLogoWidth();
  if (scale >= 1) return false;
  const v = (window.infographicValues ||= {});
  v.ministryLogo = (prev && prev.ministryLogo) || '';
  v.ministryLogoSource = (prev && prev.ministryLogoSource) || '';
  const id = window.state && window.state.template;
  if (id && window.infographicValuesByTemplate && window.infographicValuesByTemplate[id]) {
    window.infographicValuesByTemplate[id].ministryLogo = v.ministryLogo;
    window.infographicValuesByTemplate[id].ministryLogoSource = v.ministryLogoSource;
  }
  window.QNA.pushInfographicBuilderValuesToFrame?.();
  await window.QNA.renderInfographicBuilderPanels?.(); // the picker shows the previous logo again
  window.QNA.showBuilderLogoWidthWarning?.();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.revertBuilderSecondLogoIfTooWide = revertBuilderSecondLogoIfTooWide;
}
if (typeof module !== 'undefined' && module.exports) module.exports = revertBuilderSecondLogoIfTooWide;

;if (typeof revertBuilderSecondLogoIfTooWide === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'revertBuilderSecondLogoIfTooWide')) window.revertBuilderSecondLogoIfTooWide = revertBuilderSecondLogoIfTooWide; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/revert-builder-second-logo-if-too-wide.js:", qnaErr); }
;try {
// v3.10.97 — «🏛️ الشعارات / الوزارات / أخرى» for the builder: an optional second logo beside the
// QNA logo (QNA is always there). Same library as the Post panel (/api/gov-logos); Post code untouched.
async function renderInfographicBuilderLogoPicker(afterEl) {
  if (!afterEl || !afterEl.parentElement) { console.warn('[QNA] builder logo picker: anchor missing'); return null; }
  const old = document.getElementById('infographicBuilderLogoBox');
  if (old) old.remove();
  const box = document.createElement('section');
  box.id = 'infographicBuilderLogoBox';
  box.className = 'infographic-builder-logo-box';
  const title = document.createElement('div');
  title.className = 'infographic-builder-logo-box__title';
  title.textContent = '🏛️ الشعارات / الوزارات / أخرى';
  const hint = document.createElement('div');
  hint.className = 'infographic-builder-logo-box__hint';
  hint.textContent = 'شعار ثانٍ بجانب شعار «قنا» (اختياري)';
  const cat = document.createElement('select');
  cat.id = 'infographicBuilderLogoCategory';
  const logo = document.createElement('select');
  logo.id = 'infographicBuilderLogoSelect';
  logo.disabled = true;
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'infographic-builder-logo-box__clear';
  clear.textContent = 'بدون شعار ثانٍ';
  box.append(title, hint, cat, logo, clear);
  afterEl.insertAdjacentElement('afterend', box);

  let data = {};
  try {
    const res = await fetch('/api/gov-logos');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()).categories || {};
  } catch (error) {
    console.warn('[QNA] builder logo picker: could not load logos', error);
    hint.textContent = 'تعذر تحميل قائمة الشعارات';
  }
  // The picker remembers the library file; the canvas gets the cleaned copy (no white, trimmed).
  const current = (window.infographicValues && (window.infographicValues.ministryLogoSource || window.infographicValues.ministryLogo)) || '';
  cat.innerHTML = '<option value="">اختر التصنيف...</option>';
  let currentCat = '';
  for (const name of Object.keys(data)) {
    if (name === 'صور رسمية') continue;
    cat.append(new Option(name, name));
    if (current && (data[name] || []).some((l) => l.url === current)) currentCat = name;
  }
  const fill = (name, keep) => {
    logo.innerHTML = '<option value="">اختر الشعار...</option>';
    for (const l of data[name] || []) logo.append(new Option(l.name, l.url));
    logo.disabled = !name;
    if (keep) logo.value = keep;
  };
  if (currentCat) { cat.value = currentCat; fill(currentCat, current); }
  const apply = async (url) => {
    window.infographicValues ||= {};
    hint.textContent = url ? 'جاري تجهيز الشعار (إزالة الخلفية البيضاء)…' : 'شعار ثانٍ بجانب شعار «قنا» (اختياري)';
    logo.disabled = true;
    const clean = url ? await window.QNA.prepareInfographicSecondLogo(url) : '';
    logo.disabled = !cat.value;
    if (logo.value !== (url || '')) return; // another logo was chosen meanwhile
    const prev = { ministryLogo: window.infographicValues.ministryLogo, ministryLogoSource: window.infographicValues.ministryLogoSource }; // v3.11.66
    window.infographicValues.ministryLogo = clean;
    window.infographicValues.ministryLogoSource = url || '';
    const id = window.state && window.state.template;
    if (id) {
      window.infographicValuesByTemplate ||= {};
      window.infographicValuesByTemplate[id] ||= {};
      window.infographicValuesByTemplate[id].ministryLogo = clean;
      window.infographicValuesByTemplate[id].ministryLogoSource = url || '';
    }
    hint.textContent = url && clean === url ? 'تعذر تنظيف الشعار — استُخدم كما هو' : 'شعار ثانٍ بجانب شعار «قنا» (اختياري)';
    window.QNA.pushInfographicBuilderValuesToFrame();
    if (clean) window.QNA.revertBuilderSecondLogoIfTooWide?.(prev); // v3.11.66: not wider than the infographic
  };
  cat.addEventListener('change', () => fill(cat.value, ''));
  logo.addEventListener('change', () => apply(logo.value));
  clear.addEventListener('click', () => { cat.value = ''; fill('', ''); apply(''); });
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderLogoPicker = renderInfographicBuilderLogoPicker;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderLogoPicker;

;if (typeof renderInfographicBuilderLogoPicker === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicBuilderLogoPicker')) window.renderInfographicBuilderLogoPicker = renderInfographicBuilderLogoPicker; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/render-infographic-builder-logo-picker.js:", qnaErr); }
;try {
// v3.10.97 — While the builder is on the canvas, «📋 القوالب الجاهزة» shows «— اختر قالباً جاهزاً —»
// instead of the first template (which also could not be chosen: picking the option already shown
// fires no change). Value -1 matches no template button, so the placeholder itself does nothing.
function markReadyMadeSelectForBuilder() {
  const select = document.getElementById('infographicReadyMadeSelect');
  if (!select) return;
  let placeholder = select.querySelector('option[value="-1"]');
  if (!placeholder) {
    placeholder = document.createElement('option');
    placeholder.value = '-1';
    placeholder.textContent = '— اختر قالباً جاهزاً —';
    select.insertBefore(placeholder, select.firstChild);
  }
  select.value = '-1';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markReadyMadeSelectForBuilder = markReadyMadeSelectForBuilder;
}
if (typeof module !== 'undefined' && module.exports) module.exports = markReadyMadeSelectForBuilder;

;if (typeof markReadyMadeSelectForBuilder === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'markReadyMadeSelectForBuilder')) window.markReadyMadeSelectForBuilder = markReadyMadeSelectForBuilder; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/mark-ready-made-select-for-builder.js:", qnaErr); }
;try {
// v3.11.49 — Saves the extra header logos (3, 4, …) as values.extraLogos = JSON [{ src, source }] — like the second
// logo (ministryLogo / ministryLogoSource) — for the current template, then redraws the preview. [] = none.
function writeInfographicBuilderExtraLogos(list) {
  const clean = (Array.isArray(list) ? list : []).filter((l) => l && l.src).map((l) => ({ src: String(l.src), source: String(l.source || '') }));
  const json = clean.length ? JSON.stringify(clean) : '';
  window.infographicValues ||= {};
  window.infographicValues.extraLogos = json;
  const id = window.state && window.state.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id].extraLogos = json;
  }
  window.QNA?.pushInfographicBuilderValuesToFrame?.();
  return clean;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.writeInfographicBuilderExtraLogos = writeInfographicBuilderExtraLogos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = writeInfographicBuilderExtraLogos;

;if (typeof writeInfographicBuilderExtraLogos === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'writeInfographicBuilderExtraLogos')) window.writeInfographicBuilderExtraLogos = writeInfographicBuilderExtraLogos; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/write-infographic-builder-extra-logos.js:", qnaErr); }
;try {
// v3.11.66 — Hasan (2026-10-20): do not accept more header logos than fit the infographic width (with the protection
// margins) — show a warning instead. Wiring only: wraps window.QNA.writeInfographicBuilderExtraLogos (original
// unchanged). A change that adds / widens logos and no longer fits is undone (previous list written back, rows redrawn)
// and the warning shows. Removing logos is always allowed; opening a saved infographic never passes through here.
function installBuilderLogoWidthGuard() {
  window.QNA = window.QNA || {};
  const original = window.QNA.writeInfographicBuilderExtraLogos;
  if (typeof original !== 'function') { console.warn('[QNA] logo width guard: writer missing'); return; }
  if (original.qnaWidthGuard) return;
  const count = (json) => { try { return (JSON.parse(json || '[]') || []).length; } catch (_) { return 0; } };
  const wrapped = function writeInfographicBuilderExtraLogosWithinWidth() {
    const before = (window.infographicValues && window.infographicValues.extraLogos) || '';
    const result = original.apply(this, arguments);
    const after = (window.infographicValues && window.infographicValues.extraLogos) || '';
    if (after === before || count(after) === 0 || count(after) < count(before)) return result;
    window.QNA.checkBuilderLogoWidth().then((scale) => {
      if (scale >= 1) return;
      original.call(this, count(before) ? JSON.parse(before) : []);
      window.QNA.showBuilderLogoWidthWarning?.();
      const logoBox = document.getElementById('infographicBuilderLogoBox');
      if (logoBox && typeof window.QNA.renderInfographicBuilderExtraLogos === 'function') {
        Promise.resolve(window.QNA.renderInfographicBuilderExtraLogos(logoBox))
          .then(() => { window.QNA.arrangeBuilderLogoControls?.(); window.QNA.showBuilderLogoWidthWarning?.(); })
          .catch((error) => console.warn('[QNA] logo rows redraw failed', error));
      }
    }).catch((error) => console.warn('[QNA] logo width guard failed', error));
    return result;
  };
  wrapped.qnaWidthGuard = true;
  window.QNA.writeInfographicBuilderExtraLogos = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderLogoWidthGuard = installBuilderLogoWidthGuard;
  installBuilderLogoWidthGuard();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderLogoWidthGuard;

;if (typeof installBuilderLogoWidthGuard === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderLogoWidthGuard')) window.installBuilderLogoWidthGuard = installBuilderLogoWidthGuard; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-builder-logo-width-guard.js:", qnaErr); }
;try {
// v3.11.49 — Hasan (2026-10-19): more logos in the header beside QNA (2, 3 or more), one centred group.
// Under «🏛️ الشعارات / الوزارات / أخرى» (the second logo, unchanged): «➕ إضافة شعار آخر» adds a row (category + logo +
// ✕). Same library (/api/gov-logos) and same cleaning / upload (prepareInfographicSecondLogo) as the second logo.
// Saved as values.extraLogos (write-infographic-builder-extra-logos.js); rows are rebuilt from it on reopen.
async function renderInfographicBuilderExtraLogos(afterEl) {
  if (!afterEl || !afterEl.parentElement) { console.warn('[QNA] extra logos: anchor missing'); return null; }
  document.getElementById('infographicBuilderExtraLogos')?.remove();
  const box = document.createElement('section');
  box.id = 'infographicBuilderExtraLogos';
  box.className = 'infographic-builder-logo-box infographic-builder-extra-logos';
  const list = document.createElement('div');
  list.className = 'infographic-builder-extra-logos__list';
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'infographic-builder-extra-logos__add';
  add.textContent = '➕ إضافة شعار آخر';
  const hint = document.createElement('div');
  hint.className = 'infographic-builder-logo-box__hint';
  hint.textContent = 'كل الشعارات مع شعار «قنا» مجموعة واحدة في الوسط';
  box.append(list, add, hint);
  afterEl.insertAdjacentElement('afterend', box);

  let data = {};
  try {
    const res = await fetch('/api/gov-logos');
    if (!res.ok) throw new Error(String(res.status));
    data = (await res.json()).categories || {};
  } catch (error) {
    console.warn('[QNA] extra logos: could not load logos', error);
    hint.textContent = 'تعذر تحميل قائمة الشعارات';
  }
  let saved = [];
  try { saved = JSON.parse((window.infographicValues && window.infographicValues.extraLogos) || '[]') || []; } catch (_) { saved = []; }
  const rows = [];
  const save = () => window.QNA.writeInfographicBuilderExtraLogos(rows.map((r) => r.value).filter((v) => v && v.src));
  const addRow = (value) => {
    const row = { value: value || null };
    const el = document.createElement('div');
    el.className = 'infographic-builder-extra-logos__row';
    const cat = document.createElement('select');
    const logo = document.createElement('select');
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'infographic-builder-extra-logos__del'; del.textContent = '✕'; del.title = 'حذف هذا الشعار';
    cat.innerHTML = '<option value="">اختر التصنيف...</option>';
    let currentCat = '';
    for (const name of Object.keys(data)) {
      if (name === 'صور رسمية') continue;
      cat.append(new Option(name, name));
      if (value && value.source && (data[name] || []).some((l) => l.url === value.source)) currentCat = name;
    }
    const fill = (name, keep) => {
      logo.innerHTML = '<option value="">اختر الشعار...</option>';
      for (const l of data[name] || []) logo.append(new Option(l.name, l.url));
      logo.disabled = !name;
      if (keep) logo.value = keep;
    };
    fill(currentCat, value && value.source);
    cat.value = currentCat;
    cat.addEventListener('change', () => fill(cat.value, ''));
    logo.addEventListener('change', async () => {
      const url = logo.value;
      if (!url) { row.value = null; save(); return; }
      logo.disabled = true;
      hint.textContent = 'جاري تجهيز الشعار (إزالة الخلفية البيضاء)…';
      const src = await window.QNA.prepareInfographicSecondLogo(url);
      logo.disabled = false;
      hint.textContent = 'كل الشعارات مع شعار «قنا» مجموعة واحدة في الوسط';
      if (logo.value !== url) return; // another logo was chosen meanwhile
      row.value = { src, source: url };
      save();
    });
    del.addEventListener('click', () => { rows.splice(rows.indexOf(row), 1); el.remove(); save(); });
    el.append(cat, logo, del);
    window.QNA?.restoreBuilderUploadedLogoChoice?.(logo, value); // v3.11.74: uploads come from «رفع شعار جديد»
    list.append(el);
    rows.push(row);
    return row;
  };
  for (const v of saved) if (v && v.src) addRow(v);
  add.addEventListener('click', () => addRow(null));
  window.QNA?.installBuilderAppendLogoUpload?.(box, add, addRow, save); // v3.11.74: one upload button, below «إضافة شعار آخر»
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderExtraLogos = renderInfographicBuilderExtraLogos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderExtraLogos;

;if (typeof renderInfographicBuilderExtraLogos === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicBuilderExtraLogos')) window.renderInfographicBuilderExtraLogos = renderInfographicBuilderExtraLogos; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/render-infographic-builder-extra-logos.js:", qnaErr); }
;try {
// v3.11.76 — Hasan (2026-10-20): «🏛️ الشعارات / الوزارات / أخرى» as a dropdown, like «خطوط الإرشاد والشبكة»
// (compact-general-infographic-guide-controls.js): the title becomes the <summary>, everything else (second-logo
// picker, «إضافة شعار آخر» rows, «رفع شعار جديد») goes inside. Closed by default; once opened it stays open for the
// session (QNA.infographicLogoMenuOpen), also when the panels are redrawn.
// Safe to call again: a redraw of the extra-logo rows (width guard) puts #infographicBuilderExtraLogos back on the
// box itself — it is moved inside again. The width warning (#qnaLogoWidthWarning) stays outside, so it shows even
// while closed. Nothing is removed: ids, values and handlers are unchanged.
function compactBuilderLogoBox(box) {
  if (!box) { console.warn('[QNA] logos dropdown: box missing'); return null; }
  const QNA = window.QNA = window.QNA || {};
  let details = box.querySelector(':scope > details.qna-builder-logos-dropdown');
  let content = details && details.querySelector(':scope > .qna-builder-logos-content');
  if (!details) {
    details = document.createElement('details');
    details.className = 'qna-builder-logos-dropdown';
    details.open = !!QNA.infographicLogoMenuOpen;
    const summary = document.createElement('summary');
    const title = box.querySelector(':scope > .infographic-builder-logo-box__title');
    summary.textContent = title ? title.textContent : '🏛️ الشعارات / الوزارات / أخرى';
    if (title) title.remove();
    content = document.createElement('div');
    content.className = 'qna-builder-logos-content';
    details.append(summary, content);
    details.addEventListener('toggle', () => { QNA.infographicLogoMenuOpen = details.open; });
    box.prepend(details);
  }
  for (const child of [...box.children]) {
    if (child !== details && child.id !== 'qnaLogoWidthWarning') content.append(child);
  }
  return details;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.compactBuilderLogoBox = compactBuilderLogoBox;
}
if (typeof module !== 'undefined' && module.exports) module.exports = compactBuilderLogoBox;

;if (typeof compactBuilderLogoBox === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'compactBuilderLogoBox')) window.compactBuilderLogoBox = compactBuilderLogoBox; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/compact-builder-logo-box.js:", qnaErr); }
;try {
// Keep both logo controls in one existing panel, immediately below preview alignment controls.
function arrangeBuilderLogoControls() {
  const logos=document.getElementById('infographicBuilderLogoBox');
  const extras=document.getElementById('infographicBuilderExtraLogos');
  const guides=document.getElementById('qnaInfographicGuideControls');
  if(!logos||!extras||!guides){console.warn('[QNA] combined logo controls missing');return;}
  if(extras.parentElement!==logos)logos.append(extras);
  if(logos.parentElement!==guides.parentElement || guides.nextElementSibling!==logos)guides.after(logos);
  window.QNA?.compactBuilderLogoBox?.(logos); // v3.11.76: the logo box is a dropdown like the guides box
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.arrangeBuilderLogoControls=arrangeBuilderLogoControls;}

;if (typeof arrangeBuilderLogoControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'arrangeBuilderLogoControls')) window.arrangeBuilderLogoControls = arrangeBuilderLogoControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/arrange-builder-logo-controls.js:", qnaErr); }
;try {
// v3.10.97 — Panels for the builder template: text boxes of the three chosen parts on the left
// (one heading per part), their pictures + the second-logo picker on the right. Uses the existing
// infographic panel renderers with a meta built from the chosen parts.
async function renderInfographicBuilderPanels() {
  const QNA = window.QNA || {};
  if (!window.state || window.state.template !== 'infographic-builder') return;
  const parts = await QNA.ensureInfographicBuilderValues();
  if (!window.state || window.state.template !== 'infographic-builder') return;
  await QNA.syncInfographicBuilderStateFromValues();
  const id = 'infographic-builder';
  // The export check (export-check/) reads the fields of the parts on the canvas from here.
  window.QNA.infographicMetaCache ||= {};
  window.QNA.infographicMetaCache[id] = QNA.buildInfographicBuilderMeta(parts);
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] = { ...window.infographicValues };

  const left = document.getElementById('weeklyBriefingInputsSection');
  if (left) {
    left.replaceChildren();
    const areaNames = { head: 'الجزء العلوي', body: 'الجزء الأوسط', base: 'الجزء السفلي', free: 'مساحة حرة' };
    for (const part of parts) {
      if (!part) continue;
      const section = document.createElement('section');
      section.className = 'infographic-builder-fields';
      section.dataset.area = part.area;
      const h = document.createElement('div');
      h.className = 'infographic-builder-fields__title';
      h.textContent = `${areaNames[part.area]} — ${part.nameAr}`;
      const body = document.createElement('div');
      section.append(h, body);
      left.append(section);
      const meta = QNA.buildInfographicBuilderMeta([part], { kind: 'texts' });
      if (Object.keys(meta.fields).length) window.renderInfographicTextFields(body, meta);
      else {
        const note = document.createElement('div');
        note.className = 'infographic-builder-fields__note';
        note.textContent = part.needsBackgroundImage
          ? 'هذا الجزء يعرض صورة الخلفية كاملة — اختر خلفية بصورة أو ولّدها من «🪄 توليد صورة الخلفية».'
          : 'لا نصوص في هذا الجزء.';
        body.append(note);
      }
    }
    if (!parts.some(Boolean)) { // v3.11.06: «عام» opens blank — say where to start
      const hint = document.createElement('div');
      hint.className = 'infographic-builder-fields__note infographic-builder-fields__start';
      hint.textContent = 'إنفوجرافيك فارغ — اختر «الجزء العلوي» ثم «الأوسط» ثم «السفلي» من «بناء الإنفوجرافيك» على اليمين؛ تظهر النصوص هنا بعد اختيار كل جزء.';
      left.append(hint);
    }
    const title = document.getElementById('info_field_head_title');
    if (title) title.addEventListener('input', () => { window.infographicValues.headline = title.value; });
  }

  const right = document.getElementById('generalInfographicsSection');
  if (right) {
    window.renderInfographicImageInputs(right, QNA.buildInfographicBuilderMeta(parts, { kind: 'images' }));
    QNA.renderBuilderPhotoControls?.(parts);
    const card = document.getElementById('infographicBuilderCard');
    if (card && typeof QNA.renderInfographicBuilderCard === 'function') QNA.renderInfographicBuilderCard(card.parentElement);
    QNA.markReadyMadeSelectForBuilder?.();
    const anchor = document.getElementById('infographicBuilderCard');
    if (anchor) {
      const logoBox = await QNA.renderInfographicBuilderLogoPicker(anchor);
      if (logoBox) await QNA.renderInfographicBuilderExtraLogos?.(logoBox); // v3.11.49: logos 3, 4, …
      QNA.arrangeBuilderLogoControls?.();
    }
    window.QNA?.applyInfographicImageControls?.(QNA.buildInfographicBuilderMeta(parts, { kind: 'images' }));
  }
  QNA.pushInfographicBuilderValuesToFrame();
  QNA.positionReadyMadeAboveDate?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderPanels = renderInfographicBuilderPanels;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderPanels;

;if (typeof renderInfographicBuilderPanels === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicBuilderPanels')) window.renderInfographicBuilderPanels = renderInfographicBuilderPanels; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/render-infographic-builder-panels.js:", qnaErr); }
;try {
// v3.11.45 — Hasan (2026-10-19): in the «عام» builder every portrait starts as the CIRCLE style; the cut-out figure
// («تفريغ الأرضية») is the second option. Writes <photo key>Style for each portrait of the chosen parts when it is
// still missing: 'circle' when no photo is set yet, 'cutout' when a photo is already there without a style (an
// infographic saved before v3.11.45 — it must reopen exactly as it was saved). Returns the portrait image specs.
function ensureBuilderPortraitStyleValues(parts) {
  window.infographicValues ||= {};
  const v = window.infographicValues;
  const portraits = [];
  for (const part of parts || []) {
    for (const im of (part && part.images) || []) {
      if (im.kind !== 'portrait') continue;
      portraits.push(im);
      if (v[im.key + 'Style'] === 'circle' || v[im.key + 'Style'] === 'cutout') continue;
      const hasPhoto = typeof v[im.key] === 'string' && v[im.key].trim();
      v[im.key + 'Style'] = hasPhoto ? 'cutout' : 'circle';
    }
  }
  return portraits;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderPortraitStyleValues = ensureBuilderPortraitStyleValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderPortraitStyleValues;

;if (typeof ensureBuilderPortraitStyleValues === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureBuilderPortraitStyleValues')) window.ensureBuilderPortraitStyleValues = ensureBuilderPortraitStyleValues; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/portrait-style/ensure-builder-portrait-style-values.js:", qnaErr); }
;try {
// v3.11.45 — The choices of the portrait style control (one list, used by the panel and the tests).
// Frames: the circle always has one (Hasan 2026-10-19: «no portrait image without frame»).
function getBuilderPortraitStyleOptions() {
  return {
    styles: [
      { id: 'circle', label: '⚪ دائرة' },
      { id: 'cutout', label: '👤 تفريغ الأرضية' }
    ],
    frames: [
      { id: 'dotted', label: 'منقّط' },
      { id: 'solid', label: 'خط متصل' },
      { id: 'double', label: 'خط مزدوج' },
      { id: 'thick', label: 'خط عريض' }
    ],
    colors: [
      { id: '#A7A9AC', label: 'رمادي فاتح' }, // default (Hasan 2026-10-19)
      { id: '#8A1538', label: 'عنابي' },
      { id: '#4D4D4F', label: 'رمادي' },
      { id: '#CEA289', label: 'بيج' },
      { id: '#FFFFFF', label: 'أبيض' }
    ]
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBuilderPortraitStyleOptions = getBuilderPortraitStyleOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderPortraitStyleOptions;

;if (typeof getBuilderPortraitStyleOptions === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBuilderPortraitStyleOptions')) window.getBuilderPortraitStyleOptions = getBuilderPortraitStyleOptions; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/portrait-style/get-builder-portrait-style-options.js:", qnaErr); }
;try {
// v3.11.46 — Hasan (2026-10-19): «موضع الصورة الأفقي» — moves the photo left / right inside the circle
// (value '<key>OffsetX' px, read by templates/infographic-builder/apply-builder-portrait-styles.js). Placed right
// under the vertical slider, whose label becomes «موضع الصورة العمودي». Same range and saving as the vertical one
// (change-infographic-image-offset.js): -200…200 px, kept in window.infographicValues, pushed to the preview.
// Returns the row (or null when the vertical row is missing).
function renderBuilderPortraitOffsetX(key) {
  const vertical = document.getElementById('info_image_offset_row_' + key);
  if (!vertical) { console.warn('[QNA] vertical offset row missing for', key); return null; }
  const vLabel = vertical.querySelector('label');
  if (vLabel) vLabel.textContent = 'موضع الصورة العمودي';
  document.getElementById('info_image_offset_x_row_' + key)?.remove();
  const row = document.createElement('div');
  row.id = 'info_image_offset_x_row_' + key;
  row.className = 'infographic-image-offset-row';
  row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:6px';
  const label = document.createElement('label');
  label.htmlFor = 'info_image_offset_x_' + key;
  label.textContent = 'موضع الصورة الأفقي';
  label.style.cssText = 'font-size:12px;color:#8a1538;white-space:nowrap';
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.id = 'info_image_offset_x_' + key;
  slider.min = '-200';
  slider.max = '200';
  slider.step = '1';
  slider.style.cssText = 'flex:1';
  slider.value = String(Number(window.infographicValues?.[key + 'OffsetX']) || 0);
  slider.setAttribute('aria-label', 'موضع الصورة أفقياً');
  const readout = document.createElement('span');
  readout.id = 'info_image_offset_x_value_' + key;
  readout.textContent = slider.value + 'px';
  readout.style.cssText = 'font-size:12px;min-width:42px;text-align:left;color:#555';
  slider.addEventListener('input', () => {
    const value = Math.min(200, Math.max(-200, Math.round(Number(slider.value) || 0)));
    window.infographicValues ||= {};
    window.infographicValues[key + 'OffsetX'] = value;
    const id = window.state?.template;
    if (id) { window.infographicValuesByTemplate ||= {}; window.infographicValuesByTemplate[id] = { ...window.infographicValues }; }
    readout.textContent = value + 'px';
    const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
    if (api?.setAll) api.setAll(window.infographicValues);
  });
  row.append(label, slider, readout);
  vertical.after(row);
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderPortraitOffsetX = renderBuilderPortraitOffsetX;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderPortraitOffsetX;

;if (typeof renderBuilderPortraitOffsetX === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderPortraitOffsetX')) window.renderBuilderPortraitOffsetX = renderBuilderPortraitOffsetX; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/portrait-style/render-builder-portrait-offset-x.js:", qnaErr); }
;try {
// v3.11.45 — Under every portrait input of the «عام» builder (right panel): «نمط الصورة» — ⚪ دائرة (default) /
// 👤 تفريغ الأرضية; for the circle: the frame (منقّط / خط متصل / خط مزدوج / خط عريض) and its colour. The «✂️ إزالة
// الخلفية» button of that photo shows only in the cut-out style. Each choice writes <key>Style / <key>Frame /
// <key>FrameColor into window.infographicValues and redraws the preview. `portraits` = the parts' portrait specs.
// v3.11.46: also «موضع الصورة الأفقي» (render-builder-portrait-offset-x.js), circle style only.
function renderBuilderPortraitStyleControls(portraits) {
  const QNA = window.QNA || {};
  const opts = QNA.getBuilderPortraitStyleOptions();
  const v = (window.infographicValues ||= {});
  for (const im of portraits || []) {
    const status = document.getElementById('info_image_status_' + im.key);
    if (!status) { console.warn('[QNA] portrait input missing for', im.key); continue; }
    document.getElementById('info_portrait_style_' + im.key)?.remove();
    const box = document.createElement('div');
    box.id = 'info_portrait_style_' + im.key;
    box.className = 'qna-portrait-style';
    const row = (title, items, valueKey, fallback, isColor) => {
      const r = document.createElement('div');
      r.className = 'qna-portrait-style__row';
      const t = document.createElement('span');
      t.className = 'qna-portrait-style__title';
      t.textContent = title;
      r.append(t);
      for (const it of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'qna-portrait-style__btn' + (isColor ? ' is-color' : '');
        b.dataset.value = it.id;
        b.title = it.label;
        b.setAttribute('aria-label', `${title} ${it.label}`);
        if (isColor) b.style.setProperty('--swatch', it.id); else b.textContent = it.label;
        b.classList.toggle('is-active', (v[im.key + valueKey] || fallback) === it.id);
        b.addEventListener('click', () => {
          v[im.key + valueKey] = it.id;
          r.querySelectorAll('.qna-portrait-style__btn').forEach((x) => x.classList.toggle('is-active', x === b));
          sync();
          QNA.pushInfographicBuilderValuesToFrame?.();
        });
        r.append(b);
      }
      return r;
    };
    const styleRow = row('نمط الصورة', opts.styles, 'Style', 'circle', false);
    const frameRow = row('الإطار', opts.frames, 'Frame', 'dotted', false);
    const colorRow = row('لون الإطار', opts.colors, 'FrameColor', '#A7A9AC', true);
    box.append(styleRow, frameRow, colorRow);
    const xRow = typeof QNA.renderBuilderPortraitOffsetX === 'function' ? QNA.renderBuilderPortraitOffsetX(im.key) : null; // v3.11.46
    const sync = () => {
      const circle = (v[im.key + 'Style'] || 'circle') === 'circle';
      frameRow.hidden = !circle;
      colorRow.hidden = !circle;
      if (xRow) xRow.style.display = circle ? 'flex' : 'none'; // the cut-out figure does not move sideways
      // the ✂️ button can be (re)added at any time — hide it by a stylesheet rule, not on the element
      let css = document.getElementById('qnaPortraitStyleCutoutCss');
      if (!css) { css = document.createElement('style'); css.id = 'qnaPortraitStyleCutoutCss'; document.head.append(css); }
      const rule = `#info_cutout_btn_${CSS.escape(im.key)}{display:none!important}`;
      const rules = new Set(css.textContent.split('\n').filter(Boolean));
      if (circle) rules.add(rule); else rules.delete(rule);
      css.textContent = [...rules].join('\n');
    };
    status.after(box);
    sync();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderPortraitStyleControls = renderBuilderPortraitStyleControls;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderPortraitStyleControls;

;if (typeof renderBuilderPortraitStyleControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderPortraitStyleControls')) window.renderBuilderPortraitStyleControls = renderBuilderPortraitStyleControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/portrait-style/render-builder-portrait-style-controls.js:", qnaErr); }
;try {
// v3.11.45 — Wiring only: wraps QNA.renderInfographicBuilderPanels so the portrait style values exist before the
// panels / preview are drawn (ensure-builder-portrait-style-values.js) and the «نمط الصورة» controls are added under
// the portrait inputs afterwards (render-builder-portrait-style-controls.js). Posts and other infographics: untouched.
function installBuilderPortraitStyleControls() {
  const QNA = (window.QNA = window.QNA || {});
  const original = QNA.renderInfographicBuilderPanels;
  if (typeof original !== 'function' || original.qnaPortraitStyleWrapped) return false;
  const wrapped = async function () {
    let portraits = [];
    if (window.state && window.state.template === 'infographic-builder' && typeof QNA.ensureInfographicBuilderValues === 'function') {
      try { portraits = QNA.ensureBuilderPortraitStyleValues(await QNA.ensureInfographicBuilderValues()); } catch (e) { console.warn('[QNA] portrait style defaults', e); }
    }
    const result = await original.apply(this, arguments);
    if (portraits.length && window.state && window.state.template === 'infographic-builder') {
      try { QNA.renderBuilderPortraitStyleControls(portraits); } catch (e) { console.warn('[QNA] portrait style controls', e); }
    }
    return result;
  };
  wrapped.qnaPortraitStyleWrapped = true;
  QNA.renderInfographicBuilderPanels = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderPortraitStyleControls = installBuilderPortraitStyleControls;
  installBuilderPortraitStyleControls();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderPortraitStyleControls;

;if (typeof installBuilderPortraitStyleControls === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderPortraitStyleControls')) window.installBuilderPortraitStyleControls = installBuilderPortraitStyleControls; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/portrait-style/install-builder-portrait-style-controls.js:", qnaErr); }
;try {
// v3.11.18 — Wiring only: wraps window.resetInfographicFields (original unchanged).
// Hasan (2026-10-18): after «تفريغ الحقول / منشور جديد» the canvas of the builder was blank (the
// reset empties builderHead / builderBody / builderBase too) but the left panel still listed the old
// parts' texts and the right panel «صورة المسؤول 1 / 2» — "no part is selected yet". Now the builder
// group is kept and the panels + card are redrawn from the (blank) values: both panels stay empty
// until a part is chosen, then show only that part's options.
function installInfographicBuilderResetRefresh() {
  const original = window.resetInfographicFields;
  if (typeof original !== 'function') { console.warn('[QNA] builder reset refresh: reset missing'); return; }
  if (original.qnaBuilderRefresh) return;
  const wrapped = function resetInfographicFieldsWithBuilderRefresh() {
    const isBuilder = window.state && window.state.template === 'infographic-builder';
    const group = isBuilder ? (window.infographicValues || {}).builderGroup : '';
    const result = original.apply(this, arguments);
    if (isBuilder) {
      if (group) window.infographicValues.builderGroup = group;
      // v3.11.62 bug fix (Hasan, beta screenshot): the reset left every builder text as '' — a part chosen
      // afterwards kept those empty values instead of its sample texts, and an empty text hides its box, so the
      // whole part (e.g. middle body-p19) stayed invisible. Forget them: the next chosen part starts fresh.
      const v = window.infographicValues;
      for (const key of Object.keys(window.QNA?.infographicBuilderSamples || {})) {
        if (v[key] === '') delete v[key];
      }
      Promise.resolve(window.QNA?.renderInfographicBuilderPanels?.())
        .catch((error) => console.warn('[QNA] builder reset refresh failed', error));
    }
    return result;
  };
  wrapped.qnaBuilderRefresh = true;
  window.resetInfographicFields = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderResetRefresh = installInfographicBuilderResetRefresh;
  installInfographicBuilderResetRefresh();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderResetRefresh;

;if (typeof installInfographicBuilderResetRefresh === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderResetRefresh')) window.installInfographicBuilderResetRefresh = installInfographicBuilderResetRefresh; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-reset-refresh.js:", qnaErr); }
;try {
// v3.11.20 — Styles of the canvas selection frame, injected once into the builder preview page.
// The frame sits on the page's <body>, OUTSIDE #canvas, so no export (DOM snapshot or server render)
// can ever contain it.
function ensureBuilderCanvasEditStyle(doc) {
  if (!doc || doc.getElementById('qnaCanvasEditStyle')) return;
  const st = doc.createElement('style');
  st.id = 'qnaCanvasEditStyle';
  st.textContent = `
  .canvas { cursor: default; }
  .qna-cs { position: absolute; z-index: 2147483000; pointer-events: none; outline: 2px solid #8A1538; outline-offset: 2px; box-shadow: 0 0 0 1px rgba(255,255,255,.9); }
  .qna-cs.is-hover { outline: 1px dashed rgba(138,21,56,.7); box-shadow: none; }
  .qna-cs__h { position: absolute; width: 14px; height: 14px; background: #fff; border: 2px solid #8A1538; border-radius: 3px; pointer-events: auto; box-sizing: border-box; }
  .qna-cs__h[data-h="nw"] { left: -11px; top: -11px; cursor: nwse-resize; }
  .qna-cs__h[data-h="ne"] { right: -11px; top: -11px; cursor: nesw-resize; }
  .qna-cs__h[data-h="sw"] { left: -11px; bottom: -11px; cursor: nesw-resize; }
  .qna-cs__h[data-h="se"] { right: -11px; bottom: -11px; cursor: nwse-resize; }
  .qna-cs__bar { position: absolute; left: 50%; top: -48px; transform: translateX(-50%); display: flex; gap: 4px; pointer-events: auto; direction: rtl; white-space: nowrap;
    background: #8A1538; color: #fff; border-radius: 8px; padding: 4px 6px; font: 600 15px/1.2 'DINNextArabic-Medium', sans-serif; box-shadow: 0 2px 8px rgba(0,0,0,.25); }
  .qna-cs__bar.is-below { top: auto; bottom: -48px; }
  .qna-cs__bar span { padding: 4px 6px; }
  .qna-cs__bar button { all: unset; cursor: pointer; padding: 4px 8px; border-radius: 6px; background: rgba(255,255,255,.14); }
  .qna-cs__bar button:hover { background: rgba(255,255,255,.3); }`;
  doc.head.append(st);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasEditStyle = ensureBuilderCanvasEditStyle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasEditStyle;

;if (typeof ensureBuilderCanvasEditStyle === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureBuilderCanvasEditStyle')) window.ensureBuilderCanvasEditStyle = ensureBuilderCanvasEditStyle; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/ensure-builder-canvas-edit-style.js:", qnaErr); }
;try {
function consolidateLinkedPortraitTargets(targets, doc) {
  if (!doc) { console.warn('[QNA] linked portrait target document missing'); return targets; }
  const groups = Array.from(doc.querySelectorAll('#builderPortraits .builder-linked-portrait-half')).reverse();
  const members = new Set(groups.flatMap(group=>[group.dataset.linkedPortrait,group.dataset.linkedCaption]));
  const out = targets.filter(target=>!members.has(target.key));
  for (const el of groups) {
    if (!el.getClientRects().length || el.classList.contains('is-hidden')) continue;
    out.push({key:el.dataset.linkedPortrait,el,kind:'portrait',label:'الصورة الشخصية والنصوص',linkedCaptionKey:el.dataset.linkedCaption});
  }
  return out;
}
window.QNA ||= {};
window.QNA.consolidateLinkedPortraitTargets = consolidateLinkedPortraitTargets;

;if (typeof consolidateLinkedPortraitTargets === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'consolidateLinkedPortraitTargets')) window.consolidateLinkedPortraitTargets = consolidateLinkedPortraitTargets; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/consolidate-linked-portrait-targets.js:", qnaErr); }
;try {
function getLinkedPortraitCanvasKey(key) {
  const doc = window.QNA.getBuilderCanvasDoc?.();
  const group = doc && Array.from(doc.querySelectorAll('#builderPortraits .builder-linked-portrait-half')).find(el=>el.dataset.linkedCaption===key);
  return group?.dataset.linkedPortrait || key;
}
window.QNA ||= {};
window.QNA.getLinkedPortraitCanvasKey = getLinkedPortraitCanvasKey;

;if (typeof getLinkedPortraitCanvasKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getLinkedPortraitCanvasKey')) window.getLinkedPortraitCanvasKey = getLinkedPortraitCanvasKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/get-linked-portrait-canvas-key.js:", qnaErr); }
;try {
// v3.11.20 — Everything on the builder canvas that can be edited directly, top first:
// text units (a text + its linked objects / its number's texts), single texts, then free objects.
// Hidden ones are skipped. Returns [{ key, el, kind: 'unit' | 'text' | 'object', label }].
function listBuilderCanvasTargets(doc) {
  if (!doc) return [];
  const out = [];
  const shown = (el) => el.isConnected && el.getClientRects().length > 0 && !el.classList.contains('is-hidden');
  for (const el of doc.querySelectorAll('#builderTexts .builder-unit[data-key]')) {
    if (shown(el)) out.push({ key: el.dataset.key, el, kind: 'unit' });
  }
  for (const el of doc.querySelectorAll('#builderTexts > .builder-text[data-key]')) {
    if (shown(el)) out.push({ key: el.dataset.key, el, kind: 'text' });
  }
  out.push(...(window.QNA.listBuilderCanvasPortraitTargets?.(doc, shown) || [])); // v3.11.47: the portrait = its own object
  out.push(...(window.QNA.listBuilderCanvasPhotoTargets?.(doc, shown) || [])); // v3.11.48: the lower photo too
  const objects = [...doc.querySelectorAll('#builderDecor .builder-object[data-object-key]')].reverse(); // last drawn = on top
  for (const el of objects) {
    if (shown(el)) out.push({ key: el.dataset.objectKey, el, kind: 'object', label: el.__spec && el.__spec.label });
  }
  return window.QNA.consolidateLinkedPortraitTargets?.(out, doc) || out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listBuilderCanvasTargets = listBuilderCanvasTargets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listBuilderCanvasTargets;

;if (typeof listBuilderCanvasTargets === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listBuilderCanvasTargets')) window.listBuilderCanvasTargets = listBuilderCanvasTargets; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/list-builder-canvas-targets.js:", qnaErr); }
;try {
// v3.11.20 — The editable thing under a point of the preview page (client coordinates of the frame).
// The builder layers have pointer-events: none, so this tests the boxes itself: texts / units before
// free objects, and among overlapping ones the smallest box wins (a bar's text before a big frame).
function findBuilderCanvasTarget(doc, x, y) {
  const list = window.QNA.listBuilderCanvasTargets(doc);
  let best = null;
  for (const t of list) {
    const r = t.el.getBoundingClientRect();
    const pad = r.width < 16 || r.height < 16 ? 6 : 0; // thin lines stay clickable
    if (x < r.left - pad || x > r.right + pad || y < r.top - pad || y > r.bottom + pad) continue;
    const rank = (t.kind === 'object' ? 1 : 0) * 1e9 + Math.max(1, r.width) * Math.max(1, r.height);
    if (!best || rank < best.rank) best = { ...t, rank };
  }
  return best;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findBuilderCanvasTarget = findBuilderCanvasTarget;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderCanvasTarget;

;if (typeof findBuilderCanvasTarget === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findBuilderCanvasTarget')) window.findBuilderCanvasTarget = findBuilderCanvasTarget; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/find-builder-canvas-target.js:", qnaErr); }
;try {
// v3.11.20 — The current box options of one text / unit / object key, as numbers with their defaults:
// { BoxX: px, BoxY: px, BoxSize: %, Hidden: boolean }. Same values as «⚙️ خيارات».
function readBuilderBoxOptions(key) {
  const v = window.infographicValues || {};
  const num = (s, d) => { const x = v[key + s]; const n = Number(x); return x === '' || x === null || x === undefined || !Number.isFinite(n) ? d : n; };
  return { BoxX: num('BoxX', 0), BoxY: num('BoxY', 0), BoxSize: num('BoxSize', 100), Hidden: v[key + 'Hidden'] === '1' || v[key + 'Hidden'] === true };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readBuilderBoxOptions = readBuilderBoxOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readBuilderBoxOptions;

;if (typeof readBuilderBoxOptions === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'readBuilderBoxOptions')) window.readBuilderBoxOptions = readBuilderBoxOptions; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/read-builder-box-options.js:", qnaErr); }
;try {
// v3.11.20 — The builder preview page's document, or null when the preview shows another template.
function getBuilderCanvasDoc() {
  if (!window.state || window.state.template !== 'infographic-builder') return null;
  const frame = document.getElementById('previewFrame');
  let doc = null;
  try { doc = frame && frame.contentDocument; } catch (e) { return null; }
  return doc && doc.getElementById('builderTexts') ? doc : null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBuilderCanvasDoc = getBuilderCanvasDoc;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderCanvasDoc;

;if (typeof getBuilderCanvasDoc === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBuilderCanvasDoc')) window.getBuilderCanvasDoc = getBuilderCanvasDoc; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/get-builder-canvas-doc.js:", qnaErr); }
;try {
// v3.11.20 — Selects one key on the canvas (or clears the selection with '' / null) and draws the frame.
function selectBuilderCanvasKey(key) {
  const QNA = window.QNA || {};
  key = QNA.getLinkedPortraitCanvasKey?.(key) || key;
  QNA.builderCanvasSelection = key || '';
  QNA.builderCanvasSelectionKeys = key ? [key] : []; // v3.11.47: a plain select = one object
  QNA.refreshBuilderCanvasSelection?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.selectBuilderCanvasKey = selectBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = selectBuilderCanvasKey;

;if (typeof selectBuilderCanvasKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'selectBuilderCanvasKey')) window.selectBuilderCanvasKey = selectBuilderCanvasKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/select-builder-canvas-key.js:", qnaErr); }
;try {
function applyLinkedPortraitSelectionUi(box, target) {
  const button=box?.querySelector('button[data-act="duplicate"]');
  if (!button) { console.warn('[QNA] linked portrait duplicate button missing'); return; }
  button.style.display=target?.linkedCaptionKey?'inline-block':'';
}
window.QNA ||= {};
window.QNA.applyLinkedPortraitSelectionUi=applyLinkedPortraitSelectionUi;

;if (typeof applyLinkedPortraitSelectionUi === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLinkedPortraitSelectionUi')) window.applyLinkedPortraitSelectionUi = applyLinkedPortraitSelectionUi; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/apply-linked-portrait-selection-ui.js:", qnaErr); }
;try {
// v3.11.60 — Hasan (2026-10-20): objects dragged near the same row / column snap onto it.
// Pure calculation (no DOM), canvas pixels. moving = {x, y, w, h} where the dragged object(s) would be now;
// others = [{x, y, w, h}] (other objects + the canvas itself). Each axis snaps on its own: the closest pair of
// edges / centres (start, centre, end) within `threshold` wins. Returns { dx, dy, guides } — dx / dy to add,
// guides = [{ axis: 'x' | 'y', pos, from, to }] lines through every box that shares the snapped edge / centre.
function findBuilderCanvasSnap(moving, others, threshold) {
  const none = { dx: 0, dy: 0, guides: [] };
  if (!moving || !Array.isArray(others) || !(threshold > 0)) return none;
  const lines = (b, axis) => (axis === 'x' ? [b.x, b.x + b.w / 2, b.x + b.w] : [b.y, b.y + b.h / 2, b.y + b.h]);
  const best = { x: null, y: null };
  for (const axis of ['x', 'y']) {
    const own = lines(moving, axis);
    for (const other of others) {
      if (!other || !(other.w >= 0) || !(other.h >= 0)) continue;
      for (const pos of lines(other, axis)) {
        for (const at of own) {
          const d = pos - at;
          if (Math.abs(d) <= threshold && (!best[axis] || Math.abs(d) < Math.abs(best[axis].d))) best[axis] = { d, pos };
        }
      }
    }
  }
  const dx = best.x ? best.x.d : 0, dy = best.y ? best.y.d : 0;
  const moved = { x: moving.x + dx, y: moving.y + dy, w: moving.w, h: moving.h };
  const guides = [];
  for (const axis of ['x', 'y']) {
    if (!best[axis]) continue;
    const pos = best[axis].pos;
    const on = [moved, ...others.filter((o) => o && lines(o, axis).some((p) => Math.abs(p - pos) < 0.5))];
    const from = Math.min(...on.map((b) => (axis === 'x' ? b.y : b.x)));
    const to = Math.max(...on.map((b) => (axis === 'x' ? b.y + b.h : b.x + b.w)));
    guides.push({ axis, pos, from, to });
  }
  return { dx, dy, guides };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findBuilderCanvasSnap = findBuilderCanvasSnap;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderCanvasSnap;

;if (typeof findBuilderCanvasSnap === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findBuilderCanvasSnap')) window.findBuilderCanvasSnap = findBuilderCanvasSnap; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/find-builder-canvas-snap.js:", qnaErr); }
;try {
// v3.11.60 — Boxes for snapping, in canvas pixels (1080 wide), read from the page as it is now:
// moving = one box around the selected keys; others = every other visible canvas object plus the canvas
// itself (its edges and centre lines); threshold = 8 screen pixels in canvas pixels. Read once per drag.
function readBuilderCanvasSnapRects(doc, keys) {
  const QNA = window.QNA || {};
  const canvas = doc && doc.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] snap: canvas missing'); return null; }
  const c = canvas.getBoundingClientRect();
  const scale = c.width / 1080 || 1;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { x: (r.left - c.left) / scale, y: (r.top - c.top) / scale, w: r.width / scale, h: r.height / scale };
  };
  const targets = QNA.listBuilderCanvasTargets?.(doc) || [];
  const own = targets.filter((t) => keys.includes(t.key)).map((t) => box(t.el)).filter((b) => b.w > 0 && b.h > 0);
  if (!own.length) return null;
  const x = Math.min(...own.map((b) => b.x)), y = Math.min(...own.map((b) => b.y));
  const moving = { x, y, w: Math.max(...own.map((b) => b.x + b.w)) - x, h: Math.max(...own.map((b) => b.y + b.h)) - y };
  const others = targets.filter((t) => !keys.includes(t.key)).map((t) => box(t.el)).filter((b) => b.w > 0 && b.h > 0);
  others.push({ x: 0, y: 0, w: 1080, h: c.height / scale });
  return { moving, others, threshold: 8 / scale };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readBuilderCanvasSnapRects = readBuilderCanvasSnapRects;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readBuilderCanvasSnapRects;

;if (typeof readBuilderCanvasSnapRects === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'readBuilderCanvasSnapRects')) window.readBuilderCanvasSnapRects = readBuilderCanvasSnapRects; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/read-builder-canvas-snap-rects.js:", qnaErr); }
;try {
// v3.11.60 — Draws the snap guide lines (Anabi dashed) over the canvas while dragging. Lives on the preview page's
// body, outside #canvas, like the selection frame — never exported. guides = [{ axis, pos, from, to }] in canvas px.
function drawBuilderCanvasSnapGuides(doc, guides) {
  if (!doc) return;
  let layer = doc.getElementById('qnaSnapGuides');
  if (!guides || !guides.length) { if (layer) layer.replaceChildren(); return; }
  const canvas = doc.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] snap guides: canvas missing'); return; }
  const c = canvas.getBoundingClientRect();
  const scale = c.width / 1080 || 1;
  const win = doc.defaultView;
  if (!layer) {
    layer = doc.createElement('div');
    layer.id = 'qnaSnapGuides';
    layer.setAttribute('aria-hidden', 'true');
    doc.body.append(layer);
  }
  layer.style.cssText = `position:absolute;left:${c.left + win.scrollX}px;top:${c.top + win.scrollY}px;width:${c.width}px;height:${c.height}px;pointer-events:none;z-index:2147483001;`;
  layer.replaceChildren(...guides.map((g) => {
    const line = doc.createElement('div');
    line.className = 'qna-snap-guide';
    line.dataset.axis = g.axis;
    const pos = g.pos * scale, from = g.from * scale, len = Math.max(1, (g.to - g.from) * scale);
    line.style.cssText = g.axis === 'x'
      ? `position:absolute;left:${pos}px;top:${from}px;height:${len}px;border-left:1px dashed #8A1538;`
      : `position:absolute;top:${pos}px;left:${from}px;width:${len}px;border-top:1px dashed #8A1538;`;
    return line;
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.drawBuilderCanvasSnapGuides = drawBuilderCanvasSnapGuides;
}
if (typeof module !== 'undefined' && module.exports) module.exports = drawBuilderCanvasSnapGuides;

;if (typeof drawBuilderCanvasSnapGuides === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'drawBuilderCanvasSnapGuides')) window.drawBuilderCanvasSnapGuides = drawBuilderCanvasSnapGuides; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/draw-builder-canvas-snap-guides.js:", qnaErr); }
;try {
// v3.11.60 — End of a canvas drag: removes the snap guide lines and forgets the boxes read for that drag.
function clearBuilderCanvasSnapGuides(doc) {
  const QNA = window.QNA || {};
  QNA.builderCanvasSnapSession = null;
  doc?.getElementById('qnaSnapGuides')?.remove();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clearBuilderCanvasSnapGuides = clearBuilderCanvasSnapGuides;
}
if (typeof module !== 'undefined' && module.exports) module.exports = clearBuilderCanvasSnapGuides;

;if (typeof clearBuilderCanvasSnapGuides === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'clearBuilderCanvasSnapGuides')) window.clearBuilderCanvasSnapGuides = clearBuilderCanvasSnapGuides; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/clear-builder-canvas-snap-guides.js:", qnaErr); }
;try {
// v3.11.60 — Called on every mouse move of a canvas drag (one object or a Shift group): returns the move
// { dx, dy } (canvas pixels) snapped to the nearest row / column / canvas centre, and shows the guide lines.
// The object boxes are read on the first move of the drag (before anything moved); Alt held = no snapping.
// clearBuilderCanvasSnapGuides ends the drag.
function snapBuilderCanvasMove(doc, keys, dx, dy, off) {
  const QNA = window.QNA || {};
  let s = QNA.builderCanvasSnapSession;
  if (!s || s.doc !== doc || s.keys !== keys.join('|')) {
    s = QNA.builderCanvasSnapSession = { doc, keys: keys.join('|'), rects: QNA.readBuilderCanvasSnapRects(doc, keys) };
  }
  if (off || !s.rects) { QNA.drawBuilderCanvasSnapGuides?.(doc, []); return { dx, dy }; }
  const m = s.rects.moving;
  const snap = QNA.findBuilderCanvasSnap({ x: m.x + dx, y: m.y + dy, w: m.w, h: m.h }, s.rects.others, s.rects.threshold);
  QNA.drawBuilderCanvasSnapGuides?.(doc, snap.guides);
  return { dx: dx + snap.dx, dy: dy + snap.dy };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.snapBuilderCanvasMove = snapBuilderCanvasMove;
}
if (typeof module !== 'undefined' && module.exports) module.exports = snapBuilderCanvasMove;

;if (typeof snapBuilderCanvasMove === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'snapBuilderCanvasMove')) window.snapBuilderCanvasMove = snapBuilderCanvasMove; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/snap-builder-canvas-move.js:", qnaErr); }
;try {
// v3.11.60 — Pure calculation (no DOM): how far each selected box must move to align / spread them.
// rects = [{ key, x, y, w, h }] in canvas pixels. mode:
//   align-right / align-center / align-left    same right edge / centre / left edge (one column)
//   align-top / align-middle / align-bottom    same top / middle / bottom (one row)
//   dist-h / dist-v                            equal gaps left-to-right / top-to-bottom (3 or more; ends stay)
// Returns { <key>: { dx, dy } }, or {} when the mode is unknown or there are too few boxes.
function computeBuilderCanvasAlignment(rects, mode) {
  const list = (Array.isArray(rects) ? rects : []).filter((r) => r && r.key && [r.x, r.y, r.w, r.h].every(Number.isFinite));
  if (list.length < 2) return {};
  const out = {};
  const set = (r, dx, dy) => { out[r.key] = { dx, dy }; };
  const left = Math.min(...list.map((r) => r.x)), right = Math.max(...list.map((r) => r.x + r.w));
  const top = Math.min(...list.map((r) => r.y)), bottom = Math.max(...list.map((r) => r.y + r.h));
  if (mode === 'align-right') list.forEach((r) => set(r, right - (r.x + r.w), 0));
  else if (mode === 'align-center') list.forEach((r) => set(r, (left + right) / 2 - (r.x + r.w / 2), 0));
  else if (mode === 'align-left') list.forEach((r) => set(r, left - r.x, 0));
  else if (mode === 'align-top') list.forEach((r) => set(r, 0, top - r.y));
  else if (mode === 'align-middle') list.forEach((r) => set(r, 0, (top + bottom) / 2 - (r.y + r.h / 2)));
  else if (mode === 'align-bottom') list.forEach((r) => set(r, 0, bottom - (r.y + r.h)));
  else if (mode === 'dist-h' || mode === 'dist-v') {
    if (list.length < 3) return {};
    const h = mode === 'dist-h';
    const sorted = [...list].sort((a, b) => (h ? a.x + a.w / 2 - (b.x + b.w / 2) : a.y + a.h / 2 - (b.y + b.h / 2)));
    const size = (r) => (h ? r.w : r.h);
    const start = h ? sorted[0].x : sorted[0].y;
    const end = h ? sorted.at(-1).x + sorted.at(-1).w : sorted.at(-1).y + sorted.at(-1).h;
    const gap = (end - start - sorted.reduce((s, r) => s + size(r), 0)) / (sorted.length - 1);
    let at = start;
    for (const r of sorted) {
      set(r, h ? at - r.x : 0, h ? 0 : at - r.y);
      at += size(r) + gap;
    }
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.computeBuilderCanvasAlignment = computeBuilderCanvasAlignment;
}
if (typeof module !== 'undefined' && module.exports) module.exports = computeBuilderCanvasAlignment;

;if (typeof computeBuilderCanvasAlignment === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'computeBuilderCanvasAlignment')) window.computeBuilderCanvasAlignment = computeBuilderCanvasAlignment; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/compute-builder-canvas-alignment.js:", qnaErr); }
;try {
// v3.11.60 — Aligns / spreads the Shift-selected canvas objects (mode: see computeBuilderCanvasAlignment).
// Moves them through the same box values as dragging (<key>BoxX / BoxY), as ONE undo step; the selection stays.
function alignBuilderCanvasKeys(keys, mode) {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc?.();
  const canvas = doc && doc.getElementById('canvas');
  if (!canvas || !Array.isArray(keys) || keys.length < 2) { console.warn('[QNA] align: canvas or selection missing'); return false; }
  const c = canvas.getBoundingClientRect();
  const scale = c.width / 1080 || 1;
  const targets = QNA.listBuilderCanvasTargets(doc);
  const rects = keys.map((key) => {
    const t = targets.find((x) => x.key === key);
    if (!t) return null;
    const r = t.el.getBoundingClientRect();
    return { key, x: (r.left - c.left) / scale, y: (r.top - c.top) / scale, w: r.width / scale, h: r.height / scale };
  }).filter(Boolean);
  const moves = QNA.computeBuilderCanvasAlignment(rects, mode);
  const changes = {};
  for (const [key, m] of Object.entries(moves)) {
    if (Math.abs(m.dx) < 0.5 && Math.abs(m.dy) < 0.5) continue;
    const base = QNA.readBuilderBoxOptions(key);
    changes[key] = { BoxX: Math.round(base.BoxX + m.dx), BoxY: Math.round(base.BoxY + m.dy) };
  }
  if (!Object.keys(changes).length) return false;
  const done = QNA.commitBuilderCanvasGroupChange(changes);
  QNA.refreshBuilderCanvasSelection?.();
  return done;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.alignBuilderCanvasKeys = alignBuilderCanvasKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = alignBuilderCanvasKeys;

;if (typeof alignBuilderCanvasKeys === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'alignBuilderCanvasKeys')) window.alignBuilderCanvasKeys = alignBuilderCanvasKeys; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/align-builder-canvas-keys.js:", qnaErr); }
;try {
// v3.11.60 — With 2 or more objects selected (Shift+click): a second bar on the selection frame with
// «محاذاة» buttons — right / centre / left (one column), top / middle / bottom (one row) and, from 3 objects,
// equal spacing across / down. Below the frame (under the main bar when that one is below too). Removed for a single object.
// The buttons are handled by handleBuilderCanvasGroupPointerDown (data-act align-… / dist-…).
function ensureBuilderCanvasAlignButtons(box, count) {
  if (!box) return null;
  let row = box.querySelector('.qna-cs__align');
  if (!(count > 1)) { if (row) row.remove(); return null; }
  const doc = box.ownerDocument;
  if (!doc.getElementById('qnaCanvasAlignStyle')) {
    const style = doc.createElement('style');
    style.id = 'qnaCanvasAlignStyle';
    style.textContent = '.qna-cs__bar.qna-cs__align { top: auto; bottom: -48px; }'
      + ' .qna-cs__bar.is-below ~ .qna-cs__bar.qna-cs__align { top: auto; bottom: -92px; }' // near the top: both bars below
      + ' .qna-cs__align button[disabled] { opacity: .4; cursor: default; }';
    doc.head.append(style);
  }
  if (!row) {
    row = doc.createElement('div');
    row.className = 'qna-cs__bar qna-cs__align';
    const title = doc.createElement('span');
    title.textContent = 'محاذاة';
    row.append(title);
    for (const [act, text, tip] of [
      ['align-right', '⇥ يمين', 'محاذاة الحواف اليمنى (عمود واحد)'],
      ['align-center', '⇔ وسط', 'توسيط في عمود واحد'],
      ['align-left', '⇤ يسار', 'محاذاة الحواف اليسرى (عمود واحد)'],
      ['align-top', '⤒ أعلى', 'محاذاة الحواف العليا (صف واحد)'],
      ['align-middle', '⇕ منتصف', 'توسيط في صف واحد'],
      ['align-bottom', '⤓ أسفل', 'محاذاة الحواف السفلى (صف واحد)'],
      ['dist-h', '↔ توزيع', 'مسافات متساوية أفقياً (3 عناصر أو أكثر)'],
      ['dist-v', '↕ توزيع', 'مسافات متساوية عمودياً (3 عناصر أو أكثر)']
    ]) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.dataset.act = act;
      btn.textContent = text;
      btn.title = tip;
      row.append(btn);
    }
    box.append(row);
  }
  for (const btn of row.querySelectorAll('button[data-act^="dist-"]')) btn.disabled = count < 3;
  // keep the whole bar inside the canvas (a frame near the right / left edge would push it out)
  row.style.transform = 'translateX(-50%)';
  const canvas = doc.getElementById('canvas');
  if (canvas) {
    const r = row.getBoundingClientRect(), c = canvas.getBoundingClientRect();
    const shift = r.right > c.right ? c.right - r.right : (r.left < c.left ? c.left - r.left : 0);
    if (shift) row.style.transform = `translateX(calc(-50% + ${Math.round(shift)}px))`;
  }
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasAlignButtons = ensureBuilderCanvasAlignButtons;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasAlignButtons;

;if (typeof ensureBuilderCanvasAlignButtons === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureBuilderCanvasAlignButtons')) window.ensureBuilderCanvasAlignButtons = ensureBuilderCanvasAlignButtons; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/ensure-builder-canvas-align-buttons.js:", qnaErr); }
;try {
// v3.11.20 — Draws (or removes) the selection frame around the selected key: outline, four corner
// handles (resize) and a small bar «name · 🗑 حذف · ↺ الافتراضي». Placed on the preview page's body,
// outside #canvas (never exported). Called after every change and when the page re-renders.
function refreshBuilderCanvasSelection() {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc();
  const old = doc && doc.getElementById('qnaCanvasSelection');
  const key = QNA.builderCanvasSelection;
  const target = doc && key ? QNA.listBuilderCanvasTargets(doc).find((t) => t.key === key) : null;
  if (!doc || !target) { if (old) old.remove(); QNA.refreshBuilderCanvasMultiSelection?.(); return null; } // v3.11.47
  QNA.ensureBuilderCanvasEditStyle(doc);
  const box = old || doc.createElement('div');
  if (!old) {
    box.id = 'qnaCanvasSelection';
    box.className = 'qna-cs';
    for (const h of ['nw', 'ne', 'sw', 'se']) {
      const el = doc.createElement('span');
      el.className = 'qna-cs__h';
      el.dataset.h = h;
      box.append(el);
    }
    const bar = doc.createElement('div');
    bar.className = 'qna-cs__bar';
    const name = doc.createElement('span');
    name.className = 'qna-cs__name';
    const del = doc.createElement('button');
    del.type = 'button'; del.dataset.act = 'delete'; del.textContent = '🗑 حذف'; del.title = 'حذف (Delete) — يمكن التراجع بـ Cmd/Ctrl+Z';
    const reset = doc.createElement('button');
    reset.type = 'button'; reset.dataset.act = 'reset'; reset.textContent = '↺ الافتراضي'; reset.title = 'الموضع والحجم كما في التصميم';
    const dup = doc.createElement('button'); // v3.11.21
    dup.type = 'button'; dup.dataset.act = 'duplicate'; dup.textContent = '⧉ تكرار'; dup.title = 'تكرار (Cmd/Ctrl+D)';
    bar.append(name, dup, del, reset);
    box.append(bar);
    doc.body.append(box);
  }
  const r = target.el.getBoundingClientRect();
  const sx = doc.defaultView.scrollX, sy = doc.defaultView.scrollY;
  box.style.left = (r.left + sx) + 'px';
  box.style.top = (r.top + sy) + 'px';
  box.style.width = r.width + 'px';
  box.style.height = r.height + 'px';
  box.dataset.key = key;
  const canvas = doc.getElementById('canvas');
  const cTop = canvas ? canvas.getBoundingClientRect().top : 0;
  box.querySelector('.qna-cs__bar').classList.toggle('is-below', r.top - cTop < 60);
  box.dataset.kind = target.kind; // v3.11.47
  QNA.ensureBuilderCanvasMultiStyle?.(doc);
  const label = target.kind === 'object' || target.kind === 'portrait' || target.kind === 'photo' ? (target.label || 'عنصر') : (document.querySelector('label[for="info_field_' + CSS.escape(key) + '"]')?.textContent?.trim() || 'نص');
  box.querySelector('.qna-cs__name').textContent = label;
  QNA.refreshBuilderCanvasMultiSelection?.(); // v3.11.47: Shift multi-select
  QNA.ensureBuilderCanvasImageButton?.(box, target, (QNA.getBuilderCanvasSelectedKeys?.() || []).length > 1); // v3.11.48
  QNA.applyLinkedPortraitSelectionUi?.(box,target);
  QNA.ensureBuilderCanvasAlignButtons?.(box, (QNA.getBuilderCanvasSelectedKeys?.() || []).length); // v3.11.60
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshBuilderCanvasSelection = refreshBuilderCanvasSelection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = refreshBuilderCanvasSelection;

;if (typeof refreshBuilderCanvasSelection === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'refreshBuilderCanvasSelection')) window.refreshBuilderCanvasSelection = refreshBuilderCanvasSelection; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/refresh-builder-canvas-selection.js:", qnaErr); }
;try {
// v3.11.20 — Live preview while dragging / resizing: applies the box options to the preview page
// WITHOUT saving them (the page's own applyInfographicTextBoxLayout, so it looks exactly like the saved
// result), then moves the selection frame. Saved on release by commitBuilderCanvasChange.
function previewBuilderCanvasChange(key, opts) {
  const QNA = window.QNA || {};
  const fw = document.getElementById('previewFrame')?.contentWindow;
  if (!fw || typeof fw.applyInfographicTextBoxLayout !== 'function') return;
  const vals = { ...(window.infographicValues || {}) };
  for (const [s, n] of Object.entries(opts || {})) vals[key + s] = String(n);
  fw.applyInfographicTextBoxLayout(vals);
  QNA.refreshBuilderCanvasSelection?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.previewBuilderCanvasChange = previewBuilderCanvasChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = previewBuilderCanvasChange;

;if (typeof previewBuilderCanvasChange === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'previewBuilderCanvasChange')) window.previewBuilderCanvasChange = previewBuilderCanvasChange; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/preview-builder-canvas-change.js:", qnaErr); }
;try {
// v3.11.20 — Saves a direct canvas edit of one key: { BoxX, BoxY, BoxSize, Hidden } (any subset).
// Written through setInfographicTextBoxOption — the same values as «⚙️ خيارات», so the archive, the
// editable copy and the export all keep them, and the panel menu shows them (repainted here).
// opts.record === false: not added to undo (used by undo / redo themselves).
function commitBuilderCanvasChange(key, after, opts = {}) {
  const QNA = window.QNA || {};
  if (!key || !after || typeof QNA.setInfographicTextBoxOption !== 'function') { console.warn('[QNA] canvas edit: cannot save', key); return; }
  const before = QNA.readBuilderBoxOptions(key);
  const norm = { BoxX: (n) => (Math.round(n) === 0 ? '' : Math.round(n)), BoxY: (n) => (Math.round(n) === 0 ? '' : Math.round(n)),
    BoxSize: (n) => { const s = Math.min(200, Math.max(50, Math.round(n))); return s === 100 ? '' : s; }, Hidden: (b) => (b ? '1' : '') };
  let changed = false;
  for (const s of Object.keys(norm)) {
    if (!(s in after)) continue;
    const v = norm[s](after[s]);
    const cur = norm[s](before[s]);
    if (String(v) === String(cur)) continue;
    QNA.setInfographicTextBoxOption(key, s, v);
    changed = true;
  }
  if (!changed) return;
  if (opts.record !== false) {
    QNA.builderCanvasHistory ||= { undo: [], redo: [] };
    QNA.builderCanvasHistory.undo.push({ key, before, after: QNA.readBuilderBoxOptions(key) });
    if (QNA.builderCanvasHistory.undo.length > 200) QNA.builderCanvasHistory.undo.shift();
    QNA.builderCanvasHistory.redo = [];
  }
  document.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]')?.dispatchEvent(new Event('qna-tbm-repaint'));
  QNA.renderBuilderHiddenObjectsNote?.();
  const fw = document.getElementById('previewFrame')?.contentWindow;
  Promise.resolve(fw && fw.__builderRendering).then(() => QNA.refreshBuilderCanvasSelection?.());
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.commitBuilderCanvasChange = commitBuilderCanvasChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = commitBuilderCanvasChange;

;if (typeof commitBuilderCanvasChange === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'commitBuilderCanvasChange')) window.commitBuilderCanvasChange = commitBuilderCanvasChange; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/commit-builder-canvas-change.js:", qnaErr); }
;try {
// v3.11.20 — Undo (Cmd/Ctrl+Z) or redo (Shift+Cmd/Ctrl+Z) one canvas edit. direction: 'undo' | 'redo'.
// Returns true when something was undone / redone.
function stepBuilderCanvasHistory(direction) {
  const QNA = window.QNA || {};
  const h = QNA.builderCanvasHistory;
  if (!h) return false;
  const from = direction === 'redo' ? h.redo : h.undo;
  const to = direction === 'redo' ? h.undo : h.redo;
  const entry = from.pop();
  if (!entry) return false;
  if (entry.addedObjects) { QNA.stepAddedBuilderObjectsHistory(entry, direction); to.push(entry); return true; }
  if (entry.group) { QNA.stepBuilderCanvasGroupHistory(entry, direction); to.push(entry); return true; } // v3.11.47
  if (entry.extras) { QNA.stepBuilderExtrasHistory(entry, direction); to.push(entry); return true; } // v3.11.21: copies
  QNA.commitBuilderCanvasChange(entry.key, direction === 'redo' ? entry.after : entry.before, { record: false });
  to.push(entry);
  QNA.selectBuilderCanvasKey?.(entry.key);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stepBuilderCanvasHistory = stepBuilderCanvasHistory;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stepBuilderCanvasHistory;

;if (typeof stepBuilderCanvasHistory === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'stepBuilderCanvasHistory')) window.stepBuilderCanvasHistory = stepBuilderCanvasHistory; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/step-builder-canvas-history.js:", qnaErr); }
;try {
// v3.11.20 — A text clicked on the canvas: its field on the left panel scrolls into view and flashes
// (the field of the unit's leader). Focus stays on the canvas so the arrow keys keep working.
function focusBuilderPanelField(key) {
  const input = document.getElementById('info_field_' + key);
  if (!input) return;
  const frame = input.closest('.qna-tbm-field') || input;
  // scroll only the left panel itself — scrolling the page would move the canvas under the mouse
  let sc = frame.parentElement;
  while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement;
  if (sc && sc !== document.body) {
    const fr = frame.getBoundingClientRect(), cr = sc.getBoundingClientRect();
    if (fr.top < cr.top || fr.bottom > cr.bottom) sc.scrollTo({ top: sc.scrollTop + fr.top - cr.top - 12, behavior: 'smooth' });
  }
  frame.classList.remove('qna-canvas-picked');
  void frame.offsetWidth;
  frame.classList.add('qna-canvas-picked');
  setTimeout(() => frame.classList.remove('qna-canvas-picked'), 1600);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.focusBuilderPanelField = focusBuilderPanelField;
}
if (typeof module !== 'undefined' && module.exports) module.exports = focusBuilderPanelField;

;if (typeof focusBuilderPanelField === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'focusBuilderPanelField')) window.focusBuilderPanelField = focusBuilderPanelField; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/focus-builder-panel-field.js:", qnaErr); }
;try {
// v3.11.20 — Free objects have no field on the left, so a deleted one is listed under «بناء الإنفوجرافيك»:
// «🗑 عناصر محذوفة من اللوحة: n — ↺ إظهارها». (Texts are shown again from their own «⚙️ خيارات».)
function renderBuilderHiddenObjectsNote() {
  const QNA = window.QNA || {};
  const card = document.getElementById('infographicBuilderCard');
  let note = document.getElementById('qnaBuilderHiddenObjects');
  const doc = QNA.getBuilderCanvasDoc();
  const v = window.infographicValues || {};
  const keys = doc ? [...doc.querySelectorAll('#builderDecor .builder-object[data-object-key], #builderPortraits .builder-portrait-group[data-portrait-group], #builderPhotos .builder-photo-group[data-photo-group]')].map((el) => el.dataset.objectKey || el.dataset.portraitGroup || el.dataset.photoGroup) /* v3.11.47 / v3.11.48 */
    .filter((k) => v[k + 'Hidden'] === '1' || v[k + 'Hidden'] === true) : [];
  if (!card || !keys.length) { if (note) note.remove(); return; }
  if (!note) {
    note = document.createElement('div');
    note.id = 'qnaBuilderHiddenObjects';
    note.className = 'qna-builder-hidden-objects';
    const text = document.createElement('span');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '↺ إظهارها';
    btn.addEventListener('click', () => {
      for (const k of (note.__keys || [])) QNA.commitBuilderCanvasChange(k, { Hidden: false });
    });
    note.append(text, btn);
  }
  if (note.previousElementSibling !== card) card.after(note);
  note.__keys = keys;
  note.querySelector('span').textContent = `🗑 عناصر محذوفة من اللوحة: ${keys.length}`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderHiddenObjectsNote = renderBuilderHiddenObjectsNote;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderHiddenObjectsNote;

;if (typeof renderBuilderHiddenObjectsNote === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderBuilderHiddenObjectsNote')) window.renderBuilderHiddenObjectsNote = renderBuilderHiddenObjectsNote; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/render-builder-hidden-objects-note.js:", qnaErr); }
;try {
// v3.11.82 — Pure calculation for the drag-to-select box (start-builder-canvas-marquee.js): which canvas objects the box
// takes. An object is taken when at least `share` (default half) of its own area lies inside the box — dragging across
// objects selects them, while a big background shape whose edge the box only touches is left out.
// targets = [{ key, rect: { left, top, right, bottom } }], box = { left, top, right, bottom } (same coordinates).
// Returns the keys in the targets' order, without duplicates.
function findBuilderCanvasKeysInRect(targets, box, share) {
  if (!Array.isArray(targets) || !box) return [];
  const need = typeof share === 'number' ? share : 0.5;
  const out = [];
  for (const t of targets) {
    const r = t && t.rect;
    if (!t || !t.key || !r) continue;
    const w = r.right - r.left;
    const h = r.bottom - r.top;
    if (!(w > 0 && h > 0)) continue;
    const iw = Math.min(r.right, box.right) - Math.max(r.left, box.left);
    const ih = Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top);
    if (iw <= 0 || ih <= 0) continue;
    if ((iw * ih) / (w * h) >= need && !out.includes(t.key)) out.push(t.key);
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findBuilderCanvasKeysInRect = findBuilderCanvasKeysInRect;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findBuilderCanvasKeysInRect;

;if (typeof findBuilderCanvasKeysInRect === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findBuilderCanvasKeysInRect')) window.findBuilderCanvasKeysInRect = findBuilderCanvasKeysInRect; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/find-builder-canvas-keys-in-rect.js:", qnaErr); }
;try {
// v3.11.82 — Hasan (2026-10-20): select several objects by holding the mouse on an empty spot and dragging a box over
// them. Called on a mouse down that hit no object (handle-builder-canvas-pointer-down.js; with Shift from the group
// handler, options.add = keep the current selection and add to it). A dashed Anabi box follows the mouse — on the
// preview page's <body>, outside #canvas, so it is never exported. On release, every object at least half inside the
// box is selected (find-builder-canvas-keys-in-rect.js) with the existing multi-selection: frames, «محاذاة» bar, group
// move / size / delete. A click without dragging changes nothing more; Esc cancels.
function startBuilderCanvasMarquee(event, options) {
  const QNA = window.QNA || {};
  const opts = options || {};
  const doc = event && event.target && event.target.ownerDocument;
  if (!doc || doc !== QNA.getBuilderCanvasDoc?.()) return false;
  const win = doc.defaultView;
  const x0 = event.clientX;
  const y0 = event.clientY;
  const before = opts.add ? QNA.getBuilderCanvasSelectedKeys() : [];
  let box = null;
  event.preventDefault();
  const rect = (e) => ({ left: Math.min(x0, e.clientX), top: Math.min(y0, e.clientY), right: Math.max(x0, e.clientX), bottom: Math.max(y0, e.clientY) });
  const move = (e) => {
    if (!box && Math.abs(e.clientX - x0) < 4 && Math.abs(e.clientY - y0) < 4) return;
    if (!box) {
      box = doc.createElement('div');
      box.id = 'qnaCanvasMarquee';
      box.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border:1.5px dashed #8A1538;background:rgba(138,21,56,0.08);border-radius:2px;';
      doc.body.appendChild(box);
    }
    const r = rect(e);
    Object.assign(box.style, { left: r.left + 'px', top: r.top + 'px', width: (r.right - r.left) + 'px', height: (r.bottom - r.top) + 'px' });
  };
  const stop = () => {
    win.removeEventListener('mousemove', move, true);
    win.removeEventListener('mouseup', up, true);
    win.removeEventListener('keydown', key, true);
    if (box) box.remove();
  };
  const up = (e) => {
    const dragged = !!box;
    stop();
    if (!dragged) return;
    const targets = QNA.listBuilderCanvasTargets(doc).map((t) => {
      const r = t.el.getBoundingClientRect();
      return { key: t.key, rect: { left: r.left, top: r.top, right: r.right, bottom: r.bottom } };
    });
    const found = QNA.findBuilderCanvasKeysInRect(targets, rect(e));
    const keys = [...new Set([...found, ...before])];
    if (!keys.length) { if (!opts.add) QNA.selectBuilderCanvasKey(''); return; }
    QNA.builderCanvasSelection = keys[0];
    QNA.builderCanvasSelectionKeys = keys;
    QNA.refreshBuilderCanvasSelection?.();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    win.focus(); // arrows / Delete now act on the selection
  };
  const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); stop(); } };
  win.addEventListener('mousemove', move, true);
  win.addEventListener('mouseup', up, true);
  win.addEventListener('keydown', key, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.startBuilderCanvasMarquee = startBuilderCanvasMarquee;
}
if (typeof module !== 'undefined' && module.exports) module.exports = startBuilderCanvasMarquee;

;if (typeof startBuilderCanvasMarquee === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'startBuilderCanvasMarquee')) window.startBuilderCanvasMarquee = startBuilderCanvasMarquee; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/start-builder-canvas-marquee.js:", qnaErr); }
;try {
// v3.11.20 — Mouse down on the builder preview page: select what is under the pointer and drag it
// (move), drag a corner handle (resize, 50–200 %), or use the selection bar (🗑 حذف / ↺ الافتراضي).
// A click on an empty spot clears the selection. Texts also bring their field on the left into view.
function handleBuilderCanvasPointerDown(event) {
  const QNA = window.QNA || {};
  if (event.button !== 0) return;
  if (QNA.handleBuilderCanvasGroupPointerDown?.(event)) return; // v3.11.47: Shift multi-select
  const doc = event.target && event.target.ownerDocument;
  if (!doc || doc !== QNA.getBuilderCanvasDoc()) return;
  const win = doc.defaultView;
  const canvas = doc.getElementById('canvas');
  const scale = canvas ? canvas.getBoundingClientRect().width / 1080 || 1 : 1;
  const act = event.target.closest && event.target.closest('.qna-cs__bar button');
  if (act) {
    event.preventDefault();
    const key = QNA.builderCanvasSelection;
    if (act.dataset.act === 'duplicate') { QNA.duplicateBuilderCanvasKey(key); return; } // v3.11.21
    if (act.dataset.act === 'delete') {
      if (QNA.readBuilderExtras().some((e) => e.key === key)) { QNA.removeBuilderCanvasCopy(key); return; } // v3.11.21: a copy goes for good
      QNA.commitBuilderCanvasChange(key, { Hidden: true }); QNA.selectBuilderCanvasKey('');
    }
    if (act.dataset.act === 'reset') QNA.commitBuilderCanvasChange(key, { BoxX: 0, BoxY: 0, BoxSize: 100 });
    return;
  }
  const handle = event.target.closest && event.target.closest('.qna-cs__h');
  let key = QNA.builderCanvasSelection;
  if (!handle) {
    const t = QNA.findBuilderCanvasTarget(doc, event.clientX, event.clientY);
    if (!t) { QNA.selectBuilderCanvasKey(''); QNA.startBuilderCanvasMarquee?.(event); return; } // v3.11.82: drag a box to select several
    key = t.key;
    QNA.selectBuilderCanvasKey(key);
    if (t.kind === 'portrait' || t.kind === 'photo') QNA.focusBuilderPanelImage?.(key); // v3.11.48: its options on the panel
    else if (t.kind !== 'object') QNA.focusBuilderPanelField?.(key);
  }
  if (!key) return;
  event.preventDefault();
  // preventDefault keeps the keyboard where it was (often a text field on the left): give it to the canvas
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  win.focus();
  const base = QNA.readBuilderBoxOptions(key);
  const sel = doc.getElementById('qnaCanvasSelection');
  const r = sel ? sel.getBoundingClientRect() : { width: 100, height: 100 };
  const x0 = event.clientX, y0 = event.clientY;
  let now = null;
  const move = (e) => {
    let dx = (e.clientX - x0) / scale, dy = (e.clientY - y0) / scale;
    if (!now && Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    if (handle) {
      const h = handle.dataset.h;
      const out = (h.includes('e') ? dx : -dx) + (h.includes('s') ? dy : -dy);
      const size = Math.min(200, Math.max(50, base.BoxSize * (1 + out / ((r.width + r.height) / scale))));
      now = { BoxSize: Math.round(size) };
    } else {
      ({ dx, dy } = QNA.snapBuilderCanvasMove?.(doc, [key], dx, dy, e.altKey) || { dx, dy }); // v3.11.60: snap guides
      now = { BoxX: Math.round(base.BoxX + dx), BoxY: Math.round(base.BoxY + dy) };
    }
    QNA.previewBuilderCanvasChange(key, now);
  };
  const up = () => {
    win.removeEventListener('mousemove', move, true);
    win.removeEventListener('mouseup', up, true);
    QNA.clearBuilderCanvasSnapGuides?.(doc); // v3.11.60
    if (now) QNA.commitBuilderCanvasChange(key, now);
  };
  win.addEventListener('mousemove', move, true);
  win.addEventListener('mouseup', up, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasPointerDown = handleBuilderCanvasPointerDown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasPointerDown;

;if (typeof handleBuilderCanvasPointerDown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'handleBuilderCanvasPointerDown')) window.handleBuilderCanvasPointerDown = handleBuilderCanvasPointerDown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/handle-builder-canvas-pointer-down.js:", qnaErr); }
;try {
// v3.11.20 — Keyboard for the canvas selection (from the preview page or the editor page, never while
// typing in a field): arrows move 1 px (Shift = 10 px), Delete / Backspace hides, Esc clears the
// selection, Cmd/Ctrl+Z undo, Shift+Cmd/Ctrl+Z (or Ctrl+Y) redo.
function handleBuilderCanvasKey(event) {
  const QNA = window.QNA || {};
  if (!QNA.getBuilderCanvasDoc()) return;
  const t = event.target;
  const tag = t && t.tagName ? t.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) return;
  const mod = event.metaKey || event.ctrlKey;
  if (mod && (event.key === 'z' || event.key === 'Z' || event.key === 'y')) {
    const redo = event.key === 'y' || event.shiftKey;
    if (QNA.stepBuilderCanvasHistory(redo ? 'redo' : 'undo')) event.preventDefault();
    return;
  }
  if (QNA.handleBuilderCanvasGroupKey?.(event)) return; // v3.11.47: several selected
  const key = QNA.builderCanvasSelection;
  if (!key) return;
  if (mod && (event.key === 'd' || event.key === 'D')) { event.preventDefault(); QNA.duplicateBuilderCanvasKey(key); return; } // v3.11.21
  if (event.key === 'Escape') { QNA.selectBuilderCanvasKey(''); event.preventDefault(); return; }
  if (event.key === 'Delete' || event.key === 'Backspace') {
    if (QNA.readBuilderExtras().some((e) => e.key === key)) { event.preventDefault(); QNA.removeBuilderCanvasCopy(key); return; } // v3.11.21
    QNA.commitBuilderCanvasChange(key, { Hidden: true });
    QNA.selectBuilderCanvasKey('');
    event.preventDefault();
    return;
  }
  const step = event.shiftKey ? 10 : 1;
  const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (!d) return;
  const o = QNA.readBuilderBoxOptions(key);
  QNA.commitBuilderCanvasChange(key, { BoxX: o.BoxX + d[0], BoxY: o.BoxY + d[1] });
  event.preventDefault();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasKey = handleBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasKey;

;if (typeof handleBuilderCanvasKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'handleBuilderCanvasKey')) window.handleBuilderCanvasKey = handleBuilderCanvasKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/handle-builder-canvas-key.js:", qnaErr); }
;try {
// v3.11.21 — The canvas copies list (value «builderExtras», JSON text) as an array.
function readBuilderExtras() {
  const raw = (window.infographicValues || {}).builderExtras;
  if (!raw) return [];
  try { const list = JSON.parse(raw); return Array.isArray(list) ? list : []; } catch (e) { console.warn('[QNA] builderExtras unreadable', e); return []; }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readBuilderExtras = readBuilderExtras;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readBuilderExtras;

;if (typeof readBuilderExtras === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'readBuilderExtras')) window.readBuilderExtras = readBuilderExtras; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/read-builder-extras.js:", qnaErr); }
;try {
// v3.11.21 — Saves the canvas copies list (value «builderExtras») and redraws the builder: panels
// (a text copy gets its own field), card and preview. Resolves when the panels are drawn.
async function writeBuilderExtras(list) {
  const QNA = window.QNA || {};
  const v = (window.infographicValues ||= {});
  v.builderExtras = list && list.length ? JSON.stringify(list) : '';
  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id].builderExtras = v.builderExtras;
  }
  if (typeof QNA.renderInfographicBuilderPanels === 'function') await QNA.renderInfographicBuilderPanels();
  else QNA.pushInfographicBuilderValuesToFrame?.();
  const fw = document.getElementById('previewFrame')?.contentWindow;
  await Promise.resolve(fw && fw.__builderRendering);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.writeBuilderExtras = writeBuilderExtras;
}
if (typeof module !== 'undefined' && module.exports) module.exports = writeBuilderExtras;

;if (typeof writeBuilderExtras === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'writeBuilderExtras')) window.writeBuilderExtras = writeBuilderExtras; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/write-builder-extras.js:", qnaErr); }
;try {
async function duplicateLinkedBuilderPortrait(key) {
  const QNA=window.QNA||{};
  const parts=await QNA.ensureInfographicBuilderValues();
  const part=parts.find(part=>part?.images?.some(image=>image.key===key&&image.kind==='portrait'));
  const portrait=part?.images.find(image=>image.key===key);
  if (!portrait?.unit?.length) { console.warn('[QNA] linked portrait copy source missing',key); return ''; }
  const texts=portrait.unit.map(key=>part.texts.find(text=>text.key===key));
  if (texts.some(text=>!text)) { console.warn('[QNA] linked portrait copy captions missing'); return ''; }
  const values=window.infographicValues ||= {};
  const before=QNA.readBuilderExtras();
  const newKey='portrait_copy_'+crypto.randomUUID().replaceAll('-','_');
  const captionKeys=Object.fromEntries(texts.map((text,index)=>[text.key,newKey+'_text'+index]));
  for (const [from,to] of [[key,newKey],...Object.entries(captionKeys)]) {
    for (const [field,value] of Object.entries({...values})) {
      const suffix=field.slice(from.length);
      if (field===from || (field.startsWith(from)&&/^[A-Z]/.test(suffix))) values[to+suffix]=value;
    }
    delete values[to+'Hidden'];
  }
  const after=[...before,{kind:'portrait-unit',key:newKey,from:key,area:part.area,dx:-24,dy:24,portrait:JSON.parse(JSON.stringify(portrait)),texts:JSON.parse(JSON.stringify(texts)),captionKeys}];
  await QNA.writeBuilderExtras(after);
  QNA.builderCanvasHistory ||= {undo:[],redo:[]};
  QNA.builderCanvasHistory.undo.push({key:newKey,extras:{before,after}});
  QNA.builderCanvasHistory.redo=[];
  QNA.selectBuilderCanvasKey(newKey);
  return newKey;
}
window.QNA ||= {};
window.QNA.duplicateLinkedBuilderPortrait=duplicateLinkedBuilderPortrait;

;if (typeof duplicateLinkedBuilderPortrait === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'duplicateLinkedBuilderPortrait')) window.duplicateLinkedBuilderPortrait = duplicateLinkedBuilderPortrait; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/duplicate-linked-builder-portrait.js:", qnaErr); }
;try {
// v3.11.21 — Duplicates the selected text / text unit / free object (Cmd/Ctrl+D or «⧉ تكرار»):
// the copy appears 24 px lower-left of the source with the source's current text, size and position,
// with its linked objects (and a number's texts); a text copy gets its own field on the left.
// The copy is selected. Undo removes it.
async function duplicateBuilderCanvasKey(key) {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc();
  const target = doc && key ? QNA.listBuilderCanvasTargets(doc).find((t) => t.key === key) : null;
  if (target?.linkedCaptionKey) return QNA.duplicateLinkedBuilderPortrait?.(key) || '';
  if (!target || target.kind === 'portrait' || target.kind === 'photo') return ''; // v3.11.47 / v3.11.48: images are not copied
  const v = (window.infographicValues ||= {});
  const before = QNA.readBuilderExtras();
  const list = before.slice();
  const taken = new Set([...list.map((e) => e.key), ...Object.keys(v).map((k) => k.replace(/(BoxX|BoxY|BoxSize|Hidden)$/, ''))]);
  const newKey = (from) => { let n = 1; while (taken.has(`${from}_c${n}`)) n++; const k = `${from}_c${n}`; taken.add(k); return k; };
  const copyValues = (from, to) => {
    for (const s of ['', 'BoxX', 'BoxY', 'BoxSize']) {
      if (v[from + s] !== undefined && v[from + s] !== '') v[to + s] = v[from + s];
    }
  };
  const d = 24;
  const lead = newKey(key);
  list.push({ key: lead, from: key, dx: -d, dy: d });
  copyValues(key, lead);
  if (target.kind === 'unit') {
    // a number's texts (members of the unit) are copied with it, as members of the copy
    for (const el of target.el.querySelectorAll('.builder-text')) {
      const spec = el.__spec;
      if (!spec || spec.key === key || spec.group !== key) continue;
      const k = newKey(spec.key);
      list.push({ key: k, from: spec.key, dx: -d, dy: d, group: lead });
      copyValues(spec.key, k);
    }
  }
  await QNA.writeBuilderExtras(list);
  QNA.builderCanvasHistory ||= { undo: [], redo: [] };
  QNA.builderCanvasHistory.undo.push({ key: lead, extras: { before, after: list } });
  QNA.builderCanvasHistory.redo = [];
  QNA.selectBuilderCanvasKey(lead);
  return lead;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.duplicateBuilderCanvasKey = duplicateBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = duplicateBuilderCanvasKey;

;if (typeof duplicateBuilderCanvasKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'duplicateBuilderCanvasKey')) window.duplicateBuilderCanvasKey = duplicateBuilderCanvasKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/duplicate-builder-canvas-key.js:", qnaErr); }
;try {
// v3.11.21 — Delete on a COPY removes it for good (with its member texts) instead of hiding it —
// a copy has no design place to come back to. Undo brings it back. Returns false for an original.
async function removeBuilderCanvasCopy(key) {
  const QNA = window.QNA || {};
  const before = QNA.readBuilderExtras();
  if (!before.some((e) => e.key === key)) return false;
  const after = before.filter((e) => e.key !== key && e.group !== key);
  await QNA.writeBuilderExtras(after);
  QNA.builderCanvasHistory ||= { undo: [], redo: [] };
  QNA.builderCanvasHistory.undo.push({ key, extras: { before, after } });
  QNA.builderCanvasHistory.redo = [];
  QNA.selectBuilderCanvasKey('');
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.removeBuilderCanvasCopy = removeBuilderCanvasCopy;
}
if (typeof module !== 'undefined' && module.exports) module.exports = removeBuilderCanvasCopy;

;if (typeof removeBuilderCanvasCopy === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'removeBuilderCanvasCopy')) window.removeBuilderCanvasCopy = removeBuilderCanvasCopy; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/remove-builder-canvas-copy.js:", qnaErr); }
;try {
// v3.11.21 — Undo / redo of a copy made or removed on the canvas (history entries with «extras»).
function stepBuilderExtrasHistory(entry, direction) {
  const QNA = window.QNA || {};
  const list = direction === 'redo' ? entry.extras.after : entry.extras.before;
  QNA.writeBuilderExtras(list).then(() => {
    const exists = list.some((e) => e.key === entry.key);
    QNA.selectBuilderCanvasKey(exists ? entry.key : '');
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stepBuilderExtrasHistory = stepBuilderExtrasHistory;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stepBuilderExtrasHistory;

;if (typeof stepBuilderExtrasHistory === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'stepBuilderExtrasHistory')) window.stepBuilderExtrasHistory = stepBuilderExtrasHistory; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/step-builder-extras-history.js:", qnaErr); }
;try {
// v3.11.47 — Hasan (2026-10-19): the portrait (circle or cut-out) is its own canvas object — select, drag, arrows,
// resize, delete like any other. One target per shown portrait group (templates/infographic-builder/
// group-builder-portrait-objects.js): { key: <photo key>, el, kind: 'portrait', label }.
function listBuilderCanvasPortraitTargets(doc, shown) {
  if (!doc) return [];
  const out = [];
  for (const el of doc.querySelectorAll('#builderPortraits .builder-portrait-group[data-portrait-group]')) {
    if (shown && !shown(el)) continue;
    out.push({ key: el.dataset.portraitGroup, el, kind: 'portrait', label: 'الصورة الشخصية' });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listBuilderCanvasPortraitTargets = listBuilderCanvasPortraitTargets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listBuilderCanvasPortraitTargets;

;if (typeof listBuilderCanvasPortraitTargets === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listBuilderCanvasPortraitTargets')) window.listBuilderCanvasPortraitTargets = listBuilderCanvasPortraitTargets; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/list-builder-canvas-portrait-targets.js:", qnaErr); }
;try {
// v3.11.47 — All selected canvas keys (Shift+click selects more than one): the main selection first, then the
// others, only those still on the canvas. [] when nothing is selected.
function getBuilderCanvasSelectedKeys() {
  const QNA = window.QNA || {};
  const main = QNA.builderCanvasSelection || '';
  if (!main) return [];
  const doc = QNA.getBuilderCanvasDoc?.();
  const live = new Set(doc ? QNA.listBuilderCanvasTargets(doc).map((t) => t.key) : []);
  const keys = [main, ...(QNA.builderCanvasSelectionKeys || [])];
  return [...new Set(keys)].filter((k) => k && live.has(k));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBuilderCanvasSelectedKeys = getBuilderCanvasSelectedKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderCanvasSelectedKeys;

;if (typeof getBuilderCanvasSelectedKeys === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBuilderCanvasSelectedKeys')) window.getBuilderCanvasSelectedKeys = getBuilderCanvasSelectedKeys; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/get-builder-canvas-selected-keys.js:", qnaErr); }
;try {
// v3.11.47 — Shift+click on the canvas: adds a key to the selection, or takes it out when it is already
// selected. The clicked key becomes the main one (its frame has the bar and the corner handles).
// Returns true when the key is selected afterwards.
function toggleBuilderCanvasKey(key) {
  const QNA = window.QNA || {};
  if (!key) return false;
  const keys = QNA.getBuilderCanvasSelectedKeys();
  let on;
  let next;
  if (keys.includes(key)) { next = keys.filter((k) => k !== key); on = false; }
  else { next = [key, ...keys]; on = true; }
  QNA.builderCanvasSelection = on ? key : (next[0] || '');
  QNA.builderCanvasSelectionKeys = next;
  QNA.refreshBuilderCanvasSelection?.();
  return on;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.toggleBuilderCanvasKey = toggleBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = toggleBuilderCanvasKey;

;if (typeof toggleBuilderCanvasKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'toggleBuilderCanvasKey')) window.toggleBuilderCanvasKey = toggleBuilderCanvasKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/toggle-builder-canvas-key.js:", qnaErr); }
;try {
// v3.11.47 — Live preview while dragging / resizing several selected keys together: changes =
// { <key>: { BoxX, BoxY, BoxSize } }. Not saved — commitBuilderCanvasGroupChange saves on release.
function previewBuilderCanvasGroupChange(changes) {
  const QNA = window.QNA || {};
  const fw = document.getElementById('previewFrame')?.contentWindow;
  if (!fw || typeof fw.applyInfographicTextBoxLayout !== 'function') return;
  const vals = { ...(window.infographicValues || {}) };
  for (const [key, opts] of Object.entries(changes || {})) {
    for (const [s, n] of Object.entries(opts || {})) vals[key + s] = String(n);
  }
  fw.applyInfographicTextBoxLayout(vals);
  QNA.refreshBuilderCanvasSelection?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.previewBuilderCanvasGroupChange = previewBuilderCanvasGroupChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = previewBuilderCanvasGroupChange;

;if (typeof previewBuilderCanvasGroupChange === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'previewBuilderCanvasGroupChange')) window.previewBuilderCanvasGroupChange = previewBuilderCanvasGroupChange; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/preview-builder-canvas-group-change.js:", qnaErr); }
;try {
// v3.11.47 — Saves one edit of several selected keys at once (moved / sized / hidden together):
// changes = { <key>: { BoxX, BoxY, BoxSize, Hidden } }. ONE undo step for all of them
// (history entry { key, group: [{ key, before, after }] }, undone by stepBuilderCanvasGroupHistory).
function commitBuilderCanvasGroupChange(changes) {
  const QNA = window.QNA || {};
  const list = [];
  for (const [key, after] of Object.entries(changes || {})) {
    const before = QNA.readBuilderBoxOptions(key);
    QNA.commitBuilderCanvasChange(key, after, { record: false });
    const now = QNA.readBuilderBoxOptions(key);
    if (JSON.stringify(now) !== JSON.stringify(before)) list.push({ key, before, after: now });
  }
  if (!list.length) return false;
  QNA.builderCanvasHistory ||= { undo: [], redo: [] };
  QNA.builderCanvasHistory.undo.push({ key: list[0].key, group: list, keys: QNA.getBuilderCanvasSelectedKeys() });
  if (QNA.builderCanvasHistory.undo.length > 200) QNA.builderCanvasHistory.undo.shift();
  QNA.builderCanvasHistory.redo = [];
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.commitBuilderCanvasGroupChange = commitBuilderCanvasGroupChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = commitBuilderCanvasGroupChange;

;if (typeof commitBuilderCanvasGroupChange === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'commitBuilderCanvasGroupChange')) window.commitBuilderCanvasGroupChange = commitBuilderCanvasGroupChange; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/commit-builder-canvas-group-change.js:", qnaErr); }
;try {
// v3.11.47 — Undo / redo of an edit made on several selected keys together (commitBuilderCanvasGroupChange):
// every key goes back (or forward) in one step, and the same keys are selected again.
function stepBuilderCanvasGroupHistory(entry, direction) {
  const QNA = window.QNA || {};
  if (!entry || !Array.isArray(entry.group)) return false;
  for (const g of entry.group) QNA.commitBuilderCanvasChange(g.key, direction === 'redo' ? g.after : g.before, { record: false });
  const keys = (entry.keys && entry.keys.length ? entry.keys : entry.group.map((g) => g.key));
  QNA.builderCanvasSelection = keys[0] || '';
  QNA.builderCanvasSelectionKeys = keys.slice();
  const fw = document.getElementById('previewFrame')?.contentWindow;
  Promise.resolve(fw && fw.__builderRendering).then(() => QNA.refreshBuilderCanvasSelection?.());
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stepBuilderCanvasGroupHistory = stepBuilderCanvasGroupHistory;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stepBuilderCanvasGroupHistory;

;if (typeof stepBuilderCanvasGroupHistory === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'stepBuilderCanvasGroupHistory')) window.stepBuilderCanvasGroupHistory = stepBuilderCanvasGroupHistory; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/step-builder-canvas-group-history.js:", qnaErr); }
;try {
// v3.11.47 — 🗑 / Delete with several keys selected: originals are hidden together (one undo step), copies
// (Cmd/Ctrl+D) are removed for good as before. Clears the selection.
async function deleteBuilderCanvasKeys(keys) {
  const QNA = window.QNA || {};
  const copies = new Set(QNA.readBuilderExtras().map((e) => e.key));
  const changes = {};
  for (const k of keys || []) if (!copies.has(k)) changes[k] = { Hidden: true };
  QNA.commitBuilderCanvasGroupChange(changes);
  for (const k of keys || []) if (copies.has(k)) await QNA.removeBuilderCanvasCopy(k);
  QNA.selectBuilderCanvasKey('');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.deleteBuilderCanvasKeys = deleteBuilderCanvasKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = deleteBuilderCanvasKeys;

;if (typeof deleteBuilderCanvasKeys === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'deleteBuilderCanvasKeys')) window.deleteBuilderCanvasKeys = deleteBuilderCanvasKeys; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/delete-builder-canvas-keys.js:", qnaErr); }
;try {
// v3.11.47 — Hasan (2026-10-19): select 2 or 3 (or more) objects / groups with Shift and move them together.
// Runs before handleBuilderCanvasPointerDown; returns true when it handled the mouse down:
//   Shift+click          adds the object to the selection (or takes it out) — and can drag them all at once
//   drag a selected one  moves every selected object (one undo step); a click without moving keeps only it
//   corner handle        sizes every selected object by the same ratio
//   bar 🗑 / ↺           hides / resets all of them; ⧉ duplicates the main one
// With one object selected (and no Shift) it returns false and the normal single editing runs.
function handleBuilderCanvasGroupPointerDown(event) {
  const QNA = window.QNA || {};
  if (event.button !== 0) return false;
  const doc = event.target && event.target.ownerDocument;
  if (!doc || doc !== QNA.getBuilderCanvasDoc()) return false;
  const win = doc.defaultView;
  let keys = QNA.getBuilderCanvasSelectedKeys();
  const act = event.target.closest && event.target.closest('.qna-cs__bar button');
  if (act) {
    if (act.dataset.act === 'image') return true; // v3.11.48: «📷 الصورة» opens the picker on its own click (ensure-builder-canvas-image-button.js)
    if (keys.length < 2) return false;
    event.preventDefault();
    if (act.dataset.act === 'delete') QNA.deleteBuilderCanvasKeys(keys);
    if (act.dataset.act === 'reset') QNA.commitBuilderCanvasGroupChange(Object.fromEntries(keys.map((k) => [k, { BoxX: 0, BoxY: 0, BoxSize: 100 }])));
    if (act.dataset.act === 'duplicate') QNA.duplicateBuilderCanvasKey(QNA.builderCanvasSelection);
    if (/^(align|dist)-/.test(act.dataset.act || '')) QNA.alignBuilderCanvasKeys?.(keys, act.dataset.act); // v3.11.60
    return true;
  }
  const handle = event.target.closest && event.target.closest('.qna-cs__h');
  if (handle && keys.length < 2) return false;
  let picked = '';
  if (!handle) {
    const t = QNA.findBuilderCanvasTarget(doc, event.clientX, event.clientY);
    if (event.shiftKey) {
      event.preventDefault();
      if (!t) { QNA.startBuilderCanvasMarquee?.(event, { add: true }); return true; } // Shift on an empty spot keeps the selection; v3.11.82: a dragged box adds to it
      if (!QNA.toggleBuilderCanvasKey(t.key)) return true; // taken out: nothing to drag
      keys = QNA.getBuilderCanvasSelectedKeys();
    } else {
      if (!t || keys.length < 2 || !keys.includes(t.key)) return false;
      picked = t.key;
      QNA.builderCanvasSelection = t.key;
      QNA.refreshBuilderCanvasSelection?.();
    }
  }
  event.preventDefault();
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  win.focus();
  const canvas = doc.getElementById('canvas');
  const scale = canvas ? canvas.getBoundingClientRect().width / 1080 || 1 : 1;
  const bases = Object.fromEntries(keys.map((k) => [k, QNA.readBuilderBoxOptions(k)]));
  const sel = doc.getElementById('qnaCanvasSelection');
  const r = sel ? sel.getBoundingClientRect() : { width: 100, height: 100 };
  const x0 = event.clientX, y0 = event.clientY;
  let now = null;
  const move = (e) => {
    let dx = (e.clientX - x0) / scale, dy = (e.clientY - y0) / scale;
    if (!now && Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    now = {};
    if (!handle) ({ dx, dy } = QNA.snapBuilderCanvasMove?.(doc, keys, dx, dy, e.altKey) || { dx, dy }); // v3.11.60: snap guides
    if (handle) {
      const h = handle.dataset.h;
      const out = (h.includes('e') ? dx : -dx) + (h.includes('s') ? dy : -dy);
      const f = 1 + out / ((r.width + r.height) / scale);
      for (const k of keys) now[k] = { BoxSize: Math.round(Math.min(200, Math.max(50, bases[k].BoxSize * f))) };
    } else {
      for (const k of keys) now[k] = { BoxX: Math.round(bases[k].BoxX + dx), BoxY: Math.round(bases[k].BoxY + dy) };
    }
    QNA.previewBuilderCanvasGroupChange(now);
  };
  const up = () => {
    win.removeEventListener('mousemove', move, true);
    win.removeEventListener('mouseup', up, true);
    QNA.clearBuilderCanvasSnapGuides?.(doc); // v3.11.60
    if (now) { QNA.commitBuilderCanvasGroupChange(now); return; }
    if (picked) QNA.selectBuilderCanvasKey(picked); // a plain click on one of them: only that one stays selected
  };
  win.addEventListener('mousemove', move, true);
  win.addEventListener('mouseup', up, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasGroupPointerDown = handleBuilderCanvasGroupPointerDown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasGroupPointerDown;

;if (typeof handleBuilderCanvasGroupPointerDown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'handleBuilderCanvasGroupPointerDown')) window.handleBuilderCanvasGroupPointerDown = handleBuilderCanvasGroupPointerDown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/handle-builder-canvas-group-pointer-down.js:", qnaErr); }
;try {
// v3.11.47 — Keys with several objects selected (Shift+click): arrows move them all (Shift = 10 px), Delete /
// Backspace hides them all, Esc clears the selection, Cmd/Ctrl+D duplicates the main one. One undo step each.
// Runs before handleBuilderCanvasKey; returns true when it handled the key (false with 0 or 1 selected).
function handleBuilderCanvasGroupKey(event) {
  const QNA = window.QNA || {};
  const keys = QNA.getBuilderCanvasSelectedKeys?.() || [];
  if (keys.length < 2) return false;
  const mod = event.metaKey || event.ctrlKey;
  if (mod) return false; // undo / redo / duplicate: the normal handler
  if (event.key === 'Escape') { QNA.selectBuilderCanvasKey(''); event.preventDefault(); return true; }
  if (event.key === 'Delete' || event.key === 'Backspace') { event.preventDefault(); QNA.deleteBuilderCanvasKeys(keys); return true; }
  const step = event.shiftKey ? 10 : 1;
  const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (!d) return false;
  const changes = {};
  for (const k of keys) { const o = QNA.readBuilderBoxOptions(k); changes[k] = { BoxX: o.BoxX + d[0], BoxY: o.BoxY + d[1] }; }
  QNA.commitBuilderCanvasGroupChange(changes);
  event.preventDefault();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasGroupKey = handleBuilderCanvasGroupKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasGroupKey;

;if (typeof handleBuilderCanvasGroupKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'handleBuilderCanvasGroupKey')) window.handleBuilderCanvasGroupKey = handleBuilderCanvasGroupKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/handle-builder-canvas-group-key.js:", qnaErr); }
;try {
// v3.11.47 — With several objects selected (Shift+click): a thin Anabi outline around each one besides the main
// frame, and the main frame's bar reads «n عناصر». Outlines live on the preview page's body, outside #canvas
// (never exported). Called by refreshBuilderCanvasSelection.
function refreshBuilderCanvasMultiSelection() {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc?.();
  if (!doc) return 0;
  const keys = QNA.getBuilderCanvasSelectedKeys();
  const main = QNA.builderCanvasSelection;
  const others = keys.filter((k) => k !== main);
  const targets = QNA.listBuilderCanvasTargets(doc);
  const old = new Map([...doc.querySelectorAll('.qna-cs-more')].map((el) => [el.dataset.key, el]));
  if (others.length) QNA.ensureBuilderCanvasMultiStyle?.(doc);
  const sx = doc.defaultView.scrollX, sy = doc.defaultView.scrollY;
  for (const k of others) {
    const t = targets.find((x) => x.key === k);
    if (!t) continue;
    const box = old.get(k) || doc.createElement('div');
    old.delete(k);
    if (!box.isConnected) { box.className = 'qna-cs-more'; box.dataset.key = k; doc.body.append(box); }
    const r = t.el.getBoundingClientRect();
    box.style.left = (r.left + sx) + 'px';
    box.style.top = (r.top + sy) + 'px';
    box.style.width = r.width + 'px';
    box.style.height = r.height + 'px';
  }
  for (const el of old.values()) el.remove();
  const frame = doc.getElementById('qnaCanvasSelection');
  if (frame) {
    frame.classList.toggle('is-multi', keys.length > 1);
    if (keys.length > 1) frame.querySelector('.qna-cs__name').textContent = `${keys.length} عناصر`;
  }
  return keys.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshBuilderCanvasMultiSelection = refreshBuilderCanvasMultiSelection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = refreshBuilderCanvasMultiSelection;

;if (typeof refreshBuilderCanvasMultiSelection === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'refreshBuilderCanvasMultiSelection')) window.refreshBuilderCanvasMultiSelection = refreshBuilderCanvasMultiSelection; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/refresh-builder-canvas-multi-selection.js:", qnaErr); }
;try {
// v3.11.47 — Styles for Shift multi-select on the builder preview page (outside #canvas, never exported):
// the outline of every other selected object, and no ⧉ «تكرار» on a portrait (a portrait is not copied).
function ensureBuilderCanvasMultiStyle(doc) {
  if (!doc || doc.getElementById('qnaCanvasMultiStyle')) return;
  const st = doc.createElement('style');
  st.id = 'qnaCanvasMultiStyle';
  st.textContent = `
  .qna-cs-more { position: absolute; z-index: 2147482999; pointer-events: none; outline: 2px solid #8A1538; outline-offset: 2px; box-shadow: 0 0 0 1px rgba(255,255,255,.9); }
  .qna-cs[data-kind="portrait"]:not(.is-multi) .qna-cs__bar button[data-act="duplicate"],
  .qna-cs[data-kind="photo"]:not(.is-multi) .qna-cs__bar button[data-act="duplicate"] { display: none; }`;
  doc.head.append(st);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasMultiStyle = ensureBuilderCanvasMultiStyle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasMultiStyle;

;if (typeof ensureBuilderCanvasMultiStyle === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureBuilderCanvasMultiStyle')) window.ensureBuilderCanvasMultiStyle = ensureBuilderCanvasMultiStyle; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/ensure-builder-canvas-multi-style.js:", qnaErr); }
;try {
// v3.11.48 — Hasan (2026-10-19): every image box can be selected, and the lower photo is ONE object (photo box + its
// frame line, templates/infographic-builder/group-builder-photo-objects.js): { key, el, kind: 'photo', label } —
// moved / sized / hidden through <key>BoxX / BoxY / BoxSize / Hidden. Portraits: list-builder-canvas-portrait-targets.js.
function listBuilderCanvasPhotoTargets(doc, shown) {
  if (!doc) return [];
  const out = [];
  for (const el of doc.querySelectorAll('#builderPhotos .builder-photo-group[data-photo-group]')) {
    if (shown && !shown(el)) continue;
    out.push({ key: el.dataset.photoGroup, el, kind: 'photo', label: (el.__spec && el.__spec.label) || 'الصورة' });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listBuilderCanvasPhotoTargets = listBuilderCanvasPhotoTargets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listBuilderCanvasPhotoTargets;

;if (typeof listBuilderCanvasPhotoTargets === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listBuilderCanvasPhotoTargets')) window.listBuilderCanvasPhotoTargets = listBuilderCanvasPhotoTargets; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/list-builder-canvas-photo-targets.js:", qnaErr); }
;try {
// v3.11.48 — An image clicked on the canvas (portrait or lower photo): its options on the panel — the uploader, size,
// vertical / horizontal position, style, frame, frame colour — scroll into view and flash. Focus stays on the canvas.
function focusBuilderPanelImage(key) {
  const input = document.getElementById('info_image_' + key);
  if (!input) return false;
  const zone = document.querySelector('label.dropzone[for="' + CSS.escape(input.id) + '"]') || input.parentElement;
  const box = (zone && zone.parentElement) || zone;
  const label = document.querySelector('label[for="' + CSS.escape(input.id) + '"]:not(.dropzone)') || box;
  let sc = box.parentElement;
  while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement;
  if (sc && sc !== document.body) {
    const fr = label.getBoundingClientRect(), cr = sc.getBoundingClientRect();
    if (fr.top < cr.top || fr.bottom > cr.bottom) sc.scrollTo({ top: sc.scrollTop + fr.top - cr.top - 12, behavior: 'smooth' });
  }
  for (const el of [label, box]) {
    el.classList.remove('qna-canvas-picked');
    void el.offsetWidth;
    el.classList.add('qna-canvas-picked');
    setTimeout(() => el.classList.remove('qna-canvas-picked'), 1600);
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.focusBuilderPanelImage = focusBuilderPanelImage;
}
if (typeof module !== 'undefined' && module.exports) module.exports = focusBuilderPanelImage;

;if (typeof focusBuilderPanelImage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'focusBuilderPanelImage')) window.focusBuilderPanelImage = focusBuilderPanelImage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/focus-builder-panel-image.js:", qnaErr); }
;try {
// v3.11.48 — In the canvas selection bar of an image (portrait or lower photo): «📷 الصورة» (on click) opens that image's file
// picker (the same input as the panel — upload, PSD / PDF / EPS, background removal all as before). Removed for
// texts / objects and when several are selected.
function ensureBuilderCanvasImageButton(box, target, many) {
  if (!box) return null;
  const bar = box.querySelector('.qna-cs__bar');
  if (!bar) return null;
  let btn = bar.querySelector('button[data-act="image"]');
  const isImage = target && (target.kind === 'portrait' || target.kind === 'photo') && !many;
  if (!isImage) { if (btn) btn.remove(); return null; }
  if (!btn) {
    btn = box.ownerDocument.createElement('button');
    btn.type = 'button';
    btn.dataset.act = 'image';
    btn.textContent = '📷 الصورة';
    btn.title = 'اختيار / تغيير الصورة';
    // the file picker opens on the button's own click (a picker opened from the canvas mousedown is refused)
    btn.addEventListener('click', (e) => { e.preventDefault(); window.QNA.openBuilderCanvasImagePicker?.(window.QNA.builderCanvasSelection); });
    bar.querySelector('.qna-cs__name')?.after(btn);
  }
  return btn;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasImageButton = ensureBuilderCanvasImageButton;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasImageButton;

;if (typeof ensureBuilderCanvasImageButton === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureBuilderCanvasImageButton')) window.ensureBuilderCanvasImageButton = ensureBuilderCanvasImageButton; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/ensure-builder-canvas-image-button.js:", qnaErr); }
;try {
// v3.11.48 — «📷 الصورة» on the canvas bar: opens the file picker of that image's panel input (#info_image_<key>)
// and brings its options into view. Returns false when the input is missing.
function openBuilderCanvasImagePicker(key) {
  const QNA = window.QNA || {};
  const input = document.getElementById('info_image_' + key);
  if (!input) { console.warn('[QNA] canvas image: no input for', key); return false; }
  QNA.focusBuilderPanelImage?.(key);
  input.click();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openBuilderCanvasImagePicker = openBuilderCanvasImagePicker;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openBuilderCanvasImagePicker;

;if (typeof openBuilderCanvasImagePicker === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'openBuilderCanvasImagePicker')) window.openBuilderCanvasImagePicker = openBuilderCanvasImagePicker; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/open-builder-canvas-image-picker.js:", qnaErr); }
;try {
// v3.11.20 — Hooks the direct canvas editing into the builder preview page once per page load:
// mouse down (select / move / resize / bar), keys, and re-drawing the selection frame on scroll / resize.
function attachBuilderCanvasEditing(doc) {
  const QNA = window.QNA || {};
  if (!doc || doc.__qnaCanvasEdit) return false;
  doc.__qnaCanvasEdit = true;
  QNA.ensureBuilderCanvasEditStyle(doc);
  doc.addEventListener('mousedown', (e) => QNA.handleBuilderCanvasPointerDown(e), true);
  doc.addEventListener('keydown', (e) => QNA.handleBuilderCanvasKey(e), true);
  const redraw = () => QNA.refreshBuilderCanvasSelection();
  doc.defaultView.addEventListener('scroll', redraw, { passive: true });
  doc.defaultView.addEventListener('resize', redraw);
  QNA.builderCanvasSelection = '';
  QNA.renderBuilderHiddenObjectsNote?.();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.attachBuilderCanvasEditing = attachBuilderCanvasEditing;
}
if (typeof module !== 'undefined' && module.exports) module.exports = attachBuilderCanvasEditing;

;if (typeof attachBuilderCanvasEditing === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'attachBuilderCanvasEditing')) window.attachBuilderCanvasEditing = attachBuilderCanvasEditing; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/attach-builder-canvas-editing.js:", qnaErr); }
;try {
// v3.11.20 — Wiring only. Hasan (2026-10-18): every object on the «عام» builder canvas can be edited
// directly, by everyone — select, drag, arrows, resize, delete, «الافتراضي», undo / redo.
// Checks every second whether the builder preview page is open and attaches to it (a new page after
// each template load); keys typed on the editor page reach the canvas too; switching template clears
// the selection and the undo history.
function installBuilderCanvasEditing() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.builderCanvasEditingInstalled) return;
  QNA.builderCanvasEditingInstalled = true;
  let lastDoc = null;
  setInterval(() => {
    const doc = QNA.getBuilderCanvasDoc();
    if (doc !== lastDoc) {
      if (!doc) { QNA.builderCanvasSelection = ''; QNA.builderCanvasHistory = { undo: [], redo: [] }; QNA.renderBuilderHiddenObjectsNote?.(); }
      lastDoc = doc;
    }
    if (doc) QNA.attachBuilderCanvasEditing(doc);
  }, 1000);
  document.addEventListener('keydown', (e) => QNA.handleBuilderCanvasKey(e));
  const frame = document.getElementById('previewFrame');
  if (frame) frame.addEventListener('load', () => { QNA.builderCanvasSelection = ''; });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderCanvasEditing = installBuilderCanvasEditing;
  installBuilderCanvasEditing();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderCanvasEditing;

;if (typeof installBuilderCanvasEditing === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installBuilderCanvasEditing')) window.installBuilderCanvasEditing = installBuilderCanvasEditing; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/canvas-edit/install-builder-canvas-editing.js:", qnaErr); }
;try {
// v3.10.97 — Opens the builder template (if another template is open) with the given choices,
// then draws its panels. choices: { group?, head?, body?, base? } — missing ones keep their value.
async function activateInfographicBuilder(choices = {}) {
  const v = () => (window.infographicValues ||= {});
  const applyChoices = () => {
    const values = v();
    if (choices.group) values.builderGroup = choices.group;
    if (choices.head !== undefined) values.builderHead = choices.head; // '' = «اختيار» (v3.11.06)
    if (choices.body !== undefined) values.builderBody = choices.body; // '' = «اختيار» (v3.11.06)
    if (choices.base !== undefined) values.builderBase = choices.base; // '' = «اختيار» (v3.11.06)
    if (choices.backgroundId) values.backgroundId = choices.backgroundId;
  };
  if (!window.state || window.state.template !== 'infographic-builder') {
    window.infographicValuesByTemplate ||= {};
    const saved = window.infographicValuesByTemplate['infographic-builder'] ||= {};
    if (choices.group) saved.builderGroup = choices.group;
    if (choices.head !== undefined) saved.builderHead = choices.head;
    if (choices.body !== undefined) saved.builderBody = choices.body;
    if (choices.base !== undefined) saved.builderBase = choices.base;
    if (choices.backgroundId) { saved.backgroundId = choices.backgroundId; delete saved.backgroundImage; }
    await window.selectGeneralInfographic('infographic-builder');
    // the select hook drew the panels; the background selector may have applied its default
    if (choices.backgroundId && typeof window.applyInfographicBackground === 'function') {
      window.applyInfographicBackground(choices.backgroundId);
    }
    return;
  }
  applyChoices();
  if (choices.backgroundId && typeof window.applyInfographicBackground === 'function') {
    window.applyInfographicBackground(choices.backgroundId);
  }
  await window.QNA.renderInfographicBuilderPanels();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.activateInfographicBuilder = activateInfographicBuilder;
}
if (typeof module !== 'undefined' && module.exports) module.exports = activateInfographicBuilder;

;if (typeof activateInfographicBuilder === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'activateInfographicBuilder')) window.activateInfographicBuilder = activateInfographicBuilder; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/activate-infographic-builder.js:", qnaErr); }
;try {
// v3.10.97 — «تصريحات / حوارات» | «موضوعات عامة» switch at the top of the builder card.
// Switching keeps the upper and lower parts; a middle part that does not belong to the new
// group is replaced by that group's starting middle part.
// v3.11.06: … goes back to «اختيار» (nothing chosen automatically).
function renderInfographicBuilderGroupSwitch(card) {
  if (!card) return null;
  const old = card.querySelector('.infographic-builder-groups');
  if (old) old.remove();
  const QNA = window.QNA || {};
  const current = QNA.getInfographicBuilderGroup();
  const row = document.createElement('div');
  row.className = 'infographic-builder-groups';
  row.setAttribute('role', 'group');
  for (const [id, label] of [['statements', '👤 تصريحات / حوارات'], ['general', '📊 موضوعات عامة']]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.group = id;
    btn.className = 'infographic-builder-groups__btn' + (id === current ? ' is-active' : '');
    btn.setAttribute('aria-pressed', id === current ? 'true' : 'false');
    btn.textContent = label;
    btn.addEventListener('click', async () => {
      if (id === QNA.getInfographicBuilderGroup() && window.state?.template === 'infographic-builder') return;
      const fetcher = QNA.fetchInfographicBuilderLayouts.unfiltered || QNA.fetchInfographicBuilderLayouts;
      const bodies = await fetcher('body');
      const saved = (window.state?.template === 'infographic-builder' ? window.infographicValues : (window.infographicValuesByTemplate || {})['infographic-builder']) || {};
      const body = bodies.find((b) => b.id === saved.builderBody);
      const fits = body && Array.isArray(body.groups) && (body.groups.includes('all') || body.groups.includes(id));
      const choices = { group: id };
      if (!fits && saved.builderBody) choices.body = ''; // v3.11.06: a middle part of the other group goes back to «اختيار»
      await QNA.activateInfographicBuilder(choices);
    });
    row.append(btn);
  }
  const head = card.querySelector('.infographic-builder-card__head');
  if (head) head.insertAdjacentElement('afterend', row);
  else card.prepend(row);
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderGroupSwitch = renderInfographicBuilderGroupSwitch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderGroupSwitch;

;if (typeof renderInfographicBuilderGroupSwitch === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderInfographicBuilderGroupSwitch')) window.renderInfographicBuilderGroupSwitch = renderInfographicBuilderGroupSwitch; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/render-infographic-builder-group-switch.js:", qnaErr); }
;try {
// v3.10.97 — Wiring only: after window.selectGeneralInfographic('infographic-builder') has run
// (menus, backgrounds, preview frame), the builder draws its own panels. Every other template
// goes through the original function unchanged. Load after select-general-infographic.js and
// before init-infographics-feature.js.
function installInfographicBuilderSelectHook() {
  const original = window.selectGeneralInfographic;
  if (typeof original !== 'function') { console.warn('[QNA] builder: selectGeneralInfographic missing'); return; }
  if (original.qnaBuilderHooked) return;
  const hooked = async function selectGeneralInfographicWithBuilder(id) {
    const result = await original.apply(this, arguments);
    if (id === 'infographic-builder' && window.state && window.state.template === 'infographic-builder') {
      try { await window.QNA.renderInfographicBuilderPanels(); }
      catch (error) { console.warn('[QNA] builder panels failed', error); }
    }
    return result;
  };
  hooked.qnaBuilderHooked = true;
  window.selectGeneralInfographic = hooked;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderSelectHook = installInfographicBuilderSelectHook;
  installInfographicBuilderSelectHook();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderSelectHook;

;if (typeof installInfographicBuilderSelectHook === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderSelectHook')) window.installInfographicBuilderSelectHook = installInfographicBuilderSelectHook; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-select-hook.js:", qnaErr); }
;try {
// v3.10.97 — Wiring only: a layout picked in the chooser window (or an AI plate for «الجزء السفلي»)
// now changes the canvas: it opens the builder template with that part.
function installInfographicBuilderChoiceListener() {
  if (window.QNA && window.QNA.infographicBuilderChoiceListening) return;
  window.QNA = window.QNA || {};
  window.QNA.infographicBuilderChoiceListening = true;
  document.addEventListener('qna:infographic-builder-change', (event) => {
    const detail = event.detail || {};
    if (!/^(head|body|base)$/.test(String(detail.part)) || !detail.layout) return;
    const isAi = String(detail.layout).startsWith('ai-background:');
    const layout = isAi ? 'base-background' : detail.layout;
    const choices = { [detail.part]: layout };
    // A generated plate becomes the infographic background (it carries the lower picture).
    if (isAi) {
      const chosen = detail.choices && detail.choices.base;
      choices.backgroundId = (chosen && chosen.backgroundId) || String(detail.layout).slice('ai-background:'.length);
    }
    window.QNA.activateInfographicBuilder(choices).catch((error) => console.warn('[QNA] builder choice failed', error));
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderChoiceListener = installInfographicBuilderChoiceListener;
  installInfographicBuilderChoiceListener();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderChoiceListener;

;if (typeof installInfographicBuilderChoiceListener === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderChoiceListener')) window.installInfographicBuilderChoiceListener = installInfographicBuilderChoiceListener; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-choice-listener.js:", qnaErr); }
;try {
// v3.10.97 — Wiring only: the chooser window shows only the layouts of the current group
// (a layout marked "all" shows in both). Wraps window.QNA.fetchInfographicBuilderLayouts.
function installInfographicBuilderLayoutFilter() {
  window.QNA = window.QNA || {};
  const original = window.QNA.fetchInfographicBuilderLayouts;
  if (typeof original !== 'function') { console.warn('[QNA] builder: layout fetcher missing'); return; }
  if (original.qnaGroupFiltered) return;
  const filtered = async function fetchInfographicBuilderLayoutsForGroup(partId) {
    const list = await original.apply(this, arguments);
    const group = window.QNA.getInfographicBuilderGroup();
    return list.filter((item) => !Array.isArray(item.groups) || item.groups.includes('all') || item.groups.includes(group));
  };
  filtered.qnaGroupFiltered = true;
  filtered.unfiltered = original;
  window.QNA.fetchInfographicBuilderLayouts = filtered;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderLayoutFilter = installInfographicBuilderLayoutFilter;
  installInfographicBuilderLayoutFilter();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderLayoutFilter;

;if (typeof installInfographicBuilderLayoutFilter === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderLayoutFilter')) window.installInfographicBuilderLayoutFilter = installInfographicBuilderLayoutFilter; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-layout-filter.js:", qnaErr); }
;try {
// v3.10.97 — Wiring only: every time the builder card is drawn, the group switch is added to it.
// Wraps window.QNA.renderInfographicBuilderCard (original unchanged).
function installInfographicBuilderCardExtras() {
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicBuilderCard;
  if (typeof original !== 'function') { console.warn('[QNA] builder: card renderer missing'); return; }
  if (original.qnaExtras) return;
  const wrapped = function renderInfographicBuilderCardWithExtras(container) {
    const card = original.apply(this, arguments);
    try { if (card) window.QNA.renderInfographicBuilderGroupSwitch(card); }
    catch (error) { console.warn('[QNA] builder group switch failed', error); }
    return card;
  };
  wrapped.qnaExtras = true;
  window.QNA.renderInfographicBuilderCard = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderCardExtras = installInfographicBuilderCardExtras;
  installInfographicBuilderCardExtras();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderCardExtras;

;if (typeof installInfographicBuilderCardExtras === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicBuilderCardExtras')) window.installInfographicBuilderCardExtras = installInfographicBuilderCardExtras; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/builder/install-infographic-builder-card-extras.js:", qnaErr); }
;try {
// v3.11.34 — Hasan (2026-10-19): «في حوار خاص مع وكالة الأنباء القطرية» is a real, final title — when a box
// still shows it, it counts as edited (no «نص لم يُعدَّل» problem). Punctuation (: « » " ' ـ) and extra
// spaces are ignored, so «: في حوار خاص مع وكالة الأنباء القطرية» also passes. Add more accepted phrases here.
function isAcceptedInfographicSampleText(text) {
  const clean = (s) => String(s == null ? '' : s).replace(/[ـ:«»"'“”.,،؛;()\[\]-]/g, ' ').replace(/\s+/g, ' ').trim();
  const accepted = ['في حوار خاص مع وكالة الأنباء القطرية'];
  const value = clean(text);
  return !!value && accepted.some((phrase) => clean(phrase) === value);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isAcceptedInfographicSampleText = isAcceptedInfographicSampleText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isAcceptedInfographicSampleText;

;if (typeof isAcceptedInfographicSampleText === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isAcceptedInfographicSampleText')) window.isAcceptedInfographicSampleText = isAcceptedInfographicSampleText; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/is-accepted-infographic-sample-text.js:", qnaErr); }
;try {
// v3.10.97 — «عام» infographics (Hasan 2026-10-16): nothing is exported while a portrait is
// missing or a text box still shows its sample text / is empty. Pure: (meta, values) -> problems.
// Optional pictures (label says «اختيارية» / optional) and boxes hidden on purpose (<key>Hidden) pass.
function findInfographicExportProblems(meta, values) {
  const problems = { photos: [], texts: [] };
  if (!meta || !meta.fields) return problems;
  if (meta.chosenParts === 0) problems.noParts = true; // v3.11.06: blank builder
  else if (meta.blankAreas && meta.blankAreas.length) problems.blankAreas = meta.blankAreas.slice(); // v3.11.18
  const v = values || {};
  for (const [key, field] of Object.entries(meta.fields)) {
    if (!field || key === 'date' || field.type === 'auto-date' || field.type === 'time') continue;
    if (field.optional === true) continue;
    const label = field.label || key;
    if (field.type === 'image') {
      if (/اختياري|optional/i.test(label)) continue;
      if (!String(v[key] == null ? '' : v[key]).trim()) problems.photos.push({ key, label });
      continue;
    }
    if (field.type && field.type !== 'text') continue;
    if (v[key + 'Hidden'] === true || v[key + 'Hidden'] === '1') continue;
    // v3.11.01: a number's texts are hidden with their number
    if (field.hiddenWith && (v[field.hiddenWith + 'Hidden'] === true || v[field.hiddenWith + 'Hidden'] === '1')) continue;
    const text = String(v[key] == null ? '' : v[key]);
    const sample = String(field.default == null ? '' : field.default);
    // v3.11.34: an accepted final phrase («في حوار خاص مع وكالة الأنباء القطرية») counts as edited
    const accepted = (typeof window !== 'undefined' && window.QNA && window.QNA.isAcceptedInfographicSampleText)
      || (typeof require === 'function' ? require('./is-accepted-infographic-sample-text') : null);
    if (text.trim() && accepted && accepted(text)) continue;
    if (!text.trim() || (sample.trim() && text.trim() === sample.trim())) problems.texts.push({ key, label });
  }
  return problems;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findInfographicExportProblems = findInfographicExportProblems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findInfographicExportProblems;

;if (typeof findInfographicExportProblems === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findInfographicExportProblems')) window.findInfographicExportProblems = findInfographicExportProblems; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/find-infographic-export-problems.js:", qnaErr); }
;try {
// v3.11.18 — One line in the «⚠️ لم يُصدَّر الإنفوجرافيك» box naming the builder areas still blank
// (only when some — not all — areas are chosen; a fully blank infographic has its own line).
function appendInfographicBlankAreasProblem(box, problems) {
  const areas = (problems && problems.blankAreas) || [];
  if (!box || !areas.length) return null;
  const line = document.createElement('div');
  line.textContent = '⬜ أجزاء فارغة: ' + areas.join('، ') + ' — اختر لها تصميماً من «بناء الإنفوجرافيك».';
  box.append(line);
  return line;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendInfographicBlankAreasProblem = appendInfographicBlankAreasProblem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendInfographicBlankAreasProblem;

;if (typeof appendInfographicBlankAreasProblem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'appendInfographicBlankAreasProblem')) window.appendInfographicBlankAreasProblem = appendInfographicBlankAreasProblem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/append-infographic-blank-areas-problem.js:", qnaErr); }
;try {
// v3.10.97 — Tells the editor why the export did not run: names the missing portraits and the
// boxes still showing their sample text, outlines them in red and brings the first one into view.
function showInfographicExportProblems(problems) {
  const old = document.getElementById('qnaInfographicExportProblems');
  if (old) old.remove();
  const photos = (problems && problems.photos) || [];
  const texts = (problems && problems.texts) || [];
  if (!photos.length && !texts.length && !(problems && problems.noParts) && !(problems && problems.blankAreas && problems.blankAreas.length)) return null; // v3.11.18
  const box = document.createElement('div');
  box.id = 'qnaInfographicExportProblems';
  box.className = 'qna-infographic-export-problems';
  box.setAttribute('role', 'alert');
  box.dir = 'rtl';
  const head = document.createElement('strong');
  head.textContent = '⚠️ لم يُصدَّر الإنفوجرافيك — أكمل ما يلي أولاً:';
  box.append(head);
  if (problems && problems.noParts) {
    const n = document.createElement('div');
    n.textContent = '🧩 الإنفوجرافيك فارغ — اختر الجزء العلوي / الأوسط / السفلي من «بناء الإنفوجرافيك».';
    box.append(n);
  }
  window.QNA?.appendInfographicBlankAreasProblem?.(box, problems); // v3.11.18: «⬜ فارغ» areas
  if (photos.length) {
    const p = document.createElement('div');
    p.textContent = '📷 الصور الناقصة: ' + photos.map((x) => x.label).join('، ');
    box.append(p);
  }
  if (texts.length) {
    const t = document.createElement('div');
    t.textContent = '✏️ نصوص لم تُعدَّل (ما زالت نصاً تجريبياً أو فارغة): ' + texts.map((x) => x.label).join('، ');
    box.append(t);
  }
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'qna-infographic-export-problems__close';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '✕';
  close.addEventListener('click', () => box.remove());
  box.append(close);
  document.body.append(box);
  let first = null;
  for (const item of texts) {
    const input = document.getElementById('info_field_' + item.key);
    if (!input) continue;
    input.classList.add('qna-export-missing');
    input.setAttribute('aria-invalid', 'true');
    input.addEventListener('input', () => { input.classList.remove('qna-export-missing'); input.removeAttribute('aria-invalid'); }, { once: true });
    first ||= input;
  }
  for (const item of photos) {
    const zone = document.querySelector(`label.dropzone[for="info_image_${item.key}"]`);
    if (zone) { zone.classList.add('qna-export-missing'); first ||= zone; }
  }
  if (first && typeof first.scrollIntoView === 'function') first.scrollIntoView({ block: 'center', behavior: 'smooth' });
  setTimeout(() => { if (box.isConnected) box.remove(); }, 12000);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showInfographicExportProblems = showInfographicExportProblems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showInfographicExportProblems;

;if (typeof showInfographicExportProblems === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'showInfographicExportProblems')) window.showInfographicExportProblems = showInfographicExportProblems; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/show-infographic-export-problems.js:", qnaErr); }
;try {
// v3.10.97 — Wiring only: keeps the meta.json of the infographic just opened in
// window.QNA.infographicMetaCache, so the export check can decide synchronously on click.
// (The builder stores its own meta, built from the chosen parts.)
function installInfographicMetaCacheHook() {
  const original = window.selectGeneralInfographic;
  if (typeof original !== 'function') { console.warn('[QNA] export check: selectGeneralInfographic missing'); return; }
  if (original.qnaMetaCached) return;
  const hooked = async function selectGeneralInfographicWithMetaCache(id) {
    const result = await original.apply(this, arguments);
    if (typeof id === 'string' && id.startsWith('infographic-') && id !== 'infographic-builder') {
      try {
        const res = await fetch('/sos-qna-editor/templates/' + id + '/meta.json');
        if (res.ok) {
          window.QNA.infographicMetaCache ||= {};
          window.QNA.infographicMetaCache[id] = await res.json();
        }
      } catch (error) { console.warn('[QNA] export check: meta not cached', id, error); }
    }
    return result;
  };
  hooked.qnaMetaCached = true;
  hooked.qnaBuilderHooked = original.qnaBuilderHooked;
  window.selectGeneralInfographic = hooked;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicMetaCacheHook = installInfographicMetaCacheHook;
  installInfographicMetaCacheHook();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicMetaCacheHook;

;if (typeof installInfographicMetaCacheHook === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicMetaCacheHook')) window.installInfographicMetaCacheHook = installInfographicMetaCacheHook; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/install-infographic-meta-cache-hook.js:", qnaErr); }
;try {
// v3.11.34 — Hasan (2026-10-19): a «عام» infographic with a text box not edited or a picture not set is
// NOT for publishing. It may still be exported for testing and learning only: archive badge «غير معتمد /
// للتدريب», and never a new-infographic notification. This window lists what is missing and asks.
// Resolves 'training' (export for training only) or null (go back and complete it). Esc / outside = null.
function askInfographicTrainingOnlyExport(problems) {
  return new Promise((resolve) => {
    const old = document.getElementById('qnaInfoTrainingOnlyModal');
    if (old) old.remove();
    const overlay = document.createElement('div');
    overlay.id = 'qnaInfoTrainingOnlyModal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dir = 'rtl';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:100003;background:rgba(10,12,20,.55);display:flex;align-items:center;justify-content:center;padding:16px';
    const box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#1b1b1f;border-radius:14px;max-width:580px;width:100%;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-family:inherit;line-height:1.6';
    const title = document.createElement('div');
    title.textContent = '⚠️ الإنفوجرافيك غير مكتمل — لا يصلح للنشر';
    title.style.cssText = 'font-size:18px;font-weight:800;color:#8A1538;margin-bottom:8px';
    box.append(title);
    const addLine = (text) => {
      const line = document.createElement('div');
      line.textContent = text;
      line.style.cssText = 'font-size:14px;font-weight:600;margin:4px 0';
      box.append(line);
    };
    const photos = (problems && problems.photos) || [];
    const texts = (problems && problems.texts) || [];
    if (photos.length) addLine('📷 صور غير موضوعة: ' + photos.map((x) => x.label).join('، '));
    if (texts.length) addLine('✏️ نصوص لم تُعدَّل: ' + texts.map((x) => x.label).join('، '));
    const blank = (problems && problems.blankAreas) || [];
    if (blank.length) addLine('⬜ أجزاء فارغة: ' + blank.join('، ')); // v3.11.36
    const note = document.createElement('div');
    note.textContent = 'يمكن تصديره لأغراض الاختبار والتعلّم فقط: يُحفظ في الأرشيف بشارة «غير معتمد / للتدريب»، ولا يُرسل أي تنبيه بإنفوجرافيك جديد.';
    note.style.cssText = 'font-size:13.5px;font-weight:500;background:#fff8e1;border:1px solid #f1d27a;border-radius:10px;padding:10px 12px;margin:12px 0 6px';
    box.append(note);
    const done = (value) => {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      resolve(value);
    };
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); done(null); } };
    const addButton = (text, bg, fg, border, value) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.choice = value || 'cancel';
      b.style.cssText = `display:block;width:100%;text-align:right;margin:8px 0;padding:12px 14px;border-radius:10px;cursor:pointer;font-family:inherit;font-weight:800;font-size:16px;background:${bg};color:${fg};border:${border}`;
      b.addEventListener('click', () => done(value));
      box.append(b);
      return b;
    };
    const back = addButton('✏️ أكمل النصوص والصور أولاً', '#8A1538', '#fff', '0', null);
    addButton('🧪 تصدير لأغراض الاختبار والتعلّم فقط — ليس للنشر', '#eef0f4', '#1b1b1f', '1px solid #cfd3dc', 'training');
    overlay.append(box);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) done(null); });
    document.addEventListener('keydown', onKey, true);
    document.body.append(overlay);
    try { back.focus(); } catch (_) { /* ignore */ }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.askInfographicTrainingOnlyExport = askInfographicTrainingOnlyExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = askInfographicTrainingOnlyExport;

;if (typeof askInfographicTrainingOnlyExport === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'askInfographicTrainingOnlyExport')) window.askInfographicTrainingOnlyExport = askInfographicTrainingOnlyExport; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/ask-infographic-training-only-export.js:", qnaErr); }
;try {
// v3.11.34 — An incomplete «عام» infographic (texts not edited / pictures not set): asks with
// askInfographicTrainingOnlyExport(); «تدريب» → the export runs as 'training' WITHOUT the approval
// window (so «معتمد» and its notification can't be chosen): approval sent to the server like the approval
// gate does, then the same button is clicked again with both checks passed. «أكمل» → the missing boxes /
// pictures are outlined (showInfographicExportProblems) and nothing is exported.
async function exportInfographicForTrainingOnly(button, problems) {
  const QNA = window.QNA || {};
  const choice = await QNA.askInfographicTrainingOnlyExport(problems);
  if (choice !== 'training') {
    if (typeof QNA.showInfographicExportProblems === 'function') QNA.showInfographicExportProblems(problems);
    return false;
  }
  QNA.infographicExportApproval = 'training';
  try {
    await fetch('/api/infographics/export-approval', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approval: 'training' })
    });
  } catch (error) { /* the archive badge still says training; the server default is no notification */ }
  if (!button || !button.isConnected) return false;
  button.dataset.qnaTrainingOnly = '1';
  button.dataset.qnaApprovalPass = '1';
  button.click();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.exportInfographicForTrainingOnly = exportInfographicForTrainingOnly;
}
if (typeof module !== 'undefined' && module.exports) module.exports = exportInfographicForTrainingOnly;

;if (typeof exportInfographicForTrainingOnly === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportInfographicForTrainingOnly')) window.exportInfographicForTrainingOnly = exportInfographicForTrainingOnly; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/export-infographic-for-training-only.js:", qnaErr); }
;try {
// v3.10.97 — Wiring only: before any export of a «عام» infographic (builder or ready-made), stop
// it when a portrait is missing or a text box was not edited (v3.11.34: those may go out as training only). Runs in the window capture phase,
// so it comes before the approval window and the export itself. الثوابت / sport / other sections
// are not touched (meta.section must be «عام»).
function installGeneralInfographicExportCheck() {
  window.QNA = window.QNA || {};
  if (window.QNA.generalExportCheckInstalled) return;
  window.QNA.generalExportCheckInstalled = true;
  window.addEventListener('click', (event) => {
    const button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button) return;
    // v3.11.34: second click of a «تدريب فقط» export (already checked and answered)
    if (button.dataset.qnaTrainingOnly === '1') { delete button.dataset.qnaTrainingOnly; return; }
    const id = (window.state && window.state.template) || '';
    if (!id.startsWith('infographic-')) return;
    const meta = (window.QNA.infographicMetaCache || {})[id];
    if (!meta || meta.section !== 'عام') return;
    const values = { ...(window.infographicValues || {}) };
    for (const el of document.querySelectorAll('#weeklyBriefingInputsSection [id^="info_field_"]')) {
      values[el.id.slice('info_field_'.length)] = el.value;
    }
    const problems = window.QNA.findInfographicExportProblems(meta, values);
    if (!problems.photos.length && !problems.texts.length && !problems.noParts && !(problems.blankAreas && problems.blankAreas.length)) return; // v3.11.18: blank areas
    event.preventDefault();
    event.stopImmediatePropagation();
    // v3.11.34 / v3.11.36 (Hasan): only a completely empty builder blocks; texts not edited, pictures not
    // set or areas left blank / «اختيار» → may be exported for testing and learning only (no notification,
    // «غير معتمد / للتدريب»).
    const blocking = problems.noParts;
    if (!blocking && typeof window.QNA.exportInfographicForTrainingOnly === 'function') {
      window.QNA.exportInfographicForTrainingOnly(button, problems);
      return;
    }
    window.QNA.showInfographicExportProblems(problems);
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneralInfographicExportCheck = installGeneralInfographicExportCheck;
  installGeneralInfographicExportCheck();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneralInfographicExportCheck;

;if (typeof installGeneralInfographicExportCheck === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installGeneralInfographicExportCheck')) window.installGeneralInfographicExportCheck = installGeneralInfographicExportCheck; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/install-general-infographic-export-check.js:", qnaErr); }
;try {
// v3.14.139 — «افتتاح البورصة» / «افتتاحية البورصة» (Hasan, 2026-12-09: «the export can not go if missing or wrong
// number … it can go but not as approved, it can go for training purposes with yellow badge»).
// Before any export: if the points or the index is empty / still the «00.00» / «00000» placeholder, or a sector is empty (not in the QNA article, or the article's
// number did not match index × percent, so it was left empty and marked red), the post can NOT be approved.
// The same window as the «عام» check asks: complete it, or export for training only («غير معتمد / للتدريب»
// badge, no new-infographic notification) — exportInfographicForTrainingOnly. Once the editor types the
// missing value, the normal approval window comes back. Window capture phase → runs before the approval gate.
// Arabic, story and (v3.14.143) English views: the same fields, the same placeholder rule.
// One function per file (QNA rule).

function installStockOpeningExportCheck() {
  window.QNA = window.QNA || {};
  if (window.QNA.stockOpeningExportCheckInstalled) return true;
  window.QNA.stockOpeningExportCheckInstalled = true;
  var TEMPLATES = ['infographic-stock-opening', 'infographic-stock-opening-story', 'infographic-qse-index', 'infographic-qse-index-story',
    'infographic-stock-opening-en', 'infographic-stock-opening-story-en', 'infographic-qse-index-en']; // v3.14.143 English views (Carbon review)
  var LABELS = {
    change: 'عدد النقاط (تحت السهم)', index: 'مستوى المؤشر العام', sector0: 'قطاع النقل', sector1: 'قطاع الصناعة',
    sector2: 'القطاع العقاري', sector3: 'قطاع الخدمات والسلع الاستهلاكية', sector4: 'قطاع البنوك والخدمات المالية',
    sector5: 'قطاع التأمين', sector6: 'قطاع الاتصالات'
  };
  window.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button) return;
    // second click of a «تدريب فقط» export (already checked and answered)
    if (button.dataset.qnaTrainingOnly === '1' || button.dataset.qnaApprovalPass === '1') return;
    var id = (window.state && window.state.template) || '';
    if (TEMPLATES.indexOf(id) === -1) return;
    var texts = [];
    Object.keys(LABELS).forEach(function (key) {
      var input = document.getElementById('info_field_' + key);
      if (!input) return;
      var value = String(input.value == null ? '' : input.value).trim();
      // the template placeholders «00.00» (points) and «00000» (index) count as missing — that is how
      // «00.00» went out on 9 Dec. A sector may really be «0.00 %» (unchanged), so only empty counts there.
      var placeholder = (key === 'change' || key === 'index') && /^[0٠]+(?:[.,٫][0٠]+)?$/.test(value.replace(/[,\s]/g, ''));
      if (!value || placeholder) texts.push({ key: key, label: LABELS[key] + (value ? ' (' + value + ')' : ' (فارغ)') });
    });
    if (!texts.length) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var problems = { photos: [], texts: texts };
    if (typeof window.QNA.exportInfographicForTrainingOnly === 'function') {
      window.QNA.exportInfographicForTrainingOnly(button, problems);
    } else if (typeof window.QNA.showInfographicExportProblems === 'function') {
      window.QNA.showInfographicExportProblems(problems);
    }
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockOpeningExportCheck = installStockOpeningExportCheck;
  if (typeof document !== 'undefined') installStockOpeningExportCheck();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockOpeningExportCheck;

;if (typeof installStockOpeningExportCheck === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installStockOpeningExportCheck')) window.installStockOpeningExportCheck = installStockOpeningExportCheck; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/install-stock-opening-export-check.js:", qnaErr); }
;try {
// v3.14.140 — Rules for the «الثوابت» manual-export check (Hasan, 2026-12-09: «apply it to all info الثوابت … in
// manual export»). A data field still EMPTY or still showing EXACTLY its template starting value («00.00»,
// «0.00000», «—», «اسم البلدية», sample news text …) was not filled → the post may go out for training only.
// The automatic jobs render and save on the server and never pass through this check.
//   skipTemplates — templates with their own check: «افتتاح / افتتاحية البورصة» (install-stock-opening-export-check)
//                   and «أسعار الوقود» (block-fuel-export-when-incomplete: no export at all, Hasan 2026-10-01).
//   ignoreKeys    — design / wording settings, not data (headline, period, layout switches, arrow, direction …).
//   realDefaultKeys — the starting value can be a real value (a sector at 0.00 %, a metal change of 0.00, a
//                   company name that is also the sample name): only EMPTY counts as missing there.
//   itemsKeys     — card lists («موجز الأخبار», «افتتاحيات الصحف»): every card needs its text.
//   checkTypes    — field types that hold data typed by the editor.
//   rankSlot      — v3.14.143: «Top 5» rows; rows past min(5, gainers_count / losers_count) may stay empty.
// One function per file (QNA rule).

function getFixedInfographicExportRules() {
  return {
    section: 'الثوابت',
    skipTemplates: [
      'infographic-stock-opening', 'infographic-stock-opening-story', 'infographic-qse-index', 'infographic-qse-index-story',
      'infographic-stock-opening-en', 'infographic-stock-opening-story-en', 'infographic-qse-index-en', // v3.14.143 own check too
      'infographic-fuel-prices', 'infographic-fuel-prices-story', 'infographic-fuel-prices-en'
    ],
    ignoreKeys: ['headline', 'period', 'date', 'speakerRole', 'highlightQuote', 'lastLineAlign', 'showDivider', 'gridSnap',
      'cardBorder', 'alignMode', 'direction', 'arrow', 'month',
      'total_value_million_word', 'top_value_million_word', 'mixed_building_type'], // v3.14.191/192 wording (empty = automatic)
    realDefaultKeys: [/^sector\d+$/, /^change\d+$/, /_name_\d+$/],
    rankSlot: /^(gainer|loser)_(?:name|pct)_(\d+)$/, // v3.14.143 «Top 5» row → side count key = gainers_count / losers_count
    itemsKeys: ['itemsJson'],
    checkTypes: ['text', 'textarea', 'time']
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedInfographicExportRules = getFixedInfographicExportRules;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedInfographicExportRules;

;if (typeof getFixedInfographicExportRules === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getFixedInfographicExportRules')) window.getFixedInfographicExportRules = getFixedInfographicExportRules; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/get-fixed-infographic-export-rules.js:", qnaErr); }
;try {
// v3.14.140 — «الثوابت» manual export: lists the data fields that were not filled (empty, or still exactly the
// template starting value), using getFixedInfographicExportRules(). Pure: meta + values in, [{ key, label }] out.
// values[key] = what the editor's input holds now. Card lists (itemsJson): '__DEFAULT__', no card, or a card
// without text → one entry per empty card. One function per file (QNA rule).

function findFixedInfographicMissingFields(meta, values, rules) {
  var out = [];
  if (!meta || !meta.fields || !rules) return out;
  var vals = values || {};
  Object.keys(meta.fields).forEach(function (key) {
    var field = meta.fields[key];
    if (!field || typeof field !== 'object') return;
    if (rules.ignoreKeys.indexOf(key) !== -1) return;
    var label = field.label || key;
    var raw = vals[key];
    var value = String(raw == null ? '' : raw).trim();

    if (rules.itemsKeys.indexOf(key) !== -1) {
      var items = null;
      if (value && value !== '__DEFAULT__') { try { items = JSON.parse(value); } catch (e) { items = null; } }
      if (!Array.isArray(items) || !items.length) { out.push({ key: key, label: 'البطاقات (لم تُعبّأ)' }); return; }
      items.forEach(function (item, i) {
        if (!item || !String(item.text == null ? '' : item.text).trim()) out.push({ key: key, label: 'البطاقة ' + (i + 1) + ' (فارغة)' });
      });
      return;
    }

    if (rules.checkTypes.indexOf(field.type || 'text') === -1) return;
    // v3.14.143 (Carbon review): «Top 5» rows — a side with fewer than 5 companies (4 Nov: 4 losers) leaves the
    // last rows empty. Same rule as the server (get-qse-top-five-expected-count.js): rows past min(5, count) may
    // be empty; with no whole-number count every row is still required.
    var rank = rules.rankSlot && rules.rankSlot.exec(key);
    if (rank && !value) {
      var countText = String(vals[rank[1] + 's_count'] == null ? '' : vals[rank[1] + 's_count']).trim();
      var sideCount = /^\d+$/.test(countText) ? Number(countText) : -1; // empty / «—» / text → every row required
      if (sideCount >= 0 && Number(rank[2]) >= Math.min(5, sideCount)) return;
    }
    if (!value) { out.push({ key: key, label: label + ' (فارغ)' }); return; }
    var realDefault = rules.realDefaultKeys.some(function (re) { return re.test(key); });
    var start = String(field.default == null ? '' : field.default).trim();
    if (!realDefault && start && value === start) out.push({ key: key, label: label + ' (' + value + ')' });
  });
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findFixedInfographicMissingFields = findFixedInfographicMissingFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findFixedInfographicMissingFields;

;if (typeof findFixedInfographicMissingFields === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'findFixedInfographicMissingFields')) window.findFixedInfographicMissingFields = findFixedInfographicMissingFields; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/find-fixed-infographic-missing-fields.js:", qnaErr); }
;try {
// v3.14.140 — «الثوابت» manual export (Hasan, 2026-12-09: «apply it to all info الثوابت … in manual export»): a
// post with a data field not filled (findFixedInfographicMissingFields) can NOT be approved. The same window as
// the «عام» check: complete it, or export for training only («غير معتمد / للتدريب» yellow badge, no
// notification) — exportInfographicForTrainingOnly. Values are read like the «عام» check (infographicValues +
// the open inputs). Window capture phase → before the approval gate. Templates with their own check are
// skipped (rules.skipTemplates). Automatic jobs save on the server and never come here.
// One function per file (QNA rule).

function installFixedInfographicExportCheck() {
  window.QNA = window.QNA || {};
  if (window.QNA.fixedExportCheckInstalled) return true;
  window.QNA.fixedExportCheckInstalled = true;
  window.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button) return;
    // second click of a «تدريب فقط» export (already checked and answered)
    if (button.dataset.qnaTrainingOnly === '1' || button.dataset.qnaApprovalPass === '1') return;
    var QNA = window.QNA;
    var id = (window.state && window.state.template) || '';
    if (!id.startsWith('infographic-') || typeof QNA.getFixedInfographicExportRules !== 'function') return;
    var rules = QNA.getFixedInfographicExportRules();
    if (rules.skipTemplates.indexOf(id) !== -1) return;
    var meta = (QNA.infographicMetaCache || {})[id];
    if (!meta || meta.section !== rules.section) return;
    var values = Object.assign({}, window.infographicValues || {});
    Array.prototype.forEach.call(document.querySelectorAll('[id^="info_field_"]'), function (el) {
      if (!('value' in el)) return;
      var key = el.id.slice('info_field_'.length);
      // v3.14.143 (Carbon review): «اسم آخر (كتابة يدوية)» — the company <select> holds '__custom__', the typed
      // name lives in its picker; a blank typed name must count as empty, never as '__custom__'.
      if (el.value === '__custom__') {
        var picker = (QNA.stockClosingControllers || []).find(function (c) { return c.fieldKey === key; });
        values[key] = picker && typeof picker.getValue === 'function' ? String(picker.getValue() || '') : '';
        return;
      }
      values[key] = el.value;
    });
    var texts = QNA.findFixedInfographicMissingFields(meta, values, rules);
    if (!texts.length) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var problems = { photos: [], texts: texts };
    if (typeof QNA.exportInfographicForTrainingOnly === 'function') {
      QNA.exportInfographicForTrainingOnly(button, problems);
    } else if (typeof QNA.showInfographicExportProblems === 'function') {
      QNA.showInfographicExportProblems(problems);
    }
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedInfographicExportCheck = installFixedInfographicExportCheck;
  if (typeof document !== 'undefined') installFixedInfographicExportCheck();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFixedInfographicExportCheck;

;if (typeof installFixedInfographicExportCheck === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installFixedInfographicExportCheck')) window.installFixedInfographicExportCheck = installFixedInfographicExportCheck; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/export-check/install-fixed-infographic-export-check.js:", qnaErr); }
;try {
function initInfographicsFeature() {
  window.installInfographicsDropdown?.();
  const rightPanel = document.querySelector('.panel-image-settings');
  const headline = document.getElementById('headlineSection');
  if (!rightPanel || !headline) return;
  let right = document.getElementById('generalInfographicsSection');
  if (!right) {
    right = document.createElement('section'); right.id = 'generalInfographicsSection'; right.className = 'field';
    right.style.cssText = 'display:none;border:1px solid #8A1538;border-radius:12px;padding:16px;margin-bottom:20px';
    rightPanel.prepend(right);
  }
  let left = document.getElementById('weeklyBriefingInputsSection');
  if (!left) {
    left = document.createElement('section'); left.id = 'weeklyBriefingInputsSection'; left.className = 'field';
    left.style.display = 'none'; headline.before(left);
  }
  window.infographicValues ||= {};
  if (typeof window.renderInfographicsTemplatesSubmenu === 'function') {
    window.renderInfographicsTemplatesSubmenu(right, window.QNA?.getDefaultGeneralInfographicId?.() || 'infographic-single-statement', window.selectGeneralInfographic); // v3.10.83
  } else {
    window.renderGeneralInfographicsMenu(right, 'infographic-weekly-briefing', window.selectGeneralInfographic);
  }
  document.getElementById('previewFrame')?.addEventListener('load', window.syncInfographicFrame);
}
window.initInfographicsFeature = initInfographicsFeature;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initInfographicsFeature);
else initInfographicsFeature();


;if (typeof initInfographicsFeature === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'initInfographicsFeature')) window.initInfographicsFeature = initInfographicsFeature; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/init-infographics-feature.js:", qnaErr); }
;try {
function openInfographicsFromInactivity(modal, templateId) {
  // v3.13.52 — no template given → the الثوابت default (get-default-fixed-infographic-id.js), «مواقيت الصلاة» only if it is missing.
  const targetTemplate = templateId || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getDefaultFixedInfographicId === 'function' && window.QNA.getDefaultFixedInfographicId()) || 'infographic-prayer-times';
  if (modal) {
    modal.style.display = 'none';
  }
  if (typeof window !== 'undefined' && typeof window.selectGeneralInfographic === 'function') {
    window.selectGeneralInfographic(targetTemplate);
  } else if (typeof window !== 'undefined') {
    window.location.href = '/?infographic=' + encodeURIComponent(targetTemplate);
    return;
  }
  try {
    if (typeof window !== 'undefined' && window.history && window.history.pushState) {
      window.history.pushState({}, '', '/?infographic=' + encodeURIComponent(targetTemplate));
    }
  } catch (err) {
    console.warn('[QNA] could not update history state:', err);
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.openInfographicsFromInactivity = openInfographicsFromInactivity;

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const reqId = params.get('infographic');
        if (reqId && typeof window.selectGeneralInfographic === 'function') {
          window.selectGeneralInfographic(reqId);
        }
      } catch (e) {}
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { openInfographicsFromInactivity };
}

;if (typeof openInfographicsFromInactivity === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'openInfographicsFromInactivity')) window.openInfographicsFromInactivity = openInfographicsFromInactivity; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/open-infographics-from-inactivity.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.50 — reloads the editor from the cloud (latest update), discarding all unsaved work.
// 1) re-downloads every stylesheet / external script the page uses with cache:'reload', which
//    refreshes the browser's HTTP cache (a plain reload may keep CSS/JS for up to 10 minutes);
// 2) opens `path` with a unique `_fresh` parameter, so the page itself can never come from a cache
//    (the editor page is already sent with Cache-Control: no-store).
// Never waits more than 2.5 s for step 1. `path` defaults to '/'.
window.QNA.reloadEditorFromCloud = async function reloadEditorFromCloud(path) {
  if (window.QNA.reloadingEditorFromCloud) return;
  window.QNA.reloadingEditorFromCloud = true;
  const target = new URL(path || '/', window.location.origin);
  target.searchParams.set('_fresh', String(Date.now()));
  const urls = new Set();
  document.querySelectorAll('link[rel="stylesheet"][href], script[src]').forEach((el) => {
    const raw = el.getAttribute('href') || el.getAttribute('src');
    try {
      const u = new URL(raw, window.location.href);
      if (u.origin === window.location.origin) urls.add(u.href);
    } catch (_) { /* ignore malformed */ }
  });
  const refresh = Promise.all([...urls].map((u) => fetch(u, { cache: 'reload', credentials: 'same-origin' }).catch(() => null)));
  const limit = new Promise((resolve) => setTimeout(resolve, 2500));
  try {
    await Promise.race([refresh, limit]);
  } catch (err) {
    console.warn('[QNA] reloadEditorFromCloud: asset refresh failed, reloading anyway', err);
  }
  window.location.replace(target.pathname + target.search);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/inactivity/reload-editor-from-cloud.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.50 — «تنبيه عدم النشاط»: every button reloads the editor from the cloud (latest update),
// clearing all unsaved work (Hasan: "all should force refresh the Editor, it is too important").
//   منشور "بوست" جديد          → fresh editor
//   إنفوجرافيك جديد             → fresh editor opened on the الثوابت default (v3.13.52: «افتتاح البورصة», ?infographic=…)
//   ارشيف المنشورات / الانفوجرافيك → archive opens in a new tab as before, and this tab reloads fresh
// One capture listener on document runs before the buttons' own handlers (the modal is built later),
// so editor.js and open-infographics-from-inactivity.js stay untouched.
window.QNA.installInactivityForceRefresh = function installInactivityForceRefresh() {
  if (window.QNA.inactivityForceRefreshInstalled) return;
  window.QNA.inactivityForceRefreshInstalled = true;
  document.addEventListener('click', (event) => {
    const el = event.target && event.target.closest
      ? event.target.closest('#btnNewDesign, #btnInactivityNewInfographic, #btnInactivityArchive, #btnInactivityInfographicsArchive')
      : null;
    if (!el || !el.closest('#inactivityModal')) return;
    if (typeof window.QNA.reloadEditorFromCloud !== 'function') {
      console.warn('[QNA] reloadEditorFromCloud missing — plain reload');
      if (el.id === 'btnNewDesign' || el.id === 'btnInactivityNewInfographic') {
        event.preventDefault();
        window.location.reload();
      }
      return;
    }
    if (el.id === 'btnNewDesign') {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.QNA.reloadEditorFromCloud('/');
    } else if (el.id === 'btnInactivityNewInfographic') {
      event.preventDefault();
      event.stopImmediatePropagation();
      // v3.13.52 (Hasan, 4 Nov 2026) — the الثوابت default (get-default-fixed-infographic-id.js: «افتتاح البورصة»), was «مواقيت الصلاة».
      window.QNA.reloadEditorFromCloud('/?infographic=' + encodeURIComponent(window.QNA.getDefaultFixedInfographicId?.() || 'infographic-prayer-times'));
    } else {
      // Archive links: let the browser open the archive tab first, then refresh this tab.
      setTimeout(() => window.QNA.reloadEditorFromCloud('/'), 300);
    }
  }, true);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/inactivity/install-inactivity-force-refresh.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-9.js.map?v=4a902a4c2a99