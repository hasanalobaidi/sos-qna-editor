// Greedily wraps normalized Arabic body text for «موجز الأخبار» into deterministic lines
// at FIXED reference typography (DIN Regular 21.14px, inner width 365px inside a 366px text box).
// Shared by measureMojazCardHeight, measureMojazTextFits, and buildMojazJustifiedLines so the
// editor's line-count / card-height measurement and the rendered preview/export NEVER disagree.
// One function per file (Rule A1).

function wrapMojazBodyLines(text, maxWidthOverride) {
  var normalize = (typeof window !== 'undefined' && window.QNA && window.QNA.normalizeMojazBodyText)
    || (typeof require === 'function' ? require('./normalize-mojaz-body-text.js') : null);
  var cleaned = typeof normalize === 'function'
    ? normalize(text, false)
    : String(text === undefined || text === null ? '' : text).replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim();

  if (!cleaned) return [];

  var limit = (typeof maxWidthOverride === 'number' && maxWidthOverride > 0) ? maxWidthOverride : 365.0;
  var words = cleaned.split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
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

    if (!wrapMojazBodyLines._ctx) {
      var canvas = document.createElement('canvas');
      wrapMojazBodyLines._ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    }
    var ctx = wrapMojazBodyLines._ctx;
    if (ctx) {
      ctx.font = "400 21.14px 'dinreg', din, sans-serif";
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

      var lines = [];
      var curLine = '';
      for (var i = 0; i < words.length; i++) {
        var word = words[i];
        if (ctx.measureText(word).width > limit) {
          if (curLine) {
            lines.push(curLine);
            curLine = '';
          }
          var chunk = '';
          for (var c = 0; c < word.length; c++) {
            var nextChunk = chunk + word[c];
            if (chunk && ctx.measureText(nextChunk).width > limit) {
              lines.push(chunk);
              chunk = word[c];
            } else {
              chunk = nextChunk;
            }
          }
          curLine = chunk;
          continue;
        }
        var candidate = curLine ? (curLine + ' ' + word) : word;
        if (curLine && ctx.measureText(candidate).width > limit) {
          lines.push(curLine);
          curLine = word;
        } else {
          curLine = candidate;
        }
      }
      if (curLine) lines.push(curLine);
      return lines;
    }
  }

  // Pure Node / headless fallback without DOM canvas (~39 chars per line at 8.9px/char <= 365px)
  var fallbackLines = [];
  var cur = '';
  for (var w = 0; w < words.length; w++) {
    var token = words[w];
    var next = cur ? (cur + ' ' + token) : token;
    if (cur && next.length > 39) {
      fallbackLines.push(cur);
      cur = token;
    } else {
      cur = next;
    }
  }
  if (cur) fallbackLines.push(cur);
  return fallbackLines;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.wrapMojazBodyLines = wrapMojazBodyLines;
}
if (typeof module !== 'undefined' && module.exports) module.exports = wrapMojazBodyLines;
