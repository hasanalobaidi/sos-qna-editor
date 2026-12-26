// «أسعار المعادن في الأسبوع» (infographic-metals-weekly / -story): the six prices this page draws itself, read from the
// URL. The export renders the page from the URL and never calls setAll() (v3.10.61 lesson), so this is the source of
// truth there; the editor preview then updates them through setAll(). A missing price stays EMPTY (no placeholder —
// Rule C6). One function per file (Rule A1).

export default function readMetalsWeeklyUrlValues() {
  const keys = ['buy1', 'sell1', 'buy2', 'sell2', 'buy0', 'sell0'];
  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) { supplied = {}; }
  const values = {};
  for (const key of keys) values[key] = String(supplied[key] ?? params.get(key) ?? '');
  return values;
}
