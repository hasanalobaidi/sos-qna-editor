// Applies 1-click Auto Arrange & Grid Align operations to «افتتاحيات الصحف» blocks:
//   - 'auto-reset'     : v3.14.78 — tidies the blocks IN PLACE (same newspaper order): columns, row tops, even spaces
//   - 'align-tops'     : aligns adjacent horizontal blocks on their upper sides
//   - 'align-vertical' : snaps blocks horizontally to Right (597.28), Center (324.8), or Left (52.32) column
// Pure calculation — returns updated items array. One function per file (Rule A1).

function applyEditorialsGridAlignAction(items, action) {
  var list = Array.isArray(items) ? items.map(function (it) { return Object.assign({}, it); }) : [];
  var measureH = (typeof window !== 'undefined' && window.QNA && window.QNA.measureEditorialsBlockHeight)
    || (typeof require === 'function' ? require('./measure-editorials-block-height.js') : null);
  var computeAuto = (typeof window !== 'undefined' && window.QNA && window.QNA.computeEditorialsAutoLayout)
    || (typeof require === 'function' ? require('./compute-editorials-auto-layout.js') : null);

  if (action === 'auto-reset') {
    // v3.14.78 — keep the newspaper order: tidy the blocks where they are now (align edges + even spaces).
    var tidyInPlace = (typeof window !== 'undefined' && window.QNA && window.QNA.tidyEditorialsBlocksInPlace)
      || (typeof require === 'function' ? require('./tidy-editorials-blocks-in-place.js') : null);
    if (typeof tidyInPlace === 'function') {
      return tidyInPlace(list);
    }
    return list;
  }

  var getPreview = (typeof window !== 'undefined' && window.QNA && window.QNA.getEditorialsPreviewText)
    || (typeof require === 'function' ? require('./get-editorials-preview-text.js') : null);
  var previewSample = typeof getPreview === 'function' ? getPreview() : '';

  var effList = list.map(function (it) {
    var effT = (it.text && String(it.text).trim() !== '') ? it.text : previewSample;
    return Object.assign({}, it, { text: effT });
  });
  var heights = effList.map(function (it) {
    return typeof measureH === 'function' ? measureH(it.prefix, it.text) : { blockHeight: 228.0, textHeight: 150.0, lines: 5 };
  });
  var autoRes = typeof computeAuto === 'function' ? computeAuto(effList, heights, false) : { placements: [] };
  var curPlacements = autoRes.placements || [];

  if (action === 'align-vertical') {
    var cols = [52.32, 324.8, 597.28];
    curPlacements.forEach(function (pl) {
      var nearest = cols[0];
      for (var c = 1; c < cols.length; c++) {
        if (Math.abs(pl.x - cols[c]) < Math.abs(pl.x - nearest)) nearest = cols[c];
      }
      list[pl.index].customX = nearest;
      list[pl.index].customY = pl.y;
    });
    return list;
  }

  if (action === 'align-tops') {
    var hasAnyManual = list.some(function (it) { return it.customX !== null || it.customY !== null; });
    if (!hasAnyManual) return list;
    var sorted = curPlacements.slice().sort(function (a, b) { return (a.y + a.height / 2) - (b.y + b.height / 2); });
    var groups = [];
    sorted.forEach(function (pl) {
      var cy = pl.y + pl.height / 2;
      var lastG = groups[groups.length - 1];
      if (lastG && Math.abs(cy - lastG.centerY) <= 110) {
        lastG.members.push(pl);
      } else {
        groups.push({ centerY: cy, members: [pl] });
      }
    });
    groups.forEach(function (g) {
      if (g.members.length < 2) return;
      var minTop = Math.min.apply(null, g.members.map(function (m) { return m.y; }));
      g.members.forEach(function (m) {
        list[m.index].customX = m.x;
        list[m.index].customY = Math.round(minTop * 10) / 10;
      });
    });
    return list;
  }

  return list;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyEditorialsGridAlignAction = applyEditorialsGridAlignAction;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyEditorialsGridAlignAction;
