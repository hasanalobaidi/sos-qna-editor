window.QNA.applyGraySecondaryBackground = function applyGraySecondaryBackground(section, secondaryState) {
  const canvas = document.getElementById('canvas');
  const secBg = document.querySelector('.canvas-bg-sec');
  if (!secBg) return;

  if (!secBg.dataset.defaultSrc) {
    secBg.dataset.defaultSrc = secBg.getAttribute('src') || '';
  }

  const isGray = window.QNA.isGraySection
    ? window.QNA.isGraySection(section)
    : String(section || '').trim() === 'gray';
  const isSecondary = secondaryState === true
    || secondaryState === 'true'
    || secondaryState === '1'
    || secondaryState === 'secondary'
    || Boolean(canvas && canvas.classList.contains('secondary-page'));

  const nextSrc = isGray && isSecondary
    ? '/sos-qna-editor/templates/new-templates-51/assets/51_gray_secondary_bg.png?v=20260713_gray_secondary_1'
    : secBg.dataset.defaultSrc;

  if (nextSrc && secBg.getAttribute('src') !== nextSrc) {
    secBg.setAttribute('src', nextSrc);
  }
};
