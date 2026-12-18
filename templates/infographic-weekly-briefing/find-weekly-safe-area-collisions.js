// v3.10.63 — protection-area check for الإحاطة الأسبوعية: which texts come closer than they
// should to another text or box. Nothing is moved or resized (Hasan's choice) — the editor
// panel shows the list as a warning (refresh-infographic-safe-area-warning.js).
//
// Gaps (Hasan: "20 px, 10 px stacked lines"):
//   stacked lines, top to bottom: الصفة ↔ العنوان, and العنوان ↔ the portrait /
//   quote row under it (the artwork itself leaves 17 px there) ...... 10 px
//   النص البارز ↔ المتحدث (portrait + title / name / position) ........ 20 px
//   النص البارز / المتحدث ↔ the first white card band ................ 20 px
//   cards 1–2 inside the first band, cards 3–4 above the second band,
//   card 5 inside the second band (text to the band's edge) .......... 20 px
// Returns [{ a, b, gap, need, text }] — `text` is ready to show, in the template's language.
import { getWeeklySafeAreaBoxes } from './get-weekly-safe-area-boxes.js';

export function findWeeklySafeAreaCollisions() {
  const b = getWeeklySafeAreaBoxes();
  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const names = en
    ? { category: 'Category line', headline: 'Headline', quote: 'Quote', speaker: 'Title / name / position', band1: 'top cards box', band2: 'bottom cards box', card1: 'Card 1', card2: 'Card 2', card3: 'Card 3', card4: 'Card 4', card5: 'Card 5' }
    : { category: 'الصفة', headline: 'العنوان الرئيسي', quote: 'النص البارز', speaker: 'اللقب / الاسم / المنصب', band1: 'مربع البطاقات العلوي', band2: 'مربع البطاقات السفلي', card1: 'البطاقة 1', card2: 'البطاقة 2', card3: 'البطاقة 3', card4: 'البطاقة 4', card5: 'البطاقة 5' };
  // Distance between two rectangles (negative = they overlap).
  const apart = (p, q) => Math.max(q.left - p.right, p.left - q.right, q.top - p.bottom, p.top - q.bottom);
  const out = [];
  const add = (a, bKey, gap, need) => {
    if (gap >= need) return;
    const g = Math.round(gap);
    const text = en
      ? `${names[a]} is ${g < 0 ? 'overlapping' : 'only ' + g + ' px from'} ${names[bKey]} (needs ${need} px).`
      : `«${names[a]}» ${g < 0 ? 'يتداخل مع' : 'على بعد ' + g + ' بكسل فقط من'} «${names[bKey]}» (المطلوب ${need} بكسل).`;
    out.push({ a, b: bKey, gap: g, need, text });
  };
  const pair = (a, bKey, need) => { if (b[a] && b[bKey]) add(a, bKey, apart(b[a], b[bKey]), need); };

  pair('category', 'headline', 10);
  pair('headline', 'quote', 10);
  pair('headline', 'speaker', 10);
  pair('quote', 'speaker', 20);
  pair('quote', 'band1', 20);
  pair('speaker', 'band1', 20);
  if (b.band1) {
    for (const k of ['card1', 'card2']) if (b[k]) add(k, 'band1', b.band1.bottom - b[k].bottom, 20);
  }
  if (b.band2) {
    for (const k of ['card3', 'card4']) if (b[k]) add(k, 'band2', b.band2.top - b[k].bottom, 20);
    if (b.card5) add('card5', 'band2', b.band2.bottom - b.card5.bottom, 20);
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findSafeAreaCollisions = findWeeklySafeAreaCollisions;
}
