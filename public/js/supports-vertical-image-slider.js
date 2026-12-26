const scope = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
scope.QNA = scope.QNA || {};

// Determines if a given template supports the vertical image positioning slider (#imageY).
// Always returns true for all templates that feature a moveable image frame
// (51-templates variants, Amir templates, UN templates, standard post templates, etc.).
// Returns false for templates without a moveable main image (such as phone-call-post).
scope.QNA.supportsVerticalImageSlider = function supportsVerticalImageSlider(templateId) {
  if (!templateId || typeof templateId !== 'string') return false;
  const id = templateId.trim();
  if (id === 'phone-call-post') return false;
  if (id.startsWith('new-templates-51')) return true;
  if (id.startsWith('amir-post')) return true;
  if (id.startsWith('un-')) return true;
  if (id === 'post' || id === 'post-image') return true;
  if (id === 'amir-call-post' || id === 'excellency-call-post') return true;
  if (id === 'website-amir-call' || id === 'website-pm-call') return true; // «قوالب الموقع» calls: fixed photo window
  if (id === 'statements-post' || id === 'statements-landscape-post') return true;
  return false;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { supportsVerticalImageSlider: scope.QNA.supportsVerticalImageSlider };
}
