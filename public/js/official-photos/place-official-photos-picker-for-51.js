// v3.14.197 (Hasan, 2026-12-18): on the 51 post templates the «🖼️ الصور الرسمية» picker sits
// right above «استوديو التصميم» (.logo-editor-section) in the right panel.
// Other templates are placed by applyOfficialPortraitsLayout (right below the portraits box).
function placeOfficialPhotosPickerFor51(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  if (!id.startsWith('new-templates-51')) return;
  const picker = document.getElementById('officialPhotosSection');
  const tools = document.querySelector('.panel-image-settings .logo-editor-section');
  if (!picker || !tools) return;
  if (tools.previousElementSibling !== picker) tools.insertAdjacentElement('beforebegin', picker);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.placeOfficialPhotosPickerFor51 = placeOfficialPhotosPickerFor51;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = placeOfficialPhotosPickerFor51;
}
