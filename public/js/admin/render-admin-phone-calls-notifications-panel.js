window.QNA = window.QNA || {};

// v3.13.80 — Admin card to enable/disable visible auto phone-call arrival & processing notifications for users
// while always sending notifications to the Admin in VIP Bot (@VIPeditsLOGSbot).
window.QNA.renderAdminPhoneCallsNotificationsPanel = async function renderAdminPhoneCallsNotificationsPanel(container) {
  if (!container) return;
  container.innerHTML = '<div class="amir-watch-panel" dir="rtl">جارٍ تحميل إعدادات إشعارات رصد الاتصالات…</div>';

  let enabled = false;
  let loadFailed = false;
  try {
    const res = await fetch('/api/phone-calls/settings', { cache: 'no-store' });
    if (res && res.ok) {
      const data = await res.json();
      if (data && typeof data.showAutoNotificationsToUsers === 'boolean') {
        enabled = data.showAutoNotificationsToUsers;
      }
    } else {
      loadFailed = true;
    }
  } catch (e) {
    loadFailed = true;
  }

  container.innerHTML = `
    <div class="amir-watch-panel" dir="rtl">
      <h3>📞 إشعارات رصد الاتصالات التلقائي للمستخدمين</h3>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <label class="switch-label">
          <input type="checkbox" id="phoneCallsAutoNotifsToggle" ${enabled ? 'checked' : ''}>
          <span class="switch-slider"></span>
        </label>
        <b id="phoneCallsAutoNotifsText">${enabled ? 'مفعّلة للمستخدمين (أعلى الشاشة)' : 'مخفية عن المستخدمين (تصل للأدمن في VIP Bot فقط)'}</b>
        <span id="phoneCallsAutoNotifsStatus" style="color:#666;font-size:13px;"></span>
      </div>
      <p style="margin:10px 0 0;color:#666;font-size:13px;">
        يتحكم هذا الخيار في إظهار أو إخفاء إشعارات وصول الاتصال الهاتفي التلقائي ومراحل معالجته للمستخدمين داخل المحرر (تظهر أعلى الشاشة دون تعطيل التعديل على المنشور الحالي).
        <br>
        <strong>ملاحظة:</strong> يستمر نظام الرصد التلقائي بالعمل وحفظ المنشور في الأرشيف بنفس الطريقة، وتصل الإشعارات دائماً إلى الأدمن في <b>VIP Bot</b> سواء كان هذا الخيار مفعّلاً أو معطّلاً. أما عند لصق «نص الاتصال» يدوياً والضغط على «معالجة منشور الاتصال» فتظهر الإشعارات في منتصف المنشور مع قفل التعديل حتى اكتمال المعالجة.
      </p>
      ${loadFailed ? '<p style="margin:8px 0 0;color:#b00020;font-size:13px;">تعذّر قراءة الحالة من الخادم.</p>' : ''}
    </div>`;

  const toggle = container.querySelector('#phoneCallsAutoNotifsToggle');
  const text = container.querySelector('#phoneCallsAutoNotifsText');
  const status = container.querySelector('#phoneCallsAutoNotifsStatus');
  if (!toggle) return;

  toggle.addEventListener('change', async () => {
    const wanted = Boolean(toggle.checked);
    toggle.disabled = true;
    status.textContent = 'جارٍ الحفظ…';
    try {
      const res = await fetch('/api/admin/phone-calls/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ showAutoNotificationsToUsers: wanted }),
      });
      const data = res && res.ok ? await res.json() : null;
      toggle.disabled = false;
      if (!data || !data.ok) {
        toggle.checked = !wanted;
        status.textContent = '⚠️ فشل الحفظ';
        return;
      }
      const saved = data.showAutoNotificationsToUsers === true;
      toggle.checked = saved;
      text.textContent = saved
        ? 'مفعّلة للمستخدمين (أعلى الشاشة)'
        : 'مخفية عن المستخدمين (تصل للأدمن في VIP Bot فقط)';
      status.textContent = '✅ تم الحفظ';
    } catch (err) {
      toggle.disabled = false;
      toggle.checked = !wanted;
      status.textContent = '⚠️ فشل الحفظ';
    }
  });
};
