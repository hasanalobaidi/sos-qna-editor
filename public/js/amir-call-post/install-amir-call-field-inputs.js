// Wires the three الطرف الثاني inputs (اللقب / الاسم / الصفة الرسمية) to the editor state.
// Owned by this template so the shared editor.js keeps a single install call.
window.QNA = window.QNA || {};
window.QNA.installAmirCallFieldInputs = function(state, onChange) {
  [['callT1Input', 'callT1'], ['callT2Input', 'callT2'], ['callT3Input', 'callT3']].forEach(function(pair) {
    const input = document.getElementById(pair[0]);
    if (!input) return;
    input.addEventListener('input', function() {
      if (window.QNA.setCallFieldState && window.QNA.setCallFieldState(state, pair[1], input.value)) {
        if (typeof onChange === 'function') onChange();
      }
    });
  });
};
