import { state } from './state.js';
import { updateLineProperty } from './update-line-property.js';
import { syncLinePanelFromLayer } from './sync-line-panel-from-layer.js';

// Binds the Line panel once at start-up. Controls read the selected layer from state when
// they fire, rather than being re-bound per selection.
export function installLinePanel() {
  const colour = document.getElementById('lineColor');
  const colourHex = document.getElementById('lineColorHex');
  const thickness = document.getElementById('lineThickness');
  const dash = document.getElementById('lineDash');
  const gap = document.getElementById('lineGap');
  if (!thickness) return;

  const selected = () => state.layers.find(l => l.id === state.selectedLayerId) || null;
  const set = (key, value) => {
    const layer = selected();
    if (!layer) return;
    updateLineProperty(layer.id, key, value);
    syncLinePanelFromLayer(layer);
  };

  // Picker and hex field stay in step in both directions, as the shape controls do.
  colour?.addEventListener('input', () => set('lineColor', colour.value));
  colourHex?.addEventListener('change', () => {
    const v = String(colourHex.value || '').trim();
    // Ignore anything that is not a full hex colour rather than storing it and rendering
    // a transparent line the user cannot see or explain.
    if (/^#[0-9a-fA-F]{6}$/.test(v)) set('lineColor', v);
    else syncLinePanelFromLayer(selected());
  });

  thickness.addEventListener('input', () => set('lineThickness', Number(thickness.value)));
  dash?.addEventListener('input', () => set('lineDash', Number(dash.value)));
  gap?.addEventListener('input', () => set('lineGap', Number(gap.value)));

  for (const btn of document.querySelectorAll('[data-line-cap]')) {
    btn.addEventListener('click', () => set('lineCap', btn.dataset.lineCap));
  }
}
