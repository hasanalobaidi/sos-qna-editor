// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): read a QNA weekly Real Estate article text (pasted or
// fetched from نشرة قنا) via parseRealestateWeeklyArticle, apply what it carries (total_value and week_range) through
// applyRealestateWeeklyFields, and report in the card's status box what was filled and that the detailed counts come from
// the Ministry of Justice weekly CSV button. One function per file (Rule A1).

function extractRealestateWeeklyArticleText(text, status, sourceLabel, weekSelect) {
  if (!status) { console.warn('[QNA] «التداولات العقارية الأسبوعية»: status box missing'); return false; }
  const Q = window.QNA || {};
  const show = (kind, message) => {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'warn' ? '#fff3cd' : '#fde8e8';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'warn' ? '#856404' : '#c5192d';
    status.textContent = message;
  };
  if ((window.state && window.state.template) !== 'infographic-realestate-weekly') {
    show('error', '⚠ القالب المفتوح ليس «التداولات العقارية الأسبوعية»؛ لم تُطبَّق البيانات.');
    return false;
  }
  const defaultYear = weekSelect && weekSelect.value ? Number(String(weekSelect.value).slice(0, 4)) : new Date().getFullYear();
  const parsed = typeof Q.parseRealestateWeeklyArticle === 'function'
    ? Q.parseRealestateWeeklyArticle(text, defaultYear)
    : { ok: false, error: 'قارئ الخبر غير محمّل؛ أعد تحميل الصفحة.' };
  if (!parsed.ok) {
    show(String(text || '').trim() ? 'error' : 'warn', '⚠ ' + parsed.error);
    return false;
  }
  const applied = typeof Q.applyRealestateWeeklyFields === 'function' ? Q.applyRealestateWeeklyFields(parsed.fields) : null;
  if (!applied || !applied.ok) {
    show('error', '⚠ تعذّرت تعبئة الحقول؛ أعد فتح القالب وحاول مجدداً.');
    return false;
  }
  const labels = {
    week_range: 'الأسبوع ' + parsed.fields.week_range,
    total_value: 'إجمالي قيمة التداولات ' + parsed.fields.total_value + ' مليون ريال'
  };
  const filled = Object.keys(parsed.fields).map(key => labels[key] || key).join(' | ');
  show('ok', '✓ ' + (sourceLabel || 'من نص الخبر') + ': ' + filled + '.' + (parsed.notes && parsed.notes.length ? ' ' + parsed.notes.join(' ') : ''));
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.extractRealestateWeeklyArticleText = extractRealestateWeeklyArticleText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = extractRealestateWeeklyArticleText;
