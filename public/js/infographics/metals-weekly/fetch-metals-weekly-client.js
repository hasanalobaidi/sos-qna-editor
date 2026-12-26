// «أسعار المعادن في الأسبوع» (infographic-metals-weekly): fill the week from QNA's metals bulletin (QNB prices) of its
// THURSDAY — the same route as the daily metals card (/api/infographics/metal-prices/qna-article?date=). Accepted only
// when the bulletin was really published that Thursday and carries all six prices; then the six prices and the date line
// «الخميس 29 أكتوبر 2026» are written together. A Thursday with no bulletin (not out yet, holiday) changes nothing.
// options.onlyIfEmpty (automatic fill on opening): applied only if the prices are still empty when the answer arrives —
// a reopened or typed infographic is never overwritten. One request at a time; nothing is applied if the template or
// the week changed meanwhile. Returns true when filled. One function per file (Rule A1).

async function fetchMetalsWeeklyClient(button, status, weekSelect, options) {
  const onlyIfEmpty = Boolean(options && options.onlyIfEmpty);
  if (!button || !status || !weekSelect) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: controls missing'); return false; }
  if (button.dataset.busy === '1') return false;
  const Q = window.QNA || {};
  const thursday = weekSelect.value;
  const original = button.textContent;
  const show = (kind, text) => {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'error' ? '#fde8e8' : '#e8f4fd';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'error' ? '#c5192d' : '#004085';
    status.textContent = text;
  };
  const dateLine = typeof Q.formatMetalsWeeklyDate === 'function' ? Q.formatMetalsWeeklyDate(thursday) : '';
  button.dataset.busy = '1';
  button.dataset.lastStatus = '';
  button.disabled = true;
  weekSelect.disabled = true;
  button.textContent = '⏳ جارٍ جلب نشرة الخميس...';
  show('info', 'جارٍ جلب نشرة قنا لأسعار المعادن ليوم ' + (dateLine || thursday) + '...');
  try {
    if (!dateLine) throw new Error('الأسبوع المختار لا ينتهي بيوم خميس صالح.');
    const response = await fetch('/api/infographics/metal-prices/qna-article?date=' + encodeURIComponent(thursday), { headers: { Accept: 'application/json' } });
    button.dataset.lastStatus = String(response.status);
    let data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    if (!response.ok || !data || !data.ok || !data.metals) throw new Error((data && data.error) || 'لم تصدر نشرة قنا لأسعار المعادن ليوم ' + dateLine + ' بعد.');
    if (!String(data.publishDateTime || '').startsWith(thursday)) {
      button.dataset.lastStatus = '404';
      throw new Error('النشرة المتاحة ليوم آخر (' + String(data.publishDateTime || '?').slice(0, 10) + ')، وليست نشرة الخميس ' + thursday + '.');
    }
    const fields = { week_date: dateLine };
    for (const key of ['buy1', 'sell1', 'buy2', 'sell2', 'buy0', 'sell0']) {
      const value = String(data.metals[key] || '').trim();
      if (!/^\d+(?:\.\d+)?$/.test(value)) throw new Error('نشرة الخميس غير مكتملة (' + key + ').');
      fields[key] = value;
    }
    if ((window.state && window.state.template) !== 'infographic-metals-weekly' || weekSelect.value !== thursday) throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    if (onlyIfEmpty) {
      const gold = document.getElementById('info_field_buy1');
      if (gold && gold.value.trim()) { show('info', 'الحقول معبّأة مسبقاً؛ لم تُستبدل. اضغط «جلب» لاستبدالها بنشرة ' + dateLine + '.'); return false; }
    }
    const applied = typeof Q.applyMetalsWeeklyFields === 'function' ? Q.applyMetalsWeeklyFields(fields) : null;
    if (!applied || !applied.ok || applied.count !== 7) throw new Error('تعذّرت تعبئة جميع الحقول.');
    const when = typeof Q.formatQnaArticlePublication === 'function' ? Q.formatQnaArticlePublication(data.publishDateTime) : String(data.publishDateTime || '');
    show('ok', '✓ تمت تعبئة «أسعار المعادن في الأسبوع» من نشرة قنا ليوم ' + dateLine + (when ? ' (' + when + ')' : '') + '. راجع الأرقام قبل التصدير.');
    return true;
  } catch (error) {
    show('error', '⚠ لم تُطبَّق أي بيانات: ' + error.message);
    return false;
  } finally {
    button.dataset.busy = '';
    button.disabled = false;
    weekSelect.disabled = false;
    button.textContent = original;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchMetalsWeeklyClient = fetchMetalsWeeklyClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchMetalsWeeklyClient;
