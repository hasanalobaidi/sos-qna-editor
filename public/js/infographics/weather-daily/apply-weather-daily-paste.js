// v3.12.18 — «الطقس»: the card's paste box. A pasted QNA weather bulletin gives Doha's number only (that is all
// QNA publishes): العظمى on «الطقس الصباحي», الصغرى on «الطقس المسائي». The other boxes are not touched.
// One function per file (Rule A1).

function applyWeatherDailyPaste(text, statusDiv) {
  const Q = window.QNA || {};
  const show = Q.showWeatherDailyStatus || function () {};
  const period = Q.getWeatherDailyPeriod ? Q.getWeatherDailyPeriod((window.state && window.state.template) || '') : '';
  if (!period) return false;
  if (!text || !String(text).trim()) { show(statusDiv, 'warn', '⚠️ الصق نص نشرة الأرصاد أولاً.'); return false; }
  const doha = Q.parseQnaWeatherDoha ? Q.parseQnaWeatherDoha(text) : {};
  const want = period === 'evening' ? 'low' : 'high';
  if (doha[want] === undefined) {
    show(statusDiv, 'error', '⚠️ لم أجد «' + (want === 'high' ? 'أعلى' : 'أدنى') + ' درجة حرارة متوقعة في الدوحة» في النص الملصق.');
    return false;
  }
  Q.applyWeatherDailyValues({ ['doha_' + want]: doha[want] });
  show(statusDiv, 'ok', '✓ ' + (want === 'high' ? 'عظمى' : 'صغرى') + ' الدوحة ' + doha[want] + ' من النص الملصق.');
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyWeatherDailyPaste = applyWeatherDailyPaste;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyWeatherDailyPaste;
