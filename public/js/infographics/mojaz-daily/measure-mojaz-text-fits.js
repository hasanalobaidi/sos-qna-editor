// Measures whether candidateText fits inside the exact InDesign reference limits for «موجز الأخبار»
// at FIXED reference font sizes (zero font-size reduction):
//   - headline: DIN Heavy 50.03px, single line, max width 720px
//   - date:     DIN Medium 31px, single line, max width 308px (between the two maroon lines)
//   - city:     DIN Bold 24px (v3.14.86, was 27.87px), single line, max inner width 350px
//   - body:     DIN Regular 21.14px, line-height 25.95px, width 366px, max 10 lines via wrapMojazBodyLines.
// One function per file (Rule A1).

function measureMojazTextFits(kind, candidateText) {
  if (typeof document === 'undefined' || !document.body) return true;
  var text = candidateText === undefined || candidateText === null ? '' : String(candidateText);
  if (text === '') return true;

  if (!document.getElementById('mojazEditorFontFaces') && document.head) {
    var st = document.createElement('style');
    st.id = 'mojazEditorFontFaces';
    st.textContent = [
      "@font-face{font-family:'dinhvy';src:url('/sos-qna-editor/fonts/DIN_NEXT__ARABIC_HEAVY.otf')}",
      "@font-face{font-family:'dinbld';src:url('/sos-qna-editor/fonts/DIN_NEXT__ARABIC_bold.ttf')}",
      "@font-face{font-family:'dinmd';src:url('/sos-qna-editor/fonts/din-next-lt-w23-medium.ttf')}",
      "@font-face{font-family:'dinreg';src:url('/sos-qna-editor/fonts/din-next-lt-w23-regular.ttf')}"
    ].join('\n');
    document.head.appendChild(st);
  }

  if (kind === 'headline' || kind === 'date' || kind === 'city') {
    if (/[\r\n]/.test(text)) return false;
    var probe = document.getElementById('mojazMeasureProbe');
    if (!probe) {
      probe = document.createElement('div');
      probe.id = 'mojazMeasureProbe';
      probe.setAttribute('aria-hidden', 'true');
      document.body.appendChild(probe);
    }
    var maxW = kind === 'headline' ? 720 : (kind === 'date' ? 308 : 350);
    var fontCss = kind === 'headline'
      ? "font-family:'dinhvy',din,sans-serif;font-weight:900;font-size:50.03px;line-height:1;"
      : (kind === 'date'
        ? "font-family:'dinmd',din,sans-serif;font-weight:500;font-size:31px;line-height:1;"
        : "font-family:'dinbld',din,sans-serif;font-weight:700;font-size:24px;line-height:1;");
    probe.style.cssText = 'position:fixed;left:-9999px;top:0;visibility:hidden;pointer-events:none;zoom:1;transform:none;padding:0;margin:0;border:0;width:auto;display:inline-block;direction:rtl;white-space:pre;' + fontCss;
    probe.textContent = text;
    return probe.getBoundingClientRect().width <= maxW + 0.5;
  }

  var wrapFn = window.QNA && window.QNA.wrapMojazBodyLines;
  if (typeof wrapFn === 'function') {
    var lines = wrapFn(text, 365.0);
    return lines.length <= 10;
  }

  var normalize = window.QNA && window.QNA.normalizeMojazBodyText;
  var normalized = typeof normalize === 'function'
    ? normalize(text, false)
    : text.replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim();
  return normalized.length <= 420;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.measureMojazTextFits = measureMojazTextFits;
}
if (typeof module !== 'undefined' && module.exports) module.exports = measureMojazTextFits;
