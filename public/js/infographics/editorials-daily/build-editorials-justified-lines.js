// Builds the wrapped and Arabic-kashida-justified lines array for an «افتتاحيات الصحف» editorial block:
//   - Line 0: inline 27px Bold gold prefix (never stretched) + Naskh-kashida-justified 22px Regular body
//   - Lines 1 .. N-2: Naskh-kashida-justified 22px Regular body across 429px
//   - Line N-1 (final line): plain Arabic without injected kashidas (centered or right-aligned per setting)
// One function per file (Rule A1).

function buildEditorialsJustifiedLines(prefixText, bodyText, maxWidthOverride) {
  var wrapFn = (typeof window !== 'undefined' && window.QNA && window.QNA.wrapEditorialsBodyLines)
    || (typeof require === 'function' ? require('./wrap-editorials-body-lines.js') : null);
  var kashidaFn = (typeof window !== 'undefined' && window.QNA && window.QNA.justifyEditorialsLineWithKashidas)
    || (typeof require === 'function' ? require('./justify-editorials-line-with-kashidas.js') : null);

  if (typeof wrapFn !== 'function') return [];
  var wrapped = wrapFn(prefixText, bodyText, maxWidthOverride);
  if (!wrapped || !wrapped.lines || !wrapped.lines.length) return [];

  var rawLines = wrapped.lines;
  var out = [];
  for (var i = 0; i < rawLines.length; i++) {
    var isFirst = i === 0;
    var isLast = i === rawLines.length - 1;
    var lineLim = isFirst ? wrapped.firstLineLimit : wrapped.fullLimit;
    var bodyStr = (!isLast && rawLines[i] && typeof kashidaFn === 'function')
      ? kashidaFn(rawLines[i], lineLim)
      : rawLines[i];
    out.push({
      prefix: isFirst ? wrapped.prefix : '',
      text: bodyStr,
      plainText: rawLines[i],
      isLast: isLast
    });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildEditorialsJustifiedLines = buildEditorialsJustifiedLines;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildEditorialsJustifiedLines;
