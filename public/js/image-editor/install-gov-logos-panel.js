import { renderGovLogosPanel } from './render-gov-logos-panel.js';
import { addImageLayerFromUrl } from './add-image-layer-from-url.js';

// Binds the official logos picker once. Tabs, search and the grid are all delegated from
// their containers, because the grid is rebuilt on every category change and every
// keystroke — per-button listeners would accumulate on each render.
export function installGovLogosPanel() {
  const grid = document.getElementById('govLogosGrid');
  const tabs = document.getElementById('govLogoCategoryTabs');
  const search = document.getElementById('govLogoSearch');
  if (!grid) return;

  let activeCategory = '';

  const draw = () => renderGovLogosPanel(activeCategory, search ? search.value : '');

  tabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gov-category]');
    if (!btn) return;
    activeCategory = btn.dataset.govCategory;
    // Picking a category is an explicit "show me this", so it clears an active search
    // rather than filtering inside it and appearing to do nothing.
    if (search) search.value = '';
    draw();
  });

  search?.addEventListener('input', draw);

  grid.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-gov-logo-url]');
    if (!btn || btn.disabled) return;

    // Logo PNGs are full-resolution files, so the fetch is visible on a slow link.
    // Disabling the tile stops an impatient double-click adding the logo twice.
    btn.disabled = true;
    try {
      await addImageLayerFromUrl(btn.dataset.govLogoUrl, btn.dataset.govLogoName);
    } finally {
      btn.disabled = false;
    }
  });

  draw();
}
