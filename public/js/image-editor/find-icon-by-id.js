import { getIconCategories } from './get-icon-categories.js';

// Looks an icon up across every category.
//
// Recolouring needs this: a placed layer records only its icon id, so the artwork
// has to be found again to be regenerated — and the id alone does not say which
// category it came from.
export function findIconById(iconId) {
  for (const category of getIconCategories()) {
    const found = category.icons.find(i => i.id === iconId);
    if (found) return found;
  }
  return null;
}
