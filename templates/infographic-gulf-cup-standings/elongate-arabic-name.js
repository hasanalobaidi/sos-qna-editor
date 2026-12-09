import { findKashidaSlots } from './find-kashida-slots.js';
import { paintKashidaText } from './paint-kashida-text.js';

// Arabic justification by KASHIDA, the way InDesign sets these names.
// Elongates with U+0640 TATWEEL at the joins to fill the target width.
export function elongateArabicName(el, targetWidth) {
  const text = (el.textContent || '').trim();
  if (!text || !targetWidth || el.offsetWidth >= targetWidth) return;
  const slots = findKashidaSlots(text);
  if (!slots.length) return;

  const counts = new Array(slots.length).fill(0);
  let previous = el.offsetWidth;
  for (let n = 0; n < 200; n++) {
    counts[n % slots.length]++;
    el.textContent = paintKashidaText(text, slots, counts);
    const width = el.offsetWidth;
    if (width >= targetWidth) {
      if (width - targetWidth > targetWidth - previous) {
        counts[n % slots.length]--;
        el.textContent = paintKashidaText(text, slots, counts);
      }
      return;
    }
    if (width === previous && n > slots.length) return;
    previous = width;
  }
}
