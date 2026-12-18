import { state } from './state.js';

// Adds a page and returns it. The new page starts empty; switching to it is the
// caller's decision, so "add" and "go to" stay separate actions.
export function addPage(name = '') {
  const id = `page-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const page = {
    id,
    name: name || `Page ${state.pages.length + 1}`,
    layers: []
  };
  state.pages.push(page);
  return page;
}
