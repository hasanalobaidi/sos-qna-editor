import { state } from './state.js';

// Draws the Pages panel: one row per page, the current one highlighted.
//
// Each row reports its layer count, which is the quickest way to spot a page left
// empty by accident before exporting.
export function renderPagesPanel() {
  const list = document.getElementById('pagesList');
  if (!list) return;
  list.innerHTML = '';

  state.pages.forEach((page, index) => {
    const row = document.createElement('div');
    row.className = 'page-item' + (page.id === state.currentPageId ? ' is-active' : '');
    row.dataset.pageId = page.id;

    const label = document.createElement('span');
    label.className = 'page-item-title';
    label.textContent = `${index + 1}. ${page.name}`;

    const count = document.createElement('span');
    count.className = 'page-item-count';
    count.textContent = String(page.layers.length);

    const actions = document.createElement('span');
    actions.className = 'page-item-actions';
    // Deleting the only page is impossible, so the button is not offered at all
    // rather than shown and then refusing.
    actions.innerHTML =
      `<button type="button" class="page-btn" data-page-rename="${page.id}" title="Rename">✎</button>` +
      `<button type="button" class="page-btn" data-page-duplicate="${page.id}" title="Duplicate">⧉</button>` +
      (state.pages.length > 1
        ? `<button type="button" class="page-btn page-btn-danger" data-page-delete="${page.id}" title="Delete">🗑</button>`
        : '');

    row.appendChild(label);
    row.appendChild(count);
    row.appendChild(actions);
    list.appendChild(row);
  });
}
