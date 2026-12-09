import { state } from './state.js';

// Sends the composed PNG plus the layer model of EVERY page to the archive, so a
// multi-page design can be reopened whole rather than losing all but the page that
// happened to be on screen when it was exported.
//
// Layers hold DOM references (el, textEl) which are circular and would make
// JSON.stringify throw, so they are dropped here. The server drops them again —
// this is a client convenience, not the safety net.
function stripLayer(layer) {
  const out = {};
  for (const [key, value] of Object.entries(layer)) {
    if (key === 'el' || key === 'textEl' || typeof value === 'function') continue;
    out[key] = value;
  }
  return out;
}

export function saveDesignToArchive(dataUrl, filename) {
  const pages = state.pages.map(page => ({
    id: page.id,
    name: page.name,
    layers: page.layers.map(stripLayer)
  }));

  return fetch('/api/design-archive/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      dataUrl,
      filename,
      pages,
      meta: {
        workspaceWidth: state.workspaceWidth,
        workspaceHeight: state.workspaceHeight,
        exportWidth: state.exportWidth,
        exportHeight: state.exportHeight,
        canvasPreset: state.canvasPreset,
        currentPageId: state.currentPageId
      }
    })
  }).then(r => r.json()).catch(err => {
    // Archiving must never break the export the editor actually asked for.
    console.warn('Could not archive this design:', err);
    return null;
  });
}
