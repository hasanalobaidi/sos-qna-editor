// Computes dynamic card placements { index, item, x, y, width, height, lines } for «موجز الأخبار»:
//   - Vertically centers the active boxes so empty space UP (below the date header) equals empty space DOWN
//     (above the tallest ship mast) for 1, 2, 3, 4, or any count of boxes, and horizontally centers odd single-card rows.
//   - STRICTLY enforces the bottom ships protection area on BOTH X/Insta (1080×1350, maxBottom = 1095px)
//     and Story (1080×1920, maxBottom = 1510px) so no card ever covers the dhows/masts/skyline.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function computeMojazAutoLayout(items, heightsByIndex, isStory, alignMode) {
  if (!Array.isArray(items)) return [];
  var getBounds = (typeof window !== 'undefined' && window.QNA && window.QNA.getMojazSafeBounds)
    || (typeof require === 'function' ? require('./get-mojaz-safe-bounds.js') : null);
  var bounds = typeof getBounds === 'function'
    ? getBounds(isStory)
    : (isStory
      ? { headerBottomY: 412.0, shipsTopY: 1530.0, cityTabOffset: 37.5, minTopWithTab: 476.0, minTopNoTab: 446.0, defaultStartTop: 516.0, maxBottom: 1510.0 }
      : { headerBottomY: 190.0, shipsTopY: 1110.0, cityTabOffset: 37.5, minTopWithTab: 254.0, minTopNoTab: 224.0, defaultStartTop: 318.0, maxBottom: 1095.0 });

  var headerBottomY = typeof bounds.headerBottomY === 'number' ? bounds.headerBottomY : (isStory ? 412.0 : 190.0);
  var shipsTopY = typeof bounds.shipsTopY === 'number' ? bounds.shipsTopY : (isStory ? 1530.0 : 1110.0);
  var cityTabOffset = typeof bounds.cityTabOffset === 'number' ? bounds.cityTabOffset : 37.5;

  var rightX = 586.0;
  var leftX = isStory ? 84.55 : 85.14;
  var centerX = 336.0;
  var cardW = 408.0;
  var mode = (alignMode === 'bottom' || alignMode === 'columns') ? alignMode : 'top';

  var visible = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it && ((it.text && String(it.text).trim() !== '') || (it.city && String(it.city).trim() !== ''))) {
      var hInfo = (heightsByIndex && heightsByIndex[i]) || { cardHeight: 135.8, lines: 4 };
      visible.push({
        index: i,
        item: it,
        height: hInfo.cardHeight,
        lines: hInfo.lines,
        hasCity: Boolean(it.city && String(it.city).trim() !== '')
      });
    }
  }
  if (!visible.length) return [];

  var placements = [];
  var groupLayoutFn = (typeof window !== 'undefined' && window.QNA && window.QNA.computeMojazGroupLayout)
    || (typeof require === 'function' ? require('./compute-mojaz-group-layout.js') : null); // v3.14.85 wiring

  if (mode === 'columns' && visible.every(function (v) { return !v.item.fullRow; }) && visible.length >= 2) {
    var rightCol = [];
    var leftCol = [];
    for (var c = 0; c < visible.length; c++) {
      if (c % 2 === 0) rightCol.push(visible[c]);
      else leftCol.push(visible[c]);
    }
    var colMinNeed = function (col) {
      var sum = 0;
      for (var k = 0; k < col.length; k++) {
        sum += col[k].height;
        if (k > 0) sum += (col[k].hasCity ? 42.0 : 12.0);
      }
      return sum;
    };
    var firstHasTab = rightCol[0].hasCity || (leftCol[0] && leftCol[0].hasCity);
    var minStartY = firstHasTab ? bounds.minTopWithTab : bounds.minTopNoTab;
    var colTabPad = firstHasTab ? cityTabOffset : 0.0;
    var rNeed = colMinNeed(rightCol);
    var lNeed = colMinNeed(leftCol);
    var tallestNeed = Math.max(rNeed, lNeed);
    var maxGapsCount = Math.max(0, Math.max(rightCol.length, leftCol.length) - 1);
    var idealSpan = tallestNeed + maxGapsCount * (isStory ? 40.0 : 28.0);
    var targetSpan = Math.min(bounds.maxBottom - minStartY, Math.max(tallestNeed, idealSpan));

    var colVisualMidY = (headerBottomY + shipsTopY) / 2.0;
    var idealColStart = (colVisualMidY - (colTabPad + targetSpan) / 2.0) + colTabPad;
    var maxColStart = Math.max(minStartY, bounds.maxBottom - targetSpan);
    var startY = Math.max(minStartY, Math.min(maxColStart, idealColStart));

    var hasMultiCardCol = rightCol.length > 1 || leftCol.length > 1;
    var placeColumn = function (col, colX) {
      if (!col.length) return;
      if (col.length === 1) {
        var singleY = hasMultiCardCol
          ? (startY + Math.max(0.0, (targetSpan - col[0].height) / 2.0))
          : startY;
        placements.push({
          index: col[0].index,
          item: col[0].item,
          x: colX,
          y: Math.round(singleY * 100) / 100,
          width: cardW,
          height: col[0].height,
          lines: col[0].lines
        });
        return;
      }
      var minGaps = [];
      var cardsSum = col[0].height;
      var minGapsSum = 0;
      for (var m = 1; m < col.length; m++) {
        var mg = col[m].hasCity ? 42.0 : 12.0;
        minGaps.push(mg);
        minGapsSum += mg;
        cardsSum += col[m].height;
      }
      var extraPerGap = Math.max(0, (targetSpan - cardsSum - minGapsSum) / (col.length - 1));
      var curY = startY;
      for (var n = 0; n < col.length; n++) {
        placements.push({
          index: col[n].index,
          item: col[n].item,
          x: colX,
          y: Math.round(curY * 100) / 100,
          width: cardW,
          height: col[n].height,
          lines: col[n].lines
        });
        if (n < col.length - 1) {
          curY += col[n].height + minGaps[n] + extraPerGap;
        }
      }
    };
    placeColumn(rightCol, rightX);
    placeColumn(leftCol, leftX);
    placements.sort(function (a, b) { return a.index - b.index; });
  } else if (mode === 'top' && typeof groupLayoutFn === 'function') {
    // v3.14.85 wiring — default mode: city groups (main box + linked boxes beside/below, odd → centered) with equal gaps.
    placements = groupLayoutFn(visible, bounds, isStory) || [];
  } else {
    var rows = [];
    var pending = null;
    for (var r = 0; r < visible.length; r++) {
      var cur = visible[r];
      if (cur.item.fullRow) {
        if (pending) { rows.push({ single: true, entries: [pending] }); pending = null; }
        rows.push({ single: true, entries: [cur] });
      } else if (!pending) {
        pending = cur;
      } else {
        rows.push({ single: false, entries: [pending, cur] });
        pending = null;
      }
    }
    if (pending) rows.push({ single: true, entries: [pending] });

    var rowHeights = rows.map(function (rw) {
      return Math.max.apply(null, rw.entries.map(function (e) { return e.height; }));
    });
    var firstRowHasTab = rows[0].entries.some(function (e) { return e.hasCity; });
    var minRowStart = firstRowHasTab ? bounds.minTopWithTab : bounds.minTopNoTab;
    var rowTabPad = firstRowHasTab ? cityTabOffset : 0.0;
    var minInterGaps = [];
    for (var g = 1; g < rows.length; g++) {
      minInterGaps.push(rows[g].entries.some(function (e) { return e.hasCity; }) ? 42.0 : 12.0);
    }

    var totalCardsH = rowHeights.reduce(function (s, v) { return s + v; }, 0);
    var totalMinGaps = minInterGaps.reduce(function (s, v) { return s + v; }, 0);
    var desiredExtra = rows.length <= 4 ? (isStory ? 54.0 : 34.0) : 10.0;

    var maxAvailForExtra = (bounds.maxBottom - minRowStart) - totalCardsH - totalMinGaps;
    var extraGap = rows.length > 1 ? Math.max(0.0, Math.min(desiredExtra, maxAvailForExtra / (rows.length - 1))) : 0.0;
    var actualCardSpan = totalCardsH + totalMinGaps + Math.max(0, rows.length - 1) * extraGap;

    // Equal vertical space UP (from headerBottomY to visual top of Row 0) and DOWN (from Row N-1 bottom to shipsTopY):
    var visualMidY = (headerBottomY + shipsTopY) / 2.0;
    var idealVisualTop = visualMidY - (rowTabPad + actualCardSpan) / 2.0;
    var idealCardStart = idealVisualTop + rowTabPad;
    var maxRowStart = Math.max(minRowStart, bounds.maxBottom - actualCardSpan);
    var baseStart = Math.max(minRowStart, Math.min(maxRowStart, idealCardStart));

    var yCursor = baseStart;
    for (var ri = 0; ri < rows.length; ri++) {
      var rwObj = rows[ri];
      var rH = rowHeights[ri];
      for (var ci = 0; ci < rwObj.entries.length; ci++) {
        var ent = rwObj.entries[ci];
        var xPos = rwObj.single ? centerX : (ci === 0 ? rightX : leftX);
        var yPos = mode === 'bottom' ? (yCursor + (rH - ent.height)) : yCursor;
        placements.push({
          index: ent.index,
          item: ent.item,
          x: xPos,
          y: Math.round(yPos * 100) / 100,
          width: cardW,
          height: ent.height,
          lines: ent.lines
        });
      }
      if (ri < rows.length - 1) {
        yCursor += rH + minInterGaps[ri] + extraGap;
      }
    }
  }

  // Apply manual customX / customY overrides AND enforce strict ships protection floor on every card!
  var mainBounds = typeof getBounds === 'function' ? getBounds(false) : { minTopWithTab: 254.0, maxBottom: 1095.0 };
  for (var p = 0; p < placements.length; p++) {
    var pl = placements[p];
    var hasTabPl = Boolean(pl.item.city && String(pl.item.city).trim() !== '');
    var minCardTop = hasTabPl ? bounds.minTopWithTab : bounds.minTopNoTab;
    var maxCardTop = Math.max(minCardTop, bounds.maxBottom - pl.height);

    if (pl.item.customX !== null && pl.item.customX !== undefined) {
      pl.x = Math.max(20.0, Math.min(1080.0 - pl.width - 20.0, pl.item.customX));
    }
    if (pl.item.customY !== null && pl.item.customY !== undefined) {
      if (!isStory) {
        pl.y = pl.item.customY;
      } else {
        // v3.14.78 — ONE scale for every box (was a per-box span that depended on the box height, so two boxes
        // on the same line in X/Insta landed at different heights in the Story when one was taller).
        // The Story area is taller than X/Insta, so scaling the top edge keeps each box above the ships.
        var mainSpan = Math.max(1.0, mainBounds.maxBottom - mainBounds.minTopWithTab);
        var storySpan = Math.max(0.0, bounds.maxBottom - bounds.minTopWithTab);
        var ratio = (pl.item.customY - mainBounds.minTopWithTab) / mainSpan;
        pl.y = bounds.minTopWithTab + Math.max(0.0, Math.min(1.0, ratio)) * storySpan;
      }
    }
    pl.y = Math.round(Math.max(minCardTop, Math.min(maxCardTop, pl.y)) * 100) / 100;
  }

  return placements;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.computeMojazAutoLayout = computeMojazAutoLayout;
}
if (typeof module !== 'undefined' && module.exports) module.exports = computeMojazAutoLayout;
