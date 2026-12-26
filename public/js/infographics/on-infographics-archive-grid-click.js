window.QNA = window.QNA || {};

window.QNA.onInfographicsArchiveGridClick = function onInfographicsArchiveGridClick(event) {
  const button = event.target.closest && event.target.closest('button[data-view-id], button[data-edit-id], button[data-delete-id], button[data-restore-id], button[data-perm-delete-id]');
  if (!button || !event.currentTarget.contains(button)) return;
  const qna = window.QNA;
  const callbacks = {
    t: qna.infographicsArchiveText,
    onSuccess: qna.infographicsArchiveMutationSuccess,
    onError: qna.infographicsArchiveMutationError
  };
  if (button.dataset.viewId) qna.viewInfographicsArchiveImage(button.dataset.viewId);
  else if (button.dataset.editId) qna.editInfographicsArchiveItem(button.dataset.editId);
  else if (button.dataset.deleteId) qna.handleInfographicDelete(button.dataset.deleteId, callbacks);
  else if (button.dataset.restoreId) qna.handleInfographicRestore(button.dataset.restoreId, callbacks);
  else if (button.dataset.permDeleteId) qna.handleInfographicPermanentDelete(button.dataset.permDeleteId, callbacks);
};
