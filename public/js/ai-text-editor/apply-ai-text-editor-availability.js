// «✨ تحرير النص AI» — on every post template that has a text field (v3.14.241, Hasan: «show everywhere»): right below «مقاس الرئيسي», or,
// when the template has its own fields instead of a headline, right below those. Hidden without any text field and on infographics.
// It moves only when its place changes, so typing in its chat is never interrupted.
function applyAiTextEditorAvailability(templateId) {
  const section = typeof document === 'undefined' ? null : document.getElementById('aiTextEditorSection');
  if (!section) return;
  const QNA = window.QNA;
  let home = document.getElementById('aiTextEditorHome'); // remembers the place below «مقاس الرئيسي»
  if (!home) {
    home = document.createElement('span');
    home.id = 'aiTextEditorHome';
    home.hidden = true;
    section.before(home);
  }
  const isInfographic = Boolean(typeof QNA.isInfographicTemplate === 'function' && QNA.isInfographicTemplate(String(templateId || '').trim()));
  const keys = isInfographic ? [] : QNA.listPostTextInputs().map((one) => one.key);
  if (section.hidden !== !keys.length) section.hidden = !keys.length;
  const above = keys.length && !keys.includes('headline') ? document.getElementById('generatedFieldsSection') : home;
  if (above.nextElementSibling !== section) above.after(section);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyAiTextEditorAvailability = applyAiTextEditorAvailability;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyAiTextEditorAvailability;
