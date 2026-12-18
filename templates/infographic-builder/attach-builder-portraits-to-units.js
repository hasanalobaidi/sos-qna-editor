// v3.11.45 / v3.11.46 — Hasan (2026-10-19): the texts under a portrait (اللقب، الاسم، المنصب) are ONE group;
// the portrait (circle or cut-out figure) is a SEPARATE object — it is not moved into that group. This only marks
// the caption unit (data-portrait-unit = the photo key) so apply-builder-portrait-styles.js can keep the name and
// the role visible when «اللقب» alone is empty. Returns true when the caption unit was found.
export function attachBuilderPortraitsToUnits(texts, spec) {
  const leader = spec && Array.isArray(spec.unit) ? spec.unit[0] : '';
  const unit = leader && texts ? texts.querySelector(`.builder-unit[data-key="${leader}"]`) : null;
  if (!unit) return false;
  unit.dataset.portraitUnit = spec.key;
  return true;
}
