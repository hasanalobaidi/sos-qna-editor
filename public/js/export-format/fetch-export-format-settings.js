window.QNA = window.QNA || {};

// v3.10.47 — reads the admin's export-format settings ({ format, showPicker }).
// Returns null on any network/server error so the caller keeps the safe default (PNG, picker hidden).
window.QNA.fetchExportFormatSettings = async function fetchExportFormatSettings() {
  try {
    const res = await fetch('/api/export-format/settings', {
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });
    if (!res.ok) {
      console.warn('[QNA] export format settings: HTTP ' + res.status + ' — keeping PNG');
      return null;
    }
    const data = await res.json();
    return (data && data.settings) || null;
  } catch (err) {
    console.warn('[QNA] export format settings could not be loaded — keeping PNG', err);
    return null;
  }
};
