/**
 * mapCanvasToT2UiSize
 * Returns the exact UI display size for Subtitle (t2), maintaining 100% original rendering size.
 *
 * @param {number|string} value - Subtitle font size in pixels (20px - 48px, default 45px)
 * @returns {number} UI display font size (default 45)
 */
function mapCanvasToT2UiSize(value) {
  const raw = parseFloat(value);
  return Math.max(20, Math.min(48, isNaN(raw) ? 45 : Math.round(raw)));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.mapCanvasToT2UiSize = mapCanvasToT2UiSize;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { mapCanvasToT2UiSize };
}
