// The «حجم خط نص التصريح» slider under a generated template's text field.
//
// Drawn only for a field whose meta.json carries `fontSizeSlider`. The value (canvas px) lives in
// the shared field store under `valueKey`, so it is archived with the post, reopens with it and
// reaches the export in `generatedFields`, like the text itself. The default size is not stored:
// a post left at the design size carries no value and renders exactly as before.
//
// The size is where the text starts; a statement too long for its box is still shrunk to fit
// (apply-field-font-size.js), so the slider can never push text into the protection areas.
export function renderFieldFontSizeSlider(row, name, field, values, onChange) {
  const slider = field.fontSizeSlider;
  const key = slider.valueKey || `${name}FontSize`;
  const min = Number(slider.min) || 40;
  const max = Number(slider.max) || 64;
  const base = Number(slider.default) || Math.round((min + max) / 2);
  const contentLang = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function')
    ? window.QNA.getContentLanguage()
    : 'ar';
  const isEnglish = (contentLang && contentLang !== 'ar' && contentLang !== 'fa' && contentLang !== 'ur') ||
    (typeof document !== 'undefined' && document.body && document.body.classList.contains('ui-en'));
  const clamp = value => Math.max(min, Math.min(max, Math.round(parseFloat(value) || base)));
  const start = clamp(values[key] == null ? base : values[key]);
  if (start !== base) values[key] = start; else delete values[key];

  const wrap = document.createElement('div');
  wrap.className = 'photo-height-row generated-font-size-slider';
  wrap.style.cssText = 'border-top:none;padding-top:0;margin-top:12px;';

  const label = document.createElement('label');
  label.className = 'field-label';
  const title = document.createElement('span');
  title.textContent = isEnglish ? (slider.labelEn || 'Text size') : (slider.label || 'حجم الخط');
  const readout = document.createElement('span');
  readout.className = 'field-hint';
  // show-fitted-field-sizes.js writes the drawn size in here after every preview render.
  readout.dataset.sliderReadout = key;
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
  reset.textContent = isEnglish ? `Design size (${base}px)` : `الحجم الأصلي (${base}px)`;
  const large = document.createElement('span');
  large.textContent = `${max}px`;
  hints.append(small, reset, large);

  const show = value => { readout.textContent = `${value}px`; };
  const apply = raw => {
    const value = clamp(raw);
    input.value = String(value);
    if (value !== base) values[key] = value; else delete values[key];
    show(value);
    onChange();
  };
  show(start);
  input.addEventListener('input', () => apply(input.value));
  reset.addEventListener('click', event => { event.preventDefault(); apply(base); });

  wrap.append(label, input, hints);
  row.appendChild(wrap);
}
