import { state } from './state.js';
import { addPage } from './add-page.js';
import { switchToPage } from './switch-to-page.js';
import { renderPagesPanel } from './render-pages-panel.js';
import { renderLayersList } from './render-layers-list.js';
import { createLayerFromData } from './create-layer-from-data.js';

// Rebuilds an archived design, including every page it had.
//
// Layer construction is shared with "duplicate" via createLayerFromData, so both
// go through the editor's real add* functions — a second hand-rolled builder is
// what made duplicate produce broken shapes and text.
//
// The first stored page reuses the studio's existing empty page rather than adding
// a second one, so a one-page design does not reopen with a stray blank Page 1.
export async function restoreDesignFromArchive(design) {
  if (!design || !Array.isArray(design.pages) || !design.pages[0]) return 0;

  let restored = 0;
  for (let i = 0; i < design.pages.length; i++) {
    const stored = design.pages[i];
    const page = i === 0 ? state.pages[0] : addPage(stored.name || `Page ${i + 1}`);
    if (i === 0 && stored.name) page.name = stored.name;
    switchToPage(page.id);
    // switchToPage is a no-op when already on that page, so point state at it
    // explicitly for the first one.
    state.currentPageId = page.id;
    state.layers = page.layers;

    for (const data of (stored.layers || [])) {
      if (await createLayerFromData(data)) restored++;
    }
  }

  switchToPage(state.pages[0].id);
  state.currentPageId = state.pages[0].id;
  state.layers = state.pages[0].layers;
  for (const layer of state.layers) { if (layer.el) layer.el.style.display = ''; }

  renderPagesPanel();
  renderLayersList();
  return restored;
}
