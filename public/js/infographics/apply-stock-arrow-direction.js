// v3.09.44 — «افتتاحية البورصة»: point the أنابي/blue arrow up or down.
// "تلقائي" reads the wording of the حركة field (ربح/صعود -> up, خسر/هبوط ->
// down); "أعلى" and "أسفل" force it. One function per file (QNA rule).

export default function applyStockArrowDirection(values) {
  const arrow = document.getElementById('stockArrow');
  if (!arrow) return;
  const choice = String((values && values.arrow) || '').trim();
  let up = true;
  if (/أسفل|هبوط|down|تراجع|نزول/.test(choice)) up = false;
  else if (/أعلى|صعود|up|ارتفاع|ربح/.test(choice)) up = true;
  else {
    const move = String((values && values.direction) || '');
    up = !/خسر|خسار|هبوط|تراجع|انخفاض/.test(move);
  }
  arrow.style.transform = up ? 'none' : 'scaleY(-1)';
}
