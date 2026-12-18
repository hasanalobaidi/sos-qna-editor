// Writes one caller line (exT1 / exT2 / exT3) into the editor state object.
// Returns true when the value actually changed, so callers can skip redundant redraws.
window.QNA = window.QNA || {};
window.QNA.setExcellencyFieldState = function(state, key, value) {
  if (!state) return false;
  if (key !== 'exT1' && key !== 'exT2' && key !== 'exT3') return false;
  const next = String(value == null ? '' : value);
  if (state[key] === next) return false;
  state[key] = next;
  return true;
};
