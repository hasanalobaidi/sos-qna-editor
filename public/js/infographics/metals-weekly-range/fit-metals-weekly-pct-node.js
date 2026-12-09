// v3.14.73 — «أسعار المعادن في الأسبوع»: fit ONE «نسبة التغير» value inside its maroon box, on its own (Hasan, 26 Nov
// 2026: «increase the upper 2 numbers size and reduce the lower number, so all fill in a good look its anabi box»).
// Starts at the artwork size (data-size, 40.94 px) and steps down 0.5 px until the text keeps a clear margin on both
// sides (MARGIN px in all) and fits the height — so «1.35» stays at full size while a long «0.0015» gets smaller instead
// of touching the «%» and the box edge. Returns the size used. One function per file (Rule A1).

const MARGIN = 14;

export default function fitMetalsWeeklyPctNode(node) {
  let size = Number(node.dataset.size || 30);
  node.style.fontSize = size + 'px';
  const range = document.createRange();
  range.selectNodeContents(node);
  const tooWide = () => range.getBoundingClientRect().width > node.clientWidth - MARGIN;
  while ((node.scrollHeight > node.clientHeight + 1 || tooWide()) && size > 14) {
    size -= 0.5;
    node.style.fontSize = size + 'px';
  }
  return size;
}
