window.QNA = window.QNA || {};

// Shows the QNA logo settings box when ANY control inside it applies.
//
// The box holds three settings with two different availability rules: colour and
// show/hide belong to the 51 templates outside logo mode, while the horizontal
// offset also applies to post-image. Gating the box on the colour rule alone would
// hide the offset slider on post-image, where it is still valid — so the box
// follows the union, and each row keeps its own rule.
window.QNA.applyQnaLogoSettingsBoxAvailability = function applyQnaLogoSettingsBoxAvailability(meta, template, logoMode) {
  const box = document.getElementById('qnaLogoSettingsSection');
  if (!box) return false;

  const colourApplies = Boolean(meta && meta.variant === 'newTemplates51') && !logoMode;
  const offsetApplies = Boolean(template) &&
    (String(template).startsWith('new-templates-51') || template === 'post-image');

  const available = colourApplies || offsetApplies;
  box.hidden = !available;
  return available;
};
