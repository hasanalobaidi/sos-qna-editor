// Renders the horizontal position slider under a generated template's field when declared in meta.json.
export function renderFieldHorizontalSlider(row, name, field, values, onChange) {
  const slider = field && field.horizontalSlider;
  if (!slider) return;
  const key = slider.valueKey || `${name}XOffset`;
  const min = Number.isFinite(Number(slider.min)) ? Number(slider.min) : -100;
  const max = Number.isFinite(Number(slider.max)) ? Number(slider.max) : 100;
  const contentLang = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function')
    ? window.QNA.getContentLanguage()
    : 'ar';
  const isEnglish = (contentLang && contentLang !== 'ar' && contentLang !== 'fa' && contentLang !== 'ur') ||
    (typeof document !== 'undefined' && document.body && document.body.classList.contains('ui-en'));

  const rawStart = parseFloat(values[key]) || 0;
  const start = Math.max(min, Math.min(max, Math.round(rawStart)));
  if (start) values[key] = start; else delete values[key];

  const wrap = document.createElement('div');
  wrap.className = 'photo-height-row generated-horizontal-slider';
  wrap.style.cssText = 'border-top:none;padding-top:0;margin-top:12px;';

  const label = document.createElement('label');
  label.className = 'field-label';
  const title = document.createElement('span');
  title.textContent = isEnglish ? (slider.labelEn || 'Move horizontally') : (slider.label || 'تحريك أفقياً');
  const readout = document.createElement('span');
  readout.className = 'field-hint';
  readout.textContent = start === 0 ? '0' : `${start > 0 ? '◀' : '▶'} ${Math.abs(start)}px`;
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
  const rightSpan = document.createElement('span');
  rightSpan.textContent = isEnglish ? '◀ Left' : '▶ يمين';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn btn-ghost btn-sm';
  reset.textContent = isEnglish ? 'Design position' : 'الوضع الأصلي';
  const leftSpan = document.createElement('span');
  leftSpan.textContent = isEnglish ? 'Right ▶' : 'يسار ◀';
  hints.append(rightSpan, reset, leftSpan);

  input.addEventListener('input', () => {
    const value = Math.max(min, Math.min(max, Math.round(parseFloat(input.value) || 0)));
    input.value = String(value);
    if (value) values[key] = value; else delete values[key];
    readout.textContent = value === 0 ? '0' : `${value > 0 ? '◀' : '▶'} ${Math.abs(value)}px`;
    onChange();
  });

  reset.addEventListener('click', (event) => {
    event.preventDefault();
    input.value = '0';
    delete values[key];
    readout.textContent = '0';
    onChange();
  });

  wrap.append(label, input, hints);
  row.appendChild(wrap);
}
