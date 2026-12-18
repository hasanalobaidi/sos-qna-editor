// v3.10.63 — size / vertical / horizontal sliders under an infographic text field.
//
// Driven by meta.json: a field with
//   "textControls": { "scale": 20, "x": 20, "y": 20 }
// gets three sliders right under its textarea:
//   size        100 ± scale %   → '<key>Scale' (percent, default 100)
//   vertical      0 ± y %       → '<key>Y'     (percent of the text box's own height, + = down)
//   horizontal    0 ± x %       → '<key>X'     (percent of the text box's own width,  + = right)
// The values live in window.infographicValues like every other field, so they reach the
// preview through setAll() and the export through infographicFields with no extra plumbing.
// Labels follow the template's direction (meta.orientation "ltr" → English).
function renderInfographicTextControls(container, meta) {
  if (!container || !meta || !meta.fields) return;
  const isLtr = meta.orientation === 'ltr';
  const values = window.infographicValues || {};

  for (const [key, field] of Object.entries(meta.fields)) {
    const spec = field && field.textControls;
    if (!spec) continue;
    const input = container.querySelector('#info_field_' + key);
    if (!input) { console.warn('[QNA] renderInfographicTextControls: input missing for', key); continue; }

    const old = document.getElementById('info_text_controls_' + key);
    if (old) old.remove();

    const box = document.createElement('div');
    box.id = 'info_text_controls_' + key;
    box.className = 'infographic-text-controls';
    box.style.cssText = 'margin:6px 0 4px;padding:8px 10px;border:1px dashed #d8b7c3;border-radius:8px;background:#fdf8fa';

    const rows = [
      { suffix: 'Scale', range: Number(spec.scale) || 0, base: 100, unit: '%', label: isLtr ? 'Font size' : 'حجم الخط' },
      { suffix: 'Y', range: Number(spec.y) || 0, base: 0, unit: '%', label: isLtr ? 'Vertical (up / down)' : 'الموضع العمودي (أعلى / أسفل)' },
      { suffix: 'X', range: Number(spec.x) || 0, base: 0, unit: '%', label: isLtr ? 'Horizontal (left / right)' : 'الموضع الأفقي (يسار / يمين)' }
    ];

    for (const r of rows) {
      if (!(r.range > 0)) continue;
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:8px;margin:3px 0';

      const label = document.createElement('label');
      label.htmlFor = 'info_text_control_' + key + r.suffix;
      label.textContent = r.label;
      label.style.cssText = 'font-size:12px;color:#8A1538;white-space:nowrap;min-width:120px';

      const slider = document.createElement('input');
      slider.type = 'range';
      slider.id = 'info_text_control_' + key + r.suffix;
      // Not data-field: the export collects every [data-field] element in this panel as a
      // text value (attach-infographic-export-fields.js), which would overwrite the quote.
      slider.dataset.textControlField = key;
      slider.dataset.control = r.suffix;
      slider.dataset.base = String(r.base);
      slider.dataset.range = String(r.range);
      slider.dataset.unit = r.unit;
      slider.min = String(r.base - r.range);
      slider.max = String(r.base + r.range);
      slider.step = '1';
      // Always left-to-right, so dragging right moves the text right / makes it bigger,
      // whatever the interface direction is.
      slider.dir = 'ltr';
      slider.style.cssText = 'flex:1';
      const saved = Number(values[key + r.suffix]);
      slider.value = String(values[key + r.suffix] === '' || values[key + r.suffix] == null || !Number.isFinite(saved) ? r.base : saved);

      const readout = document.createElement('span');
      readout.id = 'info_text_control_value_' + key + r.suffix;
      readout.style.cssText = 'font-size:12px;min-width:44px;text-align:left;color:#555;direction:ltr';
      const shown = Number(slider.value);
      readout.textContent = r.suffix === 'Scale' ? shown + '%' : (shown > 0 ? '+' : '') + shown + '%';

      slider.addEventListener('input', event => window.QNA?.changeInfographicTextControl?.(event));
      slider.addEventListener('dblclick', event => {
        event.currentTarget.value = event.currentTarget.dataset.base;
        window.QNA?.changeInfographicTextControl?.(event);
      });
      slider.title = isLtr ? 'Double-click to reset' : 'انقر مرتين للإرجاع';

      row.append(label, slider, readout);
      box.append(row);
    }
    input.after(box);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextControls = renderInfographicTextControls;
}
