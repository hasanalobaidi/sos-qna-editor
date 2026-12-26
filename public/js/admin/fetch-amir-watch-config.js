window.QNA = window.QNA || {};

window.QNA.fetchAmirWatchConfig = function fetchAmirWatchConfig() {
  return fetch('/api/amir-watch/config', { credentials: 'same-origin' })
    .then(res => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))));
};
