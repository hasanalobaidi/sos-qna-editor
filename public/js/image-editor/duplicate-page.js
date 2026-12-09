import { state } from './state.js';
import { addPage } from './add-page.js';
import { switchToPage } from './switch-to-page.js';
import { createLayerFromData } from './create-layer-from-data.js';

// Copies a page and everything on it.
//
// The copy is built by switching to the new page first and then creating each
// layer through createLayerFromData, so the layers land on the right page and are
// constructed the same way the editor builds them — the same shared path duplicate
// and archive-restore use.
export async function duplicatePage(pageId) {
  const source = state.pages.find(p => p.id === pageId);
  if (!source) return null;

  const copy = addPage(`${source.name} (Copy)`);
  const originalId = state.currentPageId;
  switchToPage(copy.id);

  for (const layer of source.layers) {
    await createLayerFromData(layer);
  }

  // Leave the editor where it was; going to the copy is the caller's call.
  if (originalId !== copy.id) switchToPage(originalId);
  return copy;
}
