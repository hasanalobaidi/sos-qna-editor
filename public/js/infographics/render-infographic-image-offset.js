// Renders the «موضع الصورة» up/down control, directly under «حجم الصورة».
//
// Rendered ONLY for image fields whose meta.json says "supportsOffsetY": true.
// That gate is deliberate: a slider on a template that does not read the value is
// indistinguishable from a broken one, which is exactly the bug this section kept
// hitting. Adding it to another template is a one-line meta change plus a setter
// in that template.
//
// The value is a pixel offset kept in window.infographicValues under '<key>OffsetY',
// so it rides to the preview inside infographicFields with no extra plumbing.
function renderInfographicImageOffset(parent, key, field) {
  if (!parent || !field || !field.supportsOffsetY) return null;

  const existing = document.getElementById('info_image_offset_row_' + key);
  if (existing) existing.remove();

  const row = document.createElement('div');
  row.id = 'info_image_offset_row_' + key;
  row.className = 'infographic-image-offset-row';
  row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:6px';

  const label = document.createElement('label');
  label.htmlFor = 'info_image_offset_' + key;
  label.textContent = 'موضع الصورة';
  label.style.cssText = 'font-size:12px;color:#8a1538;white-space:nowrap';

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.id = 'info_image_offset_' + key;
  slider.dataset.field = key;
  slider.min = '-200';
  slider.max = '200';
  slider.step = '1';
  slider.style.cssText = 'flex:1';
  slider.value = String(window.QNA?.getInfographicImageOffset?.(key) ?? 0);
  slider.setAttribute('aria-label', 'موضع ' + (field.label || 'الصورة') + ' عمودياً');

  const readout = document.createElement('span');
  readout.id = 'info_image_offset_value_' + key;
  readout.textContent = slider.value + 'px';
  readout.style.cssText = 'font-size:12px;min-width:42px;text-align:left;color:#555';

  slider.addEventListener('input', window.changeInfographicImageOffset);

  row.append(label, slider, readout);
  parent.append(row);
  return row;
}
window.renderInfographicImageOffset = renderInfographicImageOffset;
window.QNA ||= {};
window.QNA.renderInfographicImageOffset = renderInfographicImageOffset;
