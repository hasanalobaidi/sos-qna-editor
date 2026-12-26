import { fetchGovLogoCategories } from './fetch-gov-logo-categories.js';

// Draws the category tabs and the logo grid for the official logos picker.
//
// Only ONE category is rendered at a time, and a search is capped at 60 results — the
// same rule the icon library follows. Rendering all 73 logos as full-size PNG thumbnails
// on every keystroke is slow enough to be felt, and the images are photographs of marks
// rather than the few hundred bytes an SVG icon costs.
export async function renderGovLogosPanel(activeCategory, query) {
  const grid = document.getElementById('govLogosGrid');
  const tabs = document.getElementById('govLogoCategoryTabs');
  if (!grid) return;

  const categories = await fetchGovLogoCategories();
  const names = Object.keys(categories);

  if (!names.length) {
    if (tabs) tabs.innerHTML = '';
    grid.innerHTML = '<div class="icon-lib-empty" data-i18n="govLogosEmpty">لا توجد شعارات</div>';
    return;
  }

  const current = names.includes(activeCategory) ? activeCategory : names[0];

  if (tabs) {
    tabs.innerHTML = names.map(name => `
      <button type="button" class="icon-cat-btn${name === current ? ' is-active' : ''}"
              data-gov-category="${name}">${name}</button>`).join('');
  }

  const term = (query || '').trim().toLowerCase();
  // A search looks across EVERY category, because the editor knows the ministry's name
  // but rarely which folder it was filed under.
  const pool = term
    ? names.flatMap(name => categories[name])
    : categories[current];

  const matches = (term
    ? pool.filter(logo => logo.name.toLowerCase().includes(term))
    : pool
  ).slice(0, 60);

  if (!matches.length) {
    grid.innerHTML = '<div class="icon-lib-empty" data-i18n="govLogosNoMatch">لا نتائج</div>';
    return;
  }

  grid.innerHTML = matches.map(logo => `
    <button type="button" class="gov-logo-btn" data-gov-logo-url="${logo.url}"
            data-gov-logo-name="${logo.name}" title="${logo.name}">
      <img src="${logo.url}" alt="${logo.name}" loading="lazy">
      <span class="gov-logo-label">${logo.name}</span>
    </button>`).join('');
}
