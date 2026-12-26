import { calculateUnHeadlineMetrics } from './calculate-un-headline-metrics.js';
import { calculateUnSmartPhotoHeight } from './calculate-un-smart-photo-height.js';
import { isNewPostTemplate } from '../new-post-template/is-new-post-template.js';

/**
 * Resolves the optimal photo frame height for UN templates based on the current
 * image dimensions, headline text metrics, and manual override status.
 *
 * @param {Object} params
 * @param {string} [params.headlineText='']
 * @param {number|string} [params.textSize=12]
 * @param {number} [params.imageWidth=0]
 * @param {number} [params.imageHeight=0]
 * @param {number} [params.imageAspectRatio=0]
 * @param {number|string} [params.textGap=40]
 * @param {boolean} [params.isManual=false]
 * @param {number|string} [params.requestedHeight=568]
 * @param {string} [params.template='']
 * @returns {number} The resolved frame height in pixels
 */
export function resolveUnAutoPhotoHeight({
  headlineText = '',
  textSize = 12,
  imageWidth = 0,
  imageHeight = 0,
  imageAspectRatio = 0,
  textGap = 40,
  isManual = false,
  requestedHeight = 568,
  template = '',
  photoTop: customPhotoTop,
  defaultHeight: customDefaultHeight
} = {}) {
  const activeTop = typeof customPhotoTop === 'number'
    ? customPhotoTop
    : (typeof window !== 'undefined' && window.QNA && typeof window.QNA.activeUnPhotoTop === 'number'
      ? window.QNA.activeUnPhotoTop
      : 210);
  const isShifted = activeTop === 190;
  // v3.14.150: any meta.photoTop (QND big logo header = 206, below the NPT 190 base but above 210) is used as is.
  // v3.14.146 only accepted tops > 210, so 206 fell back to 210 / 568 (frame 4 px short of the layout's 206 / 572).
  const isLowered = activeTop > 0 && activeTop !== 190 && activeTop !== 210;
  const photoTop = isLowered ? activeTop : (isShifted ? 190 : 210);
  const defaultHeight = typeof customDefaultHeight === 'number'
    ? customDefaultHeight
    : (isLowered && window.QNA && typeof window.QNA.activeUnPhotoDefaultHeight === 'number'
      ? window.QNA.activeUnPhotoDefaultHeight
      : (isShifted ? 588 : 568));
  const lowerProtectionLimit = 1235;
  const t2Height = 70;
  const gap = textGap !== undefined && textGap !== '' ? parseFloat(textGap) : 40;

  const rawVal = textSize != null ? parseFloat(textSize) : 12;
  const targetPx = (rawVal <= 20) ? Math.round(64 * (rawVal / 13)) : rawVal;
  const clampedHeadlineSize = Math.min(80, Math.max(24, targetPx));

  const headlineMetrics = calculateUnHeadlineMetrics(headlineText || '', clampedHeadlineSize, 960);
  const maxPhotoHeight = Math.max(300, lowerProtectionLimit - photoTop - (t2Height / 2) - gap - headlineMetrics.inkHeight - 20);

  let aspectRatio = imageAspectRatio ? parseFloat(imageAspectRatio) : 0;
  if (!aspectRatio && imageWidth && imageHeight) {
    aspectRatio = parseFloat(imageHeight) / parseFloat(imageWidth);
  }

  return calculateUnSmartPhotoHeight({
    aspectRatio,
    maxPhotoHeight,
    requestedHeight,
    defaultHeight,
    isManual,
    minAllowedWidth: 707
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveUnAutoPhotoHeight = resolveUnAutoPhotoHeight;
}

