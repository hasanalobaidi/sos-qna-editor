// v3.14.152 — «أسعار المعادن في الأسبوع» English view (Hasan, 10 Dec 2026: pressing English stayed Arabic). Wraps
// QNA.switchFixedInfographicLanguage for THIS template pair only; every other template goes to the original untouched
// (the four older English twins keep their own path):
//   • English on «أسعار المعادن في الأسبوع» → the English page «Weekly Metal Prices» filled from the CURRENT Arabic values
//     (build-metals-weekly-en-fields.js — the same translation as the export; year from the picked date, else today in
//     Qatar). When something cannot be read the editor is warned and the Arabic stays on screen (Rule C6).
//   • Arabic on «Weekly Metal Prices» → back to the Arabic copy with the English view's numbers
//     (copy-metals-weekly-en-numbers-to-arabic.js); the Arabic headline / week line stay as they were.
// Returns the wrapped function. One function per file (Rule A1).

function makeMetalsWeeklyEnLanguageSwitch(original) {
  const AR = 'infographic-metals-weekly';
  const EN = 'infographic-metals-weekly-en';
  // Carbon v3.14.152 — one switch at a time: switching the interface to English calls this twice (content toggle +
  // applyLanguage) and the template loads asynchronously. Same target while loading → ignored; the other target → run
  // after the load finishes (so the values read are the ones really on screen).
  let pending = null;
  let pendingDone = null;
  return function switchWithMetalsWeeklyEn(state, targetLang) {
    const Q = window.QNA || {};
    const lang = String(targetLang || 'ar').toLowerCase();
    if (pending) {
      if ((lang === 'en') === (pending === EN)) return pendingDone;
      const args = arguments; const self = this;
      return pendingDone.then(() => switchWithMetalsWeeklyEn.apply(self, args));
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
      const picked = /^\d{4}-\d{2}-\d{2}$/.test(String(state.pickedDate || '')) ? state.pickedDate : '';
      const refIso = picked || new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10);
      const result = typeof Q.buildMetalsWeeklyEnFields === 'function' ? Q.buildMetalsWeeklyEnFields(live, refIso)
        : { ok: false, problems: ['ملفات الترجمة غير محمّلة'] };
      if (!result || !result.ok) {
        if (typeof Q.warnCompanionEnglishSkipped === 'function') Q.warnCompanionEnglishSkipped('أسعار المعادن في الأسبوع — العرض الإنجليزي', (result && result.problems) || []);
        else console.warn('[QNA] «أسعار المعادن في الأسبوع»: English view not opened');
        return undefined;
      }
      store[AR] = live;
      store[EN] = Object.assign({}, result.fields);
      return openOnce(EN);
    }
    store[EN] = live;
    const toArabic = typeof Q.copyMetalsWeeklyEnNumbersToArabic === 'function' ? Q.copyMetalsWeeklyEnNumbersToArabic : null;
    if (toArabic) store[AR] = toArabic(live, store[AR] || {});
    return openOnce(AR);

    function openOnce(id) {
      pending = id;
      pendingDone = Promise.resolve().then(() => select(id)).catch(err => console.warn('[QNA] «أسعار المعادن في الأسبوع»: could not open ' + id, err))
        .then(() => { pending = null; pendingDone = null; });
      return pendingDone;
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeMetalsWeeklyEnLanguageSwitch = makeMetalsWeeklyEnLanguageSwitch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeMetalsWeeklyEnLanguageSwitch;
