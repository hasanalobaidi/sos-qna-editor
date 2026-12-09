import { state } from './state.js';
import { drawFeatheredLayerToCanvas } from './draw-feathered-layer-to-canvas.js';
import { drawTextLayerToCanvas } from './draw-text-layer-to-canvas.js';
import { loadLayerImage } from './load-layer-image.js';
import { drawLineLayerToCanvas } from './draw-line-layer-to-canvas.js';
import { drawFrameLayerToCanvas } from './draw-frame-layer-to-canvas.js';

// Composites every layer onto a fresh export-sized canvas and resolves with it.
//
// This is the ONE place layers become a flat image. Both consumers — the PNG
// download and "Use in post" — previously carried their own copy of this loop,
// and the copies drifted the moment a new layer type arrived: text was added to
// the exporter and "Use in post" kept silently dropping it. Any future layer type
// is now handled for both by adding a single branch here.
//
// Called with no arguments it reads Design Studio's live state, exactly as it always has.
// The options exist so the POST EDITOR can compose a generated template's post — the same
// layers, the same maths, a different set of values — without touching that state, which
// belongs to a page it is not even on. Passing the layers in also means the caller cannot
// accidentally leave the singleton holding a post's contents.
//
//   layers          — compose these instead of state.layers
//   width / height   — canvas size, when it is not the studio's export size
//   workspaceWidth   — the width the layers were DRAWN against; the scale factor comes from it,
//                      so a design made at 480 renders identically at any canvas size
//   backgroundImage  — painted first, instead of the white fill. A generated template's
//                      background.png goes here: it must sit UNDER the layers, and compositing
//                      two opaque canvases could not achieve that.
export function renderLayersToCanvas(options = {}) {
  const layers = options.layers || state.layers;
  const canvas = document.createElement('canvas');
  canvas.width = options.width || state.exportWidth || 1600;
  canvas.height = options.height || state.exportHeight || 1200;

  const ctx = canvas.getContext('2d');
  if (options.backgroundImage) {
    ctx.drawImage(options.backgroundImage, 0, 0, canvas.width, canvas.height);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const scaleFactor = canvas.width / (options.workspaceWidth || state.workspaceWidth || 800);

  // Fonts must resolve BEFORE any text is measured or drawn, or the first render
  // falls back to a system face and the output does not match the screen.
  return document.fonts.ready
    // EVERY image is loaded BEFORE anything is drawn. Loading and drawing in the same
    // step meant text and shapes — which draw synchronously — were painted immediately,
    // while images waited for onload and painted LATER. So an image always landed on top
    // of a text layer that sat above it, and a design with a full-bleed background image
    // lost its text entirely no matter how the layers were ordered.
    .then(() => Promise.all(layers.map(loadLayerImage)))
    .then((images) => {
      // One ordered synchronous pass: array order IS z-order, for every layer type.
      layers.forEach((layer, i) => {
        if (layer.type === 'text') {
          drawTextLayerToCanvas(ctx, layer, scaleFactor);
        } else if (layer.type === 'frame') {
          drawFrameLayerToCanvas(ctx, layer, images[i], scaleFactor);
        } else if (layer.type === 'line') {
          drawLineLayerToCanvas(ctx, layer, scaleFactor);
        } else if (layer.type === 'shape') {
          drawFeatheredLayerToCanvas(ctx, layer, null, scaleFactor);
        } else if (images[i]) {
          drawFeatheredLayerToCanvas(ctx, layer, images[i], scaleFactor);
        }
      });
      return canvas;
    });
}
