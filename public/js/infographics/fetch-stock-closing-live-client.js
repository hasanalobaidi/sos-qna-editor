// v3.09.74 — Client-side live fetcher for «ختام البورصة»: fetches real-time official data from Qatar Stock Exchange via server proxy.
// One function per file (QNA rule).

async function fetchStockClosingLiveClient(buttonEl, statusEl, container, targetDate) {
  if (!buttonEl) return;

  var dateParam = targetDate;
  if (!dateParam && window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function') {
    dateParam = window.QNA.getSelectedInfographicIsoDate();
  }

  var originalText = buttonEl.innerHTML;
  buttonEl.disabled = true;
  buttonEl.innerHTML = '⏳ جارٍ الاتصال ببورصة قطر...';
  if (statusEl) {
    statusEl.style.display = 'block';
    statusEl.style.background = '#e8f4fd';
    statusEl.style.color = '#005ea6';
    var dateHint = dateParam ? ' لتاريخ (' + dateParam + ')' : '';
    statusEl.textContent = 'جارٍ جلب مؤشرات التداول وقائمة الشركات' + dateHint + '...';
  }

  try {
    var url = '/api/infographics/stock-closing-live' + (dateParam ? '?date=' + encodeURIComponent(dateParam) : '');
    var res = await fetch(url, {
      headers: { 'Accept': 'application/json' }
    });

    if (!res.ok) {
      throw new Error('تعذر الاتصال بخادم بورصة قطر (كود ' + res.status + ')');
    }

    var data = await res.json();
    if (!data.ok) {
      throw new Error(data.error || 'فشل جلب بيانات البورصة');
    }
    if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-stock-closing'], dateParam)) {
      throw new Error('تغيّر القالب أو التاريخ أثناء جلب بيانات البورصة؛ لم تُطبّق البيانات القديمة.');
    }

    if (window.QNA && typeof window.QNA.applyStockClosingData === 'function') {
      var applied = window.QNA.applyStockClosingData(data, container);
      if (!applied || !applied.count) throw new Error('تعذر تعبئة حقول ختام البورصة.');
    } else {
      throw new Error('وحدة تعبئة ختام البورصة غير متاحة.');
    }

    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.style.background = '#e6f7ec';
      statusEl.style.color = '#0e703c';
      var timeInfo = data.lastUpdate ? ' (' + data.lastUpdate + ')' : '';
      statusEl.textContent = '✓ تم جلب بيانات بورصة قطر وتحديث كافة الحقول بنجاح' + timeInfo;
    }
  } catch (err) {
    console.error('[QNA Stock Closing Live] Fetch error:', err);
    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.style.background = '#fde8e8';
      statusEl.style.color = '#c5192d';
      statusEl.textContent = '⚠ خطأ: ' + err.message;
    }
  } finally {
    buttonEl.disabled = false;
    buttonEl.innerHTML = originalText;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchStockClosingLiveClient = fetchStockClosingLiveClient;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchStockClosingLiveClient;
}
