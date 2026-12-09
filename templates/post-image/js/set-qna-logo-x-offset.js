window.QNA = window.QNA || {};

window.QNA.setQnaLogoXOffset = function setQnaLogoXOffset(offset) {
  const val = parseFloat(offset) || 0;
  const clamped = Math.max(-50, Math.min(50, val));
  document.documentElement.style.setProperty('--qna-logo-x-offset', (-clamped) + 'px');
};
