// v3.14.188 — «التداولات العقارية الأسبوعية»: exporting the Arabic copy (infographic-realestate-weekly) also exports the
// English Instagram 1080×1350 «Weekly Real Estate Transactions» (infographic-realestate-weekly-en, Hasan 15 Dec 2026) with
// the SAME data — the Arabic export snapshot, typed edits included (build-realestate-weekly-en-fields.js). Anything
// unreadable → the English copy is SKIPPED and the editor warned (warnCompanionEnglishSkipped); the Arabic still exports
// (Rule C6). Exact ids; never added twice. Returns the same array. One function per file (Rule A1).

function appendRealestateWeeklyEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-realestate-weekly');
  if (!main || items.some(item => item && item.template === 'infographic-realestate-weekly-en')) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  let build = typeof Q.buildRealestateWeeklyEnFields === 'function' ? Q.buildRealestateWeeklyEnFields : null;
  if (!build && typeof module !== 'undefined' && module.exports && typeof require === 'function') {
    try { build = require('./build-realestate-weekly-en-fields.js'); } catch (_) { build = null; }
  }
  let result = { ok: false, problems: ['ملفات الترجمة غير محمّلة'] };
  if (typeof build === 'function') { try { result = build(main.infographicFields || {}) || result; } catch (err) { result = { ok: false, problems: [String(err && err.message || err)] }; } }
  if (!result.ok) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') Q.warnCompanionEnglishSkipped('التداولات العقارية الأسبوعية', result.problems);
    else console.warn('[QNA] «التداولات العقارية الأسبوعية» English copy skipped: ' + result.problems.join(' · '));
    return items;
  }
  items.push({ ...main, template: 'infographic-realestate-weekly-en',
    filename: String(main.filename || 'qna_realestate_weekly').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: result.fields });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendRealestateWeeklyEnglishExport = appendRealestateWeeklyEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendRealestateWeeklyEnglishExport;
