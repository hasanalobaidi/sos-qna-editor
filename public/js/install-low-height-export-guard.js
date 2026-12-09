window.QNA = window.QNA || {};

window.QNA.installLowHeightExportGuard = function installLowHeightExportGuard() {
  const modal = document.getElementById('lowHeightExportWarningModal');
  const reviewButton = document.getElementById('btnReviewAndExportLowHeight');
  const returnButton = document.getElementById('btnReturnToEditLowHeight');
  if (!modal || !reviewButton || !returnButton) return;

  const exportButtonIds = new Set([
    'btnExportMethod1',
    'btnExportMethod2',
    'btnExportMethod3',
    'btnExportMethod4',
    'btnExportMethod5',
    'btnExportMethod6',
    'btnExportMethod7',
    'btnExportMethod8',
    'btnExportLocal',
    'btnExport'
  ]);
  let pendingButton = null;
  let reviewedButton = null;

  function isSecondaryPostState(current) {
    return current.secondary === true
      || current.secondary === 'true'
      || current.secondary === '1'
      || current.logoMode === 'secondary'
      || current.template === 'post-image';
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !exportButtonIds.has(button.id)) return;
    if (reviewedButton === button) {
      reviewedButton = null;
      return;
    }

    const current = window.state || {};
    const rawHeight = Number(current.lowHeightRawFrameHeight) || 0;
    const frameHeight = Number(current.photoHeight) || 0;
    const verifiedDefaultImage = current.imageFormatVerified === true
      && current.imageFormatKind === 'regular-image'
      && !current.logoMode;
    const hasSideCrop = String(current.template || '').startsWith('new-templates-51')
      && !isSecondaryPostState(current)
      && verifiedDefaultImage
      && current.isLowHeightImage === true
      && rawHeight > 0
      && frameHeight > rawHeight + 1;
    if (!hasSideCrop) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    pendingButton = button;
    if (typeof window.applyLanguage === 'function') {
      window.applyLanguage(window.uiLang || localStorage.getItem('qnaEditorLang') || 'ar');
    }
    modal.style.display = 'flex';
  }, true);

  reviewButton.addEventListener('click', () => {
    modal.style.display = 'none';
    if (!pendingButton) return;
    reviewedButton = pendingButton;
    const button = pendingButton;
    pendingButton = null;
    button.click();
  });

  returnButton.addEventListener('click', () => {
    modal.style.display = 'none';
    pendingButton = null;
  });
};
