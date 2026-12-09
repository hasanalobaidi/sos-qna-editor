// v3.12.08 — Templates that take the SAME QNA stock article as the original one. fetchQnaStockArticleClient
// throws away a reply when the open template is not the one it fetched for (the «template changed while
// fetching» guard); this lists the other templates that are a valid target for the same data.
//   opening → «افتتاح البورصة» (infographic-qse-index, الثوابت / Nov 2026). closing → none yet.
// Exact ids only (Rule C6). One function per file (Rule A1).

function getStockArticleExtraTemplates(type) {
  if (type === 'opening') return ['infographic-qse-index'];
  return [];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getStockArticleExtraTemplates = getStockArticleExtraTemplates;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getStockArticleExtraTemplates;
