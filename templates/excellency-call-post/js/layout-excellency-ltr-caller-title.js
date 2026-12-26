// v3.14.153 — اتصال معاليه, English / LTR only: lay out «Official capacity» (t3) by measured width.
//
// Why (Hasan, 2026-12-10, stable post «Mohamed Ali Nafti»): the English title went through a
// 35-character cap (line 1 stopped at «Minister of Foreign Affairs,»), then «line 1 + all the rest»
// put 57 characters on line 2, and t3 is never shrunk — so line 2 ran off the post («…of Tun»).
// The cap also cut a line 1 the editor typed with ENTER, so more words could not go on line 1.
//
// How: the raw text is kept in el.dataset.rawText (set by setT3). Starting at full size (20.83px):
//   1. v3.14.154 (Hasan: «accept Enter and make new line from the keyboard»): the editor typed
//      ENTER → every typed line is kept as typed (up to 3 lines; more join the 3rd);
//   2. the whole title fits in MAX_WIDTH → one line;
//   3. otherwise line 1 takes as many words as fit in MAX_WIDTH, the rest is line 2.
// Auto layout gives at most 2 lines. If a line is still too wide, the size steps down 0.5px and the words are laid
// out again (never below MIN_SIZE), so nothing is cut. Arabic is untouched (only called in LTR).
// Called from keepExcellencyCallerTitleFullSize, so every fitCallerLines run (typing, fonts
// loaded, ready() before export) lays it out again with the real font.
window.QNA = window.QNA || {};
window.QNA.layoutExcellencyLtrCallerTitle = function(el, fullSize) {
  if (!el) { console.warn('[QNA] layoutExcellencyLtrCallerTitle: #t3 missing'); return; }
  const MAX_WIDTH = 480;
  const MIN_SIZE = 14;
  const MAX_LINES = 3; // v3.14.154: lines typed with ENTER (a 4th+ line joins the 3rd)
  const raw = typeof el.dataset.rawText === 'string' ? el.dataset.rawText : String(el.textContent || '');
  const typedLines = raw.split(/\r?\n/).map(function(l) { return l.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  if (!typedLines.length) { el.style.fontSize = fullSize + 'px'; el.textContent = ''; return; }
  const fits = function(text) { el.textContent = text; return el.scrollWidth <= MAX_WIDTH; };
  const allWords = typedLines.join(' ').split(' ');
  const layoutAt = function(size) {
    el.style.fontSize = size + 'px';
    if (typedLines.length >= 2) return typedLines.length <= MAX_LINES ? typedLines.slice() : typedLines.slice(0, MAX_LINES - 1).concat([typedLines.slice(MAX_LINES - 1).join(' ')]);
    if (fits(allWords.join(' '))) return [allWords.join(' ')];
    let n = 1;
    while (n < allWords.length - 1 && fits(allWords.slice(0, n + 1).join(' '))) n++;
    return [allWords.slice(0, n).join(' '), allWords.slice(n).join(' ')];
  };
  let size = fullSize;
  let lines = layoutAt(size);
  let guard = 0;
  while (!lines.every(fits) && size > MIN_SIZE && guard < 200) {
    size -= 0.5;
    lines = layoutAt(size);
    guard++;
  }
  el.textContent = lines.join('\n');
};
