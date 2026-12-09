// QND 2026 — the general news post has its own artwork for «تنسيق الشعارات» (Hasan's «شعار» design: the small QND
// logo header instead of the «أنتم ذخر الوطن» header). Returns meta.logoModeBackground when the post is in logo
// mode (not a secondary slide), otherwise null so the normal background is used. Opt-in: no other template has it.
export function resolveLogoModeBackground(meta, values) {
  if (!meta || !meta.logoModeBackground || !values) return null;
  const v = values.logoMode;
  const flag = x => x === true || x === 'true' || x === '1';
  const secondary = flag(values.secondary) || flag(values.isSecondary) || v === 'secondary';
  const logo = v === true || v === 'true' || v === '1' || v === 'logo';
  return logo && !secondary ? meta.logoModeBackground : null;
}
