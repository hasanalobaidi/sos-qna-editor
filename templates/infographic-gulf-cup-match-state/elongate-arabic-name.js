import { findKashidaSlots } from './find-kashida-slots.js';
import { paintKashidaText } from './paint-kashida-text.js';

// Arabic justification by KASHIDA, the way InDesign sets these names.
//
// The designer's frames are FullyJustified, so InDesign stretches every country name to fill
// exactly 134.6px: «الكويت» measures 69px at its natural width and 133px in the sample. Rendering
// them natural would make the names read visibly small and thin against the plate, and CSS has no
// kashida of its own - `letter-spacing` breaks the joins and `scaleX` distorts the letterforms.
//
// So the elongation is built the way the script actually does it: U+0640 TATWEEL at the joins,
// grown one at a time round-robin so the stretch is even, stopping at the first width that reaches
// the target (and stepping back if overshooting lands further from it). A name with no eligible
// join, or one already at width, is left alone and simply stays centred.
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
    if (width === previous && n > slots.length) return;  // face has no tatweel - give up cleanly
    previous = width;
  }
}
