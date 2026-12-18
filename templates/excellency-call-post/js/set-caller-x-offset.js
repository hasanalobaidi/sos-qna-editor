window.QNA = window.QNA || {};
window.QNA.setCallerXOffset = function(offset) {
  const val = parseFloat(offset) || 0;
  const clamped = Math.max(-30, Math.min(30, val));
  document.documentElement.style.setProperty('--caller-x-offset', (-clamped) + 'px');
};
