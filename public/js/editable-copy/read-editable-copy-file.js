window.QNA = window.QNA || {};

// Reads a chosen file and returns the parsed editable copy, or throws a readable error.
// Also accepts a bare archive metadata JSON (no wrapper): it is returned as formatVersion 0
// so upgrade-editable-copy.js lifts it like any older copy.
// One function per file (QNA rule).
window.QNA.readEditableCopyFile = async function readEditableCopyFile(file) {
  const L = window.QNA.getEditableCopyLabels();
  if (!file) throw new Error(L.notACopy);
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch (_) {
    throw new Error(L.notACopy);
  }
  if (!data || typeof data !== 'object') throw new Error(L.notACopy);
  if (data.format === 'qna-editable-copy' && data.metadata && typeof data.metadata === 'object') {
    return data;
  }
  if (typeof data.template === 'string' && data.template) {
    return { format: 'qna-editable-copy', formatVersion: 0, metadata: data, assets: {} };
  }
  throw new Error(L.notACopy);
};
