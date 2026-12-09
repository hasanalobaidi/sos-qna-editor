// v3.12.11 — «أسعار المعادن اليوم»: fit one managed text box, starting at the artwork size (data-size) and
// stepping down 0.5px until the text no longer overflows its box. Returns the size used.
// One function per file (Rule A1).

export default function fitMetalsDailyNode(node) {
  let size = Number(node.dataset.size || 30);
  node.style.fontSize = size + 'px';
  while ((node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1) && size > 14) {
    size -= 0.5;
    node.style.fontSize = size + 'px';
  }
  return size;
}
