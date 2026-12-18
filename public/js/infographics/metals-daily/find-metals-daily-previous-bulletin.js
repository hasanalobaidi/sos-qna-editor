// v3.12.11 — «أسعار المعادن اليوم»: the QNA metals bulletin of the working day BEFORE isoDate.
// Asks the existing route (/api/infographics/metal-prices/qna-article?date=) for each of the seven days
// before, newest first; Friday / Saturday / holidays simply answer 404. A reply is accepted only when its
// publish date really is the day asked for and it carries all six prices, so the latest bulletin is never
// mistaken for an older one. Returns { isoDate, metals, publishDateTime } or null.
// One function per file (Rule A1).

async function findMetalsDailyPreviousBulletin(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ''));
  if (!match) return null;
  const base = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
  for (let back = 1; back <= 7; back++) {
    const day = new Date(base - back * 86400000).toISOString().slice(0, 10);
    try {
      const res = await fetch('/api/infographics/metal-prices/qna-article?date=' + encodeURIComponent(day));
      if (!res.ok) continue;
      const data = await res.json();
      const metals = data && data.metals;
      const published = String((data && data.publishDateTime) || '');
      if (!data || !data.ok || !metals || !published.startsWith(day)) continue;
      if (!metals.sell0 || !metals.sell1 || !metals.sell2) continue;
      return { isoDate: day, metals, publishDateTime: published };
    } catch (err) {
      console.warn('[QNA] «أسعار المعادن اليوم»: previous bulletin request failed for ' + day, err);
    }
  }
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findMetalsDailyPreviousBulletin = findMetalsDailyPreviousBulletin;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findMetalsDailyPreviousBulletin;
