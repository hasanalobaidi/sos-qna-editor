// v3.14.194 (Hasan, 2026-12-18) — where the «👑 الصور الرسمية» portraits box sits and which cards it shows.
// Hasan: «the QND Amir post template with the Amir, معاليه / وزير الدفاع with the general QND template».
// - QND «أخبار عامة» (un-npt-qnd2026-news): the box moves BELOW the photo upload frame («الصورة»),
//   with معاليه + وزير الدفاع only (no Amir card).
// - QND «منشور الأمير» (un-npt-qnd2026-amir): only the Amir card (معاليه / وزير الدفاع hidden).
// - The «🖼️ الصور الرسمية» picker always follows right below this box (v3.14.196).
// - v3.14.205 (Hasan, 2026-12-21: «Amir with amir web post only, the other 2 with regular web post only»):
//   «قوالب الموقع» صورة سمو الأمير (website-amir) = Amir card only; صورة عامة (website-general) = معاليه + وزير الدفاع only.
//   The box stays in its usual place.
// - Every other template: the box stays in its usual place (above the photo frame) with all three cards.
function applyOfficialPortraitsLayout(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  const section = document.getElementById('unAmeerOfficialPhotoSection');
  if (!section) { console.warn('[QNA] official portraits box missing'); return; }

  // A fixed marker remembers the box's usual place, so it can always go back there.
  let home = document.getElementById('officialPortraitsHome');
  if (!home) {
    home = document.createElement('span');
    home.id = 'officialPortraitsHome';
    home.hidden = true;
    section.parentNode.insertBefore(home, section);
  }

  // v3.14.199: QND «تصريح / حوار» (portrait + landscape): معاليه + وزير الدفاع too, right ABOVE «استوديو التصميم».
  const statementTemplates = ['un-qnd-statement-portrait', 'un-qnd-statement-landscape'];
  const ministersTemplates = ['un-npt-qnd2026-news'].concat(statementTemplates);
  const photoFrame = document.querySelector('.image-section-frame');
  const studio = document.querySelector('.panel-image-settings .logo-editor-section');
  if (statementTemplates.includes(id) && studio) {
    if (studio.previousElementSibling !== section) studio.insertAdjacentElement('beforebegin', section);
  } else if (id === 'un-npt-qnd2026-news' && photoFrame) {
    const next = photoFrame.nextElementSibling; // v3.14.230: the AI box may stand between them
    if ((next && next.id === 'logoRemoverSection' ? next.nextElementSibling : next) !== section) photoFrame.insertAdjacentElement('afterend', section);
  } else if (home.nextElementSibling !== section) {
    home.insertAdjacentElement('afterend', section);
  }
  // v3.14.196 (Hasan): the «🖼️ الصور الرسمية» picker sits right below this box on every template that shows both.
  const picker = document.getElementById('officialPhotosSection');
  if (picker && !statementTemplates.includes(id) && section.nextElementSibling !== picker) section.insertAdjacentElement('afterend', picker); // hidden on «حوار»

  const amirOnly = id === 'un-npt-qnd2026-amir' || id === 'website-amir';
  const ministersOnly = ministersTemplates.includes(id) || id === 'website-general';
  const showCard = (card, show) => { if (card) { card.hidden = !show; card.style.display = show ? 'flex' : 'none'; } };
  const amirButton = document.getElementById('btnApplyAmirOfficialPhoto');
  showCard(amirButton && amirButton.closest('.official-portrait-card'), !ministersOnly);
  section.querySelectorAll('.btn-apply-official-portrait').forEach((button) => {
    showCard(button.closest('.official-portrait-card'), !amirOnly);
  });
  const titles = {
    amirOfficialPhotoTitle: !amirOnly && !ministersOnly,
    amirOfficialPhotoTitleAmirOnly: amirOnly,
    amirOfficialPhotoTitleMinisters: ministersOnly
  };
  Object.keys(titles).forEach((key) => {
    const el = section.querySelector(`[data-i18n="${key}"]`);
    if (el) el.hidden = !titles[key];
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyOfficialPortraitsLayout = applyOfficialPortraitsLayout;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyOfficialPortraitsLayout;
}
