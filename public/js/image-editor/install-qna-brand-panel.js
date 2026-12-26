import { state } from './state.js';
import { getQnaBrandAssets } from './get-qna-brand-assets.js';
import { renderQnaBrandPanel } from './render-qna-brand-panel.js';
import { addImageLayerFromUrl } from './add-image-layer-from-url.js';

// Binds the QNA brand picker once, with the click delegated from the grid container:
// the grid is rebuilt whenever the interface language changes, so per-button listeners
// would accumulate on every redraw.
export function installQnaBrandPanel() {
  const grid = document.getElementById('qnaBrandGrid');
  if (!grid) return;

  grid.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-qna-asset]');
    if (!btn || btn.disabled) return;

    const asset = getQnaBrandAssets().find(a => a.id === btn.dataset.qnaAsset);
    if (!asset) return;

    // Fetching the bytes takes a moment on a cold connection. Without this the editor
    // looks unresponsive and an impatient double-click adds the mark twice.
    btn.disabled = true;
    try {
      // Named in whichever language the studio is showing, so the layers list reads
      // consistently with the rest of the interface.
      await addImageLayerFromUrl(asset.url, state.lang === 'en' ? asset.en : asset.ar);
    } finally {
      btn.disabled = false;
    }
  });

  renderQnaBrandPanel();
}
