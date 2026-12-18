// v3.14.85 / v3.14.86 — «موجز الأخبار»: places rows of boxes with ONE equal visible gap (Hasan, 28 Nov 2026: «equal
// space between each 2 boxes vertically», then «each box height should match the number of lines so no empty spaces
// up or down» → chose «Equal gaps per column»).
//   - every box keeps its own height (exactly its text lines — no empty space inside, v3.14.86);
//   - each column (Right / Left) is stacked on its own: a box sits exactly one gap under the box above it in the same
//     column (the gap is measured to the top of its city tab when it has one);
//   - a row that starts a city (has a city tab), a centered row and the row after a centered row line up across both
//     columns: they start one gap under the LOWER column, so the city tabs of a new city sit on one line;
//   - the gap is as large as fits (up to maxGap, never under minGap) and the whole block is centered between the date
//     and the ships with equal margins, never covering the ships.
// rows: [{ cells: [{ entry: { height, hasCity }, col: 'R'|'L'|'C' }] }] (from assignMojazGroupCells / compact / tidy).
// bounds: getMojazSafeBounds(isStory). Returns [{ entry, col, y, height, gap }] (y = top of the box body).
// Pure (Rule B1), one function per file (Rule A1).

function placeMojazCellsEqualGaps(rows, bounds, opts) {
  var o = opts || {};
  var tabH = typeof bounds.cityTabOffset === 'number' ? bounds.cityTabOffset : 37.5;
  var maxGap = typeof o.maxGap === 'number' ? o.maxGap : 34.0;
  var minGap = typeof o.minGap === 'number' ? o.minGap : 8.0;
  var list = (rows || []).filter(function (r) { return r && r.cells && r.cells.length; });
  if (!list.length) return [];

  var layout = function (gap) {
    var bottom = { R: null, L: null };
    var lowest = function () {
      var vals = [bottom.R, bottom.L].filter(function (v) { return v !== null; });
      return vals.length ? Math.max.apply(null, vals) : null;
    };
    var out = [];
    var prevCentered = false;
    list.forEach(function (row, ri) {
      var rowTab = row.cells.some(function (c) { return c.entry.hasCity; });
      var centered = row.cells.some(function (c) { return c.col === 'C'; });
      if (ri === 0 || rowTab || centered || prevCentered) {
        var base = lowest();
        var top = (base === null ? 0 : base + gap) + (rowTab ? tabH : 0);
        row.cells.forEach(function (c) {
          out.push({ entry: c.entry, col: c.col, y: top });
          var b = top + c.entry.height;
          if (c.col === 'C') { bottom.R = Math.max(bottom.R || 0, b); bottom.L = Math.max(bottom.L || 0, b); } else bottom[c.col] = b;
        });
      } else {
        row.cells.forEach(function (c) {
          var above = bottom[c.col] !== null ? bottom[c.col] : lowest();
          var y = (above === null ? 0 : above + gap) + (c.entry.hasCity ? tabH : 0);
          out.push({ entry: c.entry, col: c.col, y: y });
          bottom[c.col] = y + c.entry.height;
        });
      }
      prevCentered = centered;
    });
    return { cells: out, end: lowest() || 0 };
  };

  var firstTab = list[0].cells.some(function (c) { return c.entry.hasCity; });
  var minVisualTop = (firstTab ? bounds.minTopWithTab : bounds.minTopNoTab) - (firstTab ? tabH : 0);
  // Equal margins even when the boxes fill the page (same space under the date and above the ships).
  var margin = Math.max(minVisualTop - bounds.headerBottomY, bounds.shipsTopY - bounds.maxBottom);
  var room = (bounds.shipsTopY - margin) - (bounds.headerBottomY + margin);
  var gap = maxGap;
  var res = layout(gap);
  while (res.end > room && gap > minGap) {
    gap = Math.max(minGap, Math.round((gap - 0.5) * 10) / 10);
    res = layout(gap);
  }
  var mid = (bounds.headerBottomY + bounds.shipsTopY) / 2.0;
  var visualTop = Math.max(minVisualTop, Math.min(Math.max(minVisualTop, bounds.shipsTopY - margin - res.end), mid - res.end / 2.0));
  return res.cells.map(function (c) {
    return { entry: c.entry, col: c.col, y: Math.round((c.y + visualTop) * 100) / 100, height: c.entry.height, gap: gap };
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.placeMojazCellsEqualGaps = placeMojazCellsEqualGaps;
}
if (typeof module !== 'undefined' && module.exports) module.exports = placeMojazCellsEqualGaps;
