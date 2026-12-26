// v3.11.46 — Hasan (2026-10-19): «موضع الصورة الأفقي» — moves the photo left / right inside the circle
// (value '<key>OffsetX' px, read by templates/infographic-builder/apply-builder-portrait-styles.js). Placed right
// under the vertical slider, whose label becomes «موضع الصورة العمودي». Same range and saving as the vertical one
// (change-infographic-image-offset.js): -200…200 px, kept in window.infographicValues, pushed to the preview.
// Returns the row (or null when the vertical row is missing).
function renderBuilderPortraitOffsetX(key) {
  const vertical = document.getElementById('info_image_offset_row_' + key);
  if (!vertical) { console.warn('[QNA] vertical offset row missing for', key); return null; }
  const vLabel = vertical.querySelector('label');
  if (vLabel) vLabel.textContent = 'موضع الصورة العمودي';
  document.getElementById('info_image_offset_x_row_' + key)?.remove();
  const row = document.createElement('div');
  row.id = 'info_image_offset_x_row_' + key;
  row.className = 'infographic-image-offset-row';
  row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:6px';
  const label = document.createElement('label');
  label.htmlFor = 'info_image_offset_x_' + key;
  label.textContent = 'موضع الصورة الأفقي';
  label.style.cssText = 'font-size:12px;color:#8a1538;white-space:nowrap';
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.id = 'info_image_offset_x_' + key;
  slider.min = '-200';
  slider.max = '200';
  slider.step = '1';
  slider.style.cssText = 'flex:1';
  slider.value = String(Number(window.infographicValues?.[key + 'OffsetX']) || 0);
  slider.setAttribute('aria-label', 'موضع الصورة أفقياً');
  const readout = document.createElement('span');
  readout.id = 'info_image_offset_x_value_' + key;
  readout.textContent = slider.value + 'px';
  readout.style.cssText = 'font-size:12px;min-width:42px;text-align:left;color:#555';
  slider.addEventListener('input', () => {
    const value = Math.min(200, Math.max(-200, Math.round(Number(slider.value) || 0)));
    window.infographicValues ||= {};
    window.infographicValues[key + 'OffsetX'] = value;
    const id = window.state?.template;
    if (id) { window.infographicValuesByTemplate ||= {}; window.infographicValuesByTemplate[id] = { ...window.infographicValues }; }
    readout.textContent = value + 'px';
    const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
    if (api?.setAll) api.setAll(window.infographicValues);
  });
  row.append(label, slider, readout);
  vertical.after(row);
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderPortraitOffsetX = renderBuilderPortraitOffsetX;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderPortraitOffsetX;
