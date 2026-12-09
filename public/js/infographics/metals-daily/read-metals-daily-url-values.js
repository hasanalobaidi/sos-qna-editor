// v3.12.11 — «أسعار المعادن اليوم»: the nine values this page draws itself (three changes, six prices),
// read from the URL. The export renders the page from the URL and never calls setAll() (v3.10.61 lesson),
// so this is the source of truth there; the editor preview then updates them through setAll().
// infographicFields (JSON) wins over a plain query key; a missing value falls back to the meta.json default.
// One function per file (Rule A1).

export default function readMetalsDailyUrlValues() {
  const defaults = {
    change0: '0.00', change1: '0.00', change2: '0.00',
    buy1: '0000.00000', sell1: '0000.00000',
    buy2: '00.00000', sell2: '00.00000',
    buy0: '0000.00000', sell0: '0000.00000'
  };
  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) { supplied = {}; }
  const values = {};
  for (const key of Object.keys(defaults)) values[key] = String(supplied[key] ?? params.get(key) ?? defaults[key]);
  return values;
}
