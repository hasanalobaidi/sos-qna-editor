window.QNA.setHeadlineYOffset = function setHeadlineYOffset(offset) {
  const raw = parseInt(offset, 10);
  const safe = Number.isFinite(raw) ? raw : 0;
  document.documentElement.style.setProperty('--headline-y-offset', `${safe}px`);
};
