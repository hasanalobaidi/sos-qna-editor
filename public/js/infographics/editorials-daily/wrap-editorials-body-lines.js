// Wraps normalized Arabic editorial text for «افتتاحيات الصحف» into deterministic lines at FIXED
// reference typography:
//   - Line 1 inline prefix (e.g. "قالت الصحيفة"): DIN Bold 27px (#c79c69) + space
//   - Body text: DIN Regular 22px, line-height 30px, column width 430.4px (safe wrap limit 429.0px)
// Shared by measureEditorialsBlockHeight, measureEditorialsTextFits, and buildEditorialsJustifiedLines
// so editor line counts and rendered preview/export lines are 100% identical.
// One function per file (Rule A1).

function wrapEditorialsBodyLines(prefixText, bodyText, maxWidthOverride) {
  var normalize = (typeof window !== 'undefined' && window.QNA && window.QNA.normalizeEditorialsBodyText)
    || (typeof require === 'function' ? require('./normalize-editorials-body-text.js') : null);

  var cleanPrefix = String(prefixText === undefined || prefixText === null ? '' : prefixText).trim();
  var cleanBody = typeof normalize === 'function'
    ? normalize(bodyText, cleanPrefix, false)
    : String(bodyText === undefined || bodyText === null ? '' : bodyText).replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim();

  var fullLimit = (typeof maxWidthOverride === 'number' && maxWidthOverride > 0) ? maxWidthOverride : 429.0;

  if (!cleanPrefix && !cleanBody) {
    return { prefix: '', prefixWidth: 0, firstLineLimit: fullLimit, fullLimit: fullLimit, lines: [] };
  }

  var words = cleanBody ? cleanBody.split(/\s+/).filter(Boolean) : [];

  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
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

    if (!wrapEditorialsBodyLines._ctx) {
      var canvas = document.createElement('canvas');
      wrapEditorialsBodyLines._ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    }
    var ctx = wrapEditorialsBodyLines._ctx;
    if (ctx) {
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      var prefixWidth = 0;
      if (cleanPrefix) {
        ctx.font = "700 27px 'dinbld', din, sans-serif";
        prefixWidth = ctx.measureText(cleanPrefix).width;
        ctx.font = "400 22px 'dinreg', din, sans-serif";
        if (words.length > 0) {
          prefixWidth += ctx.measureText(' ').width + 1.5;
        }
      } else {
        ctx.font = "400 22px 'dinreg', din, sans-serif";
      }

      var firstLineLimit = Math.max(80.0, fullLimit - prefixWidth);
      if (!words.length) {
        return { prefix: cleanPrefix, prefixWidth: prefixWidth, firstLineLimit: firstLineLimit, fullLimit: fullLimit, lines: [''] };
      }

      var lines = [];
      var curLine = '';
      for (var i = 0; i < words.length; i++) {
        var word = words[i];
        var activeLimit = lines.length === 0 ? firstLineLimit : fullLimit;

        if (ctx.measureText(word).width > activeLimit) {
          if (curLine) {
            lines.push(curLine);
            curLine = '';
            activeLimit = fullLimit;
          }
          if (ctx.measureText(word).width > activeLimit) {
            var chunk = '';
            for (var c = 0; c < word.length; c++) {
              var nextChunk = chunk + word[c];
              var chunkLim = lines.length === 0 ? firstLineLimit : fullLimit;
              if (chunk && ctx.measureText(nextChunk).width > chunkLim) {
                lines.push(chunk);
                chunk = word[c];
              } else {
                chunk = nextChunk;
              }
            }
            curLine = chunk;
            continue;
          }
        }

        var cand = curLine ? (curLine + ' ' + word) : word;
        if (curLine && ctx.measureText(cand).width > activeLimit) {
          lines.push(curLine);
          curLine = word;
        } else {
          curLine = cand;
        }
      }
      if (curLine || !lines.length) lines.push(curLine);

      return {
        prefix: cleanPrefix,
        prefixWidth: prefixWidth,
        firstLineLimit: firstLineLimit,
        fullLimit: fullLimit,
        lines: lines
      };
    }
  }

  // Pure Node fallback calibrated to 27px Bold prefix (~11.4px/char) + 22px Regular body (~9.2px/char <= 429px ~ 46 chars)
  var fbPrefixW = cleanPrefix ? (cleanPrefix.length * 11.4 + (words.length ? 6.0 : 0)) : 0;
  var fbFirstLim = Math.max(80.0, fullLimit - fbPrefixW);
  var fbFirstChars = Math.max(10, Math.floor(fbFirstLim / 9.8));
  var fbFullChars = Math.max(15, Math.floor(fullLimit / 9.8));

  if (!words.length) {
    return { prefix: cleanPrefix, prefixWidth: fbPrefixW, firstLineLimit: fbFirstLim, fullLimit: fullLimit, lines: [''] };
  }

  var fbLines = [];
  var cur = '';
  for (var w = 0; w < words.length; w++) {
    var tok = words[w];
    var nextStr = cur ? (cur + ' ' + tok) : tok;
    var charLim = fbLines.length === 0 ? fbFirstChars : fbFullChars;
    if (cur && nextStr.length > charLim) {
      fbLines.push(cur);
      cur = tok;
    } else {
      cur = nextStr;
    }
  }
  if (cur) fbLines.push(cur);

  return {
    prefix: cleanPrefix,
    prefixWidth: fbPrefixW,
    firstLineLimit: fbFirstLim,
    fullLimit: fullLimit,
    lines: fbLines
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.wrapEditorialsBodyLines = wrapEditorialsBodyLines;
}
if (typeof module !== 'undefined' && module.exports) module.exports = wrapEditorialsBodyLines;
