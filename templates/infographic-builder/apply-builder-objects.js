// v3.11.19 — Free objects hidden with «<key>Hidden» ('1' / true), like a text box.
export function applyBuilderObjects(values = {}) {
  for (const el of document.querySelectorAll('#builderDecor .builder-object[data-object-key]')) {
    const v = values[el.dataset.objectKey + 'Hidden'];
    el.classList.toggle('is-hidden', v === true || v === '1');
  }
}
