// Checks whether a candidate items list fits above BOTH protection zones on X/Insta (1080×1350)
// AND Story (1080×1920):
//   - Left column rows stay strictly <= maxBottomLeft (clear of Doha skyscrapers, flag & newspapers)
//   - Right column rows stay strictly <= maxBottomRight (clear of mahogany desk & Nov 2026 footer)
// Used by the live typing/paste guard and «+ إضافة صحيفة» button.
// One function per file (Rule A1).

function checkEditorialsLayoutFitsProtection(items) {
  if (!Array.isArray(items) || !items.length) return true;
  var measureH = (typeof window !== 'undefined' && window.QNA && window.QNA.measureEditorialsBlockHeight)
    || (typeof require === 'function' ? require('./measure-editorials-block-height.js') : null);
  var getBounds = (typeof window !== 'undefined' && window.QNA && window.QNA.getEditorialsSafeBounds)
    || (typeof require === 'function' ? require('./get-editorials-safe-bounds.js') : null);

  var getPreview = (typeof window !== 'undefined' && window.QNA && window.QNA.getEditorialsPreviewText)
    || (typeof require === 'function' ? require('./get-editorials-preview-text.js') : null);
  var previewSample = typeof getPreview === 'function' ? getPreview() : '';

  var visible = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it) {
      var effText = (it.text && String(it.text).trim() !== '') ? it.text : previewSample;
      if ((effText && String(effText).trim() !== '') || (it.prefix && String(it.prefix).trim() !== '')) {
        var hInfo = typeof measureH === 'function'
          ? measureH(it.prefix, effText)
          : { blockHeight: 228.0, lines: 5 };
        visible.push({ item: it, height: hInfo.blockHeight });
      }
    }
  }
  if (!visible.length) return true;

  var fitsCanvas = function (isStory) {
    var bounds = typeof getBounds === 'function'
      ? getBounds(isStory)
      : { minTop: isStory ? 448.0 : 330.0, maxBottomLeft: isStory ? 1370.0 : 898.0, maxBottomRight: isStory ? 1630.0 : 1152.0 };

    var rows = [];
    var cur = 0;
    while (cur < visible.length) {
      if (visible.length === 1) {
        rows.push({ pair: false, entries: [visible[cur]] });
        cur += 1;
      } else if (rows.length < 2 && cur + 1 < visible.length) {
        rows.push({ pair: true, entries: [visible[cur], visible[cur + 1]] });
        cur += 2;
      } else {
        rows.push({ pair: false, entries: [visible[cur]] });
        cur += 1;
      }
    }

    var minGap = 16.0;
    var y = bounds.minTop;
    for (var r = 0; r < rows.length; r++) {
      if (r > 0) y += minGap;
      var rowH = Math.max.apply(null, rows[r].entries.map(function (e) { return e.height; }));
      y += rowH;
      if (rows[r].pair && y > bounds.maxBottomLeft + 0.5) return false;
      if (y > bounds.maxBottomRight + 0.5) return false;
    }
    return true;
  };

  return fitsCanvas(false) && fitsCanvas(true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkEditorialsLayoutFitsProtection = checkEditorialsLayoutFitsProtection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkEditorialsLayoutFitsProtection;
