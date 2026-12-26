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
