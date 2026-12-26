// Writes one caller line (callT1 / callT2 / callT3) into the editor state object.
// Returns true when the value actually changed, so callers can skip redundant redraws.
window.QNA = window.QNA || {};
window.QNA.setCallFieldState = function(state, key, value) {
  if (!state) return false;
  if (key !== 'callT1' && key !== 'callT2' && key !== 'callT3') return false;
  const next = String(value == null ? '' : value);
  if (state[key] === next) return false;
  state[key] = next;
  return true;
};
