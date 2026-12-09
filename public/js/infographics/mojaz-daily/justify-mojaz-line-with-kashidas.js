// Stretches a single non-final wrapped Arabic line in «موجز الأخبار» using InDesign-style
// Arabic Naskh Kashida (tatweel U+0640) so inter-word spaces stay tight and natural instead of
// pulling huge ragged whitespace gaps between words.
// Rules:
//   - Never breaks Lam-Alef ligatures (لا / لأ / لإ / لآ), even with harakat/tashkeel.
//   - Places tatweels AFTER any harakat attached to the preceding joining letter.
//   - Scores Naskh calligraphy slots per word (س/ش/ص/ض -> final ة/ى/ت -> ط/ظ or medial ا -> last join),
//     stretching one join per content word (>= 3 letters) first before touching 2-letter prepositions.
//   - Strictly caps measured width <= targetWidth (365.0px inside 366px) so a line never re-wraps.
// One function per file (Rule A1).

function justifyMojazLineWithKashidas(line, maxWidthOverride) {
  var raw = String(line === undefined || line === null ? '' : line).trim();
  if (!raw) return '';

  var words = raw.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return raw;

  var targetWidth = (typeof maxWidthOverride === 'number' && maxWidthOverride > 0) ? maxWidthOverride : 365.0;
  var dualJoining = 'بتثجحخسشصضطظعغفقكلمنهيئ';
  var rightConnecting = 'اأإآبتثجحخدذرزسشصضطظعغفقكلمنهوىيئؤة';
  var diacriticRe = /[\u064B-\u065F\u0670]/;
  var arabicLetterRe = /[\u0621-\u064A]/;

  var wordsData = [];
  for (var wIdx = 0; wIdx < words.length; wIdx++) {
    var word = words[wIdx];
    var candidates = [];
    var arabicCount = 0;
    for (var m = 0; m < word.length; m++) {
      if (arabicLetterRe.test(word[m])) arabicCount++;
    }

    for (var i = 0; i < word.length - 1; i++) {
      var ch = word[i];
      if (dualJoining.indexOf(ch) === -1) continue;

      var nextIdx = i + 1;
      while (nextIdx < word.length && diacriticRe.test(word[nextIdx])) {
        nextIdx++;
      }
      if (nextIdx >= word.length) continue;

      var nextCh = word[nextIdx];
      if (rightConnecting.indexOf(nextCh) === -1) continue;
      if (ch === 'ل' && 'اأإآ'.indexOf(nextCh) !== -1) continue;

      var hasLaterArabic = false;
      for (var tail = nextIdx + 1; tail < word.length; tail++) {
        if (arabicLetterRe.test(word[tail]) && word[tail] !== 'ـ') {
          hasLaterArabic = true;
          break;
        }
      }

      var score = 1;
      if ('سشصض'.indexOf(ch) !== -1) {
        score = 4;
      } else if (!hasLaterArabic && 'ةىت'.indexOf(nextCh) !== -1) {
        score = 3;
      } else if ('طظ'.indexOf(ch) !== -1 || 'اأآ'.indexOf(nextCh) !== -1) {
        score = 2;
      }

      candidates.push({
        insertAfter: nextIdx - 1,
        score: score,
        order: i
      });
    }

    candidates.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return b.order - a.order;
    });

    wordsData.push({
      original: word,
      arabicCount: arabicCount,
      counts: new Array(word.length).fill(0),
      primarySlot: candidates.length > 0 ? candidates[0].insertAfter : -1,
      secondarySlot: candidates.length > 1 ? candidates[1].insertAfter : -1
    });
  }

  var hasAnySlot = wordsData.some(function (wd) { return wd.primarySlot !== -1; });
  if (!hasAnySlot) return raw;

  var buildLineString = function () {
    var builtWords = [];
    for (var wi = 0; wi < wordsData.length; wi++) {
      var wd = wordsData[wi];
      var out = '';
      for (var ci = 0; ci < wd.original.length; ci++) {
        out += wd.original[ci];
        if (wd.counts[ci] > 0) {
          out += 'ـ'.repeat(wd.counts[ci]);
        }
      }
      builtWords.push(out);
    }
    return builtWords.join(' ');
  };

  var ctx = null;
  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    if (!justifyMojazLineWithKashidas._ctx) {
      var canvas = document.createElement('canvas');
      justifyMojazLineWithKashidas._ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    }
    ctx = justifyMojazLineWithKashidas._ctx;
    if (ctx) {
      ctx.font = "400 21.14px 'dinreg', din, sans-serif";
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
  }

  var measureStr = function (s) {
    if (ctx) return ctx.measureText(s).width;
    // Pure Node fallback calibrated to 21.14px DIN Next Arabic Regular (~8.9px per glyph/space, ~5.8px per tatweel)
    var baseOnly = s.replace(/[\u064B-\u065F\u0670]/g, '');
    var tatCount = (baseOnly.match(/ـ/g) || []).length;
    return (baseOnly.length - tatCount) * 8.9 + tatCount * 5.8;
  };

  if (measureStr(raw) >= targetWidth) return raw;

  var longWords = [];
  var shortWords = [];
  for (var idx = 0; idx < wordsData.length; idx++) {
    if (wordsData[idx].primarySlot === -1) continue;
    if (wordsData[idx].arabicCount >= 3) longWords.push(wordsData[idx]);
    else shortWords.push(wordsData[idx]);
  }

  var tryPass = function (list, slotProp, maxCap) {
    for (var k = 0; k < list.length; k++) {
      var wd = list[k];
      var pos = wd[slotProp];
      if (pos < 0 || wd.counts[pos] >= maxCap) continue;
      wd.counts[pos]++;
      var w = measureStr(buildLineString());
      if (w > targetWidth) {
        wd.counts[pos]--;
        return true;
      }
      if (w >= targetWidth - 0.5) {
        return true;
      }
    }
    return false;
  };

  // Pass 1 & 2: stretch content words (>= 3 Arabic letters) at their primary Naskh slot first
  if (tryPass(longWords, 'primarySlot', 1)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 2)) return buildLineString();

  // Pass 3: allow 2-letter prepositions (في / من / عن / مع / بن) 1 tatweel when needed
  if (tryPass(shortWords, 'primarySlot', 1)) return buildLineString();

  // Pass 4..6: extend content words up to 5 tatweels (and short words up to 2) for looser lines
  if (tryPass(longWords, 'primarySlot', 3)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 4)) return buildLineString();
  if (tryPass(shortWords, 'primarySlot', 2)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 5)) return buildLineString();

  // Pass 7..8: rare fallback to secondary slot on 5+ letter words if a short line still has slack
  var veryLongWords = longWords.filter(function (wd) { return wd.arabicCount >= 5 && wd.secondarySlot !== -1; });
  if (tryPass(veryLongWords, 'secondarySlot', 1)) return buildLineString();
  if (tryPass(veryLongWords, 'secondarySlot', 2)) return buildLineString();

  return buildLineString();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.justifyMojazLineWithKashidas = justifyMojazLineWithKashidas;
}
if (typeof module !== 'undefined' && module.exports) module.exports = justifyMojazLineWithKashidas;
