// Groups visible «موجز الأخبار» items (keeping each item's original index in items[]) into visual rows:
// - An item with fullRow === true occupies its own centered single-card row.
// - Consecutive normal items pair up [rightCard, leftCard] (RTL order).
// - A trailing unpaired normal item becomes a centered single-card row.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function buildMojazRows(items) {
  if (!Array.isArray(items)) return [];
  var indexed = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it && ((it.text && String(it.text).trim() !== '') || (it.city && String(it.city).trim() !== ''))) {
      indexed.push({ item: it, index: i });
    }
  }
  var rows = [];
  var pendingRight = null;
  for (var j = 0; j < indexed.length; j++) {
    var entry = indexed[j];
    if (entry.item.fullRow) {
      if (pendingRight) {
        rows.push({ single: true, cards: [pendingRight.item], indices: [pendingRight.index] });
        pendingRight = null;
      }
      rows.push({ single: true, cards: [entry.item], indices: [entry.index] });
    } else if (!pendingRight) {
      pendingRight = entry;
    } else {
      rows.push({ single: false, cards: [pendingRight.item, entry.item], indices: [pendingRight.index, entry.index] });
      pendingRight = null;
    }
  }
  if (pendingRight) {
    rows.push({ single: true, cards: [pendingRight.item], indices: [pendingRight.index] });
  }
  return rows;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildMojazRows = buildMojazRows;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildMojazRows;
