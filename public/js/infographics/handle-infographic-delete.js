window.QNA = window.QNA || {};

window.QNA.handleInfographicDelete = async function handleInfographicDelete(id, callbacks = {}) {
  const { onSuccess, onError, t = window.QNA.infographicsArchiveText } = callbacks;
  if (typeof t !== 'function' || !window.QNA.infographicsArchive || typeof window.QNA.infographicsArchive.remove !== 'function') {
    console.warn('[QNA] Infographics archive delete helper missing');
    return;
  }
  if (!confirm(t('confirmDelete'))) return;
  try {
    await window.QNA.infographicsArchive.remove(id);
    if (typeof onSuccess === 'function') onSuccess(t('deleteSuccess'), id);
  } catch (err) {
    if (typeof onError === 'function') onError((t('deleteFailed') || '') + (err.message || ''), id);
  }
};
