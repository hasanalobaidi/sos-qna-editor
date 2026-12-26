// v3.13.39 — «Bandwidth · Render bill» card in the Admin control panel (Hasan, 3 Nov 2026: Render bill 40$ →
// full monitor). Shows: the bill level from the Render watch (month so far, projected month end, target / limit),
// the «bandwidth saver» switch (auto / on / off), what sent the most data today and this month (estimated from
// this server's meter) and a bar per day. Data: GET /api/admin/bandwidth (admin only). Keeps the previous content
// when a refresh fails. One function per file (QNA rule).
async function renderAdminBandwidthMonitor(container) {
  if (!container) { console.warn('[QNA] bandwidth monitor container missing'); return; }
  try {
    const res = await fetch('/api/admin/bandwidth', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const esc = (text) => String(text == null ? '' : text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const size = (bytes) => { const mb = (Number(bytes) || 0) / 1048576; return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`; };
    const usd = (n) => `${(Number(n) || 0).toFixed(2)}$`;
    const b = data.budget;
    const colors = { ok: '#1e8449', warn: '#b7950b', high: '#ca6f1e', over: '#c0392b' };
    const names = { ok: 'OK — within budget', warn: 'WARN — projected above target', high: 'HIGH — projected above limit', over: 'OVER — limit already passed' };
    let budgetHtml = '<div class="storage-footnote">Render bill watch: no data on this server yet (it runs on beta; stable shows the level it reads from beta every 15 min).</div>';
    if (b && b.level) {
      const pct = b.limitUsd ? Math.min(100, Math.round(((b.projectedUsd || b.floorUsd || 0) / b.limitUsd) * 100)) : 0;
      const fullNumbers = typeof b.mtdGb === 'number';
      budgetHtml = `<div class="storage-summary"><strong style="color:${colors[b.level] || '#555'}">${esc(names[b.level] || b.level)}</strong>`
        + (fullNumbers ? ` · ${esc(b.month)}: <strong>${b.mtdGb} GB</strong>, bill so far <strong>${usd(b.floorUsd)}</strong> · projected month end <strong>${usd(b.projectedUsd)}</strong> (${b.projectedGb} GB, ${b.rateGbPerDay} GB/day) · target ${usd(b.targetUsd)} / limit ${usd(b.limitUsd)}` : '')
        + ` · checked ${esc(new Date(b.checkedAt).toLocaleString('en-GB', { timeZone: 'Asia/Qatar', hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }))}</div>`
        + (fullNumbers ? `<div class="storage-bar"><div class="storage-bar-fill ${pct >= 100 ? 'is-critical' : pct >= 80 ? 'is-warning' : ''}" style="width:${pct}%"></div></div>` : '');
    }
    const saver = data.saver || {};
    const saverHtml = `<div class="storage-summary" style="margin-top:8px">Bandwidth saver: <strong>${saver.on ? 'ON' : 'off'}</strong> (mode ${esc(saver.mode || 'auto')}) `
      + ['auto', 'on', 'off'].map((m) => `<button type="button" data-bw-saver="${m}" ${saver.mode === m ? 'disabled' : ''} style="margin-inline-start:6px">${m}</button>`).join('')
      + '<div class="storage-footnote">auto = switches on by itself when the projected bill reaches the limit; it only slows background checks — exports, publishing and editing are never blocked.</div></div>';
    const rows = (list) => (list || []).slice(0, 10).map((r) => `<div><span>${esc(r.group)}</span><span>${size(r.billed)} est. · ${size(r.bytes)} raw · ${r.req} req</span></div>`).join('') || '<div class="empty">No data yet.</div>';
    const days = (data.meter && data.meter.days) || [];
    const max = Math.max(1, ...days.map((d) => d.billed || 0));
    const dayBars = days.map((d) => `<div title="${esc(d.day)}: ${size(d.billed)} est." style="flex:1;min-width:6px;background:#8A1538;opacity:.85;height:${Math.max(2, Math.round(((d.billed || 0) / max) * 60))}px"></div>`).join('');
    container.innerHTML = `
      <h3 style="margin:0 0 8px">Bandwidth · Render bill — استهلاك البيانات</h3>
      ${budgetHtml}
      ${saverHtml}
      <h4 style="margin:12px 0 4px">Most data today (this server, estimated)</h4>
      <div class="storage-breakdown">${rows(data.meter && data.meter.today)}</div>
      <h4 style="margin:12px 0 4px">Which page asked for it (today)</h4>
      <div class="storage-breakdown">${rows(data.meter && data.meter.pagesToday)}</div>
      <h4 style="margin:12px 0 4px">Most data this month</h4>
      <div class="storage-breakdown">${rows(data.meter && data.meter.monthTop)}</div>
      <div style="display:flex;align-items:flex-end;gap:2px;height:62px;margin-top:10px">${dayBars}</div>
      <div class="storage-footnote">One bar per day (UTC) · estimated = text replies × 0.3 (Render compresses them), images/videos 1:1 · the Render bill numbers come from Render itself.</div>`;
    container.querySelectorAll('[data-bw-saver]').forEach((button) => {
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          await fetch('/api/admin/bandwidth/saver', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: button.dataset.bwSaver }) });
        } catch (error) { console.warn('[QNA] bandwidth saver switch failed', error); }
        renderAdminBandwidthMonitor(container);
      });
    });
  } catch (error) {
    console.warn('[QNA] bandwidth monitor refresh failed:', error.message);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderAdminBandwidthMonitor = renderAdminBandwidthMonitor;
}
