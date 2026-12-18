// v3.10.63 — the parts of الإحاطة الأسبوعية that the protection area keeps apart, measured from
// the live page (so it works for the Arabic template and the mirrored English edition alike).
// Every value is a { left, top, right, bottom } page rectangle, or null when that part is empty.
//   category / headline / quote / card1..card5 — the text itself (ink box)
//   speaker — the portrait circle + title / name / position text together
//   band1 / band2 — the two white card bands; footer — the social-media strip
import { getWeeklyTextRect } from './get-weekly-text-rect.js';

export function getWeeklySafeAreaBoxes() {
  const q = sel => document.querySelector(sel);
  const box = el => { if (!el) return null; const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom }; };
  const union = list => {
    const parts = list.filter(Boolean);
    if (!parts.length) return null;
    return {
      left: Math.min(...parts.map(p => p.left)), top: Math.min(...parts.map(p => p.top)),
      right: Math.max(...parts.map(p => p.right)), bottom: Math.max(...parts.map(p => p.bottom))
    };
  };
  const cards = q('.cards-section');
  const bandOf = pseudo => {
    if (!cards) return null;
    const c = cards.getBoundingClientRect();
    const st = getComputedStyle(cards, pseudo);
    const top = parseFloat(st.top), height = parseFloat(st.height);
    if (!Number.isFinite(top) || !Number.isFinite(height)) return null;
    return { left: c.left, top: c.top + top, right: c.right, bottom: c.top + top + height };
  };
  const boxes = {
    category: getWeeklyTextRect(q('#speakerCategory')),
    headline: getWeeklyTextRect(q('#headline')),
    quote: getWeeklyTextRect(q('.quote-text-wrap')),
    speaker: union([box(q('#speakerDome')), getWeeklyTextRect(q('#speakerTitle')), getWeeklyTextRect(q('#speakerName')), getWeeklyTextRect(q('#speakerRole'))]),
    band1: bandOf('::before'),
    band2: bandOf('::after'),
    footer: box(q('.footer-img'))
  };
  for (let i = 1; i <= 5; i++) boxes['card' + i] = getWeeklyTextRect(q('#card' + i));
  return boxes;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getSafeAreaBoxes = getWeeklySafeAreaBoxes;
}
