// v3.14.188 — «Weekly Real Estate Transactions» (infographic-realestate-weekly-en): draw the 11 values and their English
// words. Big numbers / municipality lines / week line shrink to fit their box (never wrap, never cut); each property row
// is «number word» from the left of the row, the word shrinking when the row is too long; count words singular for 1
// (pick-realestate-weekly-en-count-label.js, loaded by the page as a deferred script → window.QNA); municipality lines = «<name><data-suffix>». Empty value → nothing written
// (the line / word stays empty, never invented). One function per file (Rule A1).

export default function renderRealestateWeeklyEnValues(values = {}) {
  const fit = (node, size, min) => {
    let current = size;
    node.style.fontSize = current + 'px';
    // measured left-aligned: a centred flex box overflows on BOTH sides and scrollWidth misses the left part
    const keep = node.style.justifyContent;
    node.style.justifyContent = 'flex-start';
    while ((node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1) && current > min) {
      current = Math.max(min, Number((current - 0.5).toFixed(2)));
      node.style.fontSize = current + 'px';
    }
    node.style.justifyContent = keep;
  };
  const nodes = [...document.querySelectorAll('[data-field][data-field-managed="1"]')];
  if (nodes.length !== 11) console.warn('[QNA] Weekly Real Estate (EN): expected 11 managed fields, found ' + nodes.length);
  for (const node of nodes) {
    const key = node.dataset.field;
    const raw = String(values[key] ?? '').trim();
    node.textContent = raw && node.dataset.suffix ? raw + node.dataset.suffix : raw;
    if (!node.closest('[data-row]')) fit(node, Number(node.dataset.size || 30), 14);
  }
  for (const node of document.querySelectorAll('[data-count-label]')) {
    const key = node.dataset.countLabel;
    const pick = window.QNA && window.QNA.pickRealestateWeeklyEnCountLabel;
    if (typeof pick === 'function') node.textContent = pick(key, values[key], values.mixed_building_type); // v3.14.192 building type
  }
  for (const row of document.querySelectorAll('[data-row]')) {
    const word = row.querySelector('[data-count-label]');
    const value = row.querySelector('[data-field]');
    const empty = !String(values[row.dataset.row] ?? '').trim();
    row.style.visibility = empty ? 'hidden' : '';
    if (!word || empty) continue;
    let size = Number(word.dataset.size || 22);
    word.style.fontSize = size + 'px';
    if (value) value.style.fontSize = (value.dataset.size || 33.79) + 'px';
    while (row.scrollWidth > row.clientWidth + 1 && size > 14) { size -= 0.5; word.style.fontSize = size + 'px'; }
  }
}
