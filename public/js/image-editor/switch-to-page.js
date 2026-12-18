import { state } from './state.js';
import { getCurrentPage } from './get-current-page.js';

// Makes another page the one being edited.
//
// Every layer of every page lives in the same #canvasContainer, so switching hides
// the outgoing page's elements and shows the incoming page's. They are hidden
// rather than detached: a detached element loses nothing structurally, but keeping
// them attached means drag handlers, selection and measurement all still work when
// the page comes back, with no rebuild.
//
// state.layers is then re-pointed at the new page's array — the single line that
// lets ~30 modules keep reading state.layers with no idea pages exist.
export function switchToPage(pageId) {
  const target = state.pages.find(p => p.id === pageId);
  if (!target || target.id === state.currentPageId) return null;

  const outgoing = getCurrentPage();
  if (outgoing) {
    for (const layer of outgoing.layers) {
      if (layer.el) layer.el.style.display = 'none';
    }
  }

  state.currentPageId = target.id;
  state.layers = target.layers;
  state.selectedLayerId = null;

  for (const layer of target.layers) {
    if (layer.el) layer.el.style.display = '';
  }
  return target;
}
