// v3.14.78 — «موجز الأخبار» export = what the editor shows (Hasan, 27 Nov 2026: «it should keep the boxes arrangements
// and order that i made last and exported saved with»).
// The editor lays out empty boxes as preview placeholders, but the PNG export hides empty boxes and re-runs the
// automatic layout, so boxes the user did NOT drag jumped to other places in the export and in the archive.
// When at least one box was placed by hand, this pins EVERY filled box of the export item to the exact x / y
// the editor preview shows (customX / customY), so the PNG, the Story copy and the archive record (reopened later)
// all keep the user's last arrangement and order. No manual box → the automatic layout is left as it is.
// Runs in buildExportItems() before appendMojazDailyStoryExport. One function per file (Rule A1).

function freezeMojazManualLayoutForExport(items) {
  if (!Array.isArray(items)) return items;
  var QNA = (typeof window !== 'undefined' && window.QNA) || {};
  var parseFn = QNA.parseMojazItems || (typeof require === 'function' ? require('./parse-mojaz-items.js') : null);
  var computeAuto = QNA.computeMojazAutoLayout || (typeof require === 'function' ? require('./compute-mojaz-auto-layout.js') : null);
  var measureH = QNA.measureMojazCardHeight || (typeof require === 'function' ? require('./measure-mojaz-card-height.js') : null);
  var getPreview = QNA.getMojazPreviewText || (typeof require === 'function' ? require('./get-mojaz-preview-text.js') : null);
  if (typeof parseFn !== 'function' || typeof computeAuto !== 'function') return items;

  items.forEach(function (item) {
    if (!item || item.template !== 'infographic-mojaz-daily' || !item.infographicFields) return;
    var fields = item.infographicFields;
    var list = parseFn(fields.itemsJson !== undefined ? fields.itemsJson : '__DEFAULT__');
    var anyManual = list.some(function (it) { return it.customX !== null || it.customY !== null; });
    if (!anyManual) return;

    // Same layout the editor preview draws (empty boxes shown as placeholders with the sample text).
    var sample = typeof getPreview === 'function' ? getPreview() : '';
    var effList = list.map(function (it) {
      var hasTxt = Boolean(it.text && String(it.text).trim() !== '');
      var hasCit = Boolean(it.city && String(it.city).trim() !== '');
      return Object.assign({}, it, {
        city: hasTxt ? it.city : (hasCit ? it.city : 'المدينة'),
        text: hasTxt ? it.text : sample
      });
    });
    var heights = effList.map(function (it) {
      return typeof measureH === 'function' ? measureH(it.text) : { cardHeight: 135.8, lines: 4 };
    });
    var placements = computeAuto(effList, heights, false, fields.alignMode || 'top');

    placements.forEach(function (pl) {
      var src = list[pl.index];
      if (!src || !(src.text && String(src.text).trim() !== '')) return;
      src.customX = pl.x;
      src.customY = pl.y;
    });
    item.infographicFields = Object.assign({}, fields, { itemsJson: JSON.stringify(list) });
  });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.freezeMojazManualLayoutForExport = freezeMojazManualLayoutForExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = freezeMojazManualLayoutForExport;
