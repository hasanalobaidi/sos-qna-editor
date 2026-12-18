// v3.12.44 — «الطقس» browser relay: ask the server which Met editions it still needs for a day
// (GET /api/infographics/weather-daily/met-relay) and relay each one that is due and missing.
// dateIso empty → today (Qatar clock, server side). onlyPeriod ('morning'|'evening') → that edition only, even before
// its usual issue time (the user pressed the button). One run at a time per page. Resolves { morning, evening } results.
// One function per file (Rule A1).

async function runMetRelayCheck(dateIso, onlyPeriod) {
  const Q = window.QNA = window.QNA || {};
  if (Q.metRelayBusy) return Q.metRelayBusy;
  // Both of today's editions already kept → nothing to ask until the Qatar date changes (quiet for everyone).
  if (!dateIso && !onlyPeriod && Q.metRelayDoneDay && Q.metRelayDoneDay === new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10)) return {};
  Q.metRelayBusy = (async () => {
    const out = {};
    try {
      const res = await fetch('/api/infographics/weather-daily/met-relay' + (dateIso ? '?date=' + encodeURIComponent(dateIso) : ''), { cache: 'no-store' });
      const status = await res.json().catch(() => null);
      if (!res.ok || !status || !status.ok) return out;
      if (!dateIso && status.date === status.today && status.morning && status.morning.have && status.evening && status.evening.have) Q.metRelayDoneDay = status.today;
      for (const period of ['morning', 'evening']) {
        if (onlyPeriod && period !== onlyPeriod) continue;
        const info = status[period];
        if (!info || info.have) { out[period] = { ok: true, already: true }; continue; }
        if (!onlyPeriod && !info.due) continue;
        out[period] = await Q.relayMetForecastOnce(status.date, period, info.url, !!onlyPeriod);
      }
    } catch (err) {
      out.error = (err && err.message) || String(err);
    } finally {
      Q.metRelayBusy = null;
    }
    return out;
  })();
  return Q.metRelayBusy;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.runMetRelayCheck = runMetRelayCheck;
}
if (typeof module !== 'undefined' && module.exports) module.exports = runMetRelayCheck;
