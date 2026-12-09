// v3.10.63 — breaks text into lines of at most `maxWords` words.
//
// Shared by the editor panel (word-limit warning) and by the الإحاطة الأسبوعية
// templates (المنصب: 5 words a line, البطاقة 5: 8 words a line), so the preview,
// the export and the warning always count words the same way.
//
// Line breaks the editor typed are kept: each typed line is split on its own,
// so a typed break never joins two lines. Empty typed lines are dropped.
// Returns an array of lines (never null). maxWords < 1 leaves each line whole.
function splitTextIntoWordLines(text, maxWords) {
  const limit = Math.floor(Number(maxWords));
  const lines = [];
  String(text == null ? '' : text).split(/\r?\n/).forEach(typedLine => {
    const words = typedLine.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    if (!(limit >= 1)) { lines.push(words.join(' ')); return; }
    for (let i = 0; i < words.length; i += limit) lines.push(words.slice(i, i + limit).join(' '));
  });
  return lines;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.splitTextIntoWordLines = splitTextIntoWordLines;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = splitTextIntoWordLines;
}
