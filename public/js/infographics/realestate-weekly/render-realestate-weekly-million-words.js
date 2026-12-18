// v3.14.191 — «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): write «مليون ريال» / «ملايين ريال» under
// «قيمة التداولات» and next to the top municipality's value (both were baked into the plate before). Each layer
// [data-million-for="<amount key>"] reads its word field [data-million-word="<word key>"]: what the editor typed wins;
// empty → QNA.pickRealestateWeeklyMillionWord(amount). «ريال» is added unless the typed text already has it.
// A text too wide shrinks (never below 14px). One function per file (Rule A1).

export default function renderRealestateWeeklyMillionWords(values = {}) {
  const pick = window.QNA && window.QNA.pickRealestateWeeklyMillionWord;
  const nodes = [...document.querySelectorAll('[data-million-for]')];
  for (const node of nodes) {
    const typed = String(values[node.dataset.millionWord] ?? '').trim();
    let word = typed;
    if (!word) {
      if (typeof pick !== 'function') {
        console.warn('[QNA] «التداولات العقارية الأسبوعية»: pickRealestateWeeklyMillionWord missing — «مليون» kept');
        word = 'مليون';
      } else {
        word = pick(values[node.dataset.millionFor]);
      }
    }
    const text = /ريال/.test(word) ? word : word + ' ريال';
    if (node.textContent !== text) node.textContent = text;
    const baseSize = Number(node.dataset.size || 24);
    node.style.fontSize = baseSize + 'px';
    let current = baseSize;
    while (node.scrollWidth > node.clientWidth + 1 && current > 14) {
      current = Math.max(14, Number((current - 0.5).toFixed(2)));
      node.style.fontSize = current + 'px';
    }
  }
}
