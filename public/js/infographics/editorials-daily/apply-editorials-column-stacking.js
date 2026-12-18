// v3.14.85 — «افتتاحيات الصحف» automatic layout: moves the automatic blocks to equal gaps per column
// (stackEditorialsColumnsEqualGaps) and redraws the gold divider of each automatic pair so it runs from the higher
// logo zone to the lower end of the two texts. Only when no block was placed by hand (manual layouts keep the user's
// places; «تلقائي» uses the same stacking in tidy-editorials-blocks-in-place.js). Mutates placements + dividers.
// Returns true when it re-stacked. Pure calculation (B1), one function per file (A1).

function applyEditorialsColumnStacking(placements, dividers, bounds, isStory) {
  var list = Array.isArray(placements) ? placements : [];
  if (!list.length) return false;
  var manual = list.some(function (p) {
    return (p.item.customX !== null && p.item.customX !== undefined) || (p.item.customY !== null && p.item.customY !== undefined);
  });
  if (manual) return false;
  var stack = (typeof window !== 'undefined' && window.QNA && window.QNA.stackEditorialsColumnsEqualGaps)
    || (typeof require === 'function' ? require('./stack-editorials-columns-equal-gaps.js') : null);
  if (typeof stack !== 'function') return false;

  var colOf = function (x) {
    if (Math.abs(x - bounds.rightColX) < 1) return 'R';
    if (Math.abs(x - bounds.leftColX) < 1) return 'L';
    return 'C';
  };
  var ordered = list.slice().sort(function (a, b) { return (Math.abs(a.y - b.y) > 0.5 ? a.y - b.y : b.x - a.x); });
  var oldY = ordered.map(function (p) { return p.y; });
  var tops = stack(ordered.map(function (p) { return { col: colOf(p.x), height: p.height }; }), bounds, {
    desiredGap: isStory ? 116.0 : 48.0,
    minGap: 16.0
  });
  if (!tops) return false;
  ordered.forEach(function (p, i) { p.y = tops[i]; });

  // Gold dividers: one per automatic pair (blocks that shared a row before the re-stack).
  if (Array.isArray(dividers)) {
    dividers.length = 0;
    for (var i = 0; i < ordered.length; i++) {
      for (var j = i + 1; j < ordered.length; j++) {
        var a = ordered[i];
        var b = ordered[j];
        if (Math.abs(oldY[i] - oldY[j]) > 0.5 || a.autoRowKind !== 'pair' || b.autoRowKind !== 'pair') continue;
        var y0 = Math.min(a.y, b.y) + bounds.logoZoneHeight;
        var y1 = Math.max(a.y + bounds.logoZoneHeight + (a.textHeight || 0), b.y + bounds.logoZoneHeight + (b.textHeight || 0));
        dividers.push({ x: isStory ? 537.37 : 540.0, y: Math.round(y0 * 100) / 100, height: Math.round((y1 - y0) * 100) / 100 });
      }
    }
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyEditorialsColumnStacking = applyEditorialsColumnStacking;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyEditorialsColumnStacking;
