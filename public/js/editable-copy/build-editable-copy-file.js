window.QNA = window.QNA || {};

// Assembles the whole editable copy for the current post or infographic:
//   { format, formatVersion, kind, editorVersion, savedAt, savedBy, metadata, assets }
// `assets` maps each original image link to its embedded data URL, so the copy still opens
// after the server's uploads are cleaned up, or on another QNA server.
// One function per file (QNA rule).
window.QNA.buildEditableCopyFile = async function buildEditableCopyFile(state) {
  const s = state || window.state || {};
  const isInfographic = typeof window.QNA.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(s.template)
    : String(s.template || '').startsWith('infographic-');
  const metadata = isInfographic
    ? window.QNA.buildEditableCopyInfographicMetadata(s)
    : window.QNA.buildEditableCopyPostMetadata(s);
  const urls = window.QNA.collectEditableCopyImageUrls(metadata);
  const { assets, missing } = await window.QNA.embedEditableCopyImages(urls);
  const profile = window.QNA.editorProfile || {};
  return {
    format: 'qna-editable-copy',
    formatVersion: window.QNA.getEditableCopyFormatVersion(),
    kind: isInfographic ? 'infographic' : 'post',
    editorVersion: await window.QNA.getCurrentEditorVersion(),
    savedAt: new Date().toISOString(),
    savedBy: { name: profile.name || '', email: profile.email || '' },
    metadata,
    assets,
    missingAssets: missing
  };
};
