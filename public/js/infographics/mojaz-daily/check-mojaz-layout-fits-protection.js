// Checks whether a candidate items list fits above the bottom ships protection area on BOTH
// X/Insta (1080×1350, maxBottom = 1095px) and Story (1080×1920, maxBottom = 1510px) without overlapping.
// Used by the live input guard and the «+ إضافة صندوق جديد» button so boxes never cover the ships.
// One function per file (Rule A1).

function checkMojazLayoutFitsProtection(items, alignMode) {
  if (!Array.isArray(items) || !items.length) return true;
  var measureH = (typeof window !== 'undefined' && window.QNA && window.QNA.measureMojazCardHeight)
    || (typeof require === 'function' ? require('./measure-mojaz-card-height.js') : null);
  var getBounds = (typeof window !== 'undefined' && window.QNA && window.QNA.getMojazSafeBounds)
    || (typeof require === 'function' ? require('./get-mojaz-safe-bounds.js') : null);

  var getPreview = (typeof window !== 'undefined' && window.QNA && window.QNA.getMojazPreviewText)
    || (typeof require === 'function' ? require('./get-mojaz-preview-text.js') : null);
  var previewSample = typeof getPreview === 'function' ? getPreview() : '';

  var visible = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it) {
      var hasUserText = Boolean(it.text && String(it.text).trim() !== '');
      var hasUserCity = Boolean(it.city && String(it.city).trim() !== '');
      // v3.14.86 bug fix (Hasan: «the text size does allow to add more boxes»): an EMPTY box counts as the smallest
      // real box (2 lines, its own city if typed) — not as the long sample text, which refused box 9–12 on QNA's own
      // 10–12-box posts. The editor preview shortens the sample of empty boxes when space is tight.
      var effText = hasUserText ? it.text : '';
      var effHasCity = hasUserCity;
      if (true) { // v3.14.86: every box counts (an empty one as 2 lines)
        var hInfo = typeof measureH === 'function' ? measureH(effText) : { cardHeight: 135.8, lines: 4 };
        visible.push({
          item: it,
          height: hInfo.cardHeight,
          hasCity: effHasCity
        });
      }
    }
  }
  if (!visible.length) return true;

  // v3.14.85 wiring — default «top» mode: judge with the SAME layout the preview / export uses (city groups, compact
  // fallback, equal gaps), on X/Insta AND Story, so the guard never lets boxes overlap above the ships.
  var groupLayoutFn = (typeof window !== 'undefined' && window.QNA && window.QNA.computeMojazGroupLayout)
    || (typeof require === 'function' ? require('./compute-mojaz-group-layout.js') : null);
  if ((alignMode || 'top') === 'top' && typeof groupLayoutFn === 'function' && typeof getBounds === 'function') {
    var groupVisible = visible.map(function (v, k) { return { index: k, item: v.item, height: v.height, lines: 0, hasCity: v.hasCity }; });
    return [false, true].every(function (st) {
      var res = groupLayoutFn(groupVisible, getBounds(st), st);
      return !res || res.fits !== false;
    });
  }

  var fitsCanvas = function (isStory) {
    var bounds = typeof getBounds === 'function' ? getBounds(isStory) : { minTopWithTab: isStory ? 476 : 254, minTopNoTab: isStory ? 446 : 224, maxBottom: isStory ? 1510 : 1095 };
    if (alignMode === 'columns' && visible.every(function (v) { return !v.item.fullRow; }) && visible.length >= 2) {
      var cols = [[], []];
      visible.forEach(function (v, idx) { cols[idx % 2].push(v); });
      for (var c = 0; c < 2; c++) {
        var col = cols[c];
        if (!col.length) continue;
        var y = col[0].hasCity ? bounds.minTopWithTab : bounds.minTopNoTab;
        for (var k = 0; k < col.length; k++) {
          if (k > 0) y += (col[k].hasCity ? 42.0 : 12.0);
          y += col[k].height;
        }
        if (y > bounds.maxBottom + 0.5) return false;
      }
      return true;
    }

    var rows = [];
    var pending = null;
    for (var r = 0; r < visible.length; r++) {
      var cur = visible[r];
      if (cur.item.fullRow) {
        if (pending) { rows.push([pending]); pending = null; }
        rows.push([cur]);
      } else if (!pending) {
        pending = cur;
      } else {
        rows.push([pending, cur]);
        pending = null;
      }
    }
    if (pending) rows.push([pending]);

    var firstHasCity = rows[0].some(function (e) { return e.hasCity; });
    var totalY = firstHasCity ? bounds.minTopWithTab : bounds.minTopNoTab;
    for (var ri = 0; ri < rows.length; ri++) {
      if (ri > 0) {
        var hasTab = rows[ri].some(function (e) { return e.hasCity; });
        totalY += hasTab ? 42.0 : 12.0;
      }
      var rowH = Math.max.apply(null, rows[ri].map(function (e) { return e.height; }));
      totalY += rowH;
    }
    return totalY <= bounds.maxBottom + 0.5;
  };

  return fitsCanvas(false) && fitsCanvas(true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkMojazLayoutFitsProtection = checkMojazLayoutFitsProtection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkMojazLayoutFitsProtection;
