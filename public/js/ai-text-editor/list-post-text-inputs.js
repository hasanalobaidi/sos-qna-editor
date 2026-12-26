// «✨ تحرير النص AI» — every text field of the open post that is printed on it (v3.14.241, Hasan: «can see all text boxes»):
// [{ key, input, label }]. headline / t2, the caller fields of the phone-call posts, and the fields a template builds itself
// (statements, the Amir's X post, Builder templates; key = field_<name>). Fields the template does not show are left out.
function listPostTextInputs() {
  if (document.body.classList.contains('qnd-website-template')) return []; // website pictures have no text (hidden by CSS only)
  const text = window.QNA.getLogoRemoverText;
  const fixed = { t2: 't2Input', headline: 'headlineInput', callT1: 'callT1Input', callT2: 'callT2Input', callT3: 'callT3Input', exT1: 'exT1Input', exT2: 'exT2Input', exT3: 'exT3Input' };
  const shown = (input) => Boolean(input) && !input.disabled && !input.closest('[hidden], .is-hidden');
  const list = Object.keys(fixed).map((key) => {
    const input = document.getElementById(fixed[key]);
    const name = document.getElementById(`${key}Label`); // caller fields
    return { key, input, label: name ? name.textContent.trim() : text(key) };
  });
  document.querySelectorAll('#generatedFieldsSection textarea[data-field-name]').forEach((input) => {
    const key = `field_${input.dataset.fieldName}`;
    if (!/^field_[\w-]{1,50}$/.test(key)) return;
    const name = input.parentElement.querySelector('label');
    list.push({ key, input, label: (name && name.textContent.trim()) || input.dataset.fieldName });
  });
  return list.filter((one) => shown(one.input)).slice(0, 20);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listPostTextInputs = listPostTextInputs;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listPostTextInputs;
