// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign): the nine managed values (per metal: change %, Sunday price, Thursday
// price) read from the URL. The export renders the page from the URL and never calls setAll() (v3.10.61 lesson), so this
// is the source of truth there; the editor preview then updates them through setAll(). Missing → EMPTY (Rule C6).
// The headline and the date line are ordinary fields (the shared fill draws them). One function per file (Rule A1).

export default function readMetalsWeeklyRangeUrlValues() {
  const keys = ['pct1', 'start1', 'end1', 'pct2', 'start2', 'end2', 'pct0', 'start0', 'end0'];
  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) { supplied = {}; }
  const values = {};
  for (const key of keys) values[key] = String(supplied[key] ?? params.get(key) ?? '');
  return values;
}
