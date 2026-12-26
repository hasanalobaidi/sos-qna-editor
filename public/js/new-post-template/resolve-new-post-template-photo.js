// v3.13.45 — the sample photo of a template made with «🆕 New Post Template» is a plain light-grey picture
// (#E6E7E8), never the UN logo of the blue UN template it is copied from (Hasan, 2026-11-04).
// Returns the grey placeholder for an «un-npt-…» template whose photo is empty or still the UN sample;
// any other template, and any photo the editor chose, comes back unchanged.
export function resolveNewPostTemplatePhoto(templateId, src) {
  const id = String(templateId || '');
  // v3.14.124 — the UN news / Amir posts follow the Doha Forum rule too (Hasan, 2026-12-07: UN templates follow the Doha
  // Forum 2026 rules): grey sample + «اضغط هنا لرفع الصورة» on an empty frame, never the UN sample photo.
  if (!/^un-npt-[a-z0-9-]+$/.test(id) && !/^un-(news-blue|ameer-post)$/.test(id)) return src;
  const value = String(src || '');
  if (!value || /\/templates\/un-(news-blue|ameer-post)\/assets\/UNimage\.png/.test(value)) {
    return '/sos-qna-editor/public/images/new-post-template-photo-placeholder.png';
  }
  return src;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveNewPostTemplatePhoto = resolveNewPostTemplatePhoto;
}
