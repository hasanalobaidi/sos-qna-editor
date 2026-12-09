import { state } from './state.js';
import { findIconById } from './find-icon-by-id.js';
import { buildIconDataUrl } from './build-icon-data-url.js';

// Recolours an icon layer after it has been placed.
//
// An icon is a vector, but it lives in an <img>, and CSS cannot restyle the inside
// of an image. So recolouring means REBUILDING the SVG at the new colour and
// swapping the source — cheap, since the icon is a few hundred bytes of markup, and
// it keeps icons on the normal image path where scaling, cropping and export all
// already work.
//
// layer.iconId is what makes this possible: it records which library icon this is,
// so the artwork can be regenerated instead of being a one-way conversion.
export function updateIconColor(layerId, color) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer || !layer.iconId) return null;

  const icon = findIconById(layer.iconId);
  if (!icon) return null;

  const next = buildIconDataUrl(icon, color, 160);
  layer.src = next;
  layer.iconColor = color;
  const img = layer.el && layer.el.querySelector('img');
  if (img) img.src = next;
  return color;
}
