window.QNA = window.QNA || {};

// v3.10.47 — Admin box «صيغة الحفظ / التصدير»: the admin picks the export format for all editors
// (default PNG) and whether the PNG/JPG/WebP picker is shown in the editor (default hidden).
window.QNA.renderAdminExportFormatPanel = async function renderAdminExportFormatPanel(container) {
  if (!container) return;
  container.innerHTML = '<div class="amir-watch-panel" dir="rtl">جارٍ التحميل…</div>';

  const loaded = typeof window.QNA.fetchExportFormatSettings === 'function'
    ? await window.QNA.fetchExportFormatSettings() : null;
  const current = loaded || { format: 'png', showPicker: false };
  const sel = (v) => (current.format === v ? 'selected' : '');

  container.innerHTML = `
    <div class="amir-watch-panel" dir="rtl">
      <h3>🖼️ صيغة الحفظ / التصدير</h3>
      <div class="amir-note" style="margin-bottom:14px;">
        ℹ️ الصيغة التي يُحفظ بها كل تصدير لجميع المحررين. الافتراضي <b>PNG</b> وخيارات الصيغة مخفية عن الجميع.
        ${loaded ? '' : '<br><b style="color:#d97706;">⚠️ تعذر تحميل الإعداد الحالي — المعروض هو الافتراضي.</b>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <label for="exportFormatSelect">📁 الصيغة:</label>
        <select id="exportFormatSelect" style="padding:4px 8px;border-radius:4px;background:#1e222b;color:#fff;border:1px solid #444;">
          <option value="png" ${sel('png')}>PNG (الافتراضي)</option>
          <option value="jpg" ${sel('jpg')}>JPG</option>
          <option value="webp" ${sel('webp')}>WebP</option>
        </select>
        <span id="exportFormatStatus" style="color:#666;font-size:13px;margin-right:auto;"></span>
      </div>
      <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
        <input type="checkbox" id="exportFormatShowPickerToggle" ${current.showPicker === true ? 'checked' : ''}>
        <span>👁️ إظهار اختيار الصيغة (PNG / JPG / WebP) للمحررين في شريط الأدوات</span>
      </label>
    </div>
  `;

  const formatSelect = container.querySelector('#exportFormatSelect');
  const pickerToggle = container.querySelector('#exportFormatShowPickerToggle');
  const statusEl = container.querySelector('#exportFormatStatus');

  const save = async () => {
    statusEl.textContent = 'جارٍ الحفظ…';
    const saved = await window.QNA.saveAdminExportFormatSettings({
      format: formatSelect.value,
      showPicker: pickerToggle.checked
    });
    if (!saved) {
      statusEl.textContent = '⚠️ فشل الحفظ';
      return;
    }
    formatSelect.value = saved.format;
    pickerToggle.checked = saved.showPicker === true;
    statusEl.textContent = '✅ تم الحفظ — يُطبَّق فوراً على الصفحات المفتوحة';
    setTimeout(() => { if (statusEl.textContent.indexOf('✅') === 0) statusEl.textContent = ''; }, 3500);
  };

  formatSelect.addEventListener('change', save);
  pickerToggle.addEventListener('change', save);
};
