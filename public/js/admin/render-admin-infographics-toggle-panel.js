window.QNA = window.QNA || {};

// Admin card: one switch that enables/disables the main «الإنفوجرافيك» dropdown for every editor.
window.QNA.renderAdminInfographicsTogglePanel = async function renderAdminInfographicsTogglePanel(container) {
  if (!container) return;
  container.innerHTML = '<div class="amir-watch-panel" dir="rtl">جارٍ التحميل…</div>';
  const current = await window.QNA.fetchInfographicsEnabled();
  const enabled = current !== false;

  container.innerHTML = `
    <div class="amir-watch-panel" dir="rtl">
      <h3>📊 قسم الإنفوجرافيك</h3>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <label class="switch-label">
          <input type="checkbox" id="infographicsEnabledToggle" ${enabled ? 'checked' : ''}>
          <span class="switch-slider"></span>
        </label>
        <b id="infographicsEnabledText">${enabled ? 'مفعّل' : 'غير مفعّل'}</b>
        <span id="infographicsEnabledStatus" style="color:#666;font-size:13px;"></span>
      </div>
      <p style="margin:10px 0 0;color:#666;font-size:13px;">
        عند التعطيل تبقى قائمة «الإنفوجرافيك» ظاهرة في المحرر لكن باللون الرمادي وغير قابلة للاستخدام، لجميع المحررين فوراً.
      </p>
      ${current === null ? '<p style="margin:8px 0 0;color:#b00020;font-size:13px;">تعذّر قراءة الحالة من الخادم.</p>' : ''}
    </div>`;

  const toggle = container.querySelector('#infographicsEnabledToggle');
  const text = container.querySelector('#infographicsEnabledText');
  const status = container.querySelector('#infographicsEnabledStatus');
  toggle.addEventListener('change', async () => {
    const wanted = toggle.checked;
    toggle.disabled = true;
    status.textContent = 'جارٍ الحفظ…';
    const saved = await window.QNA.saveAdminInfographicsEnabled(wanted);
    toggle.disabled = false;
    if (saved === null) {
      toggle.checked = !wanted;
      status.textContent = '⚠️ فشل الحفظ';
      return;
    }
    toggle.checked = saved;
    text.textContent = saved ? 'مفعّل' : 'غير مفعّل';
    status.textContent = '✅ تم الحفظ';
  });
};
