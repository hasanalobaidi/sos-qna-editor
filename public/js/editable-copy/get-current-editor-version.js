window.QNA = window.QNA || {};

// Reads the running editor's version (version.json via /api/version) for the editable copy.
// Cached after the first successful read; returns '' when the server cannot be reached so saving
// and opening never block on it. One function per file (QNA rule).
window.QNA.getCurrentEditorVersion = async function getCurrentEditorVersion() {
  if (window.QNA.currentEditorVersionCache) return window.QNA.currentEditorVersionCache;
  try {
    const res = await fetch(`/api/version-lite?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return '';
    const data = await res.json();
    window.QNA.currentEditorVersionCache = String((data && data.version) || '');
    return window.QNA.currentEditorVersionCache;
  } catch (_) {
    return '';
  }
};
