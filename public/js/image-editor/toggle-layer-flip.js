import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function toggleLayerFlip(layerId, axis) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (axis === 'x') {
    layer.flipX = !layer.flipX;
  } else if (axis === 'y') {
    layer.flipY = !layer.flipY;
  }

  updateLayerTransform(layer.id, {});

  // Update button active state
  const btnFlipX = document.getElementById('btnFlipX');
  const btnFlipY = document.getElementById('btnFlipY');
  if (btnFlipX && axis === 'x') {
    btnFlipX.classList.toggle('is-active', !!layer.flipX);
  }
  if (btnFlipY && axis === 'y') {
    btnFlipY.classList.toggle('is-active', !!layer.flipY);
  }
}
