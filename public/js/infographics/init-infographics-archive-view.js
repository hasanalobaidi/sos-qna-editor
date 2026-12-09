window.QNA = window.QNA || {};

window.QNA.initInfographicsArchiveView = function initInfographicsArchiveView(strings) {
  const required = ['pageTitle', 'btnBack', 'btnRefresh', 'tabActiveText', 'tabTrashText', 'trashNoticeText', 'archiveGrid', 'tabActive', 'tabTrash'];
  for (const id of required) {
    if (!document.getElementById(id)) {
      console.warn('[QNA] Infographics archive element missing:', id);
      return;
    }
  }
  if (!strings || !strings.ar || !strings.en || typeof window.QNA.loadInfographicsArchiveView !== 'function' || typeof window.QNA.infographicsArchiveText !== 'function' || typeof window.QNA.onInfographicsArchiveGridClick !== 'function' || typeof window.QNA.onInfographicsArchiveTabClick !== 'function') {
    console.warn('[QNA] Infographics archive translations or required module missing');
    return;
  }
  const uiLang = localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
  window.QNA.infographicsArchiveViewState = {
    uiLang,
    strings,
    currentTab: 'active',
    archiveFiles: [],
    trashFiles: [],
    isAdminUser: false
  };
  document.documentElement.lang = uiLang;
  document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  const t = window.QNA.infographicsArchiveText;
  document.getElementById('pageTitle').textContent = t('title');
  document.title = t('title');
  document.getElementById('btnBack').textContent = t('back');
  document.getElementById('btnRefresh').textContent = t('refresh');
  document.getElementById('tabActiveText').textContent = t('tabActive');
  document.getElementById('tabTrashText').textContent = t('tabTrash');
  document.getElementById('trashNoticeText').textContent = t('trashNotice');
  document.getElementById('archiveGrid').addEventListener('click', window.QNA.onInfographicsArchiveGridClick);
  document.getElementById('tabActive').addEventListener('click', window.QNA.onInfographicsArchiveTabClick);
  document.getElementById('tabTrash').addEventListener('click', window.QNA.onInfographicsArchiveTabClick);
  if (typeof window.QNA.installArchiveAutoRefresh === 'function') {
    window.QNA.installArchiveAutoRefresh({
      intervalSeconds: 300,
      timerElement: '#archiveRefreshTimer',
      manualRefreshButton: '#btnRefresh',
      getLanguage: window.QNA.getInfographicsArchiveLanguage,
      onRefresh: window.QNA.loadInfographicsArchiveView
    });
  } else {
    document.getElementById('btnRefresh').addEventListener('click', window.QNA.refreshInfographicsArchiveManually);
  }
  window.QNA.loadInfographicsArchiveView(false);
};
