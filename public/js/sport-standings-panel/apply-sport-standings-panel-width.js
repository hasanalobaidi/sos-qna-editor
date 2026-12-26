window.QNA = window.QNA || {};

// Controls the expanded left-sidebar width for sport standings tables
// («ترتيب الفرق بعد نهاية الجولة» in دوري نجوم بنك الدوحة and «ترتيب المجموعتين بعد نهاية الجولة» in خليجي 27).
// When active, widens the left panel from 380px to 590px (and reduces the right panel to 350px) so that
// all 9 table columns (rank, club/team, played, won, lost, for, against, drawn, diff, points, reorder)
// fit seamlessly on a single horizontal row with zero horizontal overflow or clipping.
// When leaving standings mode, cleanly restores the default 380px 3-column layout.
window.QNA.applySportStandingsPanelWidth = function applySportStandingsPanelWidth(templateId) {
  const id = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isStandings = (id === 'infographic-sport-standings' || id === 'infographic-gulf-cup-standings'
    || (window.QNA && typeof window.QNA.isGulfStandingsTemplate === 'function' && window.QNA.isGulfStandingsTemplate(id)));

  const layout = typeof document !== 'undefined' ? document.querySelector('.layout') : null;
  const body = typeof document !== 'undefined' ? document.body : null;

  if (isStandings) {
    if (layout) layout.classList.add('has-wide-sport-standings');
    if (body) body.classList.add('has-wide-sport-standings');
  } else {
    if (layout) layout.classList.remove('has-wide-sport-standings');
    if (body) body.classList.remove('has-wide-sport-standings');
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { applySportStandingsPanelWidth: window.QNA.applySportStandingsPanelWidth };
}
