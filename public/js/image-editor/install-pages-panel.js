import { state } from './state.js';
import { addPage } from './add-page.js';
import { switchToPage } from './switch-to-page.js';
import { removePage } from './remove-page.js';
import { renamePage } from './rename-page.js';
import { duplicatePage } from './duplicate-page.js';
import { renderPagesPanel } from './render-pages-panel.js';
import { renderLayersList } from './render-layers-list.js';
import { selectLayer } from './select-layer.js';

// Binds the Pages panel once at start-up.
//
// The list is delegated rather than bound per row: rows are rebuilt on every
// change, so per-row listeners would accumulate on every render.
export function installPagesPanel() {
  const refresh = () => {
    renderPagesPanel();
    renderLayersList();
    // Nothing on the new page is selected, so the property panels must clear or
    // they keep showing the previous page's layer.
    selectLayer(null);
  };

  document.getElementById('btnAddPage')?.addEventListener('click', () => {
    const page = addPage();
    switchToPage(page.id);
    refresh();
  });

  document.getElementById('pagesList')?.addEventListener('click', async (e) => {
    const rename = e.target.closest('[data-page-rename]');
    const dup = e.target.closest('[data-page-duplicate]');
    const del = e.target.closest('[data-page-delete]');
    const row = e.target.closest('.page-item');

    if (rename) {
      const page = state.pages.find(p => p.id === rename.dataset.pageRename);
      const next = prompt(state.lang === 'en' ? 'Page name:' : 'اسم الصفحة:', page ? page.name : '');
      if (next !== null) { renamePage(rename.dataset.pageRename, next); renderPagesPanel(); }
      return;
    }
    if (dup) {
      await duplicatePage(dup.dataset.pageDuplicate);
      refresh();
      return;
    }
    if (del) {
      const msg = state.lang === 'en'
        ? 'Delete this page and everything on it?'
        : 'حذف هذه الصفحة وكل ما عليها؟';
      if (confirm(msg)) { removePage(del.dataset.pageDelete); refresh(); }
      return;
    }
    if (row) { switchToPage(row.dataset.pageId); refresh(); }
  });

  renderPagesPanel();
}
