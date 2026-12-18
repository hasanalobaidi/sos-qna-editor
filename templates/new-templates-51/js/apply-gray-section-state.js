window.QNA.applyGraySectionState = function applyGraySectionState(section) {
  const isGray = window.QNA.isGraySection ? window.QNA.isGraySection(section) : String(section || '').trim() === 'gray';
  const canvas = document.getElementById('canvas');
  const mainBg = document.querySelector('.canvas-bg-main');
  const photoWrap = document.getElementById('photoWrap');

  if (canvas) {
    canvas.classList.toggle('section-gray', isGray);
    // Default gray-section logo is white, but don't override an explicit رمادي choice.
    if (isGray && !canvas.classList.contains('logo-gray')) {
      canvas.classList.add('logo-white');
    }
  }

  if (window.QNA.applyGraySecondaryBackground) {
    window.QNA.applyGraySecondaryBackground(section);
  }

  if (!mainBg) return;

  if (!mainBg.dataset.defaultSrc) {
    mainBg.dataset.defaultSrc = mainBg.getAttribute('src') || '';
  }

  if (!isGray) {
    if (mainBg.dataset.defaultSrc && mainBg.getAttribute('src') !== mainBg.dataset.defaultSrc) {
      mainBg.setAttribute('src', mainBg.dataset.defaultSrc);
    }
    return;
  }

  const graySrc = '/sos-qna-editor/templates/new-templates-51/assets/51_gray_bg.png?v=20260713_colored_logo_bottom_1';
  if (mainBg.getAttribute('src') === graySrc) return;

  const probe = new Image();
  probe.onload = () => {
    mainBg.setAttribute('src', graySrc);
  };
  probe.onerror = () => {
    if (mainBg.dataset.defaultSrc) {
      mainBg.setAttribute('src', mainBg.dataset.defaultSrc);
    }
  };
  probe.src = graySrc;
};
