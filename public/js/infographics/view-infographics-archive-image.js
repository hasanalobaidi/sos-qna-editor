window.QNA = window.QNA || {};

window.QNA.viewInfographicsArchiveImage = function viewInfographicsArchiveImage(id) {
  const state = window.QNA.infographicsArchiveViewState;
  if (!state || !id || typeof window.QNA.showInfographicsArchiveImageModal !== 'function') {
    console.warn('[QNA] Infographics archive image state or viewer missing');
    return;
  }
  const files = state.currentTab === 'trash' ? state.trashFiles : state.archiveFiles;
  for (const file of files) {
    if (file.id === id && file.url) {
      window.QNA.showInfographicsArchiveImageModal(file.url, file.name);
      return;
    }
  }
  console.warn('[QNA] Infographics archive image not found:', id);
};
