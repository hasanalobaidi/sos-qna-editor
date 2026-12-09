import { state } from './state.js';

// The page currently being edited. Falls back to the first page rather than
// returning null: every caller would otherwise need the same guard, and a studio
// with no current page is a state the editor should never be in.
export function getCurrentPage() {
  return state.pages.find(p => p.id === state.currentPageId) || state.pages[0];
}
