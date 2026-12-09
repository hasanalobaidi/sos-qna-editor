// v3.10.63 — handles a drag on one of the text-field sliders made by
// renderInfographicTextControls: clamps to the slider's own range, stores the value as
// '<field><Scale|X|Y>' in window.infographicValues (and the per-template copy), updates the
// readout and pushes the values into the preview frame — the same path every field uses.
function changeInfographicTextControl(event) {
  const slider = event && event.currentTarget;
  if (!slider || !slider.dataset || !slider.dataset.textControlField || !slider.dataset.control) return;
  const base = Number(slider.dataset.base) || 0;
  const range = Number(slider.dataset.range) || 0;
  const value = Math.min(base + range, Math.max(base - range, Math.round(Number(slider.value) || base)));
  const key = slider.dataset.textControlField + slider.dataset.control;

  window.infographicValues = window.infographicValues || {};
  window.infographicValues[key] = value;
  const id = window.state && window.state.template;
  if (id) {
    window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
    window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  }

  const readout = document.getElementById('info_text_control_value_' + key);
  if (readout) readout.textContent = slider.dataset.control === 'Scale' ? value + '%' : (value > 0 ? '+' : '') + value + '%';

  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api && typeof api.setAll === 'function') api.setAll(window.infographicValues);

  // Protection area: a template that limits this text publishes the values it really used
  // (window.QNA._textControlsApplied[field]). The sliders stop there, and the stored values
  // follow, so the export shows exactly what the preview shows.
  const field = slider.dataset.textControlField;
  const applied = api && api._textControlsApplied && api._textControlsApplied[field];
  const box = document.getElementById('info_text_controls_' + field);
  if (!applied) { if (box) box.dataset.limited = ''; return; }
  for (const control of ['Scale', 'X', 'Y']) {
    const used = Number(applied[control]);
    const s = document.getElementById('info_text_control_' + field + control);
    if (!s || !Number.isFinite(used) || Number(s.value) === used) continue;
    s.value = String(used);
    window.infographicValues[field + control] = used;
    const out = document.getElementById('info_text_control_value_' + field + control);
    if (out) out.textContent = control === 'Scale' ? used + '%' : (used > 0 ? '+' : '') + used + '%';
  }
  if (id) window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  let hint = document.getElementById('info_text_controls_hint_' + field);
  if (box && !hint) {
    hint = document.createElement('div');
    hint.id = 'info_text_controls_hint_' + field;
    hint.style.cssText = 'font-size:11.5px;color:#8A1538;margin-top:4px';
    box.append(hint);
  }
  if (hint) {
    const en = document.getElementById('previewFrame')?.contentDocument?.documentElement?.lang?.startsWith('en');
    hint.textContent = applied.limited
      ? (en ? '🛡️ Stopped at the protection area (20 px from other text and boxes).' : '🛡️ توقّف عند حدّ منطقة الحماية (20 بكسل من النصوص والمربعات الأخرى).')
      : '';
    hint.style.display = applied.limited ? 'block' : 'none';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.changeInfographicTextControl = changeInfographicTextControl;
}
