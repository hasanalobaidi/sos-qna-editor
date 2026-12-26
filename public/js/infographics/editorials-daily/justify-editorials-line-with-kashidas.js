// Stretches a single non-final wrapped Arabic editorial line in «افتتاحيات الصحف» using InDesign-style
// Arabic Naskh Kashida (tatweel U+0640) at DIN Regular 22px so inter-word spaces remain tight and natural.
// Preserves Lam-Alef ligatures (لا / لأ / لإ / لآ) and harakat/tashkeel, and stretches >=3-letter content
// words before 2-letter prepositions.
// One function per file (Rule A1).

function justifyEditorialsLineWithKashidas(line, maxWidthOverride) {
  var raw = String(line === undefined || line === null ? '' : line).trim();
  if (!raw) return '';

  var words = raw.split(/\s+/).filter(Boolean);
  if (words.length < 1) return raw;

  var targetWidth = (typeof maxWidthOverride === 'number' && maxWidthOverride > 0) ? maxWidthOverride : 429.0;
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
    if (!justifyEditorialsLineWithKashidas._ctx) {
      var canvas = document.createElement('canvas');
      justifyEditorialsLineWithKashidas._ctx = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    }
    ctx = justifyEditorialsLineWithKashidas._ctx;
    if (ctx) {
      ctx.font = "400 22px 'dinreg', din, sans-serif";
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
  }

  var measureStr = function (s) {
    if (ctx) return ctx.measureText(s).width;
    var baseOnly = s.replace(/[\u064B-\u065F\u0670]/g, '');
    var tatCount = (baseOnly.match(/ـ/g) || []).length;
    return (baseOnly.length - tatCount) * 9.2 + tatCount * 6.0;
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

  if (tryPass(longWords, 'primarySlot', 1)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 2)) return buildLineString();
  if (tryPass(shortWords, 'primarySlot', 1)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 3)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 4)) return buildLineString();
  if (tryPass(shortWords, 'primarySlot', 2)) return buildLineString();
  if (tryPass(longWords, 'primarySlot', 5)) return buildLineString();

  var veryLongWords = longWords.filter(function (wd) { return wd.arabicCount >= 5 && wd.secondarySlot !== -1; });
  if (tryPass(veryLongWords, 'secondarySlot', 1)) return buildLineString();
  if (tryPass(veryLongWords, 'secondarySlot', 2)) return buildLineString();

  return buildLineString();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.justifyEditorialsLineWithKashidas = justifyEditorialsLineWithKashidas;
}
if (typeof module !== 'undefined' && module.exports) module.exports = justifyEditorialsLineWithKashidas;
