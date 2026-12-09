// «بورصة قطر في أسبوع»: the card's «نشرة قنا» button — fetch QNA's weekly Qatar Stock Exchange article for the chosen
// week (/api/infographics/qna-stock-weekly-article), show its text in the paste box, and fill what it holds
// (extractQseWeeklyArticleText: change points + %, index only when exact). One request at a time; nothing is applied
// if the template or the week changed meanwhile, or if QNA has no weekly article for that week.
// One function per file (Rule A1).

async function fetchQnaQseWeeklyArticleClient(button, status, weekSelect, pasteBox) {
  if (!button || !status || !weekSelect || !pasteBox) { console.warn('[QNA] «بورصة قطر في أسبوع»: QNA controls missing'); return false; }
  if (button.dataset.busy === '1') return false;
  const weekEnd = weekSelect.value;
  const original = button.textContent;
  const show = (kind, text) => {
    status.style.display = 'block';
    status.style.background = kind === 'error' ? '#fde8e8' : '#e8f4fd';
    status.style.color = kind === 'error' ? '#c5192d' : '#004085';
    status.textContent = text;
  };
  button.dataset.busy = '1';
  button.disabled = true;
  button.textContent = '⏳ جارٍ البحث في نشرة قنا...';
  show('info', 'جارٍ البحث عن خبر قنا الأسبوعي لبورصة قطر...');
  try {
    const response = await fetch('/api/infographics/qna-stock-weekly-article?weekEnd=' + encodeURIComponent(weekEnd), { headers: { Accept: 'application/json' } });
    let data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    if (!response.ok || !data || !data.ok || !data.text) throw new Error((data && data.error) || 'تعذّر جلب خبر قنا (رمز ' + response.status + ').');
    if ((window.state && window.state.template) !== 'infographic-qse-weekly' || weekSelect.value !== weekEnd) throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    pasteBox.value = data.text;
    const extract = window.QNA && window.QNA.extractQseWeeklyArticleText;
    return typeof extract === 'function' ? extract(data.text, status, 'من نشرة قنا («' + String(data.title || '').trim() + '»)') : false;
  } catch (error) {
    show('error', '⚠ لم تُطبَّق أي بيانات: ' + error.message);
    return false;
  } finally {
    button.dataset.busy = '';
    button.disabled = false;
    button.textContent = original;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchQnaQseWeeklyArticleClient = fetchQnaQseWeeklyArticleClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchQnaQseWeeklyArticleClient;
