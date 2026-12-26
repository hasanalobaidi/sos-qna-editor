function openInfographicsFromInactivity(modal, templateId) {
  // v3.13.52 — no template given → the الثوابت default (get-default-fixed-infographic-id.js), «مواقيت الصلاة» only if it is missing.
  const targetTemplate = templateId || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getDefaultFixedInfographicId === 'function' && window.QNA.getDefaultFixedInfographicId()) || 'infographic-prayer-times';
  if (modal) {
    modal.style.display = 'none';
  }
  if (typeof window !== 'undefined' && typeof window.selectGeneralInfographic === 'function') {
    window.selectGeneralInfographic(targetTemplate);
  } else if (typeof window !== 'undefined') {
    window.location.href = '/?infographic=' + encodeURIComponent(targetTemplate);
    return;
  }
  try {
    if (typeof window !== 'undefined' && window.history && window.history.pushState) {
      window.history.pushState({}, '', '/?infographic=' + encodeURIComponent(targetTemplate));
    }
  } catch (err) {
    console.warn('[QNA] could not update history state:', err);
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.openInfographicsFromInactivity = openInfographicsFromInactivity;

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const reqId = params.get('infographic');
        if (reqId && typeof window.selectGeneralInfographic === 'function') {
          window.selectGeneralInfographic(reqId);
        }
      } catch (e) {}
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { openInfographicsFromInactivity };
}
