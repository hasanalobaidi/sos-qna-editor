// Normalizes pasted newspaper editorial text into a single continuous paragraph (collapsing \r\n\t
// and duplicate spaces) and strips any duplicated leading prefix (e.g. pasting "قالت الصحيفة تحت عنوان..."
// when the gold prefix field already holds "قالت الصحيفة").
// One function per file (Rule A1).

function normalizeEditorialsBodyText(rawText, prefixText, keepSingleTrailingSpace) {
  if (rawText === undefined || rawText === null) return '';
  var cleaned = String(rawText)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {2,}/g, ' ');

  var trimmedPrefix = String(prefixText === undefined || prefixText === null ? '' : prefixText).trim();
  var probe = cleaned.replace(/^ +/, '');
  if (trimmedPrefix && probe.indexOf(trimmedPrefix + ' ') === 0) {
    probe = probe.slice(trimmedPrefix.length + 1).replace(/^ +/, '');
    cleaned = probe;
  }

  if (keepSingleTrailingSpace) {
    return cleaned.replace(/^ +/, '');
  }
  return cleaned.trim();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.normalizeEditorialsBodyText = normalizeEditorialsBodyText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = normalizeEditorialsBodyText;
