window.QNA = window.QNA || {};

window.QNA.clampMainTextYOffset = function clampMainTextYOffset(value) {
  const raw = parseInt(value, 10);
  const safe = Number.isFinite(raw) ? raw : 0;
  return Math.max(-50, Math.min(200, safe));
};

