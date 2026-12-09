// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: fetch the day's numbers (/api/infographics/weather-daily) and fill
// the boxes. v3.12.19: all fourteen from the Met Department's public forecast PDF, نشرة قنا as Doha's cross-check
// (see handle-weather-daily-request.js).
// options.clearMissing (date change): boxes the sources did not give are emptied, so yesterday's numbers never
// stay on a new day. A reply for another template / date is ignored (isCurrentAutoFillTarget).
// One function per file (Rule A1).

async function fetchWeatherDailyClient(btn, pasteBox, statusDiv, dateIso, options) {
  const Q = window.QNA || {};
  const template = (window.state && window.state.template) || '';
  const period = Q.getWeatherDailyPeriod ? Q.getWeatherDailyPeriod(template) : '';
  if (!period) return false;
  const date = dateIso || (Q.getSelectedInfographicIsoDate && Q.getSelectedInfographicIsoDate()) || '';
  const show = Q.showWeatherDailyStatus || function () {};
  if (!date) { show(statusDiv, 'error', '⚠️ اختر التاريخ أولاً.'); return false; }
  const label = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '⏳ جاري جلب درجات الحرارة…'; }
  show(statusDiv, 'busy', '⏳ جاري جلب تقرير الأرصاد الجوية ونشرة قنا لتاريخ ' + date + '…');
  try {
    const res = await fetch('/api/infographics/weather-daily?date=' + encodeURIComponent(date) + '&period=' + period);
    const data = await res.json().catch(() => null);
    if (!Q.isCurrentAutoFillTarget || !Q.isCurrentAutoFillTarget([template], date)) return false;
    if (!data || !data.values) throw new Error((data && data.error) || 'تعذر جلب درجات الحرارة حالياً.');
    if (pasteBox && data.qna && data.qna.text) pasteBox.value = data.qna.text;
    const clear = options && options.clearMissing ? (data.missing || []) : [];
    Q.applyWeatherDailyValues(data.values, clear);
    const lines = [];
    if (data.met && data.met.ok) {
      const n = Object.keys(data.values).length;
      lines.push('✓ تقرير الأرصاد الجوية ' + (period === 'evening' ? 'المسائي' : 'الصباحي') + ' الصادر ' + data.met.issued + ': ' + n + ' من 14 قيمة' + (period === 'evening' ? ' (جدول «غدا» في التقرير)' : ''));
    }
    if (data.qna) {
      const when = Q.formatQnaArticlePublication ? Q.formatQnaArticlePublication(data.qna.publishDateTime) : data.qna.publishDateTime;
      lines.push('✓ نشرة قنا: ' + (period === 'evening' ? 'صغرى' : 'عظمى') + ' الدوحة ' + data.qna.doha + (data.met && data.met.ok ? '' : ' (من نشرة قنا وحدها)') + ' — ' + when);
    }
    (data.problems || []).forEach(p => lines.push('⚠️ ' + p));
    if (data.missing && data.missing.length) lines.push('الحقول الفارغة تُكتب يدوياً.');
    show(statusDiv, (data.missing && data.missing.length) || (data.problems && data.problems.length) ? 'warn' : 'ok', lines);
    return true;
  } catch (err) {
    show(statusDiv, 'error', '⚠️ ' + (err && err.message ? err.message : String(err)));
    return false;
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = label; }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchWeatherDailyClient = fetchWeatherDailyClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchWeatherDailyClient;
