// v3.14.151 — «Weekly Metal Prices» (infographic-metals-weekly-en): the English copy's fields from the Arabic copy's
// fields (infographic-metals-weekly) — used by BOTH the editor export (append-metals-weekly-english-export.js) and the
// Thursday automatic run (server/infographics/metals-weekly-auto/build-metals-weekly-auto-companion-fields.js), so the
// two can never differ. Same six prices and three changes (Latin digits; the English page writes a change «- 0.19»),
// the headline and week line in English (format-metals-weekly-headline-en.js, format-metals-week-date-line-en.js);
// `date` = the English week line. refIso = the week's Thursday / the editor's date (YYYY-MM-DD), for the year.
// Returns { ok:true, fields } or { ok:false, problems:[Arabic reasons] } — never a guessed value (Rule C6).
// One function per file (Rule A1).

function buildMetalsWeeklyEnFields(fieldsAr, refIso) {
  // The browser's <script> copies first (window.QNA), Node's require only as the fallback (Carbon review v3.14.151:
  // a page with a global module / require shim must still use the loaded scripts).
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const load = (name, file) => {
    if (typeof Q[name] === 'function') return Q[name];
    if (typeof module !== 'undefined' && module.exports && typeof require === 'function') { try { return require(file); } catch (_) { return null; } }
    return null;
  };
  const headlineEn = load('formatMetalsWeeklyHeadlineEn', './format-metals-weekly-headline-en.js');
  const weekEn = load('formatMetalsWeekDateLineEn', './format-metals-week-date-line-en.js');
  if (typeof headlineEn !== 'function' || typeof weekEn !== 'function') return { ok: false, problems: ['ملفات الترجمة غير محمّلة'] };
  const src = fieldsAr || {};
  const latin = value => String(value == null ? '' : value).replace(/[‎‏؜​-‍﻿‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/٪/g, '%').replace(/−/g, '-').trim();
  const out = Object.assign({}, src);
  const bad = [];
  for (const k of ['1', '2', '0']) {
    for (const key of ['start' + k, 'end' + k]) {
      const value = latin(src[key]).replace(/,/g, '');
      if (!/^\d+(?:\.\d+)?$/.test(value) || /^[0.]+$/.test(value)) bad.push(key); else out[key] = value;
    }
    const pct = latin(src['pct' + k]);
    // «0.19-», «-0.19», «0.19- %», «1.18» — one number, one sign at most (before or after), optional «%»
    if (!/^(?:-?\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?\s*-)\s*%?$/.test(pct)) bad.push('pct' + k); else out['pct' + k] = pct;
  }
  const headline = headlineEn(src.headline, src.pct1);
  const week = weekEn(src.week_date || src.date, refIso);
  const problems = [];
  if (!week) problems.push('تعذّرت قراءة سطر الأسبوع');
  if (!headline) problems.push('تعذّرت ترجمة العنوان (أو لا يطابق اتجاه نسبة الذهب)');
  if (bad.length) problems.push('قيم فارغة أو غير مكتملة: ' + bad.join('، '));
  if (problems.length) return { ok: false, problems };
  out.headline = headline;
  out.week_date = week;
  out.date = week;
  return { ok: true, fields: out };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildMetalsWeeklyEnFields = buildMetalsWeeklyEnFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildMetalsWeeklyEnFields;
