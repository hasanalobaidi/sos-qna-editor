import { state } from './state.js';
import { getSelectedLayers } from './get-selected-layers.js';
import { getLayersBounds } from './get-layers-bounds.js';
import { alignLayers, distributeLayers } from './align-layers.js';
import { applyLayerPositions } from './apply-layer-positions.js';
import { renderLayersList } from './render-layers-list.js';

// Binds the alignment and distribution buttons.
//
// One selected layer aligns against the CANVAS; two or more align against their own
// bounding box — the behaviour every design tool has, and the one that makes
// "align these to each other" possible without a separate mode switch.
export function installAlignTools() {
  const canvasFrame = () => ({
    left: 0, top: 0,
    right: state.workspaceWidth || 800,
    bottom: state.workspaceHeight || 600,
    width: state.workspaceWidth || 800,
    height: state.workspaceHeight || 600
  });

  for (const btn of document.querySelectorAll('[data-align]')) {
    btn.addEventListener('click', () => {
      const layers = getSelectedLayers();
      if (!layers.length) return;
      const frame = layers.length > 1 ? getLayersBounds(layers) : canvasFrame();
      applyLayerPositions(alignLayers(layers, btn.dataset.align, frame));
      renderLayersList();
    });
  }

  for (const btn of document.querySelectorAll('[data-distribute]')) {
    btn.addEventListener('click', () => {
      const layers = getSelectedLayers();
      // Distribution needs three: with two there is no gap between to even out.
      if (layers.length < 3) return;
      applyLayerPositions(distributeLayers(layers, btn.dataset.distribute));
      renderLayersList();
    });
  }
}
