window.QNA = window.QNA || {};

// Sends only the fields the panel owns. The server merges them over the stored config and
// re-validates, so a field this page does not know about is never blanked by saving here.
window.QNA.saveAmirWatchConfig = function saveAmirWatchConfig(config) {
  return fetch('/api/amir-watch/config', {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(config || {})
  }).then(res => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))));
};
