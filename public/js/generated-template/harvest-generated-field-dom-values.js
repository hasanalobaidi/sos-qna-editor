// Harvests live values from active DOM input elements in the generated fields panel.
//
// When language switches occur or the panel is refreshed, any text typed or pasted
// by the user that is present in the DOM elements must be saved into the shared store
// before the container is re-rendered, ensuring no text is ever lost.
export function harvestGeneratedFieldDomValues(container, values) {
  if (!container || !values) return values;
  const elements = container.querySelectorAll('[data-field-name]');
  for (const el of elements) {
    const fieldName = el.dataset.fieldName;
    if (!fieldName) continue;
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
      if (typeof el.value === 'string' && el.value.trim() !== '') {
        values[fieldName] = el.value;
      }
    }
  }
  return values;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.harvestGeneratedFieldDomValues = harvestGeneratedFieldDomValues;
}
