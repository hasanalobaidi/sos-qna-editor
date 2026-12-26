window.QNA = window.QNA || {};

// v3.10.47 — saves the export format for all editors ({ format: 'png'|'jpg'|'webp', showPicker }).
// Returns the saved settings, or null on error.
window.QNA.saveAdminExportFormatSettings = async function saveAdminExportFormatSettings(settings) {
  try {
    const res = await fetch('/api/admin/export-format/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings || {})
    });
    if (!res.ok) {
      console.warn('[QNA] export format settings save failed: HTTP ' + res.status);
      return null;
    }
    const data = await res.json();
    return (data && data.settings) || null;
  } catch (err) {
    console.warn('[QNA] export format settings save failed', err);
    return null;
  }
};
