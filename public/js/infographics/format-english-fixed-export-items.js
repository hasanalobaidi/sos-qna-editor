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
