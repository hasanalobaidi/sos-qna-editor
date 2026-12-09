// v3.14.85 — «موجز الأخبار» automatic layout by city groups with equal gaps (the default «محاذاة الحواف العلوية»
// mode). visible: [{ index, item, height, lines, hasCity }] in list order (from computeMojazAutoLayout).
//   1. city-group rows (assignMojazGroupCells) — main box + linked boxes beside/below, odd → centered;
//   2. if they do not fit above the ships even with the smallest gap (heavy day): compact rows
//      (assignMojazCompactCells — list order, Right then Left);
//   3. if even compact rows do not fit, the compact rows are returned with fits = false — the input guard
//      (checkMojazLayoutFitsProtection → this same function) stops the text before it gets there.
// Vertical places: placeMojazCellsEqualGaps (one equal gap everywhere, centered, equal margins).
// Returns placements [{ index, item, x, y, width, height, lines }] sorted by index, with two extra array
// properties: .fits (true when nothing passes the ships line) and .compact (true when step 2 was used).
// Pure (B1), one function per file (A1).

function computeMojazGroupLayout(visible, bounds, isStory) {
  var pick = function (name, file) {
    return (typeof window !== 'undefined' && window.QNA && window.QNA[name])
      || (typeof require === 'function' ? require(file) : null);
  };
  var assign = pick('assignMojazGroupCells', './assign-mojaz-group-cells.js');
  var compactAssign = pick('assignMojazCompactCells', './assign-mojaz-compact-cells.js');
  var place = pick('placeMojazCellsEqualGaps', './place-mojaz-cells-equal-gaps.js');
  if (typeof assign !== 'function' || typeof place !== 'function') return null;
  var X = { R: 586.0, L: isStory ? 84.55 : 85.14, C: 336.0 };
  var opts = { maxGap: isStory ? 48.0 : 34.0, minGap: 8.0 };

  var build = function (rows) {
    var placed = place(rows, bounds, opts);
    var fits = placed.every(function (p) { return p.y + p.height <= bounds.maxBottom + 0.5; }); // p.height = row height
    return { placed: placed, fits: fits };
  };
  var res = build(assign(visible || []));
  var compact = false;
  if (!res.fits && typeof compactAssign === 'function') {
    res = build(compactAssign(visible || []));
    compact = true;
  }
  var out = res.placed.map(function (p) {
    return {
      index: p.entry.index,
      item: p.entry.item,
      x: X[p.col],
      y: p.y,
      width: 408.0,
      height: p.entry.height, // v3.14.86: every box exactly as tall as its text lines
      lines: p.entry.lines
    };
  }).sort(function (a, b) { return a.index - b.index; });
  out.fits = res.fits;
  out.compact = compact;
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.computeMojazGroupLayout = computeMojazGroupLayout;
}
if (typeof module !== 'undefined' && module.exports) module.exports = computeMojazGroupLayout;
