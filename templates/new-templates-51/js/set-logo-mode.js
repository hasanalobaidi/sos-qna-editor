window.QNA.setLogoMode = function setLogoMode(active) {
  const isLogoMode = (active === true || active === 'true' || active === '1');
  const wrap = document.getElementById('photoWrap');
  const whiteBg = document.getElementById('whiteBackground');
  
  if (wrap) {
    wrap.classList.toggle('logo-mode', isLogoMode);
  }
  if (whiteBg) {
    const isGray = window.QNA.isGraySection ? window.QNA.isGraySection(document.body.dataset.section || '') : false;
    const canvas = document.getElementById('canvas');
    const grayActive = canvas ? canvas.classList.contains('section-gray') : isGray;
    whiteBg.style.display = (isLogoMode && !grayActive) ? 'block' : 'none';
    if (isLogoMode && !grayActive) {
      const whiteBgHeight = typeof getColored51LogoWhiteBackgroundHeight === 'function'
        ? getColored51LogoWhiteBackgroundHeight()
        : 766;
      whiteBg.style.width = '1080px';
      whiteBg.style.height = `${whiteBgHeight}px`;
      whiteBg.style.background = 'url("/sos-qna-editor/templates/new-templates-51/assets/whitebackground.png?v=20260713_restore_whitebackground_1") top left / 100% 100% no-repeat';
    }
    if (isLogoMode && grayActive && canvas) {
      canvas.classList.add('logo-white');
    }
  }
  if (window.QNA.applyGraySectionState) {
    window.QNA.applyGraySectionState(document.body.dataset.section || '');
  }
};
