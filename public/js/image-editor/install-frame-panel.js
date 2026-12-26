import { state } from './state.js';
import { setFrameImage } from './set-frame-image.js';
import { updateFrameProperty } from './update-frame-property.js';
import { syncFramePanelFromLayer } from './sync-frame-panel-from-layer.js';
import { renderLayersList } from './render-layers-list.js';

// Binds the Image frame panel, and the click-to-import behaviour on the frame itself.
//
// The file input is created once and reused: appending a fresh <input type="file"> per
// click leaks a node on every import, and browsers will not fire `change` twice for the
// same file unless the value is cleared, which is why it is reset before each open.
export function installFramePanel() {
  const zoom = document.getElementById('frameZoom');
  if (!zoom) return;

  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = 'image/*';
  picker.style.display = 'none';
  document.body.appendChild(picker);

  let target = null;
  const selected = () => state.layers.find(l => l.id === state.selectedLayerId) || null;
  const set = (key, value) => {
    const layer = selected();
    if (!layer) return;
    updateFrameProperty(layer.id, key, value);
    syncFramePanelFromLayer(layer);
  };

  const openPicker = (layer) => {
    if (!layer || layer.type !== 'frame' || layer.isLocked) return;
    target = layer;
    picker.value = '';
    picker.click();
  };

  picker.addEventListener('change', async () => {
    const file = picker.files && picker.files[0];
    if (file && target) {
      await setFrameImage(target, file);
      syncFramePanelFromLayer(target);
      renderLayersList();
    }
    target = null;
  });

  // Clicking an EMPTY frame imports straight away — that is the second way to add an
  // image. A frame that already has one is left alone, or dragging it would keep
  // reopening the file dialog.
  document.getElementById('canvasContainer')?.addEventListener('dblclick', (e) => {
    const el = e.target.closest && e.target.closest('.layer-frame-element');
    if (!el) return;
    const layer = state.layers.find(l => l.el === el);
    if (layer) openPicker(layer);
  });
  document.getElementById('canvasContainer')?.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('.layer-frame-element');
    if (!el) return;
    const layer = state.layers.find(l => l.el === el);
    if (layer && !layer.src) openPicker(layer);
  });

  document.getElementById('btnFrameReplace')?.addEventListener('click', () => openPicker(selected()));

  zoom.addEventListener('input', () => set('imgZoom', Number(zoom.value)));
  document.getElementById('frameOffsetX')?.addEventListener('input', (e) => set('imgOffsetX', Number(e.target.value)));
  document.getElementById('frameOffsetY')?.addEventListener('input', (e) => set('imgOffsetY', Number(e.target.value)));
  document.getElementById('frameRadius')?.addEventListener('input', (e) => set('frameRadius', Number(e.target.value)));
  document.getElementById('frameBorderWidth')?.addEventListener('input', (e) => set('borderWidth', Number(e.target.value)));
  document.getElementById('frameBorderColor')?.addEventListener('input', (e) => set('borderColor', e.target.value));
  document.getElementById('frameShadowBlur')?.addEventListener('input', (e) => set('shadowBlur', Number(e.target.value)));
  document.getElementById('frameGradStrength')?.addEventListener('input', (e) => set('gradStrength', Number(e.target.value)));
  document.getElementById('frameGradAngle')?.addEventListener('input', (e) => set('gradAngle', Number(e.target.value)));
  document.getElementById('frameGradStart')?.addEventListener('input', (e) => set('gradStart', Number(e.target.value)));
  document.getElementById('frameGradColor')?.addEventListener('input', (e) => set('gradColor', e.target.value));
  for (const btn of document.querySelectorAll('[data-fit-mode]')) {
    btn.addEventListener('click', () => set('fitMode', btn.dataset.fitMode));
  }
  for (const btn of document.querySelectorAll('[data-frame-shape]')) {
    btn.addEventListener('click', () => set('frameShape', btn.dataset.frameShape));
  }
}
