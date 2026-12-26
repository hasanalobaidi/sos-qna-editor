// v3.10.42 — Date shown inside an English (-en) template: never Arabic text.
// Moved out of set-fixed-infographic-values.js (Gemini v3.10.41 added it inside the existing function).
// If an English template receives an Arabic date, it is translated exactly; if that fails, the template's
// own English auto date is shown (preview only — companion exports are checked earlier and skipped instead).
// Non-English templates: the date is returned unchanged.
// One function per file (Rule A1).

function resolveEnglishTemplateDate(templateId, date, autoDate) {
  var tpl = String(templateId || '');
  var isEn = /-en$/.test(tpl) || (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang === 'en');
  if (!isEn || !date || !/[؀-ۿ]/.test(String(date))) return date;
  var w = typeof window !== 'undefined' ? window : {};
  var translate = w.translateDailyDateToEnglish || (w.QNA && w.QNA.translateDailyDateToEnglish);
  try { translate = translate || (w.parent && w.parent.QNA && w.parent.QNA.translateDailyDateToEnglish); } catch (e) { /* cross-origin parent */ }
  var en = typeof translate === 'function' ? String(translate(date) || '') : '';
  return en && !/[؀-ۿ]/.test(en) ? en : (autoDate && !/[؀-ۿ]/.test(autoDate) ? autoDate : '');
}

if (typeof window !== 'undefined') window.resolveEnglishTemplateDate = resolveEnglishTemplateDate;
if (typeof module !== 'undefined' && module.exports) module.exports = resolveEnglishTemplateDate;
