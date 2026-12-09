window.QNA = window.QNA || {};

// Calculates geometric boundaries and safe clearance for the headline in «الأمير ومعاليه والعائلة الحاكمة»
// (amir-post). Ensures the headline top is anchored below the photo frame with a strictly enforced
// safe protection gap, and calculates the available vertical space down to the footer boundary (1240px).
window.QNA.calculateAmirHeadlineBounds = function calculateAmirHeadlineBounds(options = {}) {
  const photoTop = Number.isFinite(options.photoTop) ? options.photoTop : 174;
  const rawHeight = Number.isFinite(options.photoHeight) && options.photoHeight > 0 ? options.photoHeight : 703;
  const rawScale = Number.isFinite(options.picScale) && options.picScale > 0 ? options.picScale : 100;
  const scale = rawScale / 100;
  const scaledHeight = Math.round(rawHeight * scale);
  const frameOffsetY = Number.isFinite(options.frameOffsetY) ? options.frameOffsetY : 0;
  const rawGap = Number.isFinite(options.textGap) ? options.textGap : 28;
  const safeGap = Math.max(20, rawGap);
  const lowerLimit = Number.isFinite(options.lowerLimit) ? options.lowerLimit : 1240;

  const photoBottom = photoTop + frameOffsetY + scaledHeight;
  const headlineTop = photoBottom + safeGap;
  const availableHeight = Math.max(60, lowerLimit - headlineTop);

  return {
    photoTop,
    photoHeight: rawHeight,
    scaledHeight,
    frameOffsetY,
    photoBottom,
    safeGap,
    headlineTop,
    lowerLimit,
    availableHeight
  };
};
