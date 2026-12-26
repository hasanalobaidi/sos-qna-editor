// v3.09.78 — NLP/Regex parser for «ختام البورصة»: comprehensive extractor for all daily closing news articles, wire bulletins, and market tables.
// One function per file (QNA rule).

function parseStockClosingArticle(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { ok: false, message: 'النص فارغ' };
  }

  // v3.11.08 — ignore the tatweel «ـ» inside words before reading (strip-arabic-tatweel.js)
  var stripTatweel = (typeof window !== 'undefined' && window.QNA && window.QNA.stripArabicTatweel) || (typeof require === 'function' ? require('./strip-arabic-tatweel.js') : null);
  if (stripTatweel) rawText = stripTatweel(rawText);
  var text = rawText.trim();
  var result = {
    ok: true,
    index: null,
    change_points: null,
    change_percent: null,
    volume: null,
    value: null,
    trades: null,
    gainers_count: null,
    losers_count: null,
    unchanged_count: null,
    gainers: [],
    losers: []
  };

  // Helper number parser
  var parseNum = (typeof window !== 'undefined' && window.QNA && window.QNA.parseArabicStockNumber)
    ? window.QNA.parseArabicStockNumber
    : (typeof require !== 'undefined' ? require('./parse-arabic-stock-number.js') : function(s) { return s; });

  // Company matcher
  var matchComp = (typeof window !== 'undefined' && window.QNA && window.QNA.matchStockClosingCompany)
    ? window.QNA.matchStockClosingCompany
    : (typeof require !== 'undefined' ? require('./match-stock-closing-company.js') : null);

  // 1. Isolate Index Context (Sentence with مؤشر or first 250 characters without breaking decimals)
  var sentences = text.split(/(?:\.(?:\s+|$)|[\n\r]+)/);
  var indexSentence = '';
  for (var sIdx = 0; sIdx < sentences.length; sIdx++) {
    var sent = sentences[sIdx];
    if (sent.indexOf('مؤشر') !== -1 || sent.indexOf('المؤشر') !== -1) {
      indexSentence = sent;
      break;
    }
  }
  if (!indexSentence) indexSentence = text.slice(0, 250);

  // Detect direction from index sentence
  var isDown = /(?:منخفض|انخفاض|متراجع|تراجع|هبوط|هبط|خسر|خاسر|فاقد|فقد|خسائر|نزول|سلبي|أحمر)/i.test(indexSentence);
  var isUp = /(?:مرتفع|ارتفاع|ارتفع|صعود|صعد|صاعد|نمو|نما|مكاسب|كسب|كاسب|رابح|ربح|إيجابي|أخضر)/i.test(indexSentence);

  // Check specific verb preceding the points or percentage change
  var changeClauseM = text.match(/(منخفضا|مرتفعا|متراجعا|صاعدا|خاسرا|رابحا|فاقدا|كاسبا|على ارتفاع|على انخفاض|على تراجع|على صعود|بارتفاع|بانخفاض|بتراجع|بصعود)\s*(?:بواقع|بمقدار|بنسبة|قدره)?\s*[+\-]?\s*[\d,.]+/i);
  if (changeClauseM) {
    var word = changeClauseM[1];
    if (/(?:انخفاض|تراجع|هبوط|خسر|خاسر|فاقد|منخفض|متراجع)/.test(word)) {
      isDown = true;
      isUp = false;
    } else if (/(?:ارتفاع|صعود|مكاسب|كسب|رابح|نمو|مرتفع|صاعد)/.test(word)) {
      isUp = true;
      isDown = false;
    }
  }

  // Check explicit sign in text
  var explicitSignM = text.match(/(?:التغير|التغيير|بواقع|بمقدار|بنسبة|قدره)?\s*([+\-])\s*[\d,.]+\s*(?:نقطة|%|بالمئة)/);
  var sign = '+';
  if (explicitSignM) {
    sign = explicitSignM[1];
  } else if (isDown && !isUp) {
    sign = '-';
  } else if (isUp) {
    sign = '+';
  } else if (isDown) {
    sign = '-';
  }

  // 2. Index Level
  var idxPatterns = [
    /(?:مستوى|إلى|عند|ليبلغ|ليصل إلى|ليغلق عند|ليستقر عند|أغلق عند|أقفل عند|المؤشر العام[:\s]*|إغلاق المؤشر[:\s]*|مؤشر بورصة قطر[:\s]*|المؤشر[:\s]*)\s*(?:مستوى)?\s*([\d,]+\.?\d*)\s*(?:نقطة)?/,
    /([\d,]+\.?\d*)\s*نقطة/
  ];

  for (var i = 0; i < idxPatterns.length; i++) {
    var m = (indexSentence + ' ' + text).match(idxPatterns[i]);
    if (m) {
      var rawDigits = m[1].replace(/,/g, '');
      var idxFloat = parseFloat(rawDigits);
      if (!isNaN(idxFloat) && idxFloat >= 5000 && idxFloat <= 30000) {
        result.index = idxFloat.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        break;
      }
    }
  }

  // 3. Points Change (checked first inside index sentence, then full text)
  // v3.12.10: + «منخفضا / مرتفعا / متراجعا X نقطة» (QNA 22 Oct 2026). Without them the full-text pass took
  // «بقيمة 409 ملايين» from the trading-value sentence as the change (409.00 instead of 32.37).
  var ptsPatterns = [
    /(?:بواقع|خسر(?: رصيده)?|فاقدا|فاقداً|رابحا|رابحاً|منخفضا|منخفضاً|مرتفعا|مرتفعاً|متراجعا|متراجعاً|كاسبا|كاسباً|بارتفاع|بانخفاض|بتراجع|بصعود|بمقدار|بقيمة|قدره|التغير بالنقاط[:\s]*|التغير[:\s]*|التغيير[:\s]*)\s*([+\-]?\s*[\d,]+\.?\d*)\s*(?:نقطة|نقاط)?/,
    /([+\-]\s*[\d,]+\.?\d*)\s*(?:نقطة|نقاط)/
  ];

  var ptsTargets = [indexSentence, text];
  for (var tIdx = 0; tIdx < ptsTargets.length && !result.change_points; tIdx++) {
    var targetText = ptsTargets[tIdx];
    for (var p = 0; p < ptsPatterns.length; p++) {
      var pm = targetText.match(ptsPatterns[p]);
      if (pm) {
        var ptsRaw = pm[1].replace(/,/g, '').replace(/\s+/g, '');
        var ptsFloat = parseFloat(ptsRaw);
        if (!isNaN(ptsFloat) && Math.abs(ptsFloat) < 3000) {
          var ptsSign = ptsRaw.indexOf('-') !== -1 ? '-' : (ptsRaw.indexOf('+') !== -1 ? '+' : sign);
          var ptsDecs = ptsRaw.includes('.') ? ptsRaw.split('.')[1].length : 2;
          var ptsFormatted = Math.abs(ptsFloat).toFixed(ptsDecs >= 3 ? 3 : 2);
          result.change_points = ptsSign === '-' ? (ptsFormatted + '-') : ptsFormatted;
          break;
        }
      }
    }
  }

  // 4. Percentage Change (checked first inside index sentence, then full text)
  var pctPatterns = [
    /\(([+\-]?\s*[\d,]+\.?\d*)\s*%\)/,
    /(?:بنسبة|ما يعادل(?:\s*نسبة)?|أو ما نسبته|أي بنسبة|أي ما يعادل نسبة|التغير المئوي[:\s]*|التغيير المئوي[:\s]*|النسبة المئوية[:\s]*|النسبة[:\s]*)\s*([+\-]?\s*[\d,]+\.?\d*)\s*(?:في المئة|%|بالمئة|بالمائة|في المائة)?/,
    /([+\-]\s*[\d,]+\.?\d*)\s*(?:%|في المئة|بالمئة)/
  ];

  for (var pctTargetIdx = 0; pctTargetIdx < ptsTargets.length && !result.change_percent; pctTargetIdx++) {
    var pTarget = ptsTargets[pctTargetIdx];
    for (var k = 0; k < pctPatterns.length; k++) {
      var pcm = pTarget.match(pctPatterns[k]);
      if (pcm) {
        var pctRaw = pcm[1].replace(/,/g, '').replace(/\s+/g, '');
        var pctFloat = parseFloat(pctRaw);
        if (!isNaN(pctFloat) && Math.abs(pctFloat) < 50) {
          var pctSign = pctRaw.indexOf('-') !== -1 ? '-' : (pctRaw.indexOf('+') !== -1 ? '+' : sign);
          var pctDecs = pctRaw.includes('.') ? pctRaw.split('.')[1].length : 2;
          var pctFormatted = Math.abs(pctFloat).toFixed(pctDecs >= 3 ? 3 : 2);
          result.change_percent = pctSign === '-' ? ('%' + pctFormatted + '-') : ('%' + pctFormatted);
          break;
        }
      }
    }
  }

  // 5. Trading Volume (comma-tolerant)
  var volPatterns = [
    /(?:تداول|حجم التداول|كمية الأسهم|الأسهم المتداولة|أحجام التداول)\s*(?:نحو|بلغت|بلغ|وصلت|حوالي)?\s*([\d,]+|[^،\n]+?)\s*سهم/,
    /(?:حجم التداول|الأسهم المتداولة|الكمية)[:\s]*([\d,]+)/
  ];

  for (var v = 0; v < volPatterns.length; v++) {
    var vm = text.match(volPatterns[v]);
    if (vm) {
      var rawCandidate = vm[1].trim();
      if (/[\d]|مليون|ألف|آلاف/.test(rawCandidate)) {
        var parsedVol = parseNum(rawCandidate);
        if (parsedVol) {
          result.volume = parsedVol;
          break;
        }
      }
    }
  }

  // Support decimal millions volume: e.g. "196.81 مليون سهم"
  if (!result.volume) {
    var decVolM = text.match(/([\d,]+\.?\d*)\s*مليون(?:\s*سهم)?/);
    if (decVolM) {
      var dv = parseFloat(decVolM[1].replace(/,/g, ''));
      if (!isNaN(dv)) {
        result.volume = Math.round(dv * 1000000).toLocaleString('en-US');
      }
    }
  }

  // 6. Trading Value (comma-tolerant)
  var valPatterns = [
    /(?:بقيمة|قيمة التداول|السيولة|إجمالي قيمة التداول|بلغت قيمة)\s*(?:إجمالية بلغت|بلغت|نحو|حوالي)?\s*([\d,.]+|[^،\n]+?)\s*ريال/,
    /(?:قيمة التداول|السيولة|القيمة)[:\s]*([\d,.]+)/
  ];

  for (var vl = 0; vl < valPatterns.length; vl++) {
    var valM = text.match(valPatterns[vl]);
    if (valM) {
      var rawValCandidate = valM[1].trim();
      if (/[\d]|مليون|ألف|آلاف/.test(rawValCandidate)) {
        var parsedVal = parseNum(rawValCandidate);
        if (parsedVal) {
          result.value = parsedVal;
          break;
        }
      }
    }
  }

  // Support decimal millions value: e.g. "505.8 مليون ريال"
  if (!result.value) {
    var decValM = text.match(/([\d,]+\.?\d*)\s*مليون(?:\s*ريال)?/);
    if (decValM) {
      var dval = parseFloat(decValM[1].replace(/,/g, ''));
      if (!isNaN(dval)) {
        result.value = Math.round(dval * 1000000).toLocaleString('en-US');
      }
    }
  }

  // 7. Trades / Deals
  var trdPatterns = [
    /(?:تنفيذ|عبر تنفيذ|من خلال تنفيذ|عبر|عدد الصفقات[:\s]*|الصفقات[:\s]*)\s*([\d,]+)\s*صفق(?:ة|ات)?/,
    /(?:عدد الصفقات|الصفقات)[:\s]*([\d,]+)/
  ];

  for (var t = 0; t < trdPatterns.length; t++) {
    var tm = text.match(trdPatterns[t]);
    if (tm) {
      var trdRaw = tm[1].replace(/,/g, '');
      var trdInt = parseInt(trdRaw, 10);
      if (!isNaN(trdInt)) {
        result.trades = trdInt.toLocaleString('en-US');
        break;
      }
    }
  }

  // 8. Market Breadth (Advancing, Declining, Unchanged)
  var parseCount = function(raw) {
    if (!raw) return null;
    var s = String(raw).trim();
    if (s === 'شركتان' || s === 'شركتين') return '2';
    if (s === 'شركة واحدة') return '1';
    var num = s.match(/\d+/);
    return num ? num[0] : null;
  };

  var gainPatterns = [
    /(?:ارتفعت|صعدت|ارتفاع|صعود|نمو|الشركات الرابحة[:\s]*|الشركات المرتفعة[:\s]*|الرابحة[:\s]*)\s*(?:في|خلال)?\s*(?:الجلسة)?\s*(?:أسهم)?\s*(\d+|شركتان|شركتين|شركة واحدة)(?:\s*شرك)?/,
    /(?:الرابحة|المرتفعة|صعود|ارتفاع)[:\s]*(\d+)/
  ];
  for (var g = 0; g < gainPatterns.length; g++) {
    var gm = text.match(gainPatterns[g]);
    if (gm) {
      result.gainers_count = parseCount(gm[1]);
      break;
    }
  }

  var losePatterns = [
    /(?:انخفضت|تراجعت|هبطت|انخفاض|تراجع|هبوط|الشركات الخاسرة[:\s]*|الشركات المنخفضة[:\s]*|الخاسرة[:\s]*)\s*(?:في|خلال)?\s*(?:الجلسة)?\s*(?:أسهم)?\s*(\d+|شركتان|شركتين|شركة واحدة)(?:\s*شرك)?/,
    /(?:الخاسرة|المنخفضة|تراجع|هبوط)[:\s]*(\d+)/,
    /وانخفاض\s*(\d+)\s*شرك/
  ];
  for (var l = 0; l < losePatterns.length; l++) {
    var lm = text.match(losePatterns[l]);
    if (lm) {
      result.losers_count = parseCount(lm[1]);
      break;
    }
  }

  var unchPatterns = [
    /(?:حافظت|استقرت|ثبتت|استقرار|ثبات|دون تغيير[:\s]*|الشركات المستقرة[:\s]*|الشركات الثابتة[:\s]*|المستقرة[:\s]*)\s*(?:في|خلال)?\s*(?:الجلسة)?\s*(?:أسهم)?\s*(\d+|شركتان|شركتين|شركة واحدة)(?:\s*على سعر|\s*شرك)?/,
    /(?:المستقرة|الثابتة|دون تغيير)[:\s]*(\d+)/
  ];
  for (var u = 0; u < unchPatterns.length; u++) {
    var um = text.match(unchPatterns[u]);
    if (um) {
      result.unchanged_count = parseCount(um[1]);
      break;
    }
  }

  // 9. Scan for Gainers and Losers Companies with Percentages
  var lines = text.split('\n');
  var sectionMode = null; // 'gainers' | 'losers' | null
  var detectedGainers = [];
  var detectedLosers = [];

  var addCompany = function(name, pctVal, isGainer) {
    if (!name || isNaN(pctVal)) return;
    var targetList = isGainer ? detectedGainers : detectedLosers;
    var exists = detectedGainers.some(function(d) { return d.name === name; }) ||
                 detectedLosers.some(function(d) { return d.name === name; });
    if (!exists) {
      var absPct = Math.abs(pctVal);
      var pctStrVal = String(pctVal);
      var decs = pctStrVal.includes('.') ? pctStrVal.split('.')[1].length : 2;
      targetList.push({
        name: name,
        pct: isGainer ? absPct : -absPct,
        pctStr: (isGainer ? '+' : '-') + absPct.toFixed(decs >= 3 ? 3 : 2)
      });
    }
  };

  lines.forEach(function(line) {
    var l = line.trim();
    if (!l) return;

    var isDataRow = /[\d.]+\s*(?:%|في المئة|بالمئة)/.test(l);
    var hasComp = matchComp ? matchComp(l) : null;

    // Detect Section Headers
    if (!isDataRow && !hasComp) {
      if (/(?:الأكثر|قائمة|الشركات|الأسهم)?\s*(?:ارتفاع|ربح|صعود|الرابحة|المرتفعة)/i.test(l) &&
          !/(?:انخفاض|تراجع|خسارة|هبوط)/i.test(l) && l.length < 60) {
        sectionMode = 'gainers';
        return;
      }
      if (/(?:الأكثر|قائمة|الشركات|الأسهم)?\s*(?:انخفاض|تراجع|خسارة|هبوط|الخاسرة|المنخفضة)/i.test(l) &&
          !/(?:ارتفاع|صعود|مكاسب)/i.test(l) && l.length < 60) {
        sectionMode = 'losers';
        return;
      }
    }

    // Skip general index sentence to avoid false positives (e.g. matching "قطر" from "مؤشر بورصة قطر")
    if ((l.indexOf('مؤشر') !== -1 && l.indexOf('بورصة') !== -1) || l.indexOf('تعاملات') !== -1) {
      if (!isDataRow) return;
    }

    // Split line into clauses if multiple companies mentioned
    var clauses = l.split(/[،,\n]|\s+(?:تلتها|تلاه|ثم|بينما|في المقابل)\s+/);
    if (clauses.length === 1) clauses = [l];

    clauses.forEach(function(clause) {
      var c = clause.trim();
      if (!c) return;

      // Update mode if clause has specific list title
      if (/(?:الارتفاعات|الأكثر ارتفاع|قائمة الارتفاع|الأكثر ربح|الرابحة|المرتفعة)/i.test(c)) {
        sectionMode = 'gainers';
      } else if (/(?:التراجعات|الانخفاضات|الأكثر انخفاض|قائمة التراجع|الأكثر خسر|الخاسرة|المنخفضة)/i.test(c)) {
        sectionMode = 'losers';
      }

      if (matchComp) {
        var compName = matchComp(c);
        if (compName) {
          var pctM = c.match(/([+\-]?\s*\d+(?:\.\d+)?)\s*(?:%|في المئة|بالمئة)/);
          if (pctM) {
            var pVal = parseFloat(pctM[1].replace(/\s+/g, ''));
            if (!isNaN(pVal)) {
              if (sectionMode === 'gainers') {
                addCompany(compName, pVal, true);
              } else if (sectionMode === 'losers') {
                addCompany(compName, pVal, false);
              } else {
                var clauseIsLose = /(?:انخفاض|تراجع|خسارة|هبوط|خاسر|متراجع|-)/i.test(c) || pVal < 0;
                var clauseIsGain = /(?:ارتفاع|صعود|نمو|مكاسب|رابح|مرتفع|\+)/i.test(c) || pVal > 0;
                if (clauseIsLose && !clauseIsGain) {
                  addCompany(compName, pVal, false);
                } else {
                  addCompany(compName, pVal, true);
                }
              }
            }
          }
        }
      }
    });
  });

  // Sort and slice top 5
  detectedGainers.sort(function(a, b) { return b.pct - a.pct; });
  detectedLosers.sort(function(a, b) { return a.pct - b.pct; }); // most negative first

  result.gainers = detectedGainers.slice(0, 5).map(function(g) { return { name: g.name, pct: g.pctStr }; });
  result.losers = detectedLosers.slice(0, 5).map(function(l) { return { name: l.name, pct: l.pctStr }; });

  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseStockClosingArticle = parseStockClosingArticle;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = parseStockClosingArticle;
}
