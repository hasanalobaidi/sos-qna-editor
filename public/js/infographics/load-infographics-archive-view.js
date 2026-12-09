window.QNA = window.QNA || {};

window.QNA.loadInfographicsArchiveView = async function loadInfographicsArchiveView(isBackground = false) {
  const state = window.QNA.infographicsArchiveViewState;
  const grid = document.getElementById('archiveGrid');
  if (!state || !grid || !window.QNA.infographicsArchive || typeof window.QNA.infographicsArchive.list !== 'function' || typeof window.QNA.renderInfographicsActiveGrid !== 'function' || typeof window.QNA.renderInfographicsTrashGrid !== 'function' || typeof window.QNA.infographicsArchiveEditorMetaHtml !== 'function') {
    console.warn('[QNA] Infographics archive state, grid, or rendering helper missing');
    return;
  }
  if (!isBackground && !grid.querySelector('.card')) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px">Loading...</div>';
  }
  try {
    const profileResponse = await fetch('/api/editor');
    if (profileResponse.ok) {
      const profile = await profileResponse.json();
      state.isAdminUser = Boolean(profile && (profile.role === 'admin' || profile.email === 'h.hussein@qna.org.qa') && profile.name !== 'Admin TEST');
    }
  } catch (error) {
    console.warn('[QNA] Infographics archive editor profile unavailable:', error);
  }
  try {
    state.archiveFiles = await window.QNA.infographicsArchive.list();
  } catch (error) {
    console.warn('[QNA] Active infographics archive unavailable:', error);
    state.archiveFiles = [];
  }
  try {
    if (typeof window.QNA.fetchInfographicsTrash !== 'function') throw new Error('Trash fetch helper missing');
    state.trashFiles = await window.QNA.fetchInfographicsTrash();
  } catch (error) {
    console.warn('[QNA] Deleted infographics archive unavailable:', error);
    state.trashFiles = [];
  }
  const activeBadge = document.getElementById('tabActiveBadge');
  const trashBadge = document.getElementById('tabTrashBadge');
  if (!activeBadge || !trashBadge) {
    console.warn('[QNA] Infographics archive counters missing');
    return;
  }
  activeBadge.textContent = state.archiveFiles.length;
  trashBadge.textContent = state.trashFiles.length;
  if (state.currentTab === 'active') {
    window.QNA.renderInfographicsActiveGrid(grid, state.archiveFiles, {
      uiLang: state.uiLang,
      t: window.QNA.infographicsArchiveText,
      editorMetaHtml: window.QNA.infographicsArchiveEditorMetaHtml
    });
  } else {
    window.QNA.renderInfographicsTrashGrid(grid, state.trashFiles, {
      uiLang: state.uiLang,
      isAdminUser: state.isAdminUser,
      t: window.QNA.infographicsArchiveText
    });
  }
};
