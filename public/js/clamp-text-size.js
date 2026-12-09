// Clamps main text font size between 10 pt and 15 pt in 0.25 pt steps.
export function clampTextSize(value) {
  const raw = parseFloat(value);
  const safe = Number.isFinite(raw) ? raw : 13;
  const stepped = Math.round(safe * 4) / 4;
  return Math.max(10, Math.min(15, stepped));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clampTextSize = clampTextSize;
}
