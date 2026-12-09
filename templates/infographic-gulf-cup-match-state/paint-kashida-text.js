// Builds the elongated string: the original text with counts[k] tatweels after character slots[k].
export function paintKashidaText(text, slots, counts) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    out += text[i];
    const slot = slots.indexOf(i);
    if (slot !== -1) out += 'ـ'.repeat(counts[slot]);
  }
  return out;
}
