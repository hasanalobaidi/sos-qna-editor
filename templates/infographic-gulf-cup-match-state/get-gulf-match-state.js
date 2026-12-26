// Resolves the chosen state, falling back to the first one defined. Each state carries its own
// plate because the title is baked into the artwork, and says whether it prints a score.
export function getGulfMatchState(meta, stateId) {
  const states = meta.states || [];
  return states.find(s => s.id === stateId) || states[0] || null;
}
