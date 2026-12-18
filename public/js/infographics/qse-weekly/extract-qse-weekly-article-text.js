// «بورصة قطر في أسبوع»: read a QNA weekly article text (pasted, or fetched from نشرة قنا) and fill what it holds —
// parseQseWeeklyArticle → applyQseWeeklyArticleFields — then say in the card's status line exactly what was filled and
// what still needs the Qatar Stock Exchange weekly report. A refused text (daily article, no weekly change) fills nothing.
// Returns true when something was filled. One function per file (Rule A1).

function extractQseWeeklyArticleText(text, status, sourceLabel) {
  if (!status) { console.warn('[QNA] «بورصة قطر في أسبوع»: status box missing'); return false; }
  const Q = window.QNA || {};
  const show = (kind, message) => {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'warn' ? '#fff3cd' : '#fde8e8';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'warn' ? '#856404' : '#c5192d';
    status.textContent = message;
  };
  if ((window.state && window.state.template) !== 'infographic-qse-weekly') { show('error', '⚠ القالب المفتوح ليس «بورصة قطر في أسبوع»؛ لم تُطبَّق البيانات.'); return false; }
  const parsed = typeof Q.parseQseWeeklyArticle === 'function' ? Q.parseQseWeeklyArticle(text) : { ok: false, error: 'قارئ الخبر غير محمّل؛ أعد تحميل الصفحة.' };
  if (!parsed.ok) { show(String(text || '').trim() ? 'error' : 'warn', '⚠ ' + parsed.error); return false; }
  const applied = typeof Q.applyQseWeeklyArticleFields === 'function' ? Q.applyQseWeeklyArticleFields(parsed.fields) : null;
  if (!applied || !applied.ok) { show('error', '⚠ تعذّرت تعبئة الحقول؛ أعد فتح القالب وحاول مجدداً.'); return false; }
  const labels = { change_points: 'التغيير (نقاط) ' + parsed.fields.change_points, change_percent: 'التغيير (نسبة) ' + parsed.fields.change_percent, index: 'المؤشر العام ' + parsed.fields.index };
  const filled = Object.keys(parsed.fields).map(key => labels[key]).join(' | ');
  show('ok', '✓ ' + (sourceLabel || 'من نص الخبر') + ': ' + filled + '.' + (parsed.notes.length ? ' ' + parsed.notes.join('؛ ') + '.' : '') +
    ' خبر قنا الأسبوعي لا يذكر حجم وقيمة التداول وعدد الصفقات والشركات — هذه من «جلب من التقرير الأسبوعي لبورصة قطر».');
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.extractQseWeeklyArticleText = extractQseWeeklyArticleText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = extractQseWeeklyArticleText;
