// v3.11.01 — a unit (text + its background shape, or a number + the texts under it) disappears with its
// leader: hidden with «إخفاء» or left empty → shape and group texts go too.
export function applyBuilderUnits() {
  for (const unit of document.querySelectorAll('#builderTexts .builder-unit')) {
    const leader = unit.querySelector('[data-unit-leader]');
    unit.classList.toggle('is-hidden', !leader || leader.classList.contains('is-hidden'));
  }
}
