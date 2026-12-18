// v3.14.146 — upper edge of the photo frame of a UN-based post. Default = the shared value (190 New Post Template /
// 210 UN). A template whose header art is taller sets meta.photoTop (QND 2026 news + Amir: the official QND logo at its
// 150 px minimum width + clear space, QND 2026 brand guide p.10 — Hasan, 2026-12-09) and everything under it moves down.
export function resolveUnPhotoTop(meta, fallbackTop) {
  const top = Number(meta && meta.photoTop);
  return top > fallbackTop ? top : fallbackTop;
}
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveUnPhotoTop = resolveUnPhotoTop;
}
