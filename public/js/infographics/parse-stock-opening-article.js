// v3.10.10 — Article & news bulletin NLP parser for «افتتاحية البورصة».
// Extracts index level, points change, direction (ربح/خسر), and all 7 sector percentages.
// Supports diverse QNA journalistic phrasings, dual-sector grouping (لكل منهما),
// flat/stable sectors (0.00 %), omitted % signs in comma-delimited lists, and Unicode sanitization.
// One function per file (QNA rule).

function parseStockOpeningArticle(text) {
  if (!text || typeof text !== 'string') {
    return { ok: false, error: 'Empty text' };
  }
  // v3.11.08 — ignore the tatweel «ـ» inside words before reading (strip-arabic-tatweel.js)
  var stripTatweel = (typeof window !== 'undefined' && window.QNA && window.QNA.stripArabicTatweel) || (typeof require === 'function' ? require('./strip-arabic-tatweel.js') : null);
  if (stripTatweel) text = stripTatweel(text);

  // 1. Sanitize text: strip HTML, fix entities, corrupted chars, and normalize digits
  var raw = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\u00A0/g, ' ')
    .replace(/\uFFFD+/g, 'ا')
    .replace(/[٠-٩]/g, function(d) { return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[۰-۹]/g, function(d) { return String(d.charCodeAt(0) - 0x06f0); })
    .replace(/٫/g, '.')
    .replace(/\s+/g, ' ')
    .trim();

  var result = {
    ok: false,
    direction: 'ربح',
    change: '',
    index: '',
    arrow: 'تلقائي',
    sector0: '',
    sector1: '',
    sector2: '',
    sector3: '',
    sector4: '',
    sector5: '',
    sector6: ''
  };

  // 1. Direction (ربح / خسر)
  var dirLossRegex = /(?:تراجع|تراجعت|متراجعا|متراجعة|انخفض|انخفضت|منخفضا|منخفضة|يفقد|ليفقد|ليخسر|يخسر|خسائر|لينزل|ينزل|نزول|يهبط|هبوط)/;
  var dirGainRegex = /(?:زاد|زادت|مكاسب|ارتفع|ارتفعت|مرتفعا|مرتفعة|يضيف|ليضيف|ليصعد|صعود|ليربح|يربح|يزيد|ليزيد|يكسب|ليكسب|المنطقة\s+الخضراء)/;
  var lossMatch = raw.match(dirLossRegex);
  var gainMatch = raw.match(dirGainRegex);

  if (lossMatch && (!gainMatch || raw.indexOf(lossMatch[0]) < raw.indexOf(gainMatch[0]))) {
    result.direction = 'خسر';
  } else {
    result.direction = 'ربح';
  }

  // 2. Change points
  var chgMatch = raw.match(/(?:ليخسر|يخسر|ليفقد|يفقد|ليضيف|يضيف|ليربح|يربح|ليزيد|يزيد|ليكسب|يكسب|مكاسب\s*بـ?|متراجعا\s*بـ?|مرتفعا\s*بـ?|منخفضا\s*بـ?|تراجع[^\d]+بـ?|ارتفع[^\d]+بـ?|بـ|بمقدار|بواقع)\s+(?:(?:من|إلى)\s+)?(?:ر[^\s]{0,4}ده\s+)?(?:نحو\s+)?(?:نسبة\s+)?([0-9]+(?:\.[0-9]+)?)\s*(?:نقطة|نقاط)/);
  if (!chgMatch) {
    chgMatch = raw.match(/(?:بـ|بمقدار|بواقع)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:نقطة|نقاط)/);
  }
  if (!chgMatch) {
    var introText = raw.slice(0, 350);
    // v3.14.137 — whole numbers only: «10,478 نقطة» must not give «478», «10.478 نقطة» (dot thousands) is an index, not a change
    var allPts = Array.from(introText.matchAll(/(?:^|[^0-9.,])([0-9]+(?:\.[0-9]+)?)\s*(?:نقطة|نقاط)/g));
    for (var m of allPts) {
      var val = parseFloat(m[1]);
      if (val < 500 && !/^[0-9]{1,2}\.[0-9]{3}$/.test(m[1])) {
        chgMatch = m;
        break;
      }
    }
  }
  if (chgMatch) {
    result.change = parseFloat(chgMatch[1]).toFixed(2);
  }

  // 3. General Index level
  var idxMatch = raw.match(/(?:مستوى|إلى|عند)\s+([0-9]{1,2}[\.,]?[0-9]{3}(?:\.[0-9]+)?|[0-9]{4,5}(?:\.[0-9]+)?)\s*(?:نقطة|نقاط)?/);
  if (!idxMatch) {
    var introIdx = raw.slice(0, 350);
    // v3.14.137 — first number that can be the QSE index (≥ 5,000), never the dateline year (2026)
    var idxCandidates = Array.from(introIdx.matchAll(/\b([0-9]{1,2}[,\.]?[0-9]{3}(?:\.[0-9]+)?)\s*(?:نقطة|نقاط)?/g));
    for (var ic = 0; ic < idxCandidates.length; ic++) {
      var icText = idxCandidates[ic][1].replace(/,/g, '');
      if (/^[0-9]{1,2}\.[0-9]{3}(?:\.[0-9]+)?$/.test(icText)) icText = icText.replace('.', '');
      if (parseFloat(icText) >= 5000) { idxMatch = idxCandidates[ic]; break; }
    }
  }
  if (idxMatch) {
    var clean = idxMatch[1].replace(/,/g, '');
    // dot as thousands separator: «9.838» and (v3.14.137) «10.478» / «10.478.12»
    if (/^[0-9]{1,2}\.[0-9]{3}(?:\.[0-9]+)?$/.test(clean)) {
      clean = clean.replace('.', '');
    }
    var num = parseFloat(clean);
    result.index = num > 0
      ? num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
      : clean;
  }

  // v3.14.136 — points written with «بالمئة» by mistake (9 Dec 2026): accept only if it matches index × percent
  if (!result.change && result.index) {
    var resolveTypo = (typeof window !== 'undefined' && window.QNA && window.QNA.resolveStockOpeningChangeFromPercentTypo) || (typeof require === 'function' ? require('./resolve-stock-opening-change-from-percent-typo.js') : null);
    if (resolveTypo) result.change = resolveTypo(raw, result.direction, result.index);
    if (result.change) result.changeFromPercentTypo = result.change.replace(/\.?0+$/, '') + ' بالمئة'; // v3.14.138: shown to the editor
  }

  // 4. Sector Percentages (7 sectors)
  var sectorDefs = [
    { key: 'sector0', name: 'النقل', patterns: [/قطاع\s+النقل/, /القطاع\s+النقل/, /النقل/] },
    { key: 'sector1', name: 'الصناعة', patterns: [/القطاع\s+الصناعي/, /قطاع\s+الصناعات/, /قطاع\s+الصناعة/, /الصناعات/, /الصناعي/, /الصناعة/] },
    { key: 'sector2', name: 'العقارات', patterns: [/القطاع\s+العق[^\s]{0,3}ري/, /قطاع\s+العق[^\s]{0,3}ر/, /العق[^\s]{0,3}ارات/, /العق[^\s]{0,3}اري/, /عق[^\s]{0,3}ر/] },
    { key: 'sector3', name: 'الخدمات والسلع الاستهلاكية', patterns: [/قطاع\s+البضائع\s+والخدمات\s+الاستهلاكية/, /الخدمات\s+والسلع\s+الاستهلاكية/, /السلع\s+والخدمات\s+الاستهلاكية/, /قطاع\s+البنوك\s+والخدمات\s+الاستهلاكية/, /البضائع\s+والخدمات\s+الاستهلاكية/, /قطاع\s+الخدمات\s+والسلع\s+الاستهلاكية/, /قطاع\s+السلع\s+الاستهلاكية/, /السلع\s+الاستهلاكية/, /الخدمات\s+الاستهلاكية/, /قطاع\s+البضائع/] },
    { key: 'sector4', name: 'البنوك والخدمات المالية', patterns: [/قطاع\s+البنوك\s+والخدمات\s+المالية/, /البنوك\s+والخدمات\s+المالية/, /قطاع\s+البنوك(?!\s+والخدمات\s+الاستهلاكية)/, /البنوك(?!\s+والخدمات\s+الاستهلاكية)/] },
    { key: 'sector5', name: 'التأمين', patterns: [/قطاع\s+التأمين/, /قطاع\s+التأمينات/, /التأمين/, /التأمينات/] },
    { key: 'sector6', name: 'الاتصالات', patterns: [/قطاع\s+الاتصالات/, /الاتصالات/] }
  ];

  // Sector section bounds
  var startIdx = raw.search(/(?:أداء(?:\s+كان)?\s+(?:إيجابيا|سلبيا)|الأداء\s+(?:الإيجابي|السلبي)|(?:وأظهرت|وعزت|سجلت|أظهرت|عزت))/);
  var endIdx = raw.search(/وسجلت\s+بورصة\s+قطر\s+(?:في\s+)?الساعة|\n\n|$|وبلغت\s+قيمة|وجلت\s+بورصة/);
  var secText = (startIdx !== -1) ? raw.slice(startIdx, endIdx !== -1 ? endIdx : undefined) : raw;

  // Polarity markers
  var markers = [];
  var posRegex = /(?:الأداء\s+الإيجابي|أداء(?:\s+كان)?\s+إيجابيا|أداء\s+إيجابي|ارتفع(?:ت)?|ارتفاع|صعد(?:ت)?|صعود|مكاسب|نما|نمو)/g;
  var negRegex = /(?:الأداء\s+السلبي|أداء(?:\s+كان)?\s+سلبيا|أداء\s+سلبي|سلبيا|انخفض(?:ت)?|انخفاض|تراجع(?:ت)?|هبط(?:ت)?|هبوط|خسائر)/g;
  var flatRegex = /(?:استقر(?:ت)?(?:\s+أداء)?|ثابت(?:ا|ة)|دون\s+تغيير)/g;

  var pm;
  while ((pm = posRegex.exec(secText)) !== null) markers.push({ index: pm.index, type: 'pos' });
  while ((pm = negRegex.exec(secText)) !== null) markers.push({ index: pm.index, type: 'neg' });
  while ((pm = flatRegex.exec(secText)) !== null) markers.push({ index: pm.index, type: 'flat' });

  markers.sort(function(a, b) { return a.index - b.index; });

  function getPolarityAt(idx) {
    var current = (result.direction === 'خسر') ? 'neg' : 'pos';
    for (var i = 0; i < markers.length; i++) {
      if (markers[i].index < idx) {
        current = markers[i].type;
      } else {
        break;
      }
    }
    return current;
  }

  // Dual sector match: "وقطاعي التأمين والاتصالات بـ 0.25 في المئة لكل منهما"
  // v3.10.11: every «قطاعي … لكل منهما» group, not only the first one.
  var dualRegex = /(?:قطاعي|لقطاعي)\s+([^\d]+?)\s*(?:بـ|بنسبة)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:في\s+المئة|بالمئة|%)?\s*(?:لكل\s+منهما)/g;
  var dualValues = {};
  var dualMatch;
  while ((dualMatch = dualRegex.exec(secText)) !== null) {
    var dualSecStr = dualMatch[1];
    var val = parseFloat(dualMatch[2]).toFixed(2);
    var pol = getPolarityAt(dualMatch.index);
    var formatted = (pol === 'neg') ? (val + '- %') : (pol === 'flat' ? '0.00 %' : (val + ' %'));
    sectorDefs.forEach(function(sd) {
      if (sd.patterns.some(function(p) { return p.test(dualSecStr); })) {
        dualValues[sd.key] = formatted;
      }
    });
  }

  sectorDefs.forEach(function(sd) {
    if (dualValues[sd.key]) {
      result[sd.key] = dualValues[sd.key];
      return;
    }

    var secIdx = -1;
    var matchLen = 0;
    for (var p = 0; p < sd.patterns.length; p++) {
      var found = secText.match(sd.patterns[p]);
      if (found && found.index !== undefined) {
        secIdx = found.index;
        matchLen = found[0].length;
        break;
      }
    }

    if (secIdx === -1) {
      return;
    }

    var pol = getPolarityAt(secIdx);
    var sub = secText.slice(secIdx + matchLen, secIdx + matchLen + 80);

    // Delimit to the current sector clause
    var clauseEnd = sub.search(/،|,|في\s+حين|بينما|في\s+المقابل|وسجلت|\s+و(?:ال)?(?:قطاع|صناعي|صناعة|عقار|تأمين|اتصالات|بنوك|نقل|بضائع|خدمات)|\s+ثم\s+/);
    var sectorSub = (clauseEnd !== -1) ? sub.slice(0, clauseEnd) : sub;

    if (pol === 'flat' || /عند\s+0(?:\.0+)?(?![0-9.])|ثابت/.test(sectorSub)) {
      result[sd.key] = '0.00 %';
      return;
    }

    var numMatch = sectorSub.match(/(?:بـ|بنسبة|عند)?\s*([0-9]+(?:\.[0-9]+)?)\s*(?:في\s+المئة|بالمئة|%|،|\s|$)/);
    if (!numMatch) {
      numMatch = sub.match(/(?:بـ|بنسبة|عند)?\s*([0-9]+(?:\.[0-9]+)?)\s*(?:في\s+المئة|بالمئة|%|،|\s|$)/);
    }
    if (numMatch && parseFloat(numMatch[1]) >= 0) {
      var v = parseFloat(numMatch[1]).toFixed(2);
      if (v === '0.00') {
        result[sd.key] = '0.00 %';
      } else if (pol === 'neg') {
        result[sd.key] = v + '- %';
      } else {
        result[sd.key] = v + ' %';
      }
    } else {
      if (pol === 'flat') {
        result[sd.key] = '0.00 %';
      }
    }
  });

  // Verify completeness
  var sectorCount = 0;
  for (var i = 0; i < 7; i++) {
    if (result['sector' + i]) sectorCount++;
  }

  if (result.index || result.change || sectorCount >= 2) {
    result.ok = true;
  }

  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseStockOpeningArticle = parseStockOpeningArticle;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = parseStockOpeningArticle;
}
