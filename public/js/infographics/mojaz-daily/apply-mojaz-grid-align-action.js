// Applies 1-click Auto Arrange & Grid Align operations to «موجز الأخبار» boxes:
//   - 'auto-reset'      : v3.14.78 — tidies the boxes IN PLACE (same order): snaps columns, aligns row tops, even row spaces
//   - 'columns-balance' : clears manual offsets and balances Right & Left columns (top & bottom outer alignment)
//   - 'align-tops'      : aligns paired boxes on their UPPER sides (keeps manual rows if moved, or row mode 'top')
//   - 'align-bottoms'   : aligns paired boxes on their LOWER sides
//   - 'align-vertical'  : snaps every box horizontally to its nearest vertical grid column (Right 586 / Center 336 / Left 85.14)
// Pure state calculation + returns { items, alignMode }. One function per file (Rule A1).

function applyMojazGridAlignAction(items, action, currentAlignMode) {
  var list = Array.isArray(items) ? items.map(function (it) { return Object.assign({}, it); }) : [];
  var measureH = (typeof window !== 'undefined' && window.QNA && window.QNA.measureMojazCardHeight)
    || (typeof require === 'function' ? require('./measure-mojaz-card-height.js') : null);
  var computeAuto = (typeof window !== 'undefined' && window.QNA && window.QNA.computeMojazAutoLayout)
    || (typeof require === 'function' ? require('./compute-mojaz-auto-layout.js') : null);

  var getPreview = (typeof window !== 'undefined' && window.QNA && window.QNA.getMojazPreviewText)
    || (typeof require === 'function' ? require('./get-mojaz-preview-text.js') : null);
  var orderVisual = (typeof window !== 'undefined' && window.QNA && window.QNA.orderMojazItemsByVisualGrid)
    || (typeof require === 'function' ? require('./order-mojaz-items-by-visual-grid.js') : null);
  var previewSample = typeof getPreview === 'function' ? getPreview() : '';

  if (action === 'auto-reset') {
    // v3.14.78 — keep the box order: tidy the boxes where they are now (align edges + even spaces), no reordering.
    var tidyInPlace = (typeof window !== 'undefined' && window.QNA && window.QNA.tidyMojazBoxesInPlace)
      || (typeof require === 'function' ? require('./tidy-mojaz-boxes-in-place.js') : null);
    var tidied = typeof tidyInPlace === 'function' ? tidyInPlace(list, currentAlignMode) : list;
    return { items: tidied, alignMode: 'top' };
  }
  if (action === 'columns-balance') {
    var orderedCols = typeof orderVisual === 'function' ? orderVisual(list, currentAlignMode) : list.map(function (it) { return Object.assign({}, it, { customX: null, customY: null }); });
    return { items: orderedCols, alignMode: 'columns' };
  }

  var effList = list.map(function (it) {
    var hT = Boolean(it.text && String(it.text).trim() !== '');
    var hC = Boolean(it.city && String(it.city).trim() !== '');
    return Object.assign({}, it, {
      city: hT ? it.city : (hC ? it.city : 'المدينة'),
      text: hT ? it.text : previewSample
    });
  });
  var heights = effList.map(function (it) {
    return typeof measureH === 'function' ? measureH(it.text) : { cardHeight: 124.61, lines: 4 };
  });

  var curPlacements = typeof computeAuto === 'function'
    ? computeAuto(effList, heights, false, currentAlignMode || 'top')
    : [];

  if (action === 'align-vertical') {
    var cols = [85.14, 336.0, 586.0];
    curPlacements.forEach(function (pl) {
      var nearest = cols[0];
      for (var c = 1; c < cols.length; c++) {
        if (Math.abs(pl.x - cols[c]) < Math.abs(pl.x - nearest)) nearest = cols[c];
      }
      list[pl.index].customX = nearest;
      list[pl.index].customY = pl.y;
    });
    return { items: list, alignMode: currentAlignMode || 'top' };
  }

  if (action === 'align-tops' || action === 'align-bottoms') {
    var hasAnyManual = list.some(function (it) { return it.customX !== null || it.customY !== null; });
    if (!hasAnyManual) {
      return { items: list, alignMode: action === 'align-bottoms' ? 'bottom' : 'top' };
    }
    // Group visually adjacent boxes whose vertical centers are within 90px into horizontal rows, then align tops or bottoms!
    var sorted = curPlacements.slice().sort(function (a, b) { return (a.y + a.height / 2) - (b.y + b.height / 2); });
    var groups = [];
    sorted.forEach(function (pl) {
      var cy = pl.y + pl.height / 2;
      var lastG = groups[groups.length - 1];
      if (lastG && Math.abs(cy - lastG.centerY) <= 95) {
        lastG.members.push(pl);
      } else {
        groups.push({ centerY: cy, members: [pl] });
      }
    });
    groups.forEach(function (g) {
      if (g.members.length < 2) return;
      if (action === 'align-tops') {
        var minTop = Math.min.apply(null, g.members.map(function (m) { return m.y; }));
        g.members.forEach(function (m) {
          list[m.index].customX = m.x;
          list[m.index].customY = Math.round(minTop * 10) / 10;
        });
      } else {
        var maxBottom = Math.max.apply(null, g.members.map(function (m) { return m.y + m.height; }));
        g.members.forEach(function (m) {
          list[m.index].customX = m.x;
          list[m.index].customY = Math.round((maxBottom - m.height) * 10) / 10;
        });
      }
    });
    return { items: list, alignMode: action === 'align-bottoms' ? 'bottom' : 'top' };
  }

  return { items: list, alignMode: currentAlignMode || 'top' };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyMojazGridAlignAction = applyMojazGridAlignAction;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyMojazGridAlignAction;
