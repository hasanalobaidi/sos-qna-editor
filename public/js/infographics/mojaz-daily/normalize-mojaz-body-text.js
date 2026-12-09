// Normalizes news body text for «موجز الأخبار» into a single continuous paragraph so CSS
// `text-align: justify; text-align-last: right` full-justifies every line except the final line
// (hard \n breaks from pasted sources otherwise force ragged right-alignment on every line).
// When keepSingleTrailingSpace === true (during live typing), preserves a single trailing space.
// One function per file (Rule A1).

function normalizeMojazBodyText(rawText, keepSingleTrailingSpace) {
  if (rawText === undefined || rawText === null) return '';
  var cleaned = String(rawText)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {2,}/g, ' ');
  if (keepSingleTrailingSpace) {
    return cleaned.replace(/^ +/, '');
  }
  return cleaned.trim();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.normalizeMojazBodyText = normalizeMojazBodyText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = normalizeMojazBodyText;
