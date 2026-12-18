import { applyFrameLayerStyles } from './apply-frame-layer-styles.js';

// Puts a picture into a frame, or REPLACES the one already there.
//
// The frame's own geometry — position, size, shape, radius, border, shadow — is left
// completely untouched, which is the whole reason frames exist: the layout is arranged
// once and the content can change afterwards without redoing it. The image's own
// zoom and offsets ARE reset, because they were chosen for the previous picture and
// would crop a different one arbitrarily.
//
// naturalWidth/Height are stored on the layer rather than measured at render time, so the
// canvas exporter can compute the same rect without waiting for an image to load.
export function setFrameImage(layer, file) {
  return new Promise((resolve) => {
    if (!layer || !file) { resolve(null); return; }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        layer.src = e.target.result;
        layer.naturalWidth = img.naturalWidth;
        layer.naturalHeight = img.naturalHeight;
        layer.imgZoom = 100;
        layer.imgOffsetX = 0;
        layer.imgOffsetY = 0;
        if (!layer.name || layer.name.startsWith('إطار صورة')) layer.name = file.name || layer.name;
        applyFrameLayerStyles(layer);
        resolve(layer);
      };
      img.onerror = () => resolve(null);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}
