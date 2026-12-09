import { getLayerKind } from './get-layer-kind.js';

// Shows only the property panels that apply to the selected object.
//
// Every panel declares the kinds it belongs to in data-layer-types. Before this,
// a text layer was offered Crop, Feather, Colour Filters and Stroke — controls
// that do nothing to text — while shapes and images were shown Character and
// Paragraph. Panels with no declaration are treated as applying to everything, so
// a future panel appears rather than silently vanishing.
export function applyPanelVisibilityForLayer(layer) {
  const kind = getLayerKind(layer);
  for (const panel of document.querySelectorAll('.sidebar-submenu')) {
    const declared = panel.dataset.layerTypes;
    if (!declared) continue;
    const applies = Boolean(kind) && declared.split(/\s+/).includes(kind);
    panel.style.display = applies ? 'block' : 'none';
  }
}
