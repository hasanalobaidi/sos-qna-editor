import { getSelectedLayer } from './get-selected-layer.js';
import { updateLayerCornerRadius } from './update-layer-corner-radius.js';
import { syncCornerRadiusControls } from './sync-corner-radius-controls.js';

// Wires the per-corner rounding controls for BOTH the shape panel and the frame panel.
//
// One delegated listener on the document rather than eight bindings, so a panel added later
// carries the behaviour by declaring the same attributes — the rule that has paid off every time
// it was applied here (v2.72, and the digits listener).
//
// The corners are laid out as a 2x2 grid that matches their positions on the box, because
// "top-left" is ambiguous in a bidi interface: the studio flips with the language, and a list of
// four labelled inputs would need the reader to work out which end of the box "left" means.
// A grid needs no words at all.
//
// Unlinking is a checkbox rather than a mode, so the single slider keeps working exactly as it
// does today and per-corner editing is something you opt into.
export function installCornerRadiusControls() {
  document.addEventListener('input', (event) => {
    const el = event.target;
    if (!el || !el.classList || !el.classList.contains('corner-radius-input')) return;

    const layer = getSelectedLayer();
    if (!layer) return;
    updateLayerCornerRadius(layer.id, el.dataset.corner, el.value);
    syncCornerRadiusControls(layer);
  });

  document.addEventListener('change', (event) => {
    const el = event.target;
    if (!el || !el.classList || !el.classList.contains('corner-radius-link')) return;

    const layer = getSelectedLayer();
    if (!layer) return;

    if (el.checked) {
      // Back to linked: the first corner's value becomes the one value for all four, so the
      // shape does not jump to something the editor never chose.
      const current = layer.cornerRadii ? layer.cornerRadii.tl : undefined;
      const uniform = current != null ? current
        : (layer.type === 'frame' ? layer.frameRadius : layer.borderRadius);
      updateLayerCornerRadius(layer.id, 'all', uniform || 0);
    } else {
      // Unlinking seeds all four from the uniform value — see update-layer-corner-radius.js.
      updateLayerCornerRadius(layer.id, 'tl',
        layer.type === 'frame' ? (layer.frameRadius || 0) : (layer.borderRadius || 0));
    }
    syncCornerRadiusControls(layer);
  });
}
