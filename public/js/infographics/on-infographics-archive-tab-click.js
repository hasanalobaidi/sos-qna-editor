window.QNA = window.QNA || {};

window.QNA.onInfographicsArchiveTabClick = function onInfographicsArchiveTabClick(event) {
  const tab = event.target.closest && event.target.closest('#tabActive, #tabTrash');
  const state = window.QNA.infographicsArchiveViewState;
  const active = document.getElementById('tabActive');
  const trash = document.getElementById('tabTrash');
  const banner = document.getElementById('trashNoticeBanner');
  if (!tab || !state || !active || !trash || !banner || typeof window.QNA.loadInfographicsArchiveView !== 'function') {
    console.warn('[QNA] Infographics archive tab, state, or loader missing');
    return;
  }
  const nextTab = tab.id === 'tabTrash' ? 'trash' : 'active';
  if (state.currentTab === nextTab) return;
  state.currentTab = nextTab;
  active.classList.toggle('active', nextTab === 'active');
  trash.classList.toggle('active', nextTab === 'trash');
  banner.style.display = nextTab === 'trash' ? 'flex' : 'none';
  window.QNA.loadInfographicsArchiveView(true);
};
