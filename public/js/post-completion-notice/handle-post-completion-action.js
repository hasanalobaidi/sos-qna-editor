window.QNA = window.QNA || {};
window.QNA.handlePostCompletionAction = function handlePostCompletionAction(event) {
  const button = event.target?.closest?.('button');
  if (!button || button.disabled || !/^(?:btnExport(?:Method[1-8]|Local)?|btnCopyImage|btnSaveEditableCopy)$/.test(button.id)) return;
  const context = window.QNA.readPostCompletionContext();
  if (!context) return;
  const fields = window.QNA.getUnfinishedPostFields(context);
  const language = document.documentElement.lang === 'en' ? 'en' : 'ar';
  window.QNA.showPostCompletionNotice(fields, language);
};
