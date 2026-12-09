// Calculates line count, line height, and rendered ink height for UN headline layers
// to ensure exact lower protection clearance above the footer for any text used.
export function calculateUnHeadlineMetrics(headlineText, fontSize = 64, boxWidth = 960) {
  const safeSize = Math.max(20, Number(fontSize) || 64);
  const safeWidth = Math.max(200, Number(boxWidth) || 960);
  const raw = String(headlineText || '').trim();

  if (!raw) {
    const lineHeight = safeSize * 1.38;
    return {
      linesCount: 1,
      lineHeight,
      inkHeight: Math.round(2 + 0.5 * lineHeight + 0.5 * safeSize),
      boxHeight: Math.round(lineHeight)
    };
  }

  // DIN Next Arabic character width is ~0.418 * fontSize, Latin is ~0.45 * fontSize
  const innerWidth = Math.max(100, safeWidth - 8);
  const isArabic = /[\u0600-\u06FF]/.test(raw);
  const charWidthRatio = isArabic ? 0.415 : 0.45;
  const maxCharsPerLine = Math.max(15, Math.floor(innerWidth / (safeSize * charWidthRatio)));

  const paragraphs = raw.split('\n');
  let totalLines = 0;

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;
    const words = trimmed.split(/\s+/);
    let curLine = '';
    let paraLines = 0;
    for (const word of words) {
      const test = curLine ? `${curLine} ${word}` : word;
      if (test.length > maxCharsPerLine && curLine) {
        paraLines++;
        curLine = word;
      } else {
        curLine = test;
      }
    }
    if (curLine) paraLines++;
    totalLines += Math.max(1, paraLines);
  }

  const linesCount = Math.max(1, totalLines);
  const lineHeight = safeSize * 1.38;
  const padY = 2;
  const inkHeight = Math.round(padY + (linesCount - 0.5) * lineHeight + 0.5 * safeSize);
  const boxHeight = Math.round(linesCount * lineHeight);

  return {
    linesCount,
    lineHeight,
    inkHeight,
    boxHeight
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.calculateUnHeadlineMetrics = calculateUnHeadlineMetrics;
}
