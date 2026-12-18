// Measures whether candidateText fits inside the FIXED reference typography limits for «افتتاحيات الصحف»
// (zero font-size reduction):
//   - headline: DIN Bold 45px, single line, max width 780px
//   - date:     DIN Regular 30px, single line, max width 560px
//   - prefix:   DIN Bold 27px, single line, max width 230px
//   - body:     DIN Regular 22px, line-height 30px, width 430.4px, max 10 lines via wrapEditorialsBodyLines.
// One function per file (Rule A1).

function measureEditorialsTextFits(kind, candidateText, prefixText) {
  if (typeof document === 'undefined' || !document.body) return true;
  var text = candidateText === undefined || candidateText === null ? '' : String(candidateText);
  if (text === '') return true;

  if (!document.getElementById('editorialsFontFaces') && document.head) {
    var st = document.createElement('style');
    st.id = 'editorialsFontFaces';
    st.textContent = [
      "@font-face{font-family:'dinhvy';src:url('/sos-qna-editor/fonts/DIN_NEXT__ARABIC_HEAVY.otf')}",
      "@font-face{font-family:'dinbld';src:url('/sos-qna-editor/fonts/DIN_NEXT__ARABIC_bold.ttf')}",
      "@font-face{font-family:'dinmd';src:url('/sos-qna-editor/fonts/din-next-lt-w23-medium.ttf')}",
      "@font-face{font-family:'dinreg';src:url('/sos-qna-editor/fonts/din-next-lt-w23-regular.ttf')}"
    ].join('\n');
    document.head.appendChild(st);
  }

  if (kind === 'headline' || kind === 'date' || kind === 'prefix') {
    if (/[\r\n]/.test(text)) return false;
    var probe = document.getElementById('editorialsMeasureProbe');
    if (!probe) {
      probe = document.createElement('div');
      probe.id = 'editorialsMeasureProbe';
      probe.setAttribute('aria-hidden', 'true');
      document.body.appendChild(probe);
    }
    var maxW = kind === 'headline' ? 780 : (kind === 'date' ? 560 : 230);
    var fontCss = kind === 'headline'
      ? "font-family:'dinbld',din,sans-serif;font-weight:700;font-size:45px;line-height:1;"
      : (kind === 'date'
        ? "font-family:'dinreg',din,sans-serif;font-weight:400;font-size:30px;line-height:1;"
        : "font-family:'dinbld',din,sans-serif;font-weight:700;font-size:27px;line-height:1;");
    probe.style.cssText = 'position:fixed;left:-9999px;top:0;visibility:hidden;pointer-events:none;zoom:1;transform:none;padding:0;margin:0;border:0;width:auto;display:inline-block;direction:rtl;white-space:pre;' + fontCss;
    probe.textContent = text;
    return probe.getBoundingClientRect().width <= maxW + 0.5;
  }

  var wrapFn = window.QNA && window.QNA.wrapEditorialsBodyLines;
  if (typeof wrapFn === 'function') {
    var wrapped = wrapFn(prefixText || '', text, 429.0);
    return wrapped.lines.length <= 10;
  }

  return text.length <= 460;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measureEditorialsTextFits = measureEditorialsTextFits;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measureEditorialsTextFits;
