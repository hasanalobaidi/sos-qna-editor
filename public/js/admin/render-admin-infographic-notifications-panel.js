window.QNA = window.QNA || {};

// Renders the Infographic Notifications administration panel in the Admin Monitor.
// Allows enabling/disabling notifications (e.g. during training), toggling sound and desktop alerts, and testing.
window.QNA.renderAdminInfographicNotificationsPanel = async function renderAdminInfographicNotificationsPanel(container) {
  if (!container) return;
  container.innerHTML = '<div class="amir-watch-panel" dir="rtl">جارٍ التحميل…</div>';

  const settings = await window.QNA.fetchAdminInfographicNotificationsSettings();
  const current = settings || { enabled: true, sound: true, desktop: true, audience: 'all' };

  container.innerHTML = `
    <div class="amir-watch-panel" dir="rtl">
      <h3>🔔 إشعارات أرشيف الإنفوجرافيك</h3>

      <div class="amir-note" style="margin-bottom:14px;">
        ℹ️ يتيح هذا القسم التحكم في التنبيهات الفورية (صوت، بانر في المتصفح، وإشعارات سطح المكتب)
        التي تظهر لجميع المحررين عند تصدير إنفوجرافيك جديد للأرشيف.
        <b>يمكن تعطيلها أثناء ورش العمل والتدريب لتفادي الإزعاج</b>.
      </div>

      <!-- Master Switch -->
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap;">
        <label class="switch-label">
          <input type="checkbox" id="infoNotifyEnabledToggle" ${current.enabled ? 'checked' : ''}>
          <span class="switch-slider"></span>
        </label>
        <b id="infoNotifyEnabledText" style="font-size:15px;">
          ${current.enabled ? 'التنبيهات مفعّلة' : 'التنبيهات معطّلة'}
        </b>
        <span id="infoNotifyStatus" style="color:#666;font-size:13px;margin-right:auto;"></span>
      </div>

      <!-- Sub-options -->
      <div id="infoNotifyOptionsGroup" style="display:flex;flex-direction:column;gap:10px;padding:12px;background:rgba(255,255,255,0.03);border-radius:8px;margin-bottom:16px;border:1px solid rgba(255,255,255,0.06);${current.enabled ? '' : 'opacity:0.5;pointer-events:none;'}">
        <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
          <input type="checkbox" id="infoNotifySoundToggle" ${current.sound ? 'checked' : ''}>
          <span>🔊 تشغيل صوت التنبيه عند إضافة إنفوجرافيك (Web Audio Chime)</span>
        </label>

        <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
          <input type="checkbox" id="infoNotifyDesktopToggle" ${current.desktop ? 'checked' : ''}>
          <span>🖥️ إشعارات سطح المكتب (Desktop Notification)</span>
        </label>

        <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
          <input type="checkbox" id="infoNotifyAdminEditsToggle" ${current.notifyAdminEdits ? 'checked' : ''}>
          <span>🛠️ إرسال تنبيهات لتعديلات وتصدير المدير (معطل افتراضياً لتفادي إرسال إشعارات أثناء تجارب واختبارات المدير)</span>
        </label>

        <div style="display:flex;align-items:center;gap:10px;margin-top:6px;">
          <label for="infoNotifyAudienceSelect">🎯 المستهدفون بالتنبيه:</label>
          <select id="infoNotifyAudienceSelect" style="padding:4px 8px;border-radius:4px;background:#1e222b;color:#fff;border:1px solid #444;">
            <option value="all" ${current.audience === 'all' ? 'selected' : ''}>جميع المحررين (All active editors)</option>
            <option value="admin" ${current.audience === 'admin' ? 'selected' : ''}>المدير فقط (Admin only)</option>
          </select>
        </div>
      </div>

      <!-- Test Button -->
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <button type="button" id="btnTestInfographicNotification" class="btn btn-secondary" style="background:#374151;color:#fff;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;">
          🧪 إرسال تنبيه تجريبي الآن (Test Alert)
        </button>
        <span id="infoNotifyTestResult" style="font-size:13px;color:#9ca3af;"></span>
      </div>
    </div>
  `;

  const masterToggle = container.querySelector('#infoNotifyEnabledToggle');
  const masterText = container.querySelector('#infoNotifyEnabledText');
  const optionsGroup = container.querySelector('#infoNotifyOptionsGroup');
  const soundToggle = container.querySelector('#infoNotifySoundToggle');
  const desktopToggle = container.querySelector('#infoNotifyDesktopToggle');
  const adminEditsToggle = container.querySelector('#infoNotifyAdminEditsToggle');
  const audienceSelect = container.querySelector('#infoNotifyAudienceSelect');
  const statusEl = container.querySelector('#infoNotifyStatus');
  const testBtn = container.querySelector('#btnTestInfographicNotification');
  const testResultEl = container.querySelector('#infoNotifyTestResult');

  const saveSettings = async () => {
    statusEl.textContent = 'جارٍ الحفظ…';
    const payload = {
      enabled: masterToggle.checked,
      sound: soundToggle.checked,
      desktop: desktopToggle.checked,
      audience: audienceSelect.value,
      notifyAdminEdits: adminEditsToggle.checked
    };
    const saved = await window.QNA.saveAdminInfographicNotificationsSettings(payload);
    if (!saved) {
      statusEl.textContent = '⚠️ فشل الحفظ';
      return;
    }
    masterToggle.checked = saved.enabled !== false;
    masterText.textContent = saved.enabled !== false ? 'التنبيهات مفعّلة' : 'التنبيهات معطّلة';
    optionsGroup.style.opacity = saved.enabled !== false ? '1' : '0.5';
    optionsGroup.style.pointerEvents = saved.enabled !== false ? 'auto' : 'none';
    if (adminEditsToggle) adminEditsToggle.checked = Boolean(saved.notifyAdminEdits);
    statusEl.textContent = '✅ تم الحفظ';
    setTimeout(() => { if (statusEl.textContent === '✅ تم الحفظ') statusEl.textContent = ''; }, 3000);
  };

  masterToggle.addEventListener('change', () => {
    masterText.textContent = masterToggle.checked ? 'التنبيهات مفعّلة' : 'التنبيهات معطّلة';
    optionsGroup.style.opacity = masterToggle.checked ? '1' : '0.5';
    optionsGroup.style.pointerEvents = masterToggle.checked ? 'auto' : 'none';
    saveSettings();
  });

  soundToggle.addEventListener('change', saveSettings);
  desktopToggle.addEventListener('change', saveSettings);
  if (adminEditsToggle) adminEditsToggle.addEventListener('change', saveSettings);
  audienceSelect.addEventListener('change', saveSettings);

  testBtn.addEventListener('click', async () => {
    testBtn.disabled = true;
    testResultEl.textContent = 'جارٍ إرسال التنبيه التجريبي…';
    const res = await window.QNA.sendAdminTestInfographicNotification({
      headline: 'مؤشرات بورصة قطر اليومية (تجربة تنبيه)'
    });
    testBtn.disabled = false;
    if (!res) {
      testResultEl.textContent = '⚠️ تعذر إرسال التنبيه التجريبي';
      return;
    }
    testResultEl.textContent = `✅ تم إرسال التنبيه إلى ${res.delivered || 0} صفحة مفتوحة`;
  });
};
