window.QNA = window.QNA || {};

// Walks the copy's metadata (nested fields included, e.g. infographicFields and
// generatedFields) and lists every image link that must be embedded in the file.
// One function per file (QNA rule).
window.QNA.collectEditableCopyImageUrls = function collectEditableCopyImageUrls(metadata) {
  const found = new Set();
  const stack = [metadata];
  while (stack.length) {
    const node = stack.pop();
    if (typeof node === 'string') {
      if (window.QNA.isEditableCopyEmbeddableUrl(node)) found.add(node);
    } else if (node && typeof node === 'object') {
      for (const value of Object.values(node)) stack.push(value);
    }
  }
  return Array.from(found);
};
