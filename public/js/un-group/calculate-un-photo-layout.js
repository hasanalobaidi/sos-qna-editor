import { calculateUnSmartPhotoHeight } from './calculate-un-smart-photo-height.js';
import { calculateUnFullImageFrame } from './calculate-un-full-image-frame.js?v=20261207_v314121'; // v3.14.95

// Calculates the photo frame dimensions and image scaling/offsets for UN 2026 templates.
// 1. picScale controls zoom inside the frame without altering frame bounds.
// 2. values.photoHeight controls the lower edge position of the frame (upper edge locked at 210 since v3.08.44, or 190 for New Post Template since v3.13.47).
// 3. imageY and imageX pan the image inside the frame within crop overflow bounds without changing frame size.
// 4. Proportional frame width reduction for portrait/tall images (aspectRatio > 0.95).
export function calculateUnPhotoLayout(values = {}, maxPhotoHeight = 700, options = {}) {
  const photoTop = typeof options.photoTop === 'number' && options.photoTop > 0 ? options.photoTop : 210;
  const defaultPhotoHeight = typeof options.defaultPhotoHeight === 'number' && options.defaultPhotoHeight > 0 ? options.defaultPhotoHeight : 568;
  const zoom = Math.max(100, Math.min(250, parseFloat(values.picScale) || 100));

  let aspectRatio = values.imageAspectRatio ? parseFloat(values.imageAspectRatio) : 0;
  if (!aspectRatio && values.imageWidth && values.imageHeight) {
    aspectRatio = parseFloat(values.imageHeight) / parseFloat(values.imageWidth);
  }

  const isManual = Boolean(values.photoHeightManual || values.photoHeightIsManual);
  // v3.14.95 — opt-in Amir tall-picture rule (Doha Forum 2026), for TALL pictures only (same > 0.95 test as the UN
  // smart height): whole picture, narrower frame, manual height crops. Landscape pictures and no picture keep the
  // default landscape frame below (Hasan, 2026-12-04: «the default image frame is landscape»).
  // v3.14.106 (Hasan, 2026-12-05: «by default the landscape image should show fully without crop … we have enough space
  // to have the full image and full text»): landscape pictures use the same rule — in auto the frame takes the picture's
  // height at full width (whole picture), capped by the room the main text leaves (then the frame narrows, never below
  // 702 px). Manual «ارتفاع الإطار» keeps the full width and crops as before. No picture keeps the default frame.
  if (options.fullImageFrame && aspectRatio > 0) {
    const frame = calculateUnFullImageFrame({ aspectRatio, maxPhotoHeight, requestedHeight: values.photoHeight, defaultHeight: defaultPhotoHeight, isManual, fullWidth: options.frameFullWidth, centerX: options.centerX }); // v3.14.120 meta.contentArea
    return {
      photoTop,
      photoHeight: frame.photoHeight,
      frameWidth: frame.frameWidth,
      frameLeft: frame.frameLeft,
      imgZoom: zoom,
      panX: (values.imageX != null && values.imageX !== '') ? parseFloat(values.imageX) : 50,
      panY: (values.imageY != null && values.imageY !== '') ? parseFloat(values.imageY) : 0
    };
  }
  const photoHeight = calculateUnSmartPhotoHeight({
    aspectRatio,
    maxPhotoHeight,
    requestedHeight: values.photoHeight,
    defaultHeight: defaultPhotoHeight,
    isManual,
    minAllowedWidth: 707
  });

  // v3.14.123 (Gemini 4 Carbon review): a template with meta.contentArea (QND 2026) keeps the EMPTY frame (no picture
  // yet) inside its own area too; defaults 1010 / 540 give the old 1010 × 35 frame.
  const fullWidth = Number(options.frameFullWidth) > 0 ? Number(options.frameFullWidth) : 1010;
  const centerX = Number(options.centerX) > 0 ? Number(options.centerX) : 540;
  let frameWidth = fullWidth;
  let frameLeft = Math.round(centerX - fullWidth / 2);

  if (aspectRatio > 0.95) {
    const proportionalWidth = Math.round(photoHeight / aspectRatio);
    // For main post with text: max size reduction is to 70% not less (707px min width).
    // If the image has more height, it stays at 70% width and gets cropped & centered inside the frame.
    const minAllowedWidth = Math.round(1010 * 0.70); // 707px
    frameWidth = Math.min(fullWidth, Math.max(minAllowedWidth, proportionalWidth));
    frameLeft = Math.round(centerX - frameWidth / 2);
  }

  return {
    photoTop,
    photoHeight,
    frameWidth,
    frameLeft,
    imgZoom: zoom,
    panX: (values.imageX != null && values.imageX !== '') ? parseFloat(values.imageX) : 50,
    panY: (values.imageY != null && values.imageY !== '') ? parseFloat(values.imageY) : 0
  };
}
