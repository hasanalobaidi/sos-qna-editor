// Reads the stored scale percentage for one infographic image field.
// Anything missing or unusable reads as 100 (original size), so a template that
// has never been scaled behaves exactly as it did before the control existed.
function getInfographicImageScale(key) {
  const raw = window.infographicValues?.[key + 'Scale'];
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) return 100;
  return Math.min(250, Math.max(50, Math.round(value)));
}
window.getInfographicImageScale = getInfographicImageScale;
window.QNA ||= {};
window.QNA.getInfographicImageScale = getInfographicImageScale;
