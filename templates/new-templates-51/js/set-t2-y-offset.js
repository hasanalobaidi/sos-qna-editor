window.QNA.setT2YOffset = function setT2YOffset(offset) {
  const sliderOffset = parseInt(offset, 10) || 0;
  const platformOffset = window.QNA.getT2PlatformOffset();
  document.documentElement.style.setProperty('--t2-y-offset', `${sliderOffset + platformOffset}px`);
};
