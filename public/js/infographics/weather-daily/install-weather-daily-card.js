// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: the data card in the right panel (same look as the other
// الثوابت cards): one button, a note on where the numbers come from, a paste box for a QNA weather bulletin, and the
// status line. v3.12.19: the source is the Met Department's «نشرة الأحوال الجوية» PDF (all fourteen numbers).
// One function per file (Rule A1).

function installWeatherDailyCard(container) {
  if (!container) { console.warn('[QNA] «الطقس»: card container missing'); return null; }
  const period = window.QNA.getWeatherDailyPeriod((window.state && window.state.template) || '');
  const existing = container.querySelector('#qna-weather-daily-card');
  if (existing && existing.dataset.period === period) return existing;
  if (existing) existing.remove();
  const qnaPart = period === 'evening' ? 'صغرى الدوحة' : 'عظمى الدوحة';
  const report = period === 'evening' ? 'تقرير الأرصاد المسائي (يصدر نحو 4 عصراً، ويُكتب على التصميم «مساء» اليوم نفسه)' : 'تقرير الأرصاد الصباحي (يصدر نحو 5 صباحاً)';
  const card = document.createElement('div');
  card.id = 'qna-weather-daily-card';
  card.dataset.period = period;
  card.style.cssText = 'margin:0 0 16px 0;padding:14px;background:#fff;border:1.5px solid #8A1538;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.06);font-family:inherit;direction:rtl;';
  card.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
      '<span style="font-weight:bold;font-size:14px;color:#8A1538;">🌡️ تعبئة درجات الحرارة</span>' +
      '<span style="font-size:11px;background:#fae8ee;color:#8A1538;padding:2px 8px;border-radius:12px;font-weight:600;">' + (period === 'evening' ? 'المسائي' : 'الصباحي') + '</span>' +
    '</div>' +
    '<div style="font-size:11.5px;color:#555;line-height:1.5;margin-bottom:10px;">' + 'كل الأرقام من <b>«نشرة الأحوال الجوية»</b> الرسمية لإدارة الأرصاد الجوية — ' + report + '، وهي مصدر نشرة قنا وإنفوجرافيك قنا. ' + qnaPart + ' تُقارن بنشرة قنا. كل الحقول قابلة للتعديل يدوياً.</div>';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'qna-weather-daily-btn';
  btn.style.cssText = 'width:100%;padding:10px 12px;background:#8A1538;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;cursor:pointer;margin-bottom:8px;';
  btn.innerHTML = '📰 جلب من تقرير الأرصاد الجوية الرسمي';
  const paste = document.createElement('textarea');
  paste.id = 'qna-weather-daily-paste-input';
  paste.rows = 3;
  paste.dir = 'rtl';
  paste.placeholder = 'أو الصق خبر الأرصاد من نشرة قنا هنا (يعبّئ ' + qnaPart + ' فقط)…';
  paste.style.cssText = 'width:100%;padding:8px;border:1px solid #ced4da;border-radius:6px;background:#fdfdfd;font-size:12px;resize:vertical;box-sizing:border-box;font-family:inherit;';
  const status = document.createElement('div');
  status.id = 'qna-weather-daily-status-box';
  status.style.cssText = 'display:none;margin-top:10px;padding:8px 10px;border-radius:6px;font-size:11.5px;line-height:1.5;';
  btn.addEventListener('click', () => window.QNA.fetchWeatherDailyClient(btn, paste, status, null, { clearMissing: false }));
  paste.addEventListener('paste', () => setTimeout(() => window.QNA.applyWeatherDailyPaste(paste.value, status), 100));
  card.append(btn, paste, status);
  container.insertBefore(card, container.firstChild);
  return card;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWeatherDailyCard = installWeatherDailyCard;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWeatherDailyCard;
