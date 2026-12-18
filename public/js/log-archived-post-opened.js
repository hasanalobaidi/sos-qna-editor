// Records that this editing session began from an ARCHIVED post rather than a new
// one, so the admin Telegram log can tell the two apart.
//
// Called from inside loadArchivedPostIntoEditor rather than from its callers:
// there are three separate entry points (the archive list button, the ?edit=
// parameter, and the device-archive path) and logging at each would drift.
//
// The languages come from the archived metadata, not from the editor's current
// state, because the point is to report the interface the post was ORIGINALLY
// edited in — which is exactly what reopening it restores.
function logArchivedPostOpened(metadata) {
  if (!metadata) return null;
  const log = window.QNA && window.QNA.logActivity;
  if (typeof log !== 'function') return null;
  const payload = {
    template: metadata.template || '',
    headline: metadata.headline || '',
    archivedFilename: metadata.filename || metadata.savedUrl || '',
    postUiLang: metadata.uiLang || '',
    postContentLang: metadata.contentLang || ''
  };
  log('archived_post_opened', payload);
  return payload;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logArchivedPostOpened = logArchivedPostOpened;
}
