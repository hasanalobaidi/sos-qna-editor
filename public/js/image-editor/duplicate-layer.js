import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { createLayerFromData } from './create-layer-from-data.js';

// Duplicates any layer — image, shape or text.
//
// This used to hand-build an <img> element and copy a fixed list of image
// properties, so duplicating a shape or a text box produced an empty, typeless
// image layer. Going through createLayerFromData means a duplicate is created the
// same way the original was, and every layer type is copied faithfully.
export async function duplicateLayer(layerId) {
  const source = state.layers.find(l => l.id === layerId);
  if (!source) return null;

  const copy = await createLayerFromData(source, {
    name: `${source.name} (Copy)`,
    // Offset so the duplicate is visibly on top of, not hidden behind, the original.
    x: Math.min((state.workspaceWidth || 800) - 40, (source.x || 0) + 20),
    y: Math.min((state.workspaceHeight || 600) - 40, (source.y || 0) + 20),
    zIndex: state.layers.length + 1
  });
  if (!copy) return null;

  copy.el.style.left = `${copy.x}px`;
  copy.el.style.top = `${copy.y}px`;

  selectLayer(copy.id);
  renderLayersList();
  return copy;
}
