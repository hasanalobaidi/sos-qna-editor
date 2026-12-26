import { findIconById } from './find-icon-by-id.js';
import { getIconCategories } from './get-icon-categories.js';
import { addIconLayer } from './add-icon-layer.js';
import { renderIconLibraryPanel } from './render-icon-library-panel.js';

// Binds the icon picker once. Tabs, search and the grid are all delegated from
// their containers: the grid is rebuilt on every category change and every
// keystroke, so per-button listeners would accumulate on each render.
export function installIconLibrary() {
  const grid = document.getElementById('iconLibraryGrid');
  const tabs = document.getElementById('iconCategoryTabs');
  const search = document.getElementById('iconSearch');
  if (!grid) return;

  let activeCategory = getIconCategories()[0].id;

  const draw = () => renderIconLibraryPanel(activeCategory, search ? search.value : '');

  tabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-icon-category]');
    if (!btn) return;
    activeCategory = btn.dataset.iconCategory;
    // Picking a category is an explicit "show me this", so it clears an active
    // search rather than filtering inside it and appearing to do nothing.
    if (search) search.value = '';
    draw();
  });

  search?.addEventListener('input', draw);

  grid.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-icon-id]');
    if (!btn) return;
    const icon = findIconById(btn.dataset.iconId);
    if (!icon) return;
    const colour = document.getElementById('iconColor');
    await addIconLayer(icon, (colour && colour.value) || '#8a1538');
  });

  draw();
}
