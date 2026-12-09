// `layers` is a LIVE REFERENCE to the current page's layer array, not a copy.
//
// Roughly 30 modules already read state.layers directly. Pointing that same
// property at whichever page is active means every one of them keeps working
// unchanged and simply operates on the current page — switching pages re-points
// the reference instead of rewriting the editor.
const firstPage = { id: 'page-1', name: 'Page 1', layers: [] };

export const state = {
  pages: [firstPage],
  currentPageId: firstPage.id,
  layers: firstPage.layers,
  selectedLayerId: null,
  lang: 'ar',
  canvasPreset: '4:3',
  workspaceWidth: 800,
  workspaceHeight: 600,
  exportWidth: 1600,
  exportHeight: 1200
};
