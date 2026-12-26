import { getLayerCornerRadii } from './get-layer-corner-radii.js';

// Fills the per-corner inputs from the selected layer, and shows the right panel's set.
//
// Panels are re-filled on every selection change rather than remembering what was typed — the
// rule the text panels already follow, because a control left holding the previous layer's
// numbers describes something that is no longer on screen.
//
// The inputs show the layer's OWN units: a percentage for a shape, pixels for a frame. The
// descriptor returns pixels for rendering, so the stored values are read directly here instead —
// converting back would round twice and make the numbers drift as they were re-read.
export function syncCornerRadiusControls(layer) {
  const groups = document.querySelectorAll('.corner-radius-group');
  if (!groups.length) return;

  const kind = layer && layer.type === 'frame' ? 'frame' : 'shape';
  const unlinked = Boolean(layer && layer.cornerRadii);

  for (const group of groups) {
    const forKind = group.dataset.cornerTarget;
    const applies = Boolean(layer) && forKind === kind;
    group.hidden = !applies;
    if (!applies) continue;

    const link = group.querySelector('.corner-radius-link');
    if (link) link.checked = !unlinked;

    const grid = group.querySelector('.corner-radius-grid');
    if (grid) grid.hidden = !unlinked;

    const uniform = kind === 'frame' ? (layer.frameRadius || 0) : (layer.borderRadius || 0);
    for (const input of group.querySelectorAll('.corner-radius-input')) {
      const corner = input.dataset.corner;
      input.value = unlinked ? (layer.cornerRadii[corner] ?? 0) : uniform;
      input.max = kind === 'frame' ? 500 : 50;
    }

    // A circular frame has no corners to round, so the control would be a lie.
    const circular = kind === 'frame' && layer.frameShape === 'circle';
    group.classList.toggle('is-disabled', circular);
    for (const control of group.querySelectorAll('input')) control.disabled = circular;
  }

  // Kept for anything that reads it: the pixel radii the renderers will actually draw.
  return layer ? getLayerCornerRadii(layer, layer.width, layer.height) : null;
}
