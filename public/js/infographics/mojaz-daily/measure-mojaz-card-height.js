// Measures the exact rendered line count (clamped 2..10 lines) and dynamic box height for a «موجز الأخبار»
// card at FIXED reference typography (DIN Regular 21.14px, line-height 25.95px, inner width 366px).
// Uses wrapMojazBodyLines so editor height calculation and rendered preview/export lines are 100% identical
// and never clip the bottom line.
// One function per file (Rule A1).

function measureMojazCardHeight(text) {
  var wrapFn = (typeof window !== 'undefined' && window.QNA && window.QNA.wrapMojazBodyLines)
    || (typeof require === 'function' ? require('./wrap-mojaz-body-lines.js') : null);

  var lineHeight = 25.95;
  var verticalPad = 32.0;
  var wrapped = typeof wrapFn === 'function' ? wrapFn(text, 365.0) : [];
  var rawLines = wrapped.length > 0 ? wrapped.length : 2;

  var clampedLines = Math.min(10, Math.max(2, rawLines));
  var cardHeight = Math.round((clampedLines * lineHeight + verticalPad) * 100) / 100;
  return {
    rawLines: rawLines,
    lines: clampedLines,
    cardHeight: cardHeight,
    fitsMaxLines: rawLines <= 10
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measureMojazCardHeight = measureMojazCardHeight;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measureMojazCardHeight;
