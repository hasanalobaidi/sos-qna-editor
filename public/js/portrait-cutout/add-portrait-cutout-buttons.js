window.QNA = window.QNA || {};

// Adds a «✂️ إزالة الخلفية» button under every infographic image slot inside the container (once per slot).
window.QNA.addPortraitCutoutButtons = function addPortraitCutoutButtons(container) {
  if (!container) return;
  container.querySelectorAll('input[type="file"][id^="info_image_"]').forEach(input => {
    const key = input.dataset.field;
    if (!key || document.getElementById('info_cutout_btn_' + key)) return;
    const box = input.closest('.dropzone')?.parentElement;
    if (!box) return;
    const button = document.createElement('button');
    button.type = 'button'; button.id = 'info_cutout_btn_' + key; button.className = 'pc-open-btn';
    button.textContent = '✂️ إزالة الخلفية';
    button.title = 'إزالة خلفية الصورة وجعلها شفافة (بدون تعديل الوجه)';
    button.onclick = () => {
      if (!window.infographicValues?.[key]) {
        const status = document.getElementById('info_image_status_' + key);
        if (status) status.textContent = 'اختر صورة أولاً ثم اضغط «إزالة الخلفية»';
        return;
      }
      window.QNA.openPortraitCutoutDialog(key);
    };
    box.after(button);
  });
};
