// Reorders «موجز الأخبار» boxes to match what the user visually placed UP vs DOWN and RIGHT vs LEFT
// on the canvas, clearing raw customX/customY offsets so «ترتيب تلقائي للصفوف» / «موازنة العمودين»
// snaps all columns and rows cleanly while keeping every user placement decision.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function orderMojazItemsByVisualGrid(items, currentAlignMode) {
  if (!Array.isArray(items) || !items.length) return [];

  var list = items.map(function (it) { return Object.assign({}, it); });
  var anyMoved = list.some(function (it) {
    return (it.customX !== null && it.customX !== undefined) || (it.customY !== null && it.customY !== undefined);
  });
  if (!anyMoved) {
    list.forEach(function (it) { it.customX = null; it.customY = null; });
    return list;
  }

  var measureH = (typeof window !== 'undefined' && window.QNA && window.QNA.measureMojazCardHeight)
    || (typeof require === 'function' ? require('./measure-mojaz-card-height.js') : null);
  var computeAuto = (typeof window !== 'undefined' && window.QNA && window.QNA.computeMojazAutoLayout)
    || (typeof require === 'function' ? require('./compute-mojaz-auto-layout.js') : null);
  var getPreview = (typeof window !== 'undefined' && window.QNA && window.QNA.getMojazPreviewText)
    || (typeof require === 'function' ? require('./get-mojaz-preview-text.js') : null);
  var previewSample = typeof getPreview === 'function' ? getPreview() : '';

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
  var placements = typeof computeAuto === 'function'
    ? computeAuto(effList, heights, false, currentAlignMode || 'top')
    : [];
  if (!placements.length) {
    list.forEach(function (it) { it.customX = null; it.customY = null; });
    return list;
  }

  var midSplitX = 336.0;
  var pool = placements.map(function (pl) {
    var src = list[pl.index];
    return {
      index: pl.index,
      item: src,
      x: pl.x,
      y: pl.y,
      wasMoved: (src.customX !== null && src.customX !== undefined) || (src.customY !== null && src.customY !== undefined)
    };
  });

  var sortCandidates = function (arr) {
    return arr.slice().sort(function (a, b) {
      if (Math.abs(a.y - b.y) <= 30.0 && a.wasMoved !== b.wasMoved) {
        return a.wasMoved ? -1 : 1;
      }
      if (Math.abs(a.y - b.y) > 0.5) return a.y - b.y;
      return b.x - a.x;
    });
  };

  var removeNode = function (node) {
    var idx = pool.indexOf(node);
    if (idx !== -1) pool.splice(idx, 1);
  };

  var ordered = [];
  var usedIndices = {};
  var emitItem = function (node) {
    usedIndices[node.index] = true;
    ordered.push(Object.assign({}, node.item, { customX: null, customY: null }));
  };

  while (pool.length > 0) {
    var topSorted = sortCandidates(pool);
    var first = topSorted[0];
    if (first.item.fullRow || pool.length === 1) {
      removeNode(first);
      emitItem(first);
      continue;
    }

    var minY = Math.min.apply(null, pool.map(function (p) { return p.y; }));
    var band = pool.filter(function (p) { return !p.item.fullRow && p.y <= minY + 125.0; });
    var bandRight = band.filter(function (p) { return p.x >= midSplitX; });
    var bandLeft = band.filter(function (p) { return p.x < midSplitX; });

    if (bandRight.length >= 1 && bandLeft.length >= 1) {
      var rPick = sortCandidates(bandRight)[0];
      var lPick = sortCandidates(bandLeft)[0];
      removeNode(rPick);
      removeNode(lPick);
      emitItem(rPick);
      emitItem(lPick);
    } else if (band.length >= 2) {
      var byX = band.slice().sort(function (a, b) {
        if (Math.abs(b.x - a.x) > 15.0) return b.x - a.x;
        if (a.wasMoved !== b.wasMoved) return a.wasMoved ? -1 : 1;
        return a.y - b.y;
      });
      removeNode(byX[0]);
      removeNode(byX[1]);
      emitItem(byX[0]);
      emitItem(byX[1]);
    } else {
      var solo = band[0] || first;
      removeNode(solo);
      var soloIsRight = solo.x >= midSplitX;
      var nonFullPool = pool.filter(function (p) { return !p.item.fullRow; });
      if (!nonFullPool.length) {
        emitItem(solo);
        continue;
      }
      var oppPool = nonFullPool.filter(function (p) { return soloIsRight ? p.x < midSplitX : p.x >= midSplitX; });
      var mate = sortCandidates(oppPool.length ? oppPool : nonFullPool)[0];
      removeNode(mate);
      if (Math.abs(solo.x - mate.x) <= 20.0 || solo.x >= mate.x) {
        emitItem(solo);
        emitItem(mate);
      } else {
        emitItem(mate);
        emitItem(solo);
      }
    }
  }

  for (var u = 0; u < list.length; u++) {
    if (!usedIndices[u]) {
      ordered.push(Object.assign({}, list[u], { customX: null, customY: null }));
    }
  }

  return ordered;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.orderMojazItemsByVisualGrid = orderMojazItemsByVisualGrid;
}
if (typeof module !== 'undefined' && module.exports) module.exports = orderMojazItemsByVisualGrid;
