// «تحرير الصورة AI» — shown on every post template (v3.14.241, Hasan: also the Amir ones), right ABOVE «الصور الرسمية» (v3.14.230, Hasan); where the
// Amir / ministers portraits box stands with it, above both; without them above «استوديو التصميم». Hidden on infographics. It moves only when its place changes, so typing in its chat is never interrupted.
function applyLogoRemoverAvailability(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  const section = document.getElementById('logoRemoverSection');
  if (!section) { console.warn('[QNA] logo remover section missing'); return; }
  const isInfographic = Boolean(window.QNA && typeof window.QNA.isInfographicTemplate === 'function' && window.QNA.isInfographicTemplate(id));
  section.hidden = isInfographic;
  if (typeof window.QNA.syncLogoRemoverTemplate === 'function') window.QNA.syncLogoRemoverTemplate();
  if (section.hidden) return;
  const shown = (one) => Boolean(one) && one.parentNode === section.parentNode && getComputedStyle(one).display !== 'none';
  const picker = document.getElementById('officialPhotosSection');
  const portraits = document.getElementById('unAmeerOfficialPhotoSection'); // Amir / ministers: stays together with the picker
  let below = shown(picker) ? picker : document.querySelector('.panel-image-settings .logo-editor-section');
  // also when it is hidden: nothing may stand between the two, the other module would move them again and again
  if (portraits && (portraits.nextElementSibling === picker && below === picker || (!shown(picker) && shown(portraits)))) below = portraits;
  if (!below || below.parentNode !== section.parentNode) return;
  // the fixed marker of the portraits box must stay directly above that box (apply-official-portraits-layout.js)
  if (below.previousElementSibling && below.previousElementSibling.id === 'officialPortraitsHome') below = below.previousElementSibling;
  if (below.previousElementSibling !== section) below.before(section); // only when needed: moving it would interrupt typing
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverAvailability = applyLogoRemoverAvailability;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverAvailability;
