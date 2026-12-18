// Resolves the chosen state, falling back to the first one defined. Each state carries its own
// background because the title is baked into the artwork, and its own score layout.
export function getMatchState(meta, stateId) {
  const states = meta.states || [];
  return states.find(s => s.id === stateId) || states[0] || null;
}
