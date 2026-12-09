// Reorders «افتتاحيات الصحف» items to match what the user visually placed UP vs DOWN and RIGHT vs LEFT
// on the canvas, clearing raw customX/customY offsets so «ترتيب تلقائي للشبكة» snaps everything into
// clean column/row alignment while keeping every user placement decision.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function orderEditorialsItemsByVisualGrid(items) {
  if (!Array.isArray(items) || !items.length) return [];

  var list = items.map(function (it) { return Object.assign({}, it); });
  var anyMoved = list.some(function (it) {
    return (it.customX !== null && it.customX !== undefined) || (it.customY !== null && it.customY !== undefined);
  });
  if (!anyMoved) {
    list.forEach(function (it) { it.customX = null; it.customY = null; it.colSide = null; });
    return list;
  }

  var measureH = (typeof window !== 'undefined' && window.QNA && window.QNA.measureEditorialsBlockHeight)
    || (typeof require === 'function' ? require('./measure-editorials-block-height.js') : null);
  var computeAuto = (typeof window !== 'undefined' && window.QNA && window.QNA.computeEditorialsAutoLayout)
    || (typeof require === 'function' ? require('./compute-editorials-auto-layout.js') : null);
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
  var curRes = typeof computeAuto === 'function' ? computeAuto(effList, heights, false) : { placements: [] };
  var placements = curRes.placements || [];
  if (!placements.length) {
    list.forEach(function (it) { it.customX = null; it.customY = null; });
    return list;
  }

  var midSplitX = 324.8;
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
      if (Math.abs(a.y - b.y) <= 35.0 && a.wasMoved !== b.wasMoved) {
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
  var emitItem = function (node, colSideVal) {
    usedIndices[node.index] = true;
    ordered.push(Object.assign({}, node.item, {
      customX: null,
      customY: null,
      colSide: colSideVal || null
    }));
  };

  var maxPairRows = pool.length <= 1 ? 0 : Math.min(2, Math.floor(pool.length / 2));

  for (var r = 0; r < maxPairRows && pool.length >= 2; r++) {
    var minY = Math.min.apply(null, pool.map(function (p) { return p.y; }));
    var band = pool.filter(function (p) { return p.y <= minY + 165.0; });
    var bandRight = band.filter(function (p) { return p.x >= midSplitX; });
    var bandLeft = band.filter(function (p) { return p.x < midSplitX; });

    if (bandRight.length >= 1 && bandLeft.length >= 1) {
      var rPick = sortCandidates(bandRight)[0];
      var lPick = sortCandidates(bandLeft)[0];
      removeNode(rPick);
      removeNode(lPick);
      emitItem(rPick, null);
      emitItem(lPick, null);
    } else if (band.length >= 2) {
      var byX = band.slice().sort(function (a, b) {
        if (Math.abs(b.x - a.x) > 15.0) return b.x - a.x;
        if (a.wasMoved !== b.wasMoved) return a.wasMoved ? -1 : 1;
        return a.y - b.y;
      });
      var rightMost = byX[0];
      var leftMost = byX[1];
      removeNode(rightMost);
      removeNode(leftMost);
      emitItem(rightMost, null);
      emitItem(leftMost, null);
    } else {
      var solo = band[0];
      removeNode(solo);
      var soloIsRight = solo.x >= midSplitX;
      var oppPool = pool.filter(function (p) { return soloIsRight ? p.x < midSplitX : p.x >= midSplitX; });
      var mate = sortCandidates(oppPool.length ? oppPool : pool)[0];
      removeNode(mate);
      if (Math.abs(solo.x - mate.x) <= 20.0) {
        emitItem(solo, null);
        emitItem(mate, null);
      } else if (solo.x >= mate.x) {
        emitItem(solo, null);
        emitItem(mate, null);
      } else {
        emitItem(mate, null);
        emitItem(solo, null);
      }
    }
  }

  var rest = sortCandidates(pool);
  for (var k = 0; k < rest.length; k++) {
    var singleNode = rest[k];
    var explicitSide = (singleNode.wasMoved || (singleNode.item && singleNode.item.colSide))
      ? (singleNode.x < 200.0 ? 'left' : (singleNode.x <= 450.0 ? 'center' : 'right'))
      : null;
    emitItem(singleNode, explicitSide);
  }

  for (var u = 0; u < list.length; u++) {
    if (!usedIndices[u]) {
      ordered.push(Object.assign({}, list[u], { customX: null, customY: null, colSide: null }));
    }
  }

  return ordered;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.orderEditorialsItemsByVisualGrid = orderEditorialsItemsByVisualGrid;
}
if (typeof module !== 'undefined' && module.exports) module.exports = orderEditorialsItemsByVisualGrid;
