// Computes vertical row coordinates for «موجز الأخبار» on X/Insta (1080×1350) and Story (1080×1920).
// Every row count (1–6 rows) preserves full 4-line inner capacity (>= 104px inner height) at the
// fixed 21.14px / 25.95px reference typography with zero font-size reduction.
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function getMojazGridMetrics(isStory, rowCount) {
  var count = Math.max(1, Number(rowCount) || 1);
  if (isStory) {
    if (count <= 4) {
      return { startTop: 526.11, step: 265.17, cardHeight: 124.61 };
    }
    if (count === 5) {
      return { startTop: 496.0, step: 222.0, cardHeight: 124.61 };
    }
    return { startTop: 482.0, step: 186.0, cardHeight: 120.0 };
  }
  if (count <= 4) {
    return { startTop: 337.09, step: 224.45, cardHeight: 124.61 };
  }
  if (count === 5) {
    return { startTop: 292.0, step: 178.0, cardHeight: 118.0 };
  }
  return { startTop: 274.0, step: 150.0, cardHeight: 112.0 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getMojazGridMetrics = getMojazGridMetrics;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getMojazGridMetrics;
