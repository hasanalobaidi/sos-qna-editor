import { state } from './state.js';
import { applyLayerEffects } from './apply-layer-effects.js';
import { syncEffectsPanelFromLayer } from './sync-effects-panel-from-layer.js';
import { renderLayersList } from './render-layers-list.js';

// Binds the Effects panel once at start-up. The controls read the selected layer from
// state when they fire, rather than being re-bound on every selection — re-binding is
// how duplicate listeners accumulate and a single drag ends up processing an image
// several times.
export function installEffectsPanel() {
  const toggle = document.getElementById('fxRemoveWhite');
  const tolerance = document.getElementById('fxWhiteTolerance');
  const softness = document.getElementById('fxWhiteSoftness');
  if (!toggle) return;

  const selected = () => state.layers.find(l => l.id === state.selectedLayerId) || null;

  // Removing white re-reads every pixel at the image's native size, which is real work
  // on a 2429x2176 logo. A slider drag fires continuously, so the run is debounced and
  // any run already in flight is allowed to finish before another starts — otherwise a
  // drag queues dozens of full-resolution passes and the editor stalls.
  let timer = null;
  let running = false;

  const apply = () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      if (running) { apply(); return; }
      const layer = selected();
      if (!layer) return;
      running = true;
      try {
        await applyLayerEffects(layer.id);
        renderLayersList();
      } finally {
        running = false;
      }
    }, 120);
  };

  toggle.addEventListener('change', () => {
    const layer = selected();
    if (!layer) { toggle.checked = false; return; }
    layer.removeWhite = toggle.checked;
    if (layer.whiteTolerance == null) layer.whiteTolerance = 12;
    if (layer.whiteSoftness == null) layer.whiteSoftness = 8;
    syncEffectsPanelFromLayer(layer);
    apply();
  });

  tolerance?.addEventListener('input', () => {
    const layer = selected();
    if (!layer) return;
    layer.whiteTolerance = Number(tolerance.value);
    const out = document.getElementById('valFxWhiteTolerance');
    if (out) out.textContent = `${tolerance.value} %`;
    apply();
  });

  softness?.addEventListener('input', () => {
    const layer = selected();
    if (!layer) return;
    layer.whiteSoftness = Number(softness.value);
    const out = document.getElementById('valFxWhiteSoftness');
    if (out) out.textContent = `${softness.value} %`;
    apply();
  });
}
