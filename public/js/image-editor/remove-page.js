import { state } from './state.js';

// Deletes a page and everything on it.
//
// The last page can never be removed — a studio with no page has nowhere to draw,
// and every caller would need to handle that. Removing the CURRENT page moves to a
// neighbour, so the editor is never left pointing at a page that no longer exists.
export function removePage(pageId) {
  if (state.pages.length <= 1) return null;
  const index = state.pages.findIndex(p => p.id === pageId);
  if (index === -1) return null;

  const [removed] = state.pages.splice(index, 1);
  for (const layer of removed.layers) {
    if (layer.el && layer.el.parentNode) layer.el.parentNode.removeChild(layer.el);
  }

  if (state.currentPageId === removed.id) {
    const next = state.pages[Math.min(index, state.pages.length - 1)];
    state.currentPageId = next.id;
    state.layers = next.layers;
    state.selectedLayerId = null;
    for (const layer of next.layers) {
      if (layer.el) layer.el.style.display = '';
    }
  }
  return removed;
}
