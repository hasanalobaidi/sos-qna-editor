// Renders an image frame height slider in the generated fields panel when enabled on a field.
export function renderFieldFrameHeightSlider(row, name, field, values, onChange) {
  const slider = field && field.frameHeightSlider;
  if (!slider) return;
  const key = slider.valueKey || `${name}FrameHeight`;
  const min = Number(slider.min) || 260;
  const max = Number(slider.max) || 950;
  const base = Number(slider.default) || Math.round((min + max) / 2);
  const contentLang = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function')
    ? window.QNA.getContentLanguage()
    : 'ar';
  const isEnglish = (contentLang && contentLang !== 'ar' && contentLang !== 'fa' && contentLang !== 'ur') ||
    (typeof document !== 'undefined' && document.body && document.body.classList.contains('ui-en'));

  const rawVal = values[key] == null ? base : (parseFloat(values[key]) || base);
  const start = Math.max(min, Math.min(max, Math.round(rawVal)));
  if (start !== base) values[key] = start; else delete values[key];

  const wrap = document.createElement('div');
  wrap.className = 'photo-height-row generated-frame-height-slider';
  wrap.style.cssText = 'border-top:none;padding-top:0;margin-top:12px;';

  const label = document.createElement('label');
  label.className = 'field-label';
  const title = document.createElement('span');
  title.textContent = isEnglish ? (slider.labelEn || 'Image frame height') : (slider.label || 'ارتفاع إطار الصورة');
  const readout = document.createElement('span');
  readout.className = 'field-hint';
  readout.textContent = `${start}px`;
  label.append(title, readout);

  const input = document.createElement('input');
  input.type = 'range';
  input.min = String(min);
  input.max = String(max);
  input.step = '1';
  input.value = String(start);
  input.setAttribute('aria-label', title.textContent);
  input.dataset.generatedSlider = key;

  const hints = document.createElement('div');
  hints.className = 'row';
  hints.setAttribute('data-ui-dir', '');
  hints.style.cssText = 'justify-content:space-between;align-items:center;gap:8px;font-size:12px;opacity:.75;';
  const small = document.createElement('span');
  small.textContent = `${min}px`;
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn btn-ghost btn-sm';
  reset.textContent = isEnglish ? `Default (${base}px)` : `الارتفاع الأصلي (${base}px)`;
  const large = document.createElement('span');
  large.textContent = `${max}px`;
  hints.append(small, reset, large);

  input.addEventListener('input', () => {
    const value = Math.max(min, Math.min(max, Math.round(parseFloat(input.value) || base)));
    input.value = String(value);
    if (value !== base) values[key] = value; else delete values[key];
    readout.textContent = `${value}px`;
    onChange();
  });

  reset.addEventListener('click', (event) => {
    event.preventDefault();
    input.value = String(base);
    delete values[key];
    readout.textContent = `${base}px`;
    onChange();
  });

  wrap.append(label, input, hints);
  row.appendChild(wrap);
}
