// Renders the «حجم الصورة» scale control that sits directly under an infographic
// image input in the right panel.
//
// Portrait PNG cut-outs arrive at wildly different crops, so the circle needs a
// size control of its own. The infographic section has no canvas sliders
// (apply-infographic-image-controls.js hides them), which is why the control
// lives in the panel next to the input it belongs to rather than over the preview.
//
// The value is a percentage kept in window.infographicValues under '<key>Scale',
// so it rides to the preview inside infographicFields with no extra plumbing.
function renderInfographicImageScale(parent, key, field) {
  if (!parent) return null;

  const existing = document.getElementById('info_image_scale_row_' + key);
  if (existing) existing.remove();

  const row = document.createElement('div');
  row.id = 'info_image_scale_row_' + key;
  row.className = 'infographic-image-scale-row';
  row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:8px';

  const label = document.createElement('label');
  label.htmlFor = 'info_image_scale_' + key;
  label.textContent = 'حجم الصورة';
  label.style.cssText = 'font-size:12px;color:#8A1538;white-space:nowrap';

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.id = 'info_image_scale_' + key;
  slider.dataset.field = key;
  slider.min = '50';
  slider.max = '250';
  slider.step = '1';
  slider.style.cssText = 'flex:1';
  slider.value = String(window.QNA?.getInfographicImageScale?.(key) ?? 100);
  slider.setAttribute('aria-label', 'حجم ' + ((field && field.label) || 'الصورة'));

  const readout = document.createElement('span');
  readout.id = 'info_image_scale_value_' + key;
  readout.textContent = slider.value + '%';
  readout.style.cssText = 'font-size:12px;min-width:42px;text-align:left;color:#555';

  slider.addEventListener('input', window.changeInfographicImageScale);

  row.append(label, slider, readout);
  parent.append(row);
  return row;
}
window.renderInfographicImageScale = renderInfographicImageScale;
window.QNA ||= {};
window.QNA.renderInfographicImageScale = renderInfographicImageScale;
