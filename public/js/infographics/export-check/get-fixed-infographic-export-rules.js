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
