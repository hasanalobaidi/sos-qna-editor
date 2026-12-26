// Reads the stored vertical offset, in pixels, for one infographic image field.
// Anything missing or unusable reads as 0 (no shift), so an image that has never
// been nudged sits exactly where the template puts it.
function getInfographicImageOffset(key) {
  const raw = window.infographicValues?.[key + 'OffsetY'];
  const value = Number(raw);
  if (!Number.isFinite(value)) return 0;
  return Math.min(200, Math.max(-200, Math.round(value)));
}
window.getInfographicImageOffset = getInfographicImageOffset;
window.QNA ||= {};
window.QNA.getInfographicImageOffset = getInfographicImageOffset;
