'use strict';

// v3.14.108 — the row of count boxes under one archive day banner: a total box first («إجمالي المنشورات» / «إجمالي
// الإنفوجرافيك»), then one box per user (name + number), laid out in an auto-fill grid so the boxes use the row's width.
// v3.14.109: user box = day number (caption «اليوم») + name with «إجمالي التصدير: 128» (whole archive list) under it.
function createArchiveDayStatsRow(doc, dayKey, stats, options) {
  const opts = options && typeof options === 'object' ? options : {};
  const isEn = opts.uiLang === 'en';
  const row = doc.createElement('div');
  row.className = 'qna-archive-day-stats';
  row.dataset.dayKey = dayKey;
  row.setAttribute('dir', isEn ? 'ltr' : 'rtl');
  row.setAttribute('aria-label', (isEn ? 'Exports on ' : 'منشورات يوم ') + dayKey);

  const box = (className, label, count, title, subLines) => {
    const el = doc.createElement('div');
    el.className = `qna-archive-day-stats__box ${className}`;
    if (title) el.title = title;
    const num = doc.createElement('span');
    num.className = 'qna-archive-day-stats__count';
    num.textContent = String(count);
    if (subLines && subLines.dayCaption) {
      // v3.14.109 (Hasan): the box number is the day's exports — a small caption under it says so (no repeated line).
      const cap = doc.createElement('span');
      cap.className = 'qna-archive-day-stats__count-caption';
      cap.textContent = subLines.dayCaption;
      num.appendChild(cap);
    }
    const text = doc.createElement('span');
    text.className = 'qna-archive-day-stats__label';
    text.textContent = label;
    el.appendChild(num);
    if (subLines && subLines.length) {
      const textCol = doc.createElement('span');
      textCol.className = 'qna-archive-day-stats__text';
      textCol.appendChild(text);
      for (const line of subLines) {
        const sub = doc.createElement('span');
        sub.className = `qna-archive-day-stats__sub ${line.className || ''}`.trim();
        sub.textContent = line.text;
        textCol.appendChild(sub);
      }
      el.appendChild(textCol);
    } else {
      el.appendChild(text);
    }
    return el;
  };

  // v3.14.110 (Hasan): day box number = the day's exports («اليوم» caption); under its label the lifetime total of all
  // users' exports since the QNA Post Editor started (old system included).
  const totalSub = [];
  totalSub.dayCaption = opts.dayCaption || (isEn ? 'this day' : 'اليوم');
  if (Number(opts.grandTotal) > 0) {
    const fmt = (typeof window !== 'undefined' && window.QNA && window.QNA.formatArchiveGrandTotalLine)
      || (typeof require === 'function' ? require('./format-archive-grand-total-line') : null);
    const text = fmt ? fmt(opts.grandTotal, { uiLang: opts.uiLang, startDate: opts.grandStartDate })
      : (isEn ? 'Grand total: ' : 'المجموع الكلي: ') + opts.grandTotal;
    totalSub.push({ text, className: 'is-grand' });
  }
  row.appendChild(box('is-total', opts.totalLabel || (isEn ? 'Total' : 'الإجمالي'), stats.total, '', totalSub));
  // v3.14.109 (Hasan: «today export and total exports» clear, then «remove the small number, keep the number in box»):
  // the box number = the day's exports with a small «اليوم» caption; under the name only «إجمالي التصدير: N».
  const allTimeText = n => (opts.allTimeLabel || (isEn ? 'All exports: ' : 'إجمالي التصدير: ')) + n;
  for (const user of stats.users || []) {
    const sub = [];
    sub.dayCaption = opts.dayCaption || (isEn ? 'this day' : 'اليوم');
    if (Number(user.allTime) > 0) sub.push({ text: allTimeText(user.allTime), className: 'is-all' });
    row.appendChild(user.isAuto
      ? box('is-auto', `🤖 ${user.name}`, user.count, user.name, sub)
      : box('is-user', user.name, user.count, [user.name, user.email].filter(Boolean).join(' · '), sub));
  }
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createArchiveDayStatsRow = createArchiveDayStatsRow;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = createArchiveDayStatsRow;
}
