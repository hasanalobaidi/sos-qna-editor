// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): populate the week picker from the editor's selected date.
// Ministry of Justice (moj.gov.qa) and QNA publish the weekly Real Estate Registration bulletin every Thursday T for the
// preceding Sunday–Thursday contract period (weekEnd = T − 7 days, weekStart = T − 11 days). Thus the default (first) option
// is the contract week published on the most recent Thursday on or before selectedIso (weeks[1]), followed by the 12 weeks
// before it (including the 9–13 August 2026 design sample week), with the in-progress week (weeks[0]) listed last.
// Returns the number of options added; 0 when the date is invalid (Rule C6). One function per file (Rule A1).

function fillRealestateWeeklyWeekOptions(weekSelect, selectedIso) {
  if (!weekSelect) { console.warn('[QNA] «التداولات العقارية الأسبوعية»: week picker missing'); return 0; }
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const iso = selectedIso || (typeof Q.getSelectedInfographicIsoDate === 'function' ? Q.getSelectedInfographicIsoDate() : '');
  const getWeeks = typeof Q.getStockWeeklyWeekOptions === 'function'
    ? Q.getStockWeeklyWeekOptions
    : (typeof require === 'function' ? require('../get-stock-weekly-week-options.js') : null);
  const formatRange = typeof Q.formatRealestateWeeklyRange === 'function'
    ? Q.formatRealestateWeeklyRange
    : (typeof require === 'function' ? require('./format-realestate-weekly-range.js') : null);
  const rawWeeks = typeof getWeeks === 'function' ? getWeeks(iso, 14) : [];
  if (rawWeeks.length < 2) {
    weekSelect.replaceChildren();
    return 0;
  }
  const ordered = rawWeeks.slice(1).concat(rawWeeks.slice(0, 1));
  weekSelect.replaceChildren();
  for (const week of ordered) {
    const option = document.createElement('option');
    option.value = week.weekEnd;
    const endMs = Date.parse(week.weekEnd + 'T00:00:00Z');
    if (Number.isFinite(endMs)) {
      option.dataset.publishThursday = new Date(endMs + 7 * 86400000).toISOString().slice(0, 10);
    }
    option.textContent = (typeof formatRange === 'function' && formatRange(week.weekStart, week.weekEnd)) || week.label;
    weekSelect.appendChild(option);
  }
  weekSelect.value = ordered[0].weekEnd;
  return ordered.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fillRealestateWeeklyWeekOptions = fillRealestateWeeklyWeekOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fillRealestateWeeklyWeekOptions;
