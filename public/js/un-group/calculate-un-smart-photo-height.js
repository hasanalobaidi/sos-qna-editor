/**
 * Calculates the optimal photo frame height for UN templates.
 * 
 * In automatic mode (default), tall/portrait images (aspectRatio > 0.95) dynamically
 * expand their frame height up to maxPhotoHeight to show the maximum possible image
 * content and eliminate dead empty space when headlines are short (1-2 lines).
 * 
 * In manual mode (when the user adjusts the slider), the user's requested height is respected
 * while remaining safely bounded by [300, maxPhotoHeight].
 * 
 * @param {Object} params
 * @param {number} [params.aspectRatio=0] Image height / width ratio
 * @param {number} [params.maxPhotoHeight=700] Upper safe limit based on lower protection boundary
 * @param {number} [params.requestedHeight=568] Value requested or currently set on slider
 * @param {boolean} [params.isManual=false] Whether the user has manually moved the slider
 * @param {number} [params.minAllowedWidth=707] Standard portrait frame width (70% of 1010px)
 * @returns {number} Clamped safe photo frame height in pixels
 */
export function calculateUnSmartPhotoHeight({
  aspectRatio = 0,
  maxPhotoHeight = 700,
  requestedHeight = 568,
  defaultHeight = 568,
  isManual = false,
  minAllowedWidth = 707
} = {}) {
  const safeDefault = typeof defaultHeight === 'number' && defaultHeight > 0 ? defaultHeight : 568;
  const safeMax = Math.max(300, Math.round(maxPhotoHeight));
  const parsedRequested = parseFloat(requestedHeight);
  const hasValidRequested = !Number.isNaN(parsedRequested) && parsedRequested > 0;
  // v3.13.47: For «🆕 New Post Template» (safeDefault = 588, upper side shifted 20px upward), if the caller is in
  // auto mode (!isManual) and passed the legacy 568 initial value, use safeDefault (588).
  const baseRequested = hasValidRequested
    ? (!isManual && safeDefault !== 568 && Math.round(parsedRequested) === 568 ? safeDefault : parsedRequested)
    : safeDefault;

  if (isManual) {
    return Math.min(safeMax, Math.max(300, Math.round(baseRequested)));
  }

  // Auto mode: for portrait / tall images, expand height to fit the full aspect ratio up to safeMax
  if (aspectRatio > 0.95) {
    const naturalHeight = Math.round(minAllowedWidth * aspectRatio);
    // Expand above standard defaultHeight up to safeMax (e.g. ~850px for 1-line text)
    const smartTarget = Math.max(safeDefault, naturalHeight);
    return Math.min(safeMax, smartTarget);
  }

  // Standard/landscape image in auto mode
  return Math.min(safeMax, Math.max(300, Math.round(baseRequested)));
}
