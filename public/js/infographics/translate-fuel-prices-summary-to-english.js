// Translates Arabic fuel prices summary statements into official QatarEnergy English phrasing.
// One function per file (QNA rule).

function translateFuelPricesSummaryToEnglish(text) {
  if (!text || typeof text !== 'string') return '';
  var raw = text.trim();

  // If already predominantly English, keep as-is
  var latinChars = (raw.match(/[a-zA-Z]/g) || []).length;
  var arabicChars = (raw.match(/[\u0600-\u06FF]/g) || []).length;
  if (latinChars > 10 && latinChars > arabicChars) return raw;

  var clauses = raw
    .replace(/[،,;\n\r]+/g, ' | ')
    .replace(/(?:^|\s)(و?(?:ارتفاع[اًا]?|انخفاض[اًا]?|استقرار[اًا]?|ثبات|بينما|في حين|فيما)(?:\s|$))/g, ' | $1')
    .split('|')
    .map(function(s) { return s.trim(); })
    .filter(Boolean);

  // v3.10.24 — 0 = not mentioned. Was 1 (stable), so a fuel the sentence never mentioned was
  // announced as "stable" — e.g. «ارتفاع أسعار الديزل» came out as "Diesel prices remained stable."
  var states = { diesel: 0, g95: 0, g91: 0 };

  // A clause with no verb of its own continues the previous one's list: in
  // «استقرارا للديزل والجازولين 95 والجازولين ممتاز» the three fuels all share «استقرارا».
  var lastState = 0;
  clauses.forEach(function(clause) {
    var c = clause;
    var isStable = /استقرار|ثبات|مستويات/.test(c);
    var isInc = /ارتفاع|ارتفع|زيادة/.test(c);
    var isDec = /انخفاض|انخفض|تراجع/.test(c);

    var targetState = isDec ? 3 : (isInc ? 2 : (isStable ? 1 : 0));
    if (targetState === 0) targetState = lastState;
    if (targetState === 0) return;
    lastState = targetState;

    if (/ديزل/.test(c)) states.diesel = targetState; // v3.10.24: «للديزل» has no «الديزل» in it
    if (/95|سوبر/.test(c)) states.g95 = targetState;
    if (/91|ممتاز/.test(c)) states.g91 = targetState;
  });

  // 1: stable, 2: increase, 3: decrease
  if (states.diesel === 1 && states.g91 === 2 && states.g95 === 2) {
    return 'Diesel prices remained stable and Premium Gasoline 91 and Super Gasoline 95 increased.';
  }
  if (states.diesel === 1 && states.g91 === 3 && states.g95 === 3) {
    return 'Diesel prices remained stable and Premium Gasoline 91 and Super Gasoline 95 decreased.';
  }
  if (states.diesel === 1 && states.g95 === 1 && states.g91 === 3) {
    return 'Prices witnessed stability for diesel and gasoline 95 (Super), and a decrease in gasoline 91 (Premium)';
  }
  if (states.diesel === 1 && states.g95 === 1 && states.g91 === 2) {
    return 'Prices witnessed stability for diesel and gasoline 95 (Super), and an increase in gasoline 91 (Premium)';
  }
  if (states.diesel === 1 && states.g91 === 1 && states.g95 === 2) {
    return 'Prices witnessed stability for diesel and gasoline 91 (Premium), and an increase in gasoline 95 (Super)';
  }
  if (states.diesel === 1 && states.g91 === 1 && states.g95 === 3) {
    return 'Prices witnessed stability for diesel and gasoline 91 (Premium), and a decrease in gasoline 95 (Super)';
  }
  if (states.diesel === 1 && states.g91 === 1 && states.g95 === 1) {
    return 'Prices remained stable for diesel, Super Gasoline 95, and Premium Gasoline 91.';
  }

  // v3.10.24 — no matching official pattern (or a fuel not mentioned): return '' so the English copy is
  // skipped with a warning and the editor types the sentence, instead of publishing a guess.
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateFuelPricesSummaryToEnglish = translateFuelPricesSummaryToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateFuelPricesSummaryToEnglish;
}
