// Builds the wrapped and Arabic-kashida-justified lines array for a «موجز الأخبار» news card:
//   - Lines 0 .. N-2: stretched with InDesign-style Naskh Kashidas (U+0640) + micro-justified flush
//   - Line N-1 (last line): never kashida-stretched, right-aligned with natural single spaces
// Keeps kashidas purely in presentation so item.text in the editor/archive stays plain Arabic.
// One function per file (Rule A1).

function buildMojazJustifiedLines(text, maxWidthOverride) {
  var wrapFn = (typeof window !== 'undefined' && window.QNA && window.QNA.wrapMojazBodyLines)
    || (typeof require === 'function' ? require('./wrap-mojaz-body-lines.js') : null);
  var kashidaFn = (typeof window !== 'undefined' && window.QNA && window.QNA.justifyMojazLineWithKashidas)
    || (typeof require === 'function' ? require('./justify-mojaz-line-with-kashidas.js') : null);

  if (typeof wrapFn !== 'function') return [];
  var rawLines = wrapFn(text, maxWidthOverride);
  if (!rawLines || !rawLines.length) return [];

  var limit = (typeof maxWidthOverride === 'number' && maxWidthOverride > 0) ? maxWidthOverride : 365.0;
  var result = [];
  for (var i = 0; i < rawLines.length; i++) {
    var isLast = i === rawLines.length - 1;
    var lineStr = (!isLast && typeof kashidaFn === 'function')
      ? kashidaFn(rawLines[i], limit)
      : rawLines[i];
    result.push({
      text: lineStr,
      plainText: rawLines[i],
      isLast: isLast
    });
  }
  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildMojazJustifiedLines = buildMojazJustifiedLines;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildMojazJustifiedLines;
