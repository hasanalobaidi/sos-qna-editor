// Magnetic grid & edge snapping for manual box dragging in «موجز الأخبار», strictly clamped
// to the bottom ships protection line (maxBottom = 1095px on 1080×1350, 1510px on Story 1080×1920).
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function snapMojazBoxPosition(rawX, rawY, cardW, cardH, otherRects, isStory, snapEnabled, hasCityTab) {
  var getBounds = (typeof window !== 'undefined' && window.QNA && window.QNA.getMojazSafeBounds)
    || (typeof require === 'function' ? require('./get-mojaz-safe-bounds.js') : null);
  var bounds = typeof getBounds === 'function'
    ? getBounds(isStory)
    : { minTopWithTab: isStory ? 476.0 : 254.0, minTopNoTab: isStory ? 446.0 : 224.0, maxBottom: isStory ? 1510.0 : 1095.0 };

  var minCanvasY = hasCityTab === false ? bounds.minTopNoTab : bounds.minTopWithTab;
  var maxAllowedTop = Math.max(minCanvasY, bounds.maxBottom - cardH);
  var hitProtection = rawY >= maxAllowedTop - 2;

  var clampedX = Math.max(20, Math.min(1080 - cardW - 20, rawX));
  var clampedY = Math.max(minCanvasY, Math.min(maxAllowedTop, rawY));

  if (snapEnabled === false) {
    return {
      x: Math.round(clampedX * 10) / 10,
      y: Math.round(clampedY * 10) / 10,
      guideX: null,
      guideY: null,
      protectionLineY: hitProtection ? bounds.maxBottom : null
    };
  }

  var threshold = 10;
  var bestX = clampedX;
  var bestDx = threshold + 1;
  var guideX = null;

  var leftCol = isStory ? 84.55 : 85.14;
  var xTargets = [
    { val: 586.0, guide: 586.0 },
    { val: 336.0, guide: 540.0 },
    { val: leftCol, guide: leftCol }
  ];
  var others = Array.isArray(otherRects) ? otherRects : [];
  for (var i = 0; i < others.length; i++) {
    var o = others[i];
    xTargets.push({ val: o.x, guide: o.x });
    xTargets.push({ val: o.x + o.width - cardW, guide: o.x + o.width });
  }
  for (var xi = 0; xi < xTargets.length; xi++) {
    var dx = Math.abs(clampedX - xTargets[xi].val);
    if (dx < bestDx) {
      bestDx = dx;
      bestX = xTargets[xi].val;
      guideX = xTargets[xi].guide;
    }
  }

  var bestY = clampedY;
  var bestDy = threshold + 1;
  var guideY = null;
  var yTargets = [];
  for (var j = 0; j < others.length; j++) {
    var ob = others[j];
    if (ob.y >= minCanvasY && ob.y <= maxAllowedTop) {
      yTargets.push({ val: ob.y, guide: ob.y });
    }
    var alignBottomTop = ob.y + ob.height - cardH;
    if (alignBottomTop >= minCanvasY && alignBottomTop <= maxAllowedTop) {
      yTargets.push({ val: alignBottomTop, guide: ob.y + ob.height });
    }
  }
  for (var yi = 0; yi < yTargets.length; yi++) {
    var dy = Math.abs(clampedY - yTargets[yi].val);
    if (dy < bestDy) {
      bestDy = dy;
      bestY = yTargets[yi].val;
      guideY = yTargets[yi].guide;
    }
  }

  bestY = Math.max(minCanvasY, Math.min(maxAllowedTop, bestY));

  return {
    x: Math.round(bestX * 10) / 10,
    y: Math.round(bestY * 10) / 10,
    guideX: guideX,
    guideY: guideY,
    protectionLineY: (hitProtection || bestY >= maxAllowedTop - 1) ? bounds.maxBottom : null
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.snapMojazBoxPosition = snapMojazBoxPosition;
}
if (typeof module !== 'undefined' && module.exports) module.exports = snapMojazBoxPosition;
