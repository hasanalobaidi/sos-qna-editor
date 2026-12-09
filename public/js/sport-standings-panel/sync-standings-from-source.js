window.QNA = window.QNA || {};

// Pulls the table from the official sources (QSL first, then QFA). Returns a result object rather
// than touching the DOM, so the caller decides what to do with a failure.
//
// A failed sync must NEVER leave half a table on screen: on any error the caller keeps whatever is
// already there. A news graphic showing numbers of unknown provenance is worse than an empty one.
window.QNA.syncStandingsFromSource = async function syncStandingsFromSource(competitionFolder, force) {
  try {
    const url = '/api/league-standings?competition=' + encodeURIComponent(competitionFolder) + (force ? '&force=1' : '');
    const res = await fetch(url, { credentials: 'same-origin' });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.rows) || !data.rows.length) {
      return { ok: false, error: (data && data.error) || 'تعذّر جلب جدول الترتيب', attempts: data && data.attempts };
    }
    return { ok: true, rows: data.rows, round: data.round, sourceName: data.sourceName, fetchedAt: data.fetchedAt };
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بمصدر الترتيب' };
  }
};
