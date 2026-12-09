window.QNA = window.QNA || {};

window.QNA.applyQnaLogoXOffsetAvailability = function applyQnaLogoXOffsetAvailability(template) {
  const section = document.getElementById('qnaLogoXOffsetSection');
  if (!section) return;
  const isAvailable = template && (template.startsWith('new-templates-51') || template === 'post-image');
  section.hidden = !isAvailable;
};
