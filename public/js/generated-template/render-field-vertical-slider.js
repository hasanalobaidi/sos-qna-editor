// The «تحريك نص التصريح عمودياً» slider under a generated template's text field.
//
// Drawn only for a field whose meta.json carries `verticalSlider`; the value is kept in the
// shared field store under `valueKey`, so it is archived with the post, reopens with it and
// travels to the export in `generatedFields` like any typed text - nothing new to plumb.
//
// Range -100..100 is a SHARE of the room between the design position and the protection lines
// (see apply-field-vertical-offset.js): every position is safe, and 0 is the design's own.
// The range follows the interface direction like the photo sliders: in Arabic -100 (up) sits on
// the right, so the «أعلى» and «أسفل» hints are laid out in the same flow order as the input.
export function renderFieldVerticalSlider(row, name, field, values, onChange) {
  const slider = field.verticalSlider;
  const key = slider.valueKey || `${name}YOffset`;
  const contentLang = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function')
    ? window.QNA.getContentLanguage()
    : 'ar';
  const isEnglish = (contentLang && contentLang !== 'ar' && contentLang !== 'fa' && contentLang !== 'ur') ||
    (typeof document !== 'undefined' && document.body && document.body.classList.contains('ui-en'));
  const clamp = value => Math.max(-100, Math.min(100, Math.round(parseFloat(value) || 0)));
  const start = clamp(values[key]);
  if (start) values[key] = start; else delete values[key];

  const wrap = document.createElement('div');
  wrap.className = 'photo-height-row generated-vertical-slider';
  wrap.style.cssText = 'border-top:none;padding-top:0;margin-top:12px;';

  const label = document.createElement('label');
  label.className = 'field-label';
  const title = document.createElement('span');
  title.textContent = isEnglish ? (slider.labelEn || 'Move text vertically') : (slider.label || 'تحريك النص عمودياً');
  const readout = document.createElement('span');
  readout.className = 'field-hint';
  label.append(title, readout);

  const input = document.createElement('input');
  input.type = 'range';
  input.min = '-100';
  input.max = '100';
  input.step = '1';
  input.value = String(start);
  input.setAttribute('aria-label', title.textContent);
  input.dataset.generatedSlider = key;

  const hints = document.createElement('div');
  hints.className = 'row';
  hints.setAttribute('data-ui-dir', '');
  hints.style.cssText = 'justify-content:space-between;align-items:center;gap:8px;font-size:12px;opacity:.75;';
  const up = document.createElement('span');
  up.textContent = isEnglish ? '▲ Up' : '▲ أعلى';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn btn-ghost btn-sm';
  reset.textContent = isEnglish ? 'Design position' : 'الوضع الأصلي';
  const down = document.createElement('span');
  down.textContent = isEnglish ? 'Down ▼' : 'أسفل ▼';
  hints.append(up, reset, down);

  const show = value => {
    readout.textContent = value === 0 ? '0' : `${value > 0 ? '▼' : '▲'} ${Math.abs(value)}%`;
  };
  const apply = raw => {
    const value = clamp(raw);
    input.value = String(value);
    if (value) values[key] = value; else delete values[key];
    show(value);
    onChange();
  };
  show(start);
  input.addEventListener('input', () => apply(input.value));
  reset.addEventListener('click', event => { event.preventDefault(); apply(0); });

  wrap.append(label, input, hints);
  row.appendChild(wrap);
}
