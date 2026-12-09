/**
 * mapT2UiToCanvasSize
 * Returns the exact canvas font pixel size for Subtitle (t2), maintaining 100% original rendering size.
 *
 * @param {number|string} value - Subtitle font size in pixels (20px - 48px, default 45px)
 * @returns {number} Exact canvas font size in pixels (default 45)
 */
function mapT2UiToCanvasSize(value) {
  const raw = parseFloat(value);
  return Math.max(20, Math.min(48, isNaN(raw) ? 45 : Math.round(raw)));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.mapT2UiToCanvasSize = mapT2UiToCanvasSize;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { mapT2UiToCanvasSize };
}
