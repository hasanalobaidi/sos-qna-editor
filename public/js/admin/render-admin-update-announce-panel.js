// v3.10.32 — Admin panel «📢 إعلان تحديث»: press before approving a stable push; every open editor gets
// «يرجى حفظ التصميم الحالي .. سيتم تحديث البرنامج خلال ٣ دقائق» (Hasan's wording, editable here).
// One function per file (QNA rule).

function renderAdminUpdateAnnouncePanel(container) {
  if (!container) return;
  var DEFAULT = 'يرجى حفظ التصميم الحالي .. سيتم تحديث البرنامج خلال ٣ دقائق';
  container.innerHTML =
    '<div class="amir-watch-panel" dir="rtl">' +
    '<h3>📢 إعلان تحديث للمحررين</h3>' +
    '<div class="amir-note" style="margin-bottom:12px;">اضغط قبل الموافقة على رفع تحديث للنسخة المستقرة: يظهر شريط تنبيه لكل محرر فاتح للمحرر الآن. وعند توقف الخادم فعلياً للتحديث يظهر تلقائياً «جارٍ تحديث المحرر» ثم «تم التحديث» مع زر إعادة التحميل.</div>' +
    '<input id="updateAnnounceText" type="text" style="width:100%;box-sizing:border-box;padding:8px;margin-bottom:10px;font:inherit" />' +
    '<button id="updateAnnounceBtn" class="btn" style="background:#8A1538;color:#fff;border:0;padding:8px 18px;border-radius:8px;font-weight:700;cursor:pointer">📢 إعلان تحديث خلال ٣ دقائق</button>' +
    '<span id="updateAnnounceResult" style="margin-inline-start:10px;font-weight:600"></span>' +
    '</div>';
  var input = container.querySelector('#updateAnnounceText');
  var btn = container.querySelector('#updateAnnounceBtn');
  var result = container.querySelector('#updateAnnounceResult');
  input.value = DEFAULT;
  btn.addEventListener('click', function () {
    btn.disabled = true;
    result.textContent = '…';
    fetch('/api/admin/announce-update', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: input.value || DEFAULT }) })
      .then(function (r) { return r.json(); })
      .then(function (d) { result.style.color = d && d.ok ? '#0e703c' : '#c5192d'; result.textContent = d && d.ok ? ('✓ أُرسل إلى ' + (d.pages || 0) + ' صفحة مفتوحة') : 'تعذّر الإرسال'; })
      .catch(function () { result.style.color = '#c5192d'; result.textContent = 'تعذّر الإرسال'; })
      .finally(function () { btn.disabled = false; });
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderAdminUpdateAnnouncePanel = renderAdminUpdateAnnouncePanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderAdminUpdateAnnouncePanel;
