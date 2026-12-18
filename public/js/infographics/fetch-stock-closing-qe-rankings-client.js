// Optional QE winners and losers. Never replaces QNA closing totals.
async function fetchStockClosingQeRankingsClient(button, status, container, selectedDate, mode) {
  if (!button || !status || !container || !selectedDate) {
    console.warn('[QNA] QE rankings controls or selected date missing');
    return;
  }
  const original = button.textContent;
  button.disabled = true;
  button.textContent = '⏳ جارٍ جلب ترتيب بورصة قطر...';
  status.style.display = 'block';
  status.style.background = '#e8f4fd';
  status.style.color = '#004085';
  status.textContent = 'جارٍ التحقق من ترتيب الشركات وتاريخ إغلاق الجلسة...';
  try {
    const response = await fetch('/api/infographics/stock-closing-qe-rankings?date=' + encodeURIComponent(selectedDate));
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || 'تعذر جلب ترتيب بورصة قطر.');
    if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-stock-closing'], selectedDate) || data.date !== selectedDate) {
      throw new Error('تغيّر القالب أو التاريخ أثناء الجلب؛ لم تُطبّق بيانات جلسة أخرى.');
    }
    // v3.13.51: up to 5 per side; fewer only when that many companies rose / fell (4 Nov 2026: 4 losers only).
    const sideRows = count => { const n = Number(count); return Number.isInteger(n) && n >= 0 ? Math.min(5, n) : -1; };
    const gainerRows = sideRows(data.metrics?.gainers_count);
    const loserRows = sideRows(data.metrics?.losers_count);
    if (!Array.isArray(data.gainers) || !Array.isArray(data.losers) || gainerRows < 0 || loserRows < 0 ||
        data.gainers.length !== gainerRows || data.losers.length !== loserRows) throw new Error('قائمتا الشركات غير مكتملتين.');
    const fields = mode === 'all' ? data.metrics : {};
    if (mode === 'all' && (!fields || Object.keys(fields).length !== 9)) throw new Error('مؤشرات بورصة قطر غير مكتملة.');
    const applied = window.QNA?.applyStockClosingData?.({ ...fields, gainers: data.gainers, losers: data.losers }, container);
    if (!applied || applied.count !== (mode === 'all' ? 9 : 0) + 2 * (gainerRows + loserRows)) throw new Error('تعذر تعبئة جميع الحقول المطلوبة.');
    status.style.background = '#e6f7ec';
    status.style.color = '#0e703c';
    const shortNote = gainerRows < 5 || loserRows < 5
      ? ' عدد الشركات في الجلسة أقل من 5 (' + gainerRows + ' رابحة، ' + loserRows + ' خاسرة)، فبقيت الصفوف الزائدة فارغة.'
      : '';
    status.textContent = '✓ تم تعبئة ' + (mode === 'all' ? 'جميع بيانات ختام البورصة' : 'أكبر ' + gainerRows + ' رابحين و' + loserRows + ' خاسرين فقط') + ' من بورصة قطر لجلسة ' + data.date + ' (' + (data.lastUpdate || 'وقت التحديث غير متاح') + ').' + shortNote;
  } catch (error) {
    status.style.background = '#fde8e8';
    status.style.color = '#c5192d';
    status.textContent = '⚠ لم تُطبّق بيانات بورصة قطر: ' + error.message;
  } finally {
    button.disabled = false;
    button.textContent = original;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchStockClosingQeRankingsClient = fetchStockClosingQeRankingsClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchStockClosingQeRankingsClient;
