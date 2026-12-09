window.QNA = window.QNA || {};

window.QNA.installUpperSpaceExportReviewGuard = function installUpperSpaceExportReviewGuard() {
  const modal = document.getElementById('upperSpaceExportReviewModal');
  const reviewButton = document.getElementById('btnReviewAndExportUpperSpace');
  const returnButton = document.getElementById('btnReturnToEditUpperSpace');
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

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !exportButtonIds.has(button.id)) return;
    if (reviewedButton === button) {
      reviewedButton = null;
      return;
    }

    const current = window.state || {};
    const width = Number(current.imageWidth) || 0;
    const height = Number(current.imageHeight) || 0;
    const calculatedHeight = width && height ? Math.round(1080 * (height / width)) : 0;
    const rawHeight = Number(current.lowHeightRawFrameHeight) || calculatedHeight;
    const frameHeight = Number(current.photoHeight) || 0;
    const imageY = Number(current.imageY) || 0;
    const verifiedDefaultImage = current.imageFormatVerified === true
      && current.imageFormatKind === 'regular-image'
      && !current.logoMode;
    const hasReviewedUpperSpace = String(current.template || '').startsWith('new-templates-51')
      && Boolean(current.imageUrl)
      && verifiedDefaultImage
      && rawHeight > 0
      && rawHeight <= 630
      && frameHeight > 0
      && frameHeight <= rawHeight + 1
      && imageY > 0;

    if (!hasReviewedUpperSpace) return;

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
