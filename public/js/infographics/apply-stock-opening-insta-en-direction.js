// v3.10.55 — «افتتاحية البورصة (إنجليزي) — إنستغرام»: the left-column wording «General Index Gaining /
// Losing» and the chevron (up / flipped down). The movement comes from the English «direction»
// (Gains / Loses, set from the Arabic ربح / خسر); the Arabic «arrow» choice (أعلى / أسفل) can force the
// chevron only. Unknown movement → «General Index» alone (never a guessed «Gaining»).
// One function per file (Rule A1).

export default function applyStockOpeningInstaEnDirection(values) {
  const v = values || {};
  const move = String(v.direction || '').trim().toLowerCase();
  const isLoss = /lose|loss|losing|down|خسر|خسار|هبوط|تراجع|انخفاض/.test(move);
  const isGain = !isLoss && /gain|rise|up|ربح|صعود|ارتفاع/.test(move);
  const headline = document.querySelector('.so-headline');
  if (headline) headline.textContent = isLoss ? 'General Index\nLosing' : (isGain ? 'General Index\nGaining' : 'General Index');
  const arrow = document.getElementById('stockArrow');
  if (!arrow) { console.warn('[QNA] stock opening EN insta: arrow missing'); return; }
  const choice = String(v.arrow || '').trim();
  let up = !isLoss;
  if (/أسفل|هبوط|down/i.test(choice)) up = false;
  else if (/أعلى|صعود|^up$/i.test(choice)) up = true;
  arrow.style.transform = up ? 'none' : 'scaleY(-1)';
}
