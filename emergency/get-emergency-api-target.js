// sos-qna-editor (emergency copy) — decides what to do with one request the editor makes.
// Kept on window.QNA_EMERGENCY (not window.QNA): some editor files reset window.QNA = {}.
//   pass    : not ours (other site, or a normal file) → the browser fetches it as usual
//   rebase  : a root URL ('/x') that missed the site folder → fetched from '<base>x'
//   static  : a read-only '/api/…' GET → its saved JSON under '<base>static-api/…' (only paths in staticApis)
//   upload  : '/api/upload' → the photo stays in this browser (blob: URL)
//   offline : anything else under '/api/' (archive, bots, AI, live data, saving) → «not available»
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.getApiTarget = function getEmergencyApiTarget(rawUrl, method) {
    var base = em.base || '/';
    var u;
    try { u = new URL(String(rawUrl), location.href); } catch (_) { return { type: 'pass' }; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return { type: 'pass' }; // blob:, data: (device photos)
    if (u.origin !== location.origin) return { type: 'pass' };
    var p = u.pathname;
    if (base !== '/' && p.indexOf(base) === 0) p = '/' + p.slice(base.length);
    else if (base !== '/' && p.indexOf('/api/') !== 0) return { type: 'rebase', url: base + p.slice(1) + u.search };
    if (p.indexOf('/api/') !== 0) return { type: 'pass' };
    var m = String(method || 'GET').toUpperCase();
    if (p === '/api/upload' && m === 'POST') return { type: 'upload' };
    if (m !== 'GET') return { type: 'offline', path: p };
    var extra = [];
    u.searchParams.forEach(function (_v, k) { if (k !== 't' && k !== 'v' && k !== '_') extra.push(k); });
    if (extra.length) return { type: 'offline', path: p };
    var p2 = p.replace(/\/+$/, '');
    var saved = em.staticApis || [];
    var known = saved.indexOf(p2) !== -1 || saved.indexOf(decodeURIComponent(p2)) !== -1;
    if (!known) return { type: 'offline', path: p };
    return { type: 'static', url: base + 'static-api' + p.slice(4) + '.json', path: p };
  };
})();
