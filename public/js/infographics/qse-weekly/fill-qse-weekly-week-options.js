// «بورصة قطر في أسبوع»: (re)fill the week picker from the editor's selected date — the latest finished trading week
// (Sunday → Thursday, ending on or before that date) first, then the 7 weeks before it (shared getStockWeeklyWeekOptions).
// Used when the card is built and when the editor's date changes. Returns the number of weeks offered; 0 when the date
// cannot be read (the caller then disables the button and says so — never a guessed week).
// One function per file (Rule A1).

function fillQseWeeklyWeekOptions(weekSelect, selectedIso) {
  if (!weekSelect) { console.warn('[QNA] «بورصة قطر في أسبوع»: week picker missing'); return 0; }
  const Q = window.QNA || {};
  const iso = selectedIso || (typeof Q.getSelectedInfographicIsoDate === 'function' ? Q.getSelectedInfographicIsoDate() : '');
  const weeks = typeof Q.getStockWeeklyWeekOptions === 'function' ? Q.getStockWeeklyWeekOptions(iso, 8) : [];
  weekSelect.replaceChildren();
  for (const week of weeks) {
    const option = document.createElement('option');
    option.value = week.weekEnd;
    // Same text as the week line on the infographic («25 - 29 أكتوبر 2026»).
    option.textContent = (typeof Q.formatQseWeeklyWeekRange === 'function' && Q.formatQseWeeklyWeekRange(week.weekStart, week.weekEnd)) || week.label;
    weekSelect.appendChild(option);
  }
  return weeks.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fillQseWeeklyWeekOptions = fillQseWeeklyWeekOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fillQseWeeklyWeekOptions;
