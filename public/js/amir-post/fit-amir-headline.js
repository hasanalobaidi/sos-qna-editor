window.QNA = window.QNA || {};

// PROTECTION AREA & AUTO-FIT:
// Guarantees the headline text in «الأمير ومعاليه والعائلة الحاكمة» (amir-post) never touches or sits
// above the lower edge of the image frame, and automatically reduces font size if a high image,
// frame offset, or multi-line text reduces available vertical clearance above the footer (1240px).
window.QNA.fitAmirHeadline = function fitAmirHeadline() {
  const headline = document.getElementById('headline');
  const wrap = document.getElementById('photoWrap');
  const canvas = document.getElementById('canvas');
  if (!headline || !wrap) return null;

  // Retrieve current geometry parameters
  const rawHeight = Number(window.QNA.currentPhotoHeight)
    || parseFloat(wrap.style.getPropertyValue('--photo-height'))
    || wrap.clientHeight
    || 703;
  const rawScale = Number(window.QNA.currentPicScale) || 100;
  const rawGap = Number(window.QNA.currentTextGap) || 28;

  let offset = Number(window.QNA.currentFrameOffsetY);
  if (!Number.isFinite(offset)) {
    const cssOffset = canvas ? canvas.style.getPropertyValue('--frame-offset-y') : '';
    offset = parseFloat(cssOffset) || 0;
  }

  // Calculate protection bounds using single-function bounds calculator
  const calcBounds = window.QNA.calculateAmirHeadlineBounds || function(opts) {
    const pTop = 174;
    const sHeight = Math.round((opts.photoHeight || 703) * ((opts.picScale || 100) / 100));
    const pBottom = pTop + (opts.frameOffsetY || 0) + sHeight;
    const sGap = Math.max(20, opts.textGap || 28);
    const hTop = pBottom + sGap;
    return { headlineTop: hTop, availableHeight: Math.max(60, 1240 - hTop) };
  };

  const bounds = calcBounds({
    photoTop: 174,
    photoHeight: rawHeight,
    picScale: rawScale,
    frameOffsetY: offset,
    textGap: rawGap,
    lowerLimit: 1240
  });

  // Apply geometry to headline element
  headline.style.setProperty('--headline-top', bounds.headlineTop + 'px');
  headline.style.setProperty('--headline-available-height', bounds.availableHeight + 'px');
  headline.style.height = bounds.availableHeight + 'px';
  headline.style.maxHeight = bounds.availableHeight + 'px';

  // Desired font size from user slider (default 54.17px at 13pt)
  const desired = parseFloat(window.QNA.desiredHeadlineFontSize) || 54.17;
  // v3.14.57: the template may set its own minimum (amir-post: 8 pt, make-room-for-amir-headline.js); 24px otherwise.
  const MIN_FONT_SIZE = Number(window.QNA.amirHeadlineMinFontSize) || 24;
  let size = desired;
  headline.style.setProperty('--headline-font-size', size + 'px');

  // Decrement font size in 0.5px steps until the text fits within availableHeight
  let guard = 0;
  while (headline.scrollHeight > bounds.availableHeight && size > MIN_FONT_SIZE && guard < 200) {
    size -= 0.5;
    headline.style.setProperty('--headline-font-size', size + 'px');
    guard++;
  }

  window.QNA.appliedHeadlineFontSize = size;
  // v3.14.57 hook: still too long at the minimum size → the picture frame gets shorter (amir-post).
  if (typeof window.QNA.makeRoomForAmirHeadline === 'function' && headline.scrollHeight > bounds.availableHeight) {
    window.QNA.makeRoomForAmirHeadline();
    if (window.QNA.amirHeadlineRoomMadeTo) return { headlineTop: parseFloat(headline.style.getPropertyValue('--headline-top')), availableHeight: parseFloat(headline.style.getPropertyValue('--headline-available-height')), appliedFontSize: window.QNA.appliedHeadlineFontSize, fits: headline.scrollHeight <= parseFloat(headline.style.getPropertyValue('--headline-available-height')) };
  }
  return {
    headlineTop: bounds.headlineTop,
    availableHeight: bounds.availableHeight,
    appliedFontSize: size,
    fits: headline.scrollHeight <= bounds.availableHeight
  };
};
