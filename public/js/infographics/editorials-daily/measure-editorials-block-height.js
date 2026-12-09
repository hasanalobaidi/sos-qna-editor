// Measures the exact rendered line count (clamped 2..10 lines) and total block height (78px logo header
// + lines * 30px) for an «افتتاحيات الصحف» block at FIXED reference typography (27px Bold gold prefix +
// 22px Regular / 30px leading body, width 430.4px).
// One function per file (Rule A1).

function measureEditorialsBlockHeight(prefixText, bodyText) {
  var wrapFn = (typeof window !== 'undefined' && window.QNA && window.QNA.wrapEditorialsBodyLines)
    || (typeof require === 'function' ? require('./wrap-editorials-body-lines.js') : null);

  var lineHeight = 30.0;
  var logoZoneHeight = 78.0;
  var wrapped = typeof wrapFn === 'function' ? wrapFn(prefixText, bodyText, 429.0) : { lines: [] };
  var rawLines = (wrapped && wrapped.lines && wrapped.lines.length > 0) ? wrapped.lines.length : 2;

  var clampedLines = Math.min(10, Math.max(2, rawLines));
  var textHeight = Math.round(clampedLines * lineHeight * 100) / 100;
  var blockHeight = Math.round((logoZoneHeight + textHeight) * 100) / 100;

  return {
    rawLines: rawLines,
    lines: clampedLines,
    logoZoneHeight: logoZoneHeight,
    textHeight: textHeight,
    blockHeight: blockHeight,
    fitsMaxLines: rawLines <= 10
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measureEditorialsBlockHeight = measureEditorialsBlockHeight;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measureEditorialsBlockHeight;
