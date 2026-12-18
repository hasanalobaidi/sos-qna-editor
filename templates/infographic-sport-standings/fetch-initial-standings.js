// Opening the template with nothing in it is useless, so - exactly like مواقيت الصلاة, which
// fills itself with today's times - an empty table pulls the current standings from the official
// source on open. Everything stays editable afterwards.
//
// Failure is silent on purpose: the table simply stays empty and the editor fills it by hand.
// A news graphic must never show numbers whose provenance we are unsure of.
export async function fetchInitialStandings(competitionFolder) {
  try {
    const url = '/api/league-standings?competition=' + encodeURIComponent(competitionFolder);
    const res = await fetch(url);
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.rows) || !data.rows.length) return null;
    return { rows: data.rows, round: data.round, source: data.source, fetchedAt: data.fetchedAt };
  } catch (err) {
    return null;
  }
}
