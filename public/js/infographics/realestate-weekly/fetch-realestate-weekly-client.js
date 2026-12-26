// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): fetch the chosen week's Real Estate Registration
// figures from the Ministry of Justice open-data CSV route (/api/infographics/realestate-weekly-moj?weekEnd=YYYY-MM-DD)
// and fill all 11 fields through applyRealestateWeeklyFields. When options.onlyIfEmpty is true (automatic fill on opening),
// values are applied only if the fields are still empty when the response arrives — a reopened or typed infographic is
// never overwritten. When options.fallbackToLatestAvailable is true and the newest week in the selector is not published yet
// (HTTP 404 before Thursday afternoon's bulletin), automatically checks نشرة قنا for that week or steps back to the most
// recent published week in وزارة العدل (+ نشرة قنا if available). One function per file (Rule A1).

async function fetchRealestateWeeklyClient(button, status, weekSelect, options) {
  const onlyIfEmpty = Boolean(options && options.onlyIfEmpty);
  const fallbackToLatestAvailable = Boolean(options && options.fallbackToLatestAvailable);
  const pasteBox = (options && options.pasteBox) || (typeof document !== 'undefined' ? document.getElementById('qna-realestate-weekly-paste-input') : null);
  if (!button || !status || !weekSelect) {
    console.warn('[QNA] «التداولات العقارية الأسبوعية»: weekly controls missing');
    return false;
  }
  if (button.dataset.busy === '1') return false;
  const Q = window.QNA || {};
  const initialWeekEnd = weekSelect.value;
  let activeWeekEnd = initialWeekEnd;
  const option = weekSelect.options[weekSelect.selectedIndex];
  const label = option ? option.textContent : activeWeekEnd;
  const original = button.textContent;
  const show = (kind, text) => {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'error' ? '#fde8e8' : '#e8f4fd';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'error' ? '#c5192d' : '#004085';
    status.textContent = text;
  };
  button.dataset.busy = '1';
  button.dataset.lastStatus = '';
  button.disabled = true;
  weekSelect.disabled = true;
  button.textContent = '⏳ جارٍ جلب النشرة الأسبوعية...';
  show('info', 'جارٍ جلب بيانات وزارة العدل للأسبوع ' + label + '...');
  try {
    let response = await fetch('/api/infographics/realestate-weekly-moj?weekEnd=' + encodeURIComponent(activeWeekEnd), {
      headers: { Accept: 'application/json' }
    });
    button.dataset.lastStatus = String(response.status);
    let data = null;
    try { data = await response.json(); } catch (_) { data = null; }

    if ((!response.ok || !data || !data.ok || !data.fields) && fallbackToLatestAvailable) {
      try {
        const qnaInitialRes = await fetch('/api/infographics/qna-realestate-weekly-article?weekEnd=' + encodeURIComponent(initialWeekEnd), {
          headers: { Accept: 'application/json' }
        });
        let qnaInitialData = null;
        try { qnaInitialData = await qnaInitialRes.json(); } catch (_) { qnaInitialData = null; }
        if (qnaInitialRes.ok && qnaInitialData && qnaInitialData.ok && qnaInitialData.text && typeof Q.parseRealestateWeeklyArticle === 'function') {
          const parsedInitial = Q.parseRealestateWeeklyArticle(qnaInitialData.text);
          const initStart = new Date(Date.parse(initialWeekEnd + 'T00:00:00Z') - 4 * 86400000).toISOString().slice(0, 10);
          const expectedInitRange = typeof Q.formatRealestateWeeklyRange === 'function'
            ? Q.formatRealestateWeeklyRange(initStart, initialWeekEnd)
            : '';
          if (parsedInitial && parsedInitial.ok && parsedInitial.fields && (!expectedInitRange || parsedInitial.fields.week_range === expectedInitRange)) {
            if (pasteBox && !pasteBox.value.trim()) pasteBox.value = qnaInitialData.text;
            if (typeof Q.extractRealestateWeeklyArticleText === 'function') {
              Q.extractRealestateWeeklyArticleText(qnaInitialData.text, status, 'من نشرة قنا (' + (qnaInitialData.title || label) + ')', weekSelect);
              return true;
            }
          }
        }
      } catch (_) {}

      const startIdx = Math.max(0, weekSelect.selectedIndex) + 1;
      const maxIdx = Math.min(weekSelect.options.length, startIdx + 3);
      for (let idx = startIdx; idx < maxIdx; idx++) {
        const candOpt = weekSelect.options[idx];
        if (!candOpt || !candOpt.value) continue;
        const candRes = await fetch('/api/infographics/realestate-weekly-moj?weekEnd=' + encodeURIComponent(candOpt.value), {
          headers: { Accept: 'application/json' }
        });
        let candData = null;
        try { candData = await candRes.json(); } catch (_) { candData = null; }
        if (candRes.ok && candData && candData.ok && candData.fields) {
          if ((window.state && window.state.template) === 'infographic-realestate-weekly' && weekSelect.value === initialWeekEnd) {
            weekSelect.value = candOpt.value;
            activeWeekEnd = candOpt.value;
            response = candRes;
            data = candData;
            button.dataset.lastStatus = String(candRes.status);
          }
          break;
        }
      }
    }

    if (!response.ok || !data || !data.ok || !data.fields) {
      throw new Error((data && data.error) || 'تعذّر جلب النشرة الأسبوعية من وزارة العدل (رمز ' + response.status + ').');
    }
    if ((window.state && window.state.template) !== 'infographic-realestate-weekly' || weekSelect.value !== activeWeekEnd || data.weekEnd !== activeWeekEnd) {
      throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    }
    const required = [
      'week_range', 'total_value', 'total_deals',
      'top_value_municipality', 'top_value_amount',
      'top_deals_municipality', 'top_deals_count',
      'vacant_land', 'residence', 'mixed_building', 'residential_units'
    ];
    for (const key of required) {
      if (!String(data.fields[key] || '').trim()) {
        throw new Error('النشرة الأسبوعية غير مكتملة (' + key + ').');
      }
    }
    if (onlyIfEmpty) {
      const totalInput = document.getElementById('info_field_total_value');
      if (totalInput && totalInput.value.trim()) {
        show('info', 'الحقول معبّأة مسبقاً؛ لم تُستبدل. اضغط «جلب» لاستبدالها ببيانات الأسبوع ' + label + '.');
        return false;
      }
    }
    const applied = typeof Q.applyRealestateWeeklyFields === 'function' ? Q.applyRealestateWeeklyFields(data.fields) : null;
    if (!applied || !applied.ok || applied.count !== 11) {
      throw new Error('تعذّرت تعبئة جميع الحقول.');
    }
    let hasQna = false;
    try {
      const qnaRes = await fetch('/api/infographics/qna-realestate-weekly-article?weekEnd=' + encodeURIComponent(activeWeekEnd), {
        headers: { Accept: 'application/json' }
      });
      let qnaData = null;
      try { qnaData = await qnaRes.json(); } catch (_) { qnaData = null; }
      if (qnaRes.ok && qnaData && qnaData.ok && qnaData.text) {
        hasQna = true;
        if (pasteBox && !pasteBox.value.trim()) pasteBox.value = qnaData.text;
      }
    } catch (_) {}
    const sourceLabel = (activeWeekEnd !== initialWeekEnd ? 'تلقائياً بآخر نشرة متاحة من وزارة العدل' : 'من النشرة الأسبوعية الرسمية لوزارة العدل') + (hasQna ? ' + نشرة قنا' : '');
    show('ok', '✓ تمت تعبئة «التداولات العقارية الأسبوعية» ' + sourceLabel + ' — ' + data.fields.week_range + '. راجع الأرقام قبل التصدير.');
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
  window.QNA.fetchRealestateWeeklyClient = fetchRealestateWeeklyClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchRealestateWeeklyClient;
