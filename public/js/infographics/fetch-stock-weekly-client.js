// v3.10.67 — «بورصة قطر في أسبوع»: fetch the chosen week from the Qatar Stock Exchange weekly report
// (server: /api/infographics/stock-weekly-qe) and fill every field.
// Guards: one request at a time; the answer is applied only if the editor is still on this template and
// the same week is still selected; a failed or incomplete answer changes nothing and says why.
// One function per file (QNA rule).

// options.onlyIfEmpty (automatic fill when the template opens): apply only if the fields are still empty
// when the answer arrives — an infographic reopened from the archive, or typed in meanwhile, is never overwritten.
async function fetchStockWeeklyClient(button, status, weekSelect, options) {
  var onlyIfEmpty = Boolean(options && options.onlyIfEmpty);
  if (!button || !status || !weekSelect) {
    console.warn('[QNA] Stock weekly controls missing');
    return false;
  }
  if (button.dataset.busy === '1') return false;
  var weekEnd = weekSelect.value;
  var label = weekSelect.options[weekSelect.selectedIndex] ? weekSelect.options[weekSelect.selectedIndex].textContent : weekEnd;
  var original = button.textContent;
  var show = function (kind, text) {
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
    var response = await fetch('/api/infographics/stock-weekly-qe?weekEnd=' + encodeURIComponent(weekEnd), { headers: { Accept: 'application/json' } });
    button.dataset.lastStatus = String(response.status);
    var data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    if (!response.ok || !data || !data.ok) throw new Error((data && data.error) || 'تعذّر جلب التقرير الأسبوعي (رمز ' + response.status + ').');
    if ((window.state && window.state.template) !== 'infographic-stock-weekly' || weekSelect.value !== weekEnd || data.weekEnd !== weekEnd) {
      throw new Error('تغيّر القالب أو الأسبوع أثناء الجلب؛ لم تُطبَّق البيانات.');
    }
    if (onlyIfEmpty) {
      var indexInput = document.getElementById('info_field_index');
      var nameInput = document.getElementById('info_field_gainer_name_0');
      if ((indexInput && indexInput.value.trim()) || (nameInput && nameInput.value.trim())) {
        show('info', 'الحقول معبّأة مسبقاً؛ لم تُستبدل. اضغط «جلب» لاستبدالها ببيانات الأسبوع ' + label + '.');
        return false;
      }
    }
    var expected = Object.keys(data.fields || {}).length + 2 * ((data.gainers || []).length + (data.losers || []).length);
    var applied = window.QNA && typeof window.QNA.applyStockWeeklyData === 'function' ? window.QNA.applyStockWeeklyData(data) : null;
    if (!applied || !applied.ok || applied.count !== expected) {
      throw new Error('تعذّرت تعبئة جميع الحقول' + (applied && applied.missing && applied.missing.length ? ' (' + applied.missing.join('، ') + ')' : '') + '.');
    }
    show('ok', '✓ تمت تعبئة «بورصة قطر في أسبوع» من التقرير الأسبوعي الرسمي لبورصة قطر — ' + data.fields.week_range + '. راجع الأرقام قبل التصدير.');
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
  window.QNA.fetchStockWeeklyClient = fetchStockWeeklyClient;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchStockWeeklyClient;
