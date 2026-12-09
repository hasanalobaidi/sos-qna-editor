import { processUnLogoImage } from '../un-group/process-un-logo-image.js';

// Resolves with a decoded <img> for a layer that has one, or null for a layer that
// draws itself (text, shape) or whose source will not load.
//
// Exists so the compositor can load EVERY image up front and then draw all layers in
// one ordered synchronous pass. Loading and drawing in the same step is what let an
// image paint on top of text that sat above it — see render-layers-to-canvas.js.
//
// Never rejects: one unreachable image must not abandon the whole export.
export function loadLayerImage(layer) {
  if (!layer || layer.type === 'text' || layer.type === 'shape' || layer.type === 'line' || !layer.src) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (layer.isUnLogoSlot) {
        try {
          resolve(processUnLogoImage(img) || img);
        } catch (err) {
          resolve(img);
        }
      } else {
        resolve(img);
      }
    };
    img.onerror = () => resolve(null);
    img.src = layer.src;
  });
}
