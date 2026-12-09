import { state } from './state.js';

// Renames a page. An empty or whitespace-only name is refused rather than stored,
// since a blank tab in the panel would be unclickable in practice.
export function renamePage(pageId, name) {
  const page = state.pages.find(p => p.id === pageId);
  const clean = String(name || '').trim().slice(0, 40);
  if (!page || !clean) return null;
  page.name = clean;
  return page;
}
