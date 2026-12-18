// v3.14.188 (from the weekly metals English view, v3.14.152) — «التداولات العقارية الأسبوعية» English view (Hasan, 15 Dec 2026: «make the english … ltr»). Wraps
// QNA.switchFixedInfographicLanguage for THIS template pair only; every other template goes to the original untouched
// (the four older English twins keep their own path):
//   • English on «التداولات العقارية الأسبوعية» → the English page «Weekly Real Estate Transactions» filled from the CURRENT Arabic values
//     (build-realestate-weekly-en-fields.js — the same translation as the export; year from the picked date, else today in
//     Qatar). When something cannot be read the editor is warned and the Arabic stays on screen (Rule C6).
//   • Arabic on «Weekly Real Estate Transactions» → back to the Arabic copy with the English view's numbers
//     (copy-realestate-weekly-en-numbers-to-arabic.js); the Arabic week line / municipalities stay as they were.
// Returns the wrapped function. One function per file (Rule A1).

function makeRealestateWeeklyEnLanguageSwitch(original) {
  const AR = 'infographic-realestate-weekly';
  const EN = 'infographic-realestate-weekly-en';
  // Carbon v3.14.152 — one switch at a time: switching the interface to English calls this twice (content toggle +
  // applyLanguage) and the template loads asynchronously. Same target while loading → ignored; the other target → run
  // after the load finishes (so the values read are the ones really on screen).
  let pending = null;
  let pendingDone = null;
  return function switchWithRealestateWeeklyEn(state, targetLang) {
    const Q = window.QNA || {};
    const lang = String(targetLang || 'ar').toLowerCase();
    if (pending) {
      if ((lang === 'en') === (pending === EN)) return pendingDone;
      const args = arguments; const self = this;
      return pendingDone.then(() => switchWithRealestateWeeklyEn.apply(self, args));
    }
    const tpl = state && state.template;
    const select = window.selectGeneralInfographic;
    if (typeof select !== 'function' || !((lang === 'en' && tpl === AR) || (lang === 'ar' && tpl === EN))) {
      return typeof original === 'function' ? original.apply(this, arguments) : undefined;
    }
    window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
    const store = window.infographicValuesByTemplate;
    const live = Object.assign({}, window.infographicValues || {});
    if (lang === 'en') {
      const result = typeof Q.buildRealestateWeeklyEnFields === 'function' ? Q.buildRealestateWeeklyEnFields(live)
        : { ok: false, problems: ['ملفات الترجمة غير محمّلة'] };
      if (!result || !result.ok) {
        if (typeof Q.warnCompanionEnglishSkipped === 'function') Q.warnCompanionEnglishSkipped('التداولات العقارية الأسبوعية — العرض الإنجليزي', (result && result.problems) || []);
        else console.warn('[QNA] «التداولات العقارية الأسبوعية»: English view not opened');
        return undefined;
      }
      store[AR] = live;
      store[EN] = Object.assign({}, result.fields);
      return openOnce(EN);
    }
    store[EN] = live;
    const toArabic = typeof Q.copyRealestateWeeklyEnNumbersToArabic === 'function' ? Q.copyRealestateWeeklyEnNumbersToArabic : null;
    if (toArabic) store[AR] = toArabic(live, store[AR] || {});
    return openOnce(AR);

    function openOnce(id) {
      pending = id;
      pendingDone = Promise.resolve().then(() => select(id)).catch(err => console.warn('[QNA] «التداولات العقارية الأسبوعية»: could not open ' + id, err))
        .then(() => { pending = null; pendingDone = null; });
      return pendingDone;
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeRealestateWeeklyEnLanguageSwitch = makeRealestateWeeklyEnLanguageSwitch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeRealestateWeeklyEnLanguageSwitch;
