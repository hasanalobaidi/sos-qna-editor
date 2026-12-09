// v3.11.34 — An incomplete «عام» infographic (texts not edited / pictures not set): asks with
// askInfographicTrainingOnlyExport(); «تدريب» → the export runs as 'training' WITHOUT the approval
// window (so «معتمد» and its notification can't be chosen): approval sent to the server like the approval
// gate does, then the same button is clicked again with both checks passed. «أكمل» → the missing boxes /
// pictures are outlined (showInfographicExportProblems) and nothing is exported.
async function exportInfographicForTrainingOnly(button, problems) {
  const QNA = window.QNA || {};
  const choice = await QNA.askInfographicTrainingOnlyExport(problems);
  if (choice !== 'training') {
    if (typeof QNA.showInfographicExportProblems === 'function') QNA.showInfographicExportProblems(problems);
    return false;
  }
  QNA.infographicExportApproval = 'training';
  try {
    await fetch('/api/infographics/export-approval', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approval: 'training' })
    });
  } catch (error) { /* the archive badge still says training; the server default is no notification */ }
  if (!button || !button.isConnected) return false;
  button.dataset.qnaTrainingOnly = '1';
  button.dataset.qnaApprovalPass = '1';
  button.click();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.exportInfographicForTrainingOnly = exportInfographicForTrainingOnly;
}
if (typeof module !== 'undefined' && module.exports) module.exports = exportInfographicForTrainingOnly;
