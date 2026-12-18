// v3.14.78 — «✨ ترتيب تلقائي للشبكة» for «افتتاحيات الصحف» (Hasan, 27 Nov 2026, same rule as «موجز الأخبار»):
// tidy the newspaper blocks WHERE THEY ARE NOW, never changing the newspaper order. It only:
//   1) snaps each block to its nearest column (Right 597.28 / Center 324.8 / Left 52.32),
//   2) groups blocks that sit side by side into rows (max 2) and aligns their upper edges,
//   3) sets even spaces between rows (48px, down to 16px if the left blocks would reach the skyline) and centers
//      the group between the date line and the desk (or the skyline when the last row is on the left side).
// Writes customX / customY on every block. No block moved → the automatic grid is left untouched.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function tidyEditorialsBlocksInPlace(items) {
  var list = Array.isArray(items) ? items.map(function (it) { return Object.assign({}, it); }) : [];
  var anyMoved = list.some(function (it) {
    return (it.customX !== null && it.customX !== undefined) || (it.customY !== null && it.customY !== undefined);
  });
  if (!anyMoved) return list;

  var pick = function (name, file) {
    return (typeof window !== 'undefined' && window.QNA && window.QNA[name])
      || (typeof require === 'function' ? require(file) : null);
  };
  var measureH = pick('measureEditorialsBlockHeight', './measure-editorials-block-height.js');
  var computeAuto = pick('computeEditorialsAutoLayout', './compute-editorials-auto-layout.js');
  var getPreview = pick('getEditorialsPreviewText', './get-editorials-preview-text.js');
  var getBounds = pick('getEditorialsSafeBounds', './get-editorials-safe-bounds.js');
  var sample = typeof getPreview === 'function' ? getPreview() : '';
  var b = typeof getBounds === 'function' ? getBounds(false) : {
    headerBottomY: 293.0, skylineTopY: 917.0, deskTopY: 1170.0, minTop: 312.0,
    maxBottomLeft: 898.0, maxBottomRight: 1152.0, rightColX: 597.28, leftColX: 52.32, centerColX: 324.8
  };

  var effList = list.map(function (it) {
    var t = (it.text && String(it.text).trim() !== '') ? it.text : sample;
    return Object.assign({}, it, { text: t });
  });
  var heights = effList.map(function (it) {
    return typeof measureH === 'function' ? measureH(it.prefix, it.text) : { blockHeight: 228.0, textHeight: 150.0, lines: 5 };
  });
  var res = typeof computeAuto === 'function' ? computeAuto(effList, heights, false) : { placements: [] };
  var placements = res.placements || [];
  if (!placements.length) return list;

  var RIGHT = b.rightColX;
  var CENTER = b.centerColX;
  var LEFT = b.leftColX;
  var nearestCol = function (x) {
    var best = RIGHT;
    [CENTER, LEFT].forEach(function (c) { if (Math.abs(x - c) < Math.abs(x - best)) best = c; });
    return best;
  };

  var blocks = placements.map(function (pl) {
    return { index: pl.index, rawX: pl.x, y: pl.y, height: pl.height, col: nearestCol(pl.x) };
  }).sort(function (a, c) {
    if (Math.abs(a.y - c.y) > 0.5) return a.y - c.y;
    return c.rawX - a.rawX;
  });

  // Side-by-side blocks (vertical centers within 110px, like «محاذاة الحواف العلوية») share one row; max 2.
  var rows = [];
  blocks.forEach(function (bk) {
    var row = rows[rows.length - 1];
    var cy = bk.y + bk.height / 2;
    var fits = row && row.members.length < 2 && Math.abs(cy - row.centerY) <= 110
      && !(row.members[0].col === bk.col && bk.col !== CENTER);
    if (fits) row.members.push(bk);
    else rows.push({ centerY: cy, members: [bk] });
  });
  rows.forEach(function (row) {
    if (row.members.length !== 2) return;
    var a = row.members[0];
    var c = row.members[1];
    if (a.col === CENTER && c.col === CENTER) {
      if (a.rawX >= c.rawX) { a.col = RIGHT; c.col = LEFT; } else { a.col = LEFT; c.col = RIGHT; }
    } else if (a.col === CENTER) {
      a.col = c.col === RIGHT ? LEFT : RIGHT;
    } else if (c.col === CENTER) {
      c.col = a.col === RIGHT ? LEFT : RIGHT;
    }
  });

  var rowH = rows.map(function (row) { return Math.max.apply(null, row.members.map(function (m) { return m.height; })); });
  var usesLeftZone = rows.map(function (row) { return row.members.some(function (m) { return m.col !== RIGHT; }); });
  var lastLeftRow = -1;
  usesLeftZone.forEach(function (u, i) { if (u) lastLeftRow = i; });
  var sumTo = function (end) { var s = 0; for (var k = 0; k <= end; k++) s += rowH[k]; return s; };

  var gapFor = function (g) {
    var span = sumTo(rows.length - 1) + Math.max(0, rows.length - 1) * g;
    var bottomVisual = lastLeftRow === rows.length - 1 ? b.skylineTopY : b.deskTopY;
    var ideal = (b.headerBottomY + bottomVisual) / 2.0 - span / 2.0;
    var maxStartRight = b.maxBottomRight - span;
    var maxStartLeft = lastLeftRow >= 0 ? b.maxBottomLeft - (sumTo(lastLeftRow) + lastLeftRow * g) : Infinity;
    var start = Math.max(b.minTop, Math.min(Math.max(b.minTop, Math.min(maxStartRight, maxStartLeft)), ideal));
    var fitsAll = start + span <= b.maxBottomRight + 0.5
      && (lastLeftRow < 0 || start + sumTo(lastLeftRow) + lastLeftRow * g <= b.maxBottomLeft + 0.5);
    return { start: start, fits: fitsAll };
  };
  var gap = 48.0;
  var plan = gapFor(gap);
  while (!plan.fits && gap > 16.0) {
    gap = Math.max(16.0, gap - 4.0);
    plan = gapFor(gap);
  }

  var yCursor = plan.start;
  rows.forEach(function (row, ri) {
    row.members.forEach(function (m) {
      list[m.index].customX = m.col;
      list[m.index].customY = Math.round(yCursor * 10) / 10;
    });
    if (ri < rows.length - 1) yCursor += rowH[ri] + gap;
  });
  // v3.14.85 (Hasan's choice «Equal gaps per column»): same rows and columns as above, but each column is stacked on
  // its own with one equal gap (stackEditorialsColumnsEqualGaps) — no bigger hole under the shorter text.
  var stack = pick('stackEditorialsColumnsEqualGaps', './stack-editorials-columns-equal-gaps.js');
  if (typeof stack === 'function') {
    var seq = [];
    rows.forEach(function (row) { row.members.forEach(function (m) { seq.push(m); }); });
    var tops = stack(seq.map(function (m) { return { col: m.col === RIGHT ? 'R' : (m.col === LEFT ? 'L' : 'C'), height: m.height }; }), b, { desiredGap: 48.0, minGap: 16.0 });
    if (tops) seq.forEach(function (m, i) { list[m.index].customY = Math.round(tops[i] * 10) / 10; });
  }
  return list;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.tidyEditorialsBlocksInPlace = tidyEditorialsBlocksInPlace;
}
if (typeof module !== 'undefined' && module.exports) module.exports = tidyEditorialsBlocksInPlace;
