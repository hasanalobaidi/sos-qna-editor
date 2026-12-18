window.QNA = window.QNA || {};

// True for any «بداية ونهاية المباراة» template, whichever competition it belongs to. The editor
// panel behind them is one shared, meta-driven renderer, so callers must not test for a single id:
// that is what kept خليجي 27 from getting a panel until v3.09.49. Add a competition's id here when
// its match-state template is created.
window.QNA.isMatchStateTemplate = function isMatchStateTemplate(templateId) {
  return templateId === 'infographic-match-state'
      || templateId === 'infographic-gulf-cup-match-state';
};
