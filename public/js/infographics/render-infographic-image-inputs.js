function renderInfographicImageInputs(container, meta) {
  if (!container) return;
  const existingWrap = document.getElementById('infographicImageInputsWrap');
  if (existingWrap) existingWrap.remove();

  if (!meta || !meta.fields) return;

  const imageFields = Object.entries(meta.fields).filter(([, f]) => f.type === 'image');
  if (imageFields.length === 0) return;

  const wrap = document.createElement('div');
  wrap.id = 'infographicImageInputsWrap';
  wrap.className = 'infographic-image-inputs-wrap';

  for (const [key, field] of imageFields) {
    const label = document.createElement('label'); label.textContent = field.label;
    label.style.cssText = 'display:block;margin-top:16px;font-weight:bold;color:#8A1538';
    const input = document.createElement('input'); input.type = 'file';
    input.accept = 'image/jpeg,image/png,image/webp,application/pdf,.jpg,.jpeg,.png,.webp,.pdf'; // v3.14.115 (Hasan): only JPG / PNG / WEBP / PDF
    input.id = 'info_image_' + key; input.dataset.field = key;
    label.htmlFor = input.id; input.hidden = true;
    input.addEventListener('change', window.uploadInfographicImage);
    const status = document.createElement('div'); status.id = 'info_image_status_' + key;
    status.setAttribute('aria-live','polite'); status.style.fontSize = '12px';
    status.textContent = window.infographicValues?.[key] ? 'تم اختيار صورة' : '';
    const box = document.createElement('div'); box.style.cssText = 'position:relative;margin-top:6px';
    const zone = document.createElement('label'); zone.htmlFor = input.id; zone.className = 'dropzone';
    zone.style.cssText = 'padding:12px;min-height:150px';
    const hint = document.createElement('span'); hint.id = 'info_image_hint_' + key; hint.className = 'dropzone-text'; hint.textContent = '📷 اضغط لاختيار صورة (PNG, PSD, PDF, EPS)';
    const viewport = document.createElement('span'); viewport.id = 'info_image_viewport_' + key;
    const preview = document.createElement('img'); preview.id = 'info_image_preview_' + key; preview.alt = field.label;
    viewport.append(preview); zone.append(input,hint,viewport);
    const remove = document.createElement('button'); remove.type = 'button'; remove.id = 'info_image_remove_' + key;
    remove.dataset.field = key; remove.textContent = '×'; remove.title = 'حذف ' + field.label; remove.setAttribute('aria-label', remove.title);
    remove.style.cssText = 'position:absolute;top:8px;left:8px;z-index:2;width:30px;height:30px;border:0;border-radius:50%;background:#8A1538;color:white;font-size:24px;line-height:1;cursor:pointer';
    remove.addEventListener('click', window.removeInfographicImage);
    box.append(zone,remove); wrap.append(label,box,status);
    // Size control for the portrait PNG, directly under its own input:
    // the infographic section deliberately has no canvas sliders.
    window.renderInfographicImageScale?.(wrap, key, field);
    // Vertical nudge, only for fields whose meta declares supportsOffsetY.
    window.renderInfographicImageOffset?.(wrap, key, field);
    window.updateInfographicImagePreview(key);
  }

  container.append(wrap);
}
window.renderInfographicImageInputs = renderInfographicImageInputs;
