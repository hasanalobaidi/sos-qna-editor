// Width guard for the three caller lines.
//
// They are centred by construction (shrink-to-fit box + translateX(-50%)), so they can never
// be pinned to an edge. This only stops an unusually long title from running past the
// portrait's column: if a line is wider than 467px it is scaled down in 0.5px steps.
//
// Called after every t1/t2/t3 change. PSD sizes are t1 26.9 / t2 26.9 / t3 20.6.
window.QNA.fitCallerLines = function() {
  const MAX_WIDTH = 467;
  const MIN_SIZE = 12;
  const lines = [
    { id: 't1', base: 26.9 },
    { id: 't2', base: 26.9 },
    { id: 't3', base: 19.6 }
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
  if (window.QNA.keepCallerTitleFullSize) window.QNA.keepCallerTitleFullSize(); // v3.13.89 hook
  if (window.QNA.alignAmirCallerBaselines) window.QNA.alignAmirCallerBaselines(); // v3.14.53 hook
};
