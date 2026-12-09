// v3.11.18 — One line in the «⚠️ لم يُصدَّر الإنفوجرافيك» box naming the builder areas still blank
// (only when some — not all — areas are chosen; a fully blank infographic has its own line).
function appendInfographicBlankAreasProblem(box, problems) {
  const areas = (problems && problems.blankAreas) || [];
  if (!box || !areas.length) return null;
  const line = document.createElement('div');
  line.textContent = '⬜ أجزاء فارغة: ' + areas.join('، ') + ' — اختر لها تصميماً من «بناء الإنفوجرافيك».';
  box.append(line);
  return line;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendInfographicBlankAreasProblem = appendInfographicBlankAreasProblem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendInfographicBlankAreasProblem;
