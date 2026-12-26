// Session state of the 3-part infographic builder: the layout chosen for each area and whether
// the «القوالب الجاهزة» submenu is open. One object on the QNA namespace, created on first use.
function getInfographicBuilderState() {
  if (typeof window === 'undefined') return null;
  window.QNA = window.QNA || {};
  if (!window.QNA.infographicBuilderState) {
    window.QNA.infographicBuilderState = {
      choices: { head: null, body: null, base: null },
      readyMadeOpen: false
    };
  }
  return window.QNA.infographicBuilderState;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderState = getInfographicBuilderState;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderState;
