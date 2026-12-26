// v3.10.93 — «RAM monitor» card in the Admin control panel: current heap / container memory against their
// limits, a 24-hour line (one point per minute, spans restarts — read from memory-log.jsonl on the server),
// restarts, moments the memory passed the warning line (with the requests running then) and the heavy requests.
// Data: GET /api/admin/memory (admin only). Leaves the previous content on a fetch failure.
async function renderAdminMemoryMonitor(container) {
  if (!container) { console.warn('[QNA] RAM monitor container missing'); return; }
  try {
    const res = await fetch('/api/admin/memory', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const mb = (bytes) => `${Math.round((Number(bytes) || 0) / 1048576)} MB`;
    const pct = (used, limit) => (limit ? Math.min(100, Math.round((used / limit) * 100)) : 0);
    const esc = (text) => String(text == null ? '' : text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const time = (ms) => new Date(ms).toLocaleString('en-GB', { timeZone: 'Asia/Qatar', hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' });
    const cur = data.current || {};
    const heapPct = pct(cur.heapUsed, cur.heapLimit);
    const contPct = pct(cur.containerUsed, cur.containerLimit);
    const bar = (value) => `<div class="storage-bar"><div class="storage-bar-fill ${value >= 85 ? 'is-critical' : value >= 70 ? 'is-warning' : ''}" style="width:${value}%"></div></div>`;
    const samples = Array.isArray(data.samples) ? data.samples : [];
    let chart = '<div class="empty">No samples yet.</div>';
    if (samples.length > 1) {
      const w = 600; const h = 90;
      const t0 = samples[0].at; const t1 = samples[samples.length - 1].at || t0 + 1;
      const x = (at) => ((at - t0) / Math.max(1, t1 - t0)) * w;
      const y = (s, key, limitKey) => h - (pct(s[key], s[limitKey]) / 100) * h;
      const line = (key, limitKey) => samples.map((s, i) => `${i ? 'L' : 'M'}${x(s.at).toFixed(1)},${y(s, key, limitKey).toFixed(1)}`).join(' ');
      const restartLines = (data.restarts || []).filter((at) => at >= t0).map((at) => `<line x1="${x(at).toFixed(1)}" x2="${x(at).toFixed(1)}" y1="0" y2="${h}" stroke="#8A1538" stroke-dasharray="3 3" stroke-width="1"/>`).join('');
      chart = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:90px;display:block;background:rgba(127,127,127,.08);border-radius:6px">
        <line x1="0" x2="${w}" y1="${h * 0.2}" y2="${h * 0.2}" stroke="#c0392b" stroke-width="0.6" stroke-dasharray="4 4"/>
        ${restartLines}
        <path d="${line('containerUsed', 'containerLimit')}" fill="none" stroke="#7f8c8d" stroke-width="1.2"/>
        <path d="${line('heapUsed', 'heapLimit')}" fill="none" stroke="#8A1538" stroke-width="1.6"/>
      </svg>
      <div class="storage-footnote">${time(t0)} → ${time(t1)} · maroon = editor heap % · grey = whole container % · dashed red = 80 % warning · dashed maroon = restart</div>`;
    }
    const highRows = (data.high || []).slice(0, 8).map((e) => `<div><span>${time(e.at)} — heap ${mb(e.heapUsed)}/${mb(e.heapLimit)}</span><span>${esc((e.inFlight || []).slice(0, 3).map((r) => `${r.method} ${r.path}`).join(', ') || 'no request running (background timer?)')}</span></div>`).join('');
    const heavyRows = (data.heavy || []).slice(0, 10).map((e) => `<div><span>${time(e.at)} — ${esc(e.method)} ${esc(e.path)}</span><span>+${mb(e.heapGrowth)} · reply ${mb(e.replyBytes)} · ${Math.round((e.ms || 0) / 100) / 10}s</span></div>`).join('');
    container.innerHTML = `
      <h3 style="margin:0 0 8px">RAM monitor — ذاكرة الخادم</h3>
      <div class="storage-summary">Editor heap <strong>${mb(cur.heapUsed)}</strong> of <strong>${mb(cur.heapLimit)}</strong> (${heapPct}%) · process ${mb(cur.rss)} · uptime ${Math.round((cur.uptimeS || 0) / 60)} min</div>
      ${bar(heapPct)}
      <div class="storage-summary">Whole container (incl. Chromium) <strong>${mb(cur.containerUsed)}</strong> of <strong>${cur.containerLimit ? mb(cur.containerLimit) : '?'}</strong> (${contPct}%)</div>
      ${bar(contPct)}
      ${chart}
      <div class="storage-breakdown">
        <div><span><strong>Restarts (last 24 h)</strong></span><span>${(data.restarts || []).filter((at) => Date.now() - at < 86400000).length}</span></div>
        <div><span><strong>Running now</strong></span><span>${esc((data.running || []).map((r) => `${r.method} ${r.path}`).join(', ') || '—')}</span></div>
      </div>
      <div class="storage-breakdown"><div><span><strong>Memory passed the warning line</strong></span><span>requests running then</span></div>${highRows || '<div><span>none</span><span></span></div>'}</div>
      <div class="storage-breakdown"><div><span><strong>Heavy requests</strong> (heap +20 MB or reply ≥ 5 MB)</span><span></span></div>${heavyRows || '<div><span>none</span><span></span></div>'}</div>
      <div class="storage-footnote">Log file: memory-log.jsonl on the disk (5 MB, rotated). Render log lines start with [mem].</div>`;
  } catch (error) {
    if (!container.innerHTML) container.innerHTML = `<div class="empty">Could not load the RAM monitor: ${String(error.message || error)}</div>`;
    console.warn('[QNA] RAM monitor load failed', error);
  }
}

window.QNA = window.QNA || {};
window.QNA.renderAdminMemoryMonitor = renderAdminMemoryMonitor;
