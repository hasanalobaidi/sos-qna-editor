// v3.14.85 — «افتتاحيات الصحف»: equal vertical gaps PER COLUMN (Hasan, 28 Nov 2026: «in auto boxes arrangements, we
// need to see equal space between each 2 boxes vertically» → chose «Equal gaps per column»). The blocks are text only
// (no background), so the old row grid (next row under the TALLER block) left a bigger hole under the shorter text
// (e.g. 108 px under الوطن vs 48 px under الشرق). Now:
//   - each column (Right / Left) is stacked on its own: every block starts exactly one gap under the text of the block
//     above it in the same column; the first blocks of both columns share the same top (row 1 logos on one line);
//   - a centered block spans both columns: it starts one gap under the lower column, and both columns continue under it;
//   - ONE gap for the whole page, as large as fits (up to desiredGap, never under minGap), with the Left column above
//     the skyline (maxBottomLeft) and the Right column above the desk (maxBottomRight);
//   - the block is centered between the date line and the desk (or the skyline when only the left side reaches lowest).
// blocks: [{ col: 'R'|'L'|'C', height }] in reading order (top to bottom, Right before Left).
// Returns the new tops [y] in the same order, or null when nothing can be placed. Pure (B1), one function (A1).

function stackEditorialsColumnsEqualGaps(blocks, bounds, opts) {
  var list = Array.isArray(blocks) ? blocks : [];
  if (!list.length) return null;
  var o = opts || {};
  var desiredGap = typeof o.desiredGap === 'number' ? o.desiredGap : 48.0;
  var minGap = typeof o.minGap === 'number' ? o.minGap : 16.0;

  var layout = function (gap) {
    var bottom = { R: null, L: null };
    var tops = [];
    list.forEach(function (b) {
      var top;
      if (b.col === 'C') {
        var vals = [bottom.R, bottom.L].filter(function (v) { return v !== null; });
        top = vals.length ? Math.max.apply(null, vals) + gap : 0;
        bottom.R = top + b.height;
        bottom.L = top + b.height;
      } else {
        top = bottom[b.col] !== null ? bottom[b.col] + gap : 0;
        bottom[b.col] = top + b.height;
      }
      tops.push(top);
    });
    return { tops: tops, right: bottom.R || 0, left: bottom.L === null ? null : bottom.L };
  };
  var fitsWith = function (res, start) {
    return start + res.right <= bounds.maxBottomRight + 0.5 && (res.left === null || start + res.left <= bounds.maxBottomLeft + 0.5);
  };
  var startFor = function (res) {
    var span = Math.max(res.right, res.left || 0);
    var leftLowest = res.left !== null && res.left >= res.right;
    var bottomVisual = leftLowest ? bounds.skylineTopY : bounds.deskTopY;
    var ideal = (bounds.headerBottomY + bottomVisual) / 2.0 - span / 2.0;
    var maxStart = Math.min(bounds.maxBottomRight - res.right, res.left === null ? Infinity : bounds.maxBottomLeft - res.left);
    return Math.max(bounds.minTop, Math.min(Math.max(bounds.minTop, maxStart), ideal));
  };

  var gap = desiredGap;
  var res = layout(gap);
  var start = startFor(res);
  while (!fitsWith(res, start) && gap > minGap) {
    gap = Math.max(minGap, gap - 2);
    res = layout(gap);
    start = startFor(res);
  }
  return res.tops.map(function (t) { return Math.round((start + t) * 100) / 100; });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stackEditorialsColumnsEqualGaps = stackEditorialsColumnsEqualGaps;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stackEditorialsColumnsEqualGaps;
