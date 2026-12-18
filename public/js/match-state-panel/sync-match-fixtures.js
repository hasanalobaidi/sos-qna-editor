window.QNA = window.QNA || {};

// Pulls the fixtures/results list from the official source. Returns a result object and never
// touches the DOM, so a failure leaves whatever is on screen exactly as it was.
// `prefer` = 'bundled' asks for the competition's STORED official schedule (v3.09.52) - no network.
window.QNA.syncMatchFixtures = async function syncMatchFixtures(competitionFolder, region, force, prefer) {
  try {
    const url = '/api/league-fixtures?competition=' + encodeURIComponent(competitionFolder)
      + '&region=' + encodeURIComponent(region) + (force ? '&force=1' : '')
      + (prefer === 'bundled' ? '&prefer=bundled' : '');
    const res = await fetch(url, { credentials: 'same-origin' });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.fixtures) || !data.fixtures.length) {
      return { ok: false, error: (data && data.error) || 'تعذّر جلب جدول المباريات' };
    }
    return { ok: true, fixtures: data.fixtures, sourceName: data.sourceName,
             fetchedAt: data.fetchedAt, unmatchedVenues: data.unmatchedVenues || [],
             timeNote: data.timeNote || '', notDrawnYet: data.notDrawnYet || 0,
             fromBundle: !!data.fromBundle, liveError: data.liveError || '' };
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بمصدر المباريات' };
  }
};
