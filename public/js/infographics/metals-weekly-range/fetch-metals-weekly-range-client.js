// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign): fill the selected week from /api/infographics/metals-weekly-range —
// Sunday's and Thursday's نشرة قنا bulletins (QNB sell prices) straight away (Hasan, 5 Nov 2026), and show the check
// against QNA's official weekly gold article. options.onlyIfEmpty (automatic fill on opening): fields are written only if
// the gold Thursday price is still empty — a reopened or typed infographic is never overwritten (the check is still
// shown). options.checkOnly: never writes, only refreshes the check. One request at a time; nothing is applied if the
// template or week changed meanwhile. Resolves { filled, article } (article.status: match|mismatch|not-yet|unreadable).
// One function per file (Rule A1).

async function fetchMetalsWeeklyRangeClient(button, status, weekSelect, checkBox, options) {
  const onlyIfEmpty = Boolean(options && options.onlyIfEmpty);
  const checkOnly = Boolean(options && options.checkOnly);
  if (!button || !status || !weekSelect) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: controls missing'); return { filled: false }; }
  if (button.dataset.busy === '1') return { filled: false };
  const Q = window.QNA || {};
  const thursday = weekSelect.value;
  const original = button.textContent;
  const show = (kind, text) => {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'error' ? '#fde8e8' : '#e8f4fd';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'error' ? '#c5192d' : '#004085';
    status.textContent = text;
  };
  button.dataset.busy = '1';
  button.disabled = true;
  weekSelect.disabled = true;
  if (!checkOnly) { button.textContent = '⏳ جارٍ جلب نشرتي الأحد والخميس...'; show('info', 'جارٍ جلب نشرات قنا لأسعار المعادن للأسبوع المنتهي ' + thursday + '...'); }
  try {
    const response = await fetch('/api/infographics/metals-weekly-range?date=' + encodeURIComponent(thursday), { headers: { Accept: 'application/json' } });
    let data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    button.dataset.lastStatus = String(response.status);
    if (!response.ok || !data || !data.ok || !data.fields) throw new Error((data && data.error) || 'نشرات قنا لهذا الأسبوع غير متاحة بعد.');
    if ((window.state && window.state.template) !== 'infographic-metals-weekly' || weekSelect.value !== thursday) throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    const article = data.article || { status: 'not-yet' };
    if (typeof Q.showMetalsWeeklyArticleCheck === 'function') Q.showMetalsWeeklyArticleCheck(checkBox, article);
    button.dataset.articleStatus = article.status || 'not-yet';
    if (checkOnly) return { filled: false, article };
    if (onlyIfEmpty) {
      const gold = document.getElementById('info_field_end1');
      if (gold && gold.value.trim()) { show('info', 'الحقول معبّأة مسبقاً؛ لم تُستبدل. اضغط «جلب» لاستبدالها ببيانات الأسبوع ' + data.fields.week_date + '.'); return { filled: false, article }; }
    }
    const applied = typeof Q.applyMetalsWeeklyRangeFields === 'function' ? Q.applyMetalsWeeklyRangeFields(data.fields) : null;
    if (!applied || !applied.ok || applied.count !== 11) throw new Error('تعذّرت تعبئة جميع الحقول.');
    show('ok', '✓ تمت التعبئة: ' + data.fields.week_date + ' — بداية الأسبوع من نشرة ' + data.startIso + '، ونهايته من نشرة ' + data.endIso + ' (أسعار البيع، بنك قطر الوطني). كل الحقول قابلة للتعديل.');
    return { filled: true, article };
  } catch (error) {
    if (!checkOnly) show('error', '⚠ لم تُطبَّق أي بيانات: ' + error.message);
    return { filled: false };
  } finally {
    button.dataset.busy = '';
    button.disabled = false;
    weekSelect.disabled = false;
    button.textContent = original;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchMetalsWeeklyRangeClient = fetchMetalsWeeklyRangeClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchMetalsWeeklyRangeClient;
