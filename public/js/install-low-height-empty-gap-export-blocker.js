window.QNA = window.QNA || {};

window.QNA.installLowHeightEmptyGapExportBlocker = function installLowHeightEmptyGapExportBlocker() {
  const modal = document.getElementById('lowHeightEmptyGapExportBlockModal');
  const closeButton = document.getElementById('btnCloseLowHeightEmptyGapExportBlock');
  if (!modal || !closeButton) return;

  const outputButtonIds = new Set([
    'btnExportMethod1',
    'btnExportMethod2',
    'btnExportMethod3',
    'btnExportMethod4',
    'btnExportMethod5',
    'btnExportMethod6',
    'btnExportMethod7',
    'btnExportMethod8',
    'btnExportLocal',
    'btnExport',
    'btnCopyImage'
  ]);

  function isSecondaryPostState(current) {
    return current.secondary === true
      || current.secondary === 'true'
      || current.secondary === '1'
      || current.logoMode === 'secondary'
      || current.template === 'post-image';
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !outputButtonIds.has(button.id)) return;

    const current = window.state || {};
    const imageWidth = Number(current.imageWidth) || 0;
    const imageHeight = Number(current.imageHeight) || 0;
    const calculatedHeight = imageWidth && imageHeight
      ? Math.round(1080 * (imageHeight / imageWidth))
      : 0;
    const rawHeight = Number(current.lowHeightRawFrameHeight) || calculatedHeight;
    const frameHeight = Number(current.photoHeight) || 0;
    const imageY = Number(current.imageY) || 0;
    const usesApprovedUpperFeather = rawHeight > 0
      && rawHeight <= 630
      && Math.abs(frameHeight - rawHeight) <= 1
      && imageY > 0;
    const verifiedDefaultImage = current.imageFormatVerified === true
      && current.imageFormatKind === 'regular-image'
      && !current.logoMode;
    const hasBlockedEmptyGap = String(current.template || '').startsWith('new-templates-51')
      && !isSecondaryPostState(current)
      && Boolean(current.imageUrl)
      && verifiedDefaultImage
      && rawHeight > 0
      && rawHeight <= 630
      && frameHeight > 0
      && frameHeight <= rawHeight + 1
      && !usesApprovedUpperFeather;

    if (!hasBlockedEmptyGap) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (typeof window.applyLanguage === 'function') {
      window.applyLanguage(window.uiLang || localStorage.getItem('qnaEditorLang') || 'ar');
    }
    modal.style.display = 'flex';
  }, true);

  closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
  });
};
