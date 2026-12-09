import { resolveImageToggleOption } from './resolve-image-toggle-option.js';

// One mutually exclusive, keyboard-accessible pair; selection lives in the existing field store.
export function renderImageToggleField(row, name, field, values, onChange) {
  const group = document.createElement('div');
  group.className = 'generated-image-toggle';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', field.label || name);
  group.style.cssText = 'display:flex;gap:8px;margin:8px 0;';
  const selected = resolveImageToggleOption(field, values[name]);
  values[name] = selected.value;
  for (const option of field.imageOptions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.textContent = option.label;
    button.dataset.value = option.value;
    button.setAttribute('aria-pressed', String(option.value === selected.value));
    button.style.cssText = 'flex:1;padding:10px;border:2px solid #8a1538;';
    button.style.backgroundColor = option.value === selected.value ? '#8a1538' : '#ffffff';
    button.style.color = option.value === selected.value ? '#ffffff' : '#8a1538';
    button.addEventListener('click', () => {
      values[name] = option.value;
      for (const peer of group.children) {
        const active = peer.dataset.value === option.value;
        peer.setAttribute('aria-pressed', String(active));
        peer.style.backgroundColor = active ? '#8a1538' : '#ffffff';
        peer.style.color = active ? '#ffffff' : '#8a1538';
      }
      onChange();
    });
    group.appendChild(button);
  }
  row.appendChild(group);
}
