window.QNA = window.QNA || {};

window.QNA.handleInfographicPermanentDelete = async function handleInfographicPermanentDelete(id, callbacks = {}) {
  const { onSuccess, onError, t = window.QNA.infographicsArchiveText } = callbacks;
  if (typeof t !== 'function' || typeof window.QNA.permanentDeleteInfographicClient !== 'function') {
    console.warn('[QNA] Infographics archive permanent-delete helper missing');
    return;
  }
  if (!confirm(t('confirmPermanentDelete'))) return;
  try {
    await window.QNA.permanentDeleteInfographicClient(id);
    if (typeof onSuccess === 'function') onSuccess(t('permanentDeleteSuccess'), id);
  } catch (err) {
    if (typeof onError === 'function') onError((t('deleteFailed') || '') + (err.message || ''), id);
  }
};
