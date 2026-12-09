import { state } from './state.js';
import { getIconCategories } from './get-icon-categories.js';
import { buildIconDataUrl } from './build-icon-data-url.js';
import { searchIcons } from './search-icons.js';

// Draws the icon picker: category tabs, a search box, and the icon grid.
//
// Only ONE category is rendered at a time. Drawing all 500 icons would mean 500
// data URLs built and decoded on every render, which is slow enough to be felt on
// a language change; a category is 50.
//
// Previews are drawn light so they read on the dark sidebar — the icon placed on
// the canvas uses the chosen colour instead. The preview needs to be legible
// against the panel, not to match the artwork.
export function renderIconLibraryPanel(activeCategoryId, query) {
  const tabs = document.getElementById('iconCategoryTabs');
  const grid = document.getElementById('iconLibraryGrid');
  if (!grid) return;

  const categories = getIconCategories();
  const active = categories.find(c => c.id === activeCategoryId) || categories[0];
  const searching = Boolean(String(query || '').trim());

  if (tabs) {
    tabs.innerHTML = '';
    for (const cat of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'icon-cat-btn' + (!searching && cat.id === active.id ? ' is-active' : '');
      btn.dataset.iconCategory = cat.id;
      btn.textContent = state.lang === 'en' ? cat.en : cat.ar;
      tabs.appendChild(btn);
    }
  }

  const icons = searching ? searchIcons(query) : active.icons;
  grid.innerHTML = '';
  if (!icons.length) {
    const empty = document.createElement('div');
    empty.className = 'icon-lib-empty';
    empty.textContent = state.lang === 'en' ? 'No icons found' : 'لا توجد أيقونات مطابقة';
    grid.appendChild(empty);
    return;
  }

  for (const icon of icons) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-lib-btn';
    btn.dataset.iconId = icon.id;
    btn.title = icon.en || icon.id;
    const img = document.createElement('img');
    img.src = buildIconDataUrl(icon, '#d8d8d8', 44);
    img.alt = icon.en || icon.id;
    btn.appendChild(img);
    grid.appendChild(btn);
  }
}
