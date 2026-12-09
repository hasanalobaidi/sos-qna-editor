// Magnetic column & row-edge snapping for manual dragging in «افتتاحيات الصحف», with dual-zone
// protection clamping:
//   - Left zone (x < 530px): clamps strictly above Doha skyscrapers, flag & stacked newspapers (maxBottomLeft)
//   - Right zone (x >= 530px): clamps strictly above mahogany desk & Nov 2026 footer (maxBottomRight)
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function snapEditorialsBoxPosition(rawX, rawY, blockW, blockH, otherRects, isStory, snapEnabled) {
  var getBounds = (typeof window !== 'undefined' && window.QNA && window.QNA.getEditorialsSafeBounds)
    || (typeof require === 'function' ? require('./get-editorials-safe-bounds.js') : null);
  var bounds = typeof getBounds === 'function'
    ? getBounds(isStory)
    : {
      minTop: isStory ? 448.0 : 330.0,
      maxBottomLeft: isStory ? 1370.0 : 898.0,
      maxBottomRight: isStory ? 1630.0 : 1152.0,
      leftZoneMaxX: 530.0,
      rightColX: isStory ? 594.65 : 597.28,
      leftColX: isStory ? 49.68 : 52.32,
      centerColX: 324.8
    };

  var clampedX = Math.max(20.0, Math.min(1080.0 - blockW - 20.0, rawX));
  var threshold = 10.0;
  var bestX = clampedX;
  var guideX = null;

  if (snapEnabled !== false) {
    var bestDx = threshold + 1;
    var xTargets = [
      { val: bounds.rightColX, guide: bounds.rightColX },
      { val: bounds.centerColX, guide: 540.0 },
      { val: bounds.leftColX, guide: bounds.leftColX }
    ];
    var othersX = Array.isArray(otherRects) ? otherRects : [];
    for (var i = 0; i < othersX.length; i++) {
      xTargets.push({ val: othersX[i].x, guide: othersX[i].x });
    }
    for (var xi = 0; xi < xTargets.length; xi++) {
      var dx = Math.abs(clampedX - xTargets[xi].val);
      if (dx < bestDx) {
        bestDx = dx;
        bestX = xTargets[xi].val;
        guideX = xTargets[xi].guide;
      }
    }
  }

  var inLeftZone = bestX < bounds.leftZoneMaxX;
  var activeMaxBottom = inLeftZone ? bounds.maxBottomLeft : bounds.maxBottomRight;
  var maxAllowedTop = Math.max(bounds.minTop, activeMaxBottom - blockH);
  var hitProtection = rawY >= maxAllowedTop - 2.0;

  var bestY = Math.max(bounds.minTop, Math.min(maxAllowedTop, rawY));
  var guideY = null;

  if (snapEnabled !== false) {
    var bestDy = threshold + 1;
    var othersY = Array.isArray(otherRects) ? otherRects : [];
    for (var j = 0; j < othersY.length; j++) {
      var ob = othersY[j];
      if (ob.y >= bounds.minTop && ob.y <= maxAllowedTop) {
        var dyTop = Math.abs(bestY - ob.y);
        if (dyTop < bestDy) {
          bestDy = dyTop;
          bestY = ob.y;
          guideY = ob.y;
        }
      }
      var alignBot = ob.y + ob.height - blockH;
      if (alignBot >= bounds.minTop && alignBot <= maxAllowedTop) {
        var dyBot = Math.abs(bestY - alignBot);
        if (dyBot < bestDy) {
          bestDy = dyBot;
          bestY = alignBot;
          guideY = ob.y + ob.height;
        }
      }
    }
  }

  bestY = Math.max(bounds.minTop, Math.min(maxAllowedTop, bestY));

  return {
    x: Math.round(bestX * 10) / 10,
    y: Math.round(bestY * 10) / 10,
    guideX: guideX,
    guideY: guideY,
    protectionLineY: (hitProtection || bestY >= maxAllowedTop - 1.0) ? activeMaxBottom : null,
    protectionZone: inLeftZone ? 'left' : 'right'
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.snapEditorialsBoxPosition = snapEditorialsBoxPosition;
}
if (typeof module !== 'undefined' && module.exports) module.exports = snapEditorialsBoxPosition;
