import { removeWhiteFromImageData } from './remove-white-from-image-data.js';

// Produces the data URL a layer should actually display, given its ORIGINAL image and
// its effect settings.
//
// This is the single place effects turn into pixels. Both the DOM preview and the
// 1600x1200 canvas export read `layer.src`, so regenerating that one string is enough
// for the effect to appear in both — the same trick update-icon-color.js uses to
// recolour an icon. Applying the effect separately in the exporter is exactly the
// duplication that made 'Use in post' drop text in v2.40.
//
// Processing happens at the image's NATIVE resolution, never the on-screen size, so an
// exported logo is not a scaled-up copy of a 200px preview.
//
// Returns the original source unchanged when no effect is active, so a layer that has
// never been touched keeps its exact original bytes.
export function buildEffectProcessedSrc(originalSrc, effects) {
  const removeWhite = effects && effects.removeWhite;
  if (!originalSrc || !removeWhite) return Promise.resolve(originalSrc);

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        removeWhiteFromImageData(imageData, effects.whiteTolerance, effects.whiteSoftness);
        ctx.putImageData(imageData, 0, 0);

        // Always PNG: the result has an alpha channel, and JPEG would flatten it back
        // onto a white background — undoing the entire effect.
        resolve(canvas.toDataURL('image/png'));
      } catch (error) {
        // A cross-origin image taints the canvas and getImageData throws. Falling back
        // to the original leaves the layer visible rather than blanking it.
        console.error('Could not apply layer effects', error);
        resolve(originalSrc);
      }
    };
    img.onerror = () => resolve(originalSrc);
    img.src = originalSrc;
  });
}
