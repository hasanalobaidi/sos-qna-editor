import { getGeneratedFieldValues } from './get-generated-field-values.js';
import { stripShadowingGeneratedValues } from './strip-shadowing-generated-values.js';

// Contributes a generated template's own field values to the preview payload,
// and passes dynamic state parameters (photoHeight, logoMode, secondary, imageAspectRatio)
// when rendering generated UN and other templates.
export function collectGeneratedFieldsPayload(meta) {
  if (!meta || meta.variant !== 'generated') return {};
  const values = { ...getGeneratedFieldValues() };

  // Drop stored values for names this template does not declare, BEFORE the fallbacks below.
  // Those four fallbacks are the only way an un-ameer-post / un-news-blue gets its photo,
  // headline, التمهيدي and date - each one is skipped when the store already holds that name.
  // A stray `badge` (see strip-shadowing-generated-values.js) therefore froze the التمهيدي,
  // in the live preview, in the export and in every reopen of the archived post.
  stripShadowingGeneratedValues(meta, values);

  if (typeof window !== 'undefined' && window.state) {
    if (values.image == null && window.state.imageUrl != null) {
      values.image = window.state.imageUrl;
    }
    if (values.headline == null && window.state.headline != null) {
      values.headline = window.state.headline;
    }
    if (values.badge == null && window.state.t2 != null) {
      values.badge = window.state.t2;
    }
    if (values.date == null && window.state.pickedDate != null) {
      values.date = window.state.pickedDate;
    }
    if (window.state.textSize != null && values.textSize == null) {
      values.textSize = window.state.textSize;
    }
    if (window.state.t2Size != null && values.t2Size == null) {
      values.t2Size = window.state.t2Size;
    }
    if (window.state.t2YOffset != null && values.t2YOffset == null) {
      values.t2YOffset = window.state.t2YOffset;
    }
    if (window.state.t2Hide != null && values.t2Hide == null) values.t2Hide = Boolean(window.state.t2Hide); // v3.14.103
    if (window.state.headlineYOffset != null && values.headlineYOffset == null) {
      values.headlineYOffset = window.state.headlineYOffset;
    }
    if (window.state.textGap != null && values.textGap == null) {
      values.textGap = window.state.textGap;
    }
    if (window.state.photoHeight != null && values.photoHeight == null) {
      values.photoHeight = window.state.photoHeight;
    }
    // v3.14.117 bug fix (Hasan 2026-12-06: «when we use the slider ارتفاع الإطار the image looks good, but when export it
    // shows the full image with frame width reduced») — the server export only gets these values; without this flag the
    // full-image frame (Doha Forum) fell back to auto there: whole picture, narrower frame. The preview had it, the export not.
    if (values.photoHeightManual == null) values.photoHeightManual = Boolean(window.state.photoHeightManual);
    if (window.state.logoMode != null && values.logoMode == null) {
      values.logoMode = window.state.logoMode;
    }
    if (window.state.secondary != null && values.secondary == null) {
      values.secondary = window.state.secondary;
    }
    if (window.state.imageAspectRatio != null && values.imageAspectRatio == null) {
      values.imageAspectRatio = window.state.imageAspectRatio;
    }
    if (window.state.imageX != null && values.imageX == null) {
      values.imageX = window.state.imageX;
    }
    if (window.state.imageY != null && values.imageY == null) {
      values.imageY = window.state.imageY;
    }
    if (window.state.picScale != null && values.picScale == null) {
      values.picScale = window.state.picScale;
    }
    if (window.state.imageWidth != null && values.imageWidth == null) {
      values.imageWidth = window.state.imageWidth;
    }
    if (window.state.imageHeight != null && values.imageHeight == null) {
      values.imageHeight = window.state.imageHeight;
    }
    if (window.state.imageFit != null && values.imageFit == null) {
      values.imageFit = window.state.imageFit;
    }
  }

  return { generatedFields: values };
}
