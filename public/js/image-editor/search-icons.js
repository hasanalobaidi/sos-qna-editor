import { getIconCategories } from './get-icon-categories.js';

// Finds icons by name across all categories.
//
// With 500 icons, browsing ten tabs is slower than typing "chart" — search is what
// makes a library this size usable rather than merely large. Results are capped so
// a one-letter query cannot try to render the whole set at once.
const MAX_RESULTS = 60;

export function searchIcons(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [];
  const hits = [];
  for (const category of getIconCategories()) {
    for (const icon of category.icons) {
      if (hits.length >= MAX_RESULTS) return hits;
      if (icon.id.includes(q) || (icon.en || '').toLowerCase().includes(q)) hits.push(icon);
    }
  }
  return hits;
}
