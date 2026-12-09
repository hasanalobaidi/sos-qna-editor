window.QNA = window.QNA || {};

window.QNA.handleInfographicRestore = async function handleInfographicRestore(id, callbacks = {}) {
  const { onSuccess, onError, t = window.QNA.infographicsArchiveText } = callbacks;
  if (typeof t !== 'function' || typeof window.QNA.restoreInfographicClient !== 'function') {
    console.warn('[QNA] Infographics archive restore helper missing');
    return;
  }
  try {
    await window.QNA.restoreInfographicClient(id);
    if (typeof onSuccess === 'function') onSuccess(t('restoreSuccess'), id);
  } catch (err) {
    if (typeof onError === 'function') onError((t('restoreFailed') || '') + (err.message || ''), id);
  }
};
