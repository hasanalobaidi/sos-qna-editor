// v3.14.96 — «تصريح / حوار» of Doha Forum 2026 never show the UN sample picture (Hasan, 2026-12-04: «remove un image
// previews from the doha forum templates حوار ، تصريح»). They run the UN statement layout (meta.behavesAs), so an
// empty photo used to fall back to the UN logo picture; they get the plain light-grey sample of «🆕 New Post
// Template» instead. Any photo the editor chose comes back unchanged; other templates are untouched.
export function resolveDohaForumStatementPhoto(meta, src) {
  // v3.14.124 — the UN «تصريح / حوار» follow the Doha Forum rule too (grey sample + «اضغط هنا لرفع الصورة»).
  const dir = String((meta && (meta.templateDir || meta.name)) || '');
  if (!/^un-(df|qnd)-/.test(dir) && !/^un-statement-(portrait|landscape)$/.test(dir)) return src; // + QND 2026 statements (2026-12-07)
  const value = String(src || '');
  if (!value || /\/templates\/un-[a-z-]+\/assets\/UNimage\.png/.test(value)) {
    return '/sos-qna-editor/public/images/new-post-template-photo-placeholder.png';
  }
  return src;
}
