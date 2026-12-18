import { state } from './state.js';
import { buildEffectProcessedSrc } from './build-effect-processed-src.js';

// Re-applies a layer's effects and swaps the result into both the DOM and the layer
// model, so the workspace and the export agree without either knowing what an effect is.
//
// NON-DESTRUCTIVE: the untouched image is kept on layer.originalSrc the first time an
// effect is applied, and every later adjustment is computed from THAT rather than from
// the previous result. Re-processing an already-processed image would compound the
// erosion — dragging tolerance up and back down would not restore what it removed.
//
// layer.src stays the thing to draw. render-layers-to-canvas.js, the layers list
// thumbnail and the archive serializer all read it and need no knowledge of effects,
// which is what keeps this to one implementation instead of one per consumer.
export async function applyLayerEffects(layerId) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return null;

  if (!layer.originalSrc) layer.originalSrc = layer.src;

  const next = await buildEffectProcessedSrc(layer.originalSrc, {
    removeWhite: Boolean(layer.removeWhite),
    whiteTolerance: layer.whiteTolerance,
    whiteSoftness: layer.whiteSoftness
  });

  layer.src = next;

  // With no effect active the two are the same image, and the design archive stores
  // every field on the layer — keeping both would put a second full-size copy of every
  // untouched image into every saved design. The original is re-captured above the next
  // time an effect is switched on.
  if (!layer.removeWhite) delete layer.originalSrc;
  const img = layer.el && layer.el.querySelector('img');
  if (img) img.src = next;
  return next;
}
