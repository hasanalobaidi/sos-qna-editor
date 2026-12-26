// v3.10.98 — «إظهار / إخفاء» for «عام» text boxes (template side).
// A box whose value `<key>Hidden` is '1' (or true) is hidden on the canvas, in the export and in the
// archive copy. The box keeps its place (visibility, not display), so nothing else on the design moves.
// Keys without a `<key>Hidden` value are left as they are. Loaded as a plain script by the «عام»
// templates (they replace window.QNA, so it lives on window like fixArabicMondayHamza).
function applyInfographicHiddenTexts(data, root) {
  const scope = root || (typeof document !== 'undefined' ? document : null);
  if (!scope || !data || typeof data !== 'object') return;
  for (const el of scope.querySelectorAll('[data-field]')) {
    const flag = data[el.dataset.field + 'Hidden'];
    if (flag === undefined || flag === null) continue;
    const hidden = flag === true || flag === '1';
    el.style.visibility = hidden ? 'hidden' : '';
    el.classList.toggle('qna-text-hidden', hidden);
  }
  // v3.11.01 — a background element (ribbon, card box) marked data-field-unit="key [key…]" disappears
  // when ALL its texts are hidden (a card box holding two texts stays while one of them is shown).
  const isHidden = (k) => data[k + 'Hidden'] === true || data[k + 'Hidden'] === '1';
  for (const unit of scope.querySelectorAll('[data-field-unit]')) {
    const keys = unit.dataset.fieldUnit.split(/\s+/).filter(Boolean);
    if (!keys.some((k) => data[k + 'Hidden'] !== undefined && data[k + 'Hidden'] !== null)) continue;
    unit.style.visibility = keys.length && keys.every(isHidden) ? 'hidden' : '';
  }
}

if (typeof window !== 'undefined') window.applyInfographicHiddenTexts = applyInfographicHiddenTexts;
if (typeof module !== 'undefined' && module.exports) module.exports = applyInfographicHiddenTexts;
