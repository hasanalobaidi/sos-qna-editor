// Wires this template's three الطرف الثاني inputs to the editor state.
// All three are single-line inputs — t3 renders on one line in the approved layout.
window.QNA = window.QNA || {};
window.QNA.installExcellencyFieldInputs = function(state, onChange) {
  [['exT1Input', 'exT1'], ['exT2Input', 'exT2'], ['exT3Input', 'exT3']].forEach(function(pair) {
    const input = document.getElementById(pair[0]);
    if (!input) return;
    input.addEventListener('input', function() {
      if (window.QNA.setExcellencyFieldState
        && window.QNA.setExcellencyFieldState(state, pair[1], input.value)) {
        if (typeof onChange === 'function') onChange();
      }
    });
  });
};
