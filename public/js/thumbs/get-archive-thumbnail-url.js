window.QNA = window.QNA || {};

// v3.13.41 — The small-preview URL of an archive image for grids and lists (Hasan, 3 Nov 2026: archives and the Admin
// activity list showed 0.5–2 MB PNGs as thumbnails). /thumb makes a small JPEG once and keeps it; on any problem it
// redirects to the original, so a picture never goes missing. `version` (e.g. the file's mtime) lets the browser keep
// the preview for good. Anything that is not an archive image comes back unchanged. Links (👁️, download, open) keep
// the FULL image. window.QNA.thumbnailsOff = true switches previews off. One function per file (QNA rule).
window.QNA.getArchiveThumbnailUrl = function getArchiveThumbnailUrl(url, width, version) {
  const source = String(url || '');
  if (window.QNA.thumbnailsOff) return source;
  // v3.14.33 — Amir X «النسخة الشفافة للفيديو» has white text/frame/footer over alpha transparency; /thumb flattens
  // PNGs to white-backed JPEG where white ink vanishes, and the transparent PNG itself is already small (~83–120 KB).
  if (/\/amir_x_video_transparent_[^/?#]+\.png(?:$|[?#])/i.test(source)) return source;
  if (!/^\/(archive|website-archive|infographics-archive|design-archive-file|uploads)\/[^?#]+\.(png|jpe?g|webp)$/i.test(source)) return source;
  const v = version === undefined || version === null || version === '' ? '' : `&v=${encodeURIComponent(String(version))}`;
  return `/thumb?src=${encodeURIComponent(source)}&w=${Number(width) || 360}${v}`;
};
