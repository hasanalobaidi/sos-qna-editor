// v3.09.75 — Client-side live fetcher for «افتتاحية البورصة»: fetches real-time official index & sector data from Qatar Stock Exchange via server proxy.
// One function per file (QNA rule).

async function fetchStockOpeningLiveClient(buttonEl, statusEl, container, targetDate) {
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
    statusEl.textContent = 'جارٍ جلب مؤشر الافتتاح ونسب القطاعات' + dateHint + '...';
  }

  try {
    var url = '/api/stock-opening/live' + (dateParam ? '?date=' + encodeURIComponent(dateParam) : '');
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
    if (!window.QNA?.isCurrentAutoFillTarget?.(['infographic-stock-opening'], dateParam)) {
      throw new Error('تغيّر القالب أو التاريخ أثناء جلب بيانات البورصة؛ لم تُطبّق البيانات القديمة.');
    }

    if (window.QNA && typeof window.QNA.applyStockOpeningData === 'function') {
      var applied = window.QNA.applyStockOpeningData(data, container);
      if (!applied || !applied.count) throw new Error('تعذر تعبئة حقول افتتاحية البورصة.');
    } else {
      throw new Error('وحدة تعبئة افتتاحية البورصة غير متاحة.');
    }

    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.style.background = '#e6f7ec';
      statusEl.style.color = '#0e703c';
      statusEl.textContent = '✓ تم جلب بيانات افتتاح البورصة وتحديث كافة القطاعات بنجاح (المؤشر العام: ' + data.index + ' | التغير: ' + data.change + ')';
    }
  } catch (err) {
    console.error('[QNA Stock Opening Live] Fetch error:', err);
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
  window.QNA.fetchStockOpeningLiveClient = fetchStockOpeningLiveClient;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchStockOpeningLiveClient;
}
