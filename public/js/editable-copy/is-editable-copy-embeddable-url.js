window.QNA = window.QNA || {};

// True for images that belong to THIS post and may not exist on another server or later on
// (uploads, archive files, blob: previews). Those are embedded into the copy. Shared server
// assets (templates, logos, portraits, fonts) are left as links — every QNA server has them.
// One function per file (QNA rule).
window.QNA.isEditableCopyEmbeddableUrl = function isEditableCopyEmbeddableUrl(value) {
  if (typeof value !== 'string' || !value) return false;
  if (value.startsWith('blob:')) return true;
  if (value.startsWith('data:')) return false;
  let url;
  try { url = new URL(value, window.location.href); } catch (_) { return false; }
  if (url.origin !== window.location.origin) return false;
  return /^\/(uploads|archive|infographics-archive|design-archive-file)\//.test(url.pathname);
};
