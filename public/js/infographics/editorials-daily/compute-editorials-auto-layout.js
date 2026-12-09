// Computes dynamic centered grid placements and vertical gold column dividers for «افتتاحيات الصحف»:
//   - Centers active newspaper blocks vertically with EQUAL space UP (below date divider) and DOWN
//     (above Doha skyscrapers when all rows sit in Left/Center, or above mahogany desk when trailing rows
//      extend down the Right column), and centers odd single-block rows horizontally when safely above skyline.
//   - STRICTLY respects both protection zones:
//     * Left quadrant (x < 530px): never crosses maxBottomLeft (above Doha skyscrapers, flag & stacked newspapers)
//     * Right column (x >= 530px): never crosses maxBottomRight (above mahogany desk & Nov 2026 footer)
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function computeEditorialsAutoLayout(items, heightsByIndex, isStory) {
  if (!Array.isArray(items)) return { placements: [], dividers: [] };
  var getBounds = (typeof window !== 'undefined' && window.QNA && window.QNA.getEditorialsSafeBounds)
    || (typeof require === 'function' ? require('./get-editorials-safe-bounds.js') : null);
  var bounds = typeof getBounds === 'function'
    ? getBounds(isStory)
    : {
      headerBottomY: isStory ? 393.0 : 293.0,
      skylineTopY: isStory ? 1391.0 : 917.0,
      deskTopY: isStory ? 1652.0 : 1170.0,
      minTop: isStory ? 448.0 : 330.0,
      defaultStartTop: isStory ? 538.0 : 344.0,
      maxBottomLeft: isStory ? 1370.0 : 898.0,
      maxBottomRight: isStory ? 1630.0 : 1152.0,
      leftZoneMaxX: 530.0,
      rightColX: isStory ? 594.65 : 597.28,
      leftColX: isStory ? 49.68 : 52.32,
      centerColX: 324.8,
      blockWidth: 430.4,
      logoZoneHeight: 78.0
    };

  var visible = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it && ((it.text && String(it.text).trim() !== '') || (it.prefix && String(it.prefix).trim() !== ''))) {
      var hInfo = (heightsByIndex && heightsByIndex[i]) || { blockHeight: 228.0, textHeight: 150.0, lines: 5 };
      visible.push({
        index: i,
        item: it,
        height: hInfo.blockHeight,
        textHeight: hInfo.textHeight || (hInfo.blockHeight - bounds.logoZoneHeight),
        lines: hInfo.lines
      });
    }
  }
  if (!visible.length) return { placements: [], dividers: [] };

  // Build rows: Rows 0 and 1 hold [Right, Left] pairs when >=2 items remain;
  // 1-item rows center horizontally when <=2 rows fit above the skyline (e.g. 1 or 3 newspapers),
  // while Row 2+ (e.g. 5th newspaper) sits in the Right column beside the Doha skyscrapers.
  var rows = [];
  var cursor = 0;
  while (cursor < visible.length) {
    var rowIdx = rows.length;
    if (visible.length === 1) {
      rows.push({ kind: 'center', entries: [visible[cursor]] });
      cursor += 1;
    } else if (rowIdx < 2 && cursor + 1 < visible.length) {
      rows.push({ kind: 'pair', entries: [visible[cursor], visible[cursor + 1]] });
      cursor += 2;
    } else {
      rows.push({ kind: 'single', entries: [visible[cursor]] });
      cursor += 1;
    }
  }

  var rowHeights = rows.map(function (rw) {
    return Math.max.apply(null, rw.entries.map(function (e) { return e.height; }));
  });
  var rowTextHeights = rows.map(function (rw) {
    return Math.max.apply(null, rw.entries.map(function (e) { return e.textHeight; }));
  });

  var minGap = 16.0;
  var desiredGap = isStory ? 116.0 : 48.0;

  var sumHeightsUpTo = function (endIdx) {
    var s = 0;
    for (var k = 0; k <= endIdx; k++) s += rowHeights[k];
    return s;
  };

  var lastLeftZoneRowIdx = -1;
  for (var pr = 0; pr < rows.length; pr++) {
    var rwCheck = rows[pr];
    if (rwCheck.kind === 'pair') {
      rwCheck.resolvedSide = 'pair';
      lastLeftZoneRowIdx = pr;
    } else {
      var singleItem = rwCheck.entries[0].item;
      var reqSide = singleItem && singleItem.colSide;
      var fitsAboveLeft = (bounds.minTop + sumHeightsUpTo(pr) + pr * minGap) <= (bounds.maxBottomLeft + 0.5);
      var defaultSingleSide = (rwCheck.kind === 'center' || (pr <= 1 && rows.length <= 2 && fitsAboveLeft))
        ? 'center'
        : 'right';
      var chosenSide = reqSide || defaultSingleSide;
      if ((chosenSide === 'left' || chosenSide === 'center') && fitsAboveLeft) {
        rwCheck.resolvedSide = chosenSide;
        lastLeftZoneRowIdx = pr;
      } else {
        rwCheck.resolvedSide = 'right';
      }
    }
  }

  var totalAllH = sumHeightsUpTo(rows.length - 1);
  var totalLeftH = lastLeftZoneRowIdx >= 0 ? sumHeightsUpTo(lastLeftZoneRowIdx) : 0;

  var maxAvailRight = bounds.maxBottomRight - bounds.minTop - totalAllH;
  var maxAvailLeft = lastLeftZoneRowIdx >= 0 ? (bounds.maxBottomLeft - bounds.minTop - totalLeftH) : Infinity;
  var gapCapRight = rows.length > 1 ? (maxAvailRight / (rows.length - 1)) : desiredGap;
  var gapCapLeft = lastLeftZoneRowIdx >= 1 ? (maxAvailLeft / lastLeftZoneRowIdx) : desiredGap;
  var interGap = Math.max(minGap, Math.min(desiredGap, gapCapRight, gapCapLeft));

  var spanAll = totalAllH + Math.max(0, rows.length - 1) * interGap;
  var spanLeft = lastLeftZoneRowIdx >= 0 ? (totalLeftH + lastLeftZoneRowIdx * interGap) : 0;

  var headerBottomY = typeof bounds.headerBottomY === 'number' ? bounds.headerBottomY : (isStory ? 393.0 : 293.0);
  var skylineTopY = typeof bounds.skylineTopY === 'number' ? bounds.skylineTopY : (isStory ? 1391.0 : 917.0);
  var deskTopY = typeof bounds.deskTopY === 'number' ? bounds.deskTopY : (isStory ? 1652.0 : 1170.0);

  var targetBottomVisualY = (lastLeftZoneRowIdx === rows.length - 1) ? skylineTopY : deskTopY;
  var visualMidY = (headerBottomY + targetBottomVisualY) / 2.0;
  var idealCenteredStart = visualMidY - spanAll / 2.0;

  var maxStartRight = bounds.maxBottomRight - spanAll;
  var maxStartLeft = lastLeftZoneRowIdx >= 0 ? (bounds.maxBottomLeft - spanLeft) : Infinity;
  var hardMaxStart = Math.max(bounds.minTop, Math.min(maxStartRight, maxStartLeft));
  var startY = Math.max(bounds.minTop, Math.min(hardMaxStart, idealCenteredStart));

  var placements = [];
  var dividers = [];
  var yCursor = startY;

  for (var r = 0; r < rows.length; r++) {
    var rwObj = rows[r];
    for (var c = 0; c < rwObj.entries.length; c++) {
      var ent = rwObj.entries[c];
      var xPos;
      if (rwObj.entries.length === 1) {
        var safeAboveLeftZone = (yCursor + ent.height) <= (bounds.maxBottomLeft + 0.5);
        if (rwObj.resolvedSide === 'left' && safeAboveLeftZone) {
          xPos = bounds.leftColX;
        } else if (rwObj.resolvedSide === 'center' && safeAboveLeftZone) {
          xPos = bounds.centerColX;
        } else {
          xPos = bounds.rightColX;
        }
      } else {
        xPos = c === 0 ? bounds.rightColX : bounds.leftColX;
      }
      placements.push({
        index: ent.index,
        item: ent.item,
        x: xPos,
        y: Math.round(yCursor * 100) / 100,
        width: bounds.blockWidth,
        height: ent.height,
        textHeight: ent.textHeight,
        lines: ent.lines,
        autoRowKind: rwObj.resolvedSide === 'pair' ? 'pair' : (rwObj.resolvedSide === 'center' ? 'center' : 'right-only')
      });
    }
    if (rwObj.kind === 'pair') {
      var hasManualInRow = rwObj.entries.some(function (e) {
        return e.item.customX !== null || e.item.customY !== null;
      });
      if (!hasManualInRow) {
        dividers.push({
          x: isStory ? 537.37 : 540.0,
          y: Math.round((yCursor + bounds.logoZoneHeight) * 100) / 100,
          height: Math.round(rowTextHeights[r] * 100) / 100
        });
      }
    }
    if (r < rows.length - 1) {
      yCursor += rowHeights[r] + interGap;
    }
  }

  // v3.14.85 wiring — automatic layout: equal gaps per column (Hasan's choice), dividers follow the pairs.
  var stackFn = (typeof window !== 'undefined' && window.QNA && window.QNA.applyEditorialsColumnStacking)
    || (typeof require === 'function' ? require('./apply-editorials-column-stacking.js') : null);
  if (typeof stackFn === 'function') stackFn(placements, dividers, bounds, isStory);

  // Apply manual customX / customY overrides & enforce strict dual-zone skyline/desk protection!
  var mainBounds = typeof getBounds === 'function'
    ? getBounds(false)
    : { minTop: 330.0, maxBottomLeft: 898.0, maxBottomRight: 1152.0, leftZoneMaxX: 530.0 };

  for (var p = 0; p < placements.length; p++) {
    var pl = placements[p];
    if (pl.item.customX !== null && pl.item.customX !== undefined) {
      pl.x = Math.max(20.0, Math.min(1080.0 - pl.width - 20.0, pl.item.customX));
    }
    var inLeftZone = pl.x < bounds.leftZoneMaxX;
    var activeMaxBottom = inLeftZone ? bounds.maxBottomLeft : bounds.maxBottomRight;
    var maxAllowedTop = Math.max(bounds.minTop, activeMaxBottom - pl.height);

    if (pl.item.customY !== null && pl.item.customY !== undefined) {
      if (!isStory) {
        pl.y = pl.item.customY;
      } else {
        // v3.14.78 — ONE scale for every block (was per block, from its own height and column zone), so blocks on
        // the same X/Insta line stay on the same Story line. The right-column scale also keeps left blocks above
        // the skyline (the Story left zone is proportionally taller); the clamp below stays as a safety net.
        var mainSpan = Math.max(1.0, mainBounds.maxBottomRight - mainBounds.minTop);
        var storySpan = Math.max(0.0, bounds.maxBottomRight - bounds.minTop);
        var ratio = (pl.item.customY - mainBounds.minTop) / mainSpan;
        pl.y = bounds.minTop + Math.max(0.0, Math.min(1.0, ratio)) * storySpan;
      }
    }
    pl.y = Math.round(Math.max(bounds.minTop, Math.min(maxAllowedTop, pl.y)) * 100) / 100;
  }

  // v3.14.78 — a hand-placed pair lined up exactly like an automatic pair (Right + Left column, same top) gets the
  // same gold divider, so «✨ ترتيب تلقائي للشبكة» (tidy in place) keeps the dividers of the designed grid.
  var colTol = 1.0;
  for (var q = 0; q < placements.length; q++) {
    var rp = placements[q];
    if (Math.abs(rp.x - bounds.rightColX) > colTol) continue;
    for (var w = 0; w < placements.length; w++) {
      var lp = placements[w];
      if (w === q || Math.abs(lp.x - bounds.leftColX) > colTol || Math.abs(lp.y - rp.y) > 0.5) continue;
      var manualPair = rp.item.customX !== null || rp.item.customY !== null || lp.item.customX !== null || lp.item.customY !== null;
      var dvY = Math.round((rp.y + bounds.logoZoneHeight) * 100) / 100;
      var already = dividers.some(function (d) { return Math.abs(d.y - dvY) < 1.0; });
      if (manualPair && !already) {
        dividers.push({
          x: isStory ? 537.37 : 540.0,
          y: dvY,
          height: Math.round(Math.max(rp.textHeight, lp.textHeight) * 100) / 100
        });
      }
    }
  }

  return { placements: placements, dividers: dividers };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.computeEditorialsAutoLayout = computeEditorialsAutoLayout;
}
if (typeof module !== 'undefined' && module.exports) module.exports = computeEditorialsAutoLayout;
