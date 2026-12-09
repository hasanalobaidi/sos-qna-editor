// «بورصة قطر في أسبوع» (infographic-qse-weekly): fetch the chosen week from the Qatar Stock Exchange WEEKLY report —
// the same server route and checks as the old weekly template (/api/infographics/stock-weekly-qe: a week that has not
// ended or is not published is refused, nothing partial is filled) — and fill every field through the shared
// applyStockWeeklyData (input + 'input' event per field, rows emptied first).
// Differences from fetchStockWeeklyClient (which is kept for the old template unchanged, add-don't-edit rule):
//   • the template guard is 'infographic-qse-weekly' (exact id, Rule C6);
//   • the week line is written the new artwork's way from the route's weekStart / weekEnd (formatQseWeeklyWeekRange);
//   • «traded_count» is not sent: the new artwork has only the ▲ / ▼ / = counters.
// options.onlyIfEmpty (automatic fill when the template opens): apply only if the fields are still empty when the answer
// arrives — an infographic reopened from the archive, or typed in meanwhile, is never overwritten.
// One request at a time; the answer is applied only if the editor is still on this template and the same week.
// One function per file (Rule A1).

async function fetchQseWeeklyClient(button, status, weekSelect, options) {
  const onlyIfEmpty = Boolean(options && options.onlyIfEmpty);
  if (!button || !status || !weekSelect) {
    console.warn('[QNA] «بورصة قطر في أسبوع»: weekly controls missing');
    return false;
  }
  if (button.dataset.busy === '1') return false;
  const Q = window.QNA || {};
  const weekEnd = weekSelect.value;
  const option = weekSelect.options[weekSelect.selectedIndex];
  const label = option ? option.textContent : weekEnd;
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
  button.textContent = '⏳ جارٍ جلب التقرير الأسبوعي...';
  show('info', 'جارٍ جلب تقرير بورصة قطر للأسبوع ' + label + '...');
  try {
    const response = await fetch('/api/infographics/stock-weekly-qe?weekEnd=' + encodeURIComponent(weekEnd), { headers: { Accept: 'application/json' } });
    button.dataset.lastStatus = String(response.status);
    let data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    if (!response.ok || !data || !data.ok || !data.fields) throw new Error((data && data.error) || 'تعذّر جلب التقرير الأسبوعي (رمز ' + response.status + ').');
    if ((window.state && window.state.template) !== 'infographic-qse-weekly' || weekSelect.value !== weekEnd || data.weekEnd !== weekEnd) {
      throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    }
    const weekRange = typeof Q.formatQseWeeklyWeekRange === 'function' ? Q.formatQseWeeklyWeekRange(data.weekStart, data.weekEnd) : '';
    if (!weekRange) throw new Error('تعذّرت كتابة تاريخ الأسبوع.');
    if (onlyIfEmpty) {
      const indexInput = document.getElementById('info_field_index');
      const nameInput = document.getElementById('info_field_gainer_name_0');
      if ((indexInput && indexInput.value.trim()) || (nameInput && nameInput.value.trim())) {
        show('info', 'الحقول معبّأة مسبقاً؛ لم تُستبدل. اضغط «جلب» لاستبدالها ببيانات الأسبوع ' + label + '.');
        return false;
      }
    }
    const fields = { ...data.fields, week_range: weekRange };
    delete fields.traded_count;
    const payload = { ...data, fields };
    const expected = Object.keys(fields).length + 2 * ((data.gainers || []).slice(0, 5).length + (data.losers || []).slice(0, 5).length);
    const applied = typeof Q.applyStockWeeklyData === 'function' ? Q.applyStockWeeklyData(payload) : null;
    if (!applied || !applied.ok || applied.count !== expected) {
      throw new Error('تعذّرت تعبئة جميع الحقول' + (applied && applied.missing && applied.missing.length ? ' (' + applied.missing.join('، ') + ')' : '') + '.');
    }
    show('ok', '✓ تمت تعبئة «بورصة قطر في أسبوع» من التقرير الأسبوعي الرسمي لبورصة قطر — ' + weekRange + '. راجع الأرقام قبل التصدير.');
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
  window.QNA.fetchQseWeeklyClient = fetchQseWeeklyClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchQseWeeklyClient;
