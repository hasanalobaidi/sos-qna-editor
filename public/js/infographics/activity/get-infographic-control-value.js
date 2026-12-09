// v3.11.16 — The value a control now holds, as the info bot shows it: typed text, the chosen option's
// text, ✓ / ✗ for a switch, the slider number, the uploaded file names, the colour.
function getInfographicControlValue(el) {
  if (!el || !el.tagName) return '';
  const tag = el.tagName.toLowerCase();
  const type = String(el.type || '').toLowerCase();
  const cut = (text) => String(text || '').replace(/\s+/g, ' ').trim().slice(0, 200000); // v3.14.83: the whole typed / pasted text (was 300 characters)
  if (tag === 'select') {
    const option = el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex] : null;
    return cut(option ? option.textContent : el.value);
  }
  if (tag === 'input' && type === 'file') return cut(Array.from(el.files || []).map((file) => file.name).join('، '));
  if (tag === 'input' && type === 'checkbox') return el.checked ? '✓' : '✗';
  if (tag === 'input' && type === 'radio') return el.checked ? cut(el.value) : '';
  if (tag === 'input' || tag === 'textarea') return cut(el.value);
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicControlValue = getInfographicControlValue;
}
