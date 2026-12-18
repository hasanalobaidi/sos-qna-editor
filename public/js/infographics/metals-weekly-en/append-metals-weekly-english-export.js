// v3.14.151 — «أسعار المعادن في الأسبوع»: exporting the Arabic Instagram / X copy (infographic-metals-weekly) also exports
// the English Instagram 1080×1350 «Weekly Metal Prices» (infographic-metals-weekly-en, Hasan 10 Dec 2026) with the SAME
// data — the Arabic copy's export snapshot, typed edits included (build-metals-weekly-en-fields.js: headline and week
// line in English, prices / changes in Latin digits). The year of the week line comes from the editor's picked date
// (state.pickedDate), else today in Qatar. When anything cannot be read the English copy is SKIPPED and the editor is
// warned (warnCompanionEnglishSkipped); the Arabic copy still exports (Rule C6). Exact ids only; an English copy already
// in the list is not added twice. Returns the same array. One function per file (Rule A1).

function appendMetalsWeeklyEnglishExport(items, state) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-metals-weekly');
  if (!main || items.some(item => item && item.template === 'infographic-metals-weekly-en')) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const picked = state && /^\d{4}-\d{2}-\d{2}$/.test(String(state.pickedDate || '')) ? state.pickedDate : '';
  const refIso = picked || new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10);
  let build = typeof Q.buildMetalsWeeklyEnFields === 'function' ? Q.buildMetalsWeeklyEnFields : null;
  if (!build && typeof module !== 'undefined' && module.exports && typeof require === 'function') {
    try { build = require('./build-metals-weekly-en-fields.js'); } catch (_) { build = null; }
  }
  let result = { ok: false, problems: ['ملفات الترجمة غير محمّلة'] };
  // never let the English copy stop the Arabic export (Carbon review v3.14.151)
  if (typeof build === 'function') { try { result = build(main.infographicFields || {}, refIso) || result; } catch (err) { result = { ok: false, problems: [String(err && err.message || err)] }; } }
  if (!result.ok) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') Q.warnCompanionEnglishSkipped('أسعار المعادن في الأسبوع', result.problems);
    else console.warn('[QNA] «أسعار المعادن في الأسبوع» English copy skipped: ' + result.problems.join(' · '));
    return items;
  }
  items.push({ ...main, template: 'infographic-metals-weekly-en',
    filename: String(main.filename || 'qna_metals_weekly').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: result.fields });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendMetalsWeeklyEnglishExport = appendMetalsWeeklyEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendMetalsWeeklyEnglishExport;
