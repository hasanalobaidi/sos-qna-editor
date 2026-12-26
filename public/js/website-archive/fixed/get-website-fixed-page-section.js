// v3.14.270 — «ثوابت الموقع» is the website archive page opened as /archive?kind=website&view=fixed[&section=qatar].
// Returns the open section id there (the first section when none / an unknown one is given), '' on every other page.
// One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.getWebsiteFixedPageSection = function getWebsiteFixedPageSection(search) {
  const params = new URLSearchParams((typeof search === 'string' ? search : (typeof location !== 'undefined' ? location.search : '')) || '');
  if (params.get('kind') !== 'website' || params.get('view') !== 'fixed') return '';
  const sections = typeof window.QNA.getWebsiteFixedSections === 'function' ? window.QNA.getWebsiteFixedSections() : [];
  const asked = params.get('section');
  return (sections.find(s => s.id === asked) || sections[0] || { id: '' }).id;
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.getWebsiteFixedPageSection;
