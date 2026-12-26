// v3.14.78 — «✨ ترتيب تلقائي للصفوف» for «موجز الأخبار» (Hasan, 27 Nov 2026): tidy the boxes WHERE THEY ARE NOW.
// Never changes the box order (list order and on-canvas order stay the same). It only:
//   1) snaps each box to its nearest column (Right 586 / Center 336 / Left 85.14 · Story 84.55); a centered box stays centered,
//   2) groups boxes that sit side by side into rows and aligns their upper edges,
//   3) sets even spaces between the rows and centers the block (equal space below the date and above the ships),
//      using the same gap rules as the automatic layout (42px before a row with a city tab, 12px otherwise, + extra).
// Writes the result as customX / customY on every box. Boxes never moved → left on the automatic layout untouched.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function tidyMojazBoxesInPlace(items, currentAlignMode) {
  var list = Array.isArray(items) ? items.map(function (it) { return Object.assign({}, it); }) : [];
  var anyMoved = list.some(function (it) {
    return (it.customX !== null && it.customX !== undefined) || (it.customY !== null && it.customY !== undefined);
  });
  if (!anyMoved) return list;

  var pick = function (name, file) {
    return (typeof window !== 'undefined' && window.QNA && window.QNA[name])
      || (typeof require === 'function' ? require(file) : null);
  };
  var measureH = pick('measureMojazCardHeight', './measure-mojaz-card-height.js');
  var computeAuto = pick('computeMojazAutoLayout', './compute-mojaz-auto-layout.js');
  var getPreview = pick('getMojazPreviewText', './get-mojaz-preview-text.js');
  var getBounds = pick('getMojazSafeBounds', './get-mojaz-safe-bounds.js');
  var previewSample = typeof getPreview === 'function' ? getPreview() : '';
  var bounds = typeof getBounds === 'function'
    ? getBounds(false)
    : { headerBottomY: 190.0, shipsTopY: 1110.0, cityTabOffset: 37.5, minTopWithTab: 254.0, minTopNoTab: 224.0, maxBottom: 1095.0 };

  var effList = list.map(function (it) {
    var hasTxt = Boolean(it.text && String(it.text).trim() !== '');
    var hasCit = Boolean(it.city && String(it.city).trim() !== '');
    return Object.assign({}, it, {
      city: hasTxt ? it.city : (hasCit ? it.city : 'المدينة'),
      text: hasTxt ? it.text : previewSample
    });
  });
  var heights = effList.map(function (it) {
    return typeof measureH === 'function' ? measureH(it.text) : { cardHeight: 135.8, lines: 4 };
  });
  var placements = typeof computeAuto === 'function' ? computeAuto(effList, heights, false, currentAlignMode || 'top') : [];
  if (!placements.length) return list;

  var RIGHT = 586.0;
  var CENTER = 336.0;
  var LEFT = 85.14;
  var nearestCol = function (x) {
    var best = RIGHT;
    [CENTER, LEFT].forEach(function (c) { if (Math.abs(x - c) < Math.abs(x - best)) best = c; });
    return best;
  };

  var boxes = placements.map(function (pl) {
    return {
      index: pl.index,
      rawX: pl.x,
      y: pl.y,
      height: pl.height,
      col: nearestCol(pl.x),
      fullRow: Boolean(pl.item.fullRow),
      hasCity: Boolean(effList[pl.index].city && String(effList[pl.index].city).trim() !== '')
    };
  }).sort(function (a, b) {
    if (Math.abs(a.y - b.y) > 0.5) return a.y - b.y;
    return b.rawX - a.rawX;
  });

  // Side-by-side boxes (vertical centers within 95px, like «محاذاة الحواف العلوية») share one row; max 2 per row,
  // one Right + one Left. v3.14.79 (Hasan, 27 Nov 2026: «if a user put a box in the center keep it in the center»):
  // a centered box always keeps the center column and its own row, so it is never pushed to a side.
  var rows = [];
  boxes.forEach(function (bx) {
    var row = rows[rows.length - 1];
    var cy = bx.y + bx.height / 2;
    var fits = row && !bx.fullRow && !row.fullRow && row.members.length < 2
      && bx.col !== CENTER && row.members[0].col !== CENTER
      && Math.abs(cy - row.centerY) <= 95
      && row.members[0].col !== bx.col;
    if (fits) {
      row.members.push(bx);
    } else {
      rows.push({ centerY: cy, fullRow: bx.fullRow, members: [bx] });
    }
  });

  // v3.14.85 (Hasan, 28 Nov 2026: «equal space between each 2 boxes vertically … shifts one box too much up or down»):
  // the rows above keep the user's columns and order; the vertical places now come from the same equal-gap placer as
  // the automatic layout (natural text heights; two boxes on one line share the taller height at render, so every gap
  // — box to box, or box to the next city tab — is the same and the block is centered with equal margins).
  var place = pick('placeMojazCellsEqualGaps', './place-mojaz-cells-equal-gaps.js');
  var colName = function (x) { return x === CENTER ? 'C' : (x === RIGHT ? 'R' : 'L'); };
  var placed = typeof place === 'function' ? place(rows.map(function (row) {
    return {
      cells: row.members.map(function (m) {
        return { entry: { index: m.index, height: heights[m.index].cardHeight, hasCity: m.hasCity }, col: colName(m.col) };
      })
    };
  }), bounds, { maxGap: 34.0, minGap: 8.0 }) : [];
  placed.forEach(function (p) {
    list[p.entry.index].customX = p.col === 'C' ? CENTER : (p.col === 'R' ? RIGHT : LEFT);
    list[p.entry.index].customY = Math.round(p.y * 10) / 10;
  });

  return list;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.tidyMojazBoxesInPlace = tidyMojazBoxesInPlace;
}
if (typeof module !== 'undefined' && module.exports) module.exports = tidyMojazBoxesInPlace;
