// Width guard for the three caller lines.
//
// They are centred by construction (shrink-to-fit box + translateX(-50%)), so they can never
// be pinned to an edge. This only stops an unusually long title from running past the
// portrait's column: if a line is wider than 480px it is scaled down in 0.5px steps.
//
// Called after every t1/t2/t3 change. PSD sizes are t1 32.55 / t2 32.55 / t3 23.68.
window.QNA.fitCallerLines = function() {
  const MAX_WIDTH = 480;
  const MIN_SIZE = 12;
  const isLtr = typeof window.QNA.isLtrContent === 'function' && window.QNA.isLtrContent(window.QNA.contentLang);
  const lines = [
    { id: 't1', base: isLtr ? 22.92 : 32.55 },
    { id: 't2', base: isLtr ? 22.92 : 32.55 },
    { id: 't3', base: isLtr ? 20.83 : 22.68 }
  ];

  lines.forEach(function(line) {
    const el = document.getElementById(line.id);
    if (!el) return;
    let size = line.base;
    el.style.fontSize = size + 'px';
    let guard = 0;
    while (el.scrollWidth > MAX_WIDTH && size > MIN_SIZE && guard < 200) {
      size -= 0.5;
      el.style.fontSize = size + 'px';
      guard++;
    }
  });
  if (window.QNA.keepExcellencyCallerTitleFullSize) window.QNA.keepExcellencyCallerTitleFullSize(); // v3.13.89 hook
  if (window.QNA.alignExcellencyCallerBaselines) window.QNA.alignExcellencyCallerBaselines(); // v3.14.53 hook
};
