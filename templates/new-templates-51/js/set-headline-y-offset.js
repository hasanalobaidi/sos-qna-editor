window.QNA.setHeadlineYOffset = function setHeadlineYOffset(offset) {
  const raw = parseInt(offset, 10);
  const safe = Number.isFinite(raw) ? raw : 0;
  const platformOffset = typeof window.QNA.getHeadlinePlatformOffset === 'function'
    ? window.QNA.getHeadlinePlatformOffset()
    : 0;
  document.documentElement.style.setProperty('--headline-y-offset', `${safe + platformOffset}px`);
};
