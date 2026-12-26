// The «إظهار اللقب» checkbox above a generated template's text box.
//
// Drawn only for a field whose meta.json carries `hideToggle`. Ticked (the default) means the
// field is part of the post; unticked hides it on the canvas and puts its box away, so nobody
// types into a field that is not being drawn. The state lives in the shared field store under
// `valueKey` as the HIDDEN flag, so it is archived with the post and a post that never touched it
// carries nothing at all.
export function renderFieldVisibilityToggle(row, name, field, values, onChange, input) {
  const toggle = field.hideToggle;
  const key = toggle.valueKey || `${name}Hidden`;
  const contentLang = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function')
    ? window.QNA.getContentLanguage()
    : 'ar';
  const isEnglish = (contentLang && contentLang !== 'ar' && contentLang !== 'fa' && contentLang !== 'ur') ||
    (typeof document !== 'undefined' && document.body && document.body.classList.contains('ui-en'));

  const wrap = document.createElement('label');
  wrap.className = 'generated-field-toggle';
  wrap.style.cssText = 'display:flex;align-items:center;gap:8px;margin:2px 0 8px;font-size:13px;cursor:pointer;';

  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = !(values[key] === true || values[key] === 'true');
  box.dataset.fieldToggle = key;
  box.style.cssText = 'width:16px;height:16px;accent-color:var(--qna-maroon, #801830);cursor:pointer;';

  const text = document.createElement('span');
  text.textContent = isEnglish ? (toggle.labelEn || `Show ${field.label || name}`) : (toggle.label || `إظهار ${field.label || name}`);

  const apply = () => {
    const shown = box.checked;
    if (shown) delete values[key]; else values[key] = true;
    if (input) {
      input.hidden = !shown;
      input.disabled = !shown;
      if (!shown) input.classList.remove('field-missing');
    }
    wrap.style.opacity = shown ? '1' : '0.65';
  };
  box.addEventListener('change', () => { apply(); onChange(); });
  apply();

  wrap.append(box, text);
  row.insertBefore(wrap, input || null);
}
