import { selectLayer } from './select-layer.js';
import { updateLayerTransform } from './update-layer-transform.js';

export function setupLayerDragging(layer) {
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  
  const el = layer.el;
  
  const onStart = (clientX, clientY) => {
    selectLayer(layer.id);
    if (layer.isLocked) return;
    // A text layer being edited needs its mousedown for the caret, not a drag.
    if (layer.isEditing) return;
    isDragging = true;
    startX = clientX - layer.x;
    startY = clientY - layer.y;
  };
  
  const onMove = (clientX, clientY) => {
    if (!isDragging) return;
    const newX = Math.round(clientX - startX);
    const newY = Math.round(clientY - startY);
    updateLayerTransform(layer.id, { x: newX, y: newY });
  };
  
  const onEnd = () => {
    isDragging = false;
  };
  
  el.addEventListener('mousedown', (e) => {
    onStart(e.clientX, e.clientY);
    e.preventDefault();
  });
  
  window.addEventListener('mousemove', (e) => {
    onMove(e.clientX, e.clientY);
  });
  
  window.addEventListener('mouseup', onEnd);
  
  el.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    onStart(touch.clientX, touch.clientY);
    e.preventDefault();
  }, { passive: false });
  
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    onMove(touch.clientX, touch.clientY);
  }, { passive: true });
  
  window.addEventListener('touchend', onEnd);
}
