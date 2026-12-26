// v3.14.164 (Hasan, 2026-12-11: «posts archive and web posts archive, each one its own post counter, they are different
// archives and different type of posts»). The posts archive's lifetime numbers (/api/users/export-counts: old Telegram
// bot + every web export) also hold the «ارشيف الموقع» website images. This returns a copy of that map without them:
// each person's number minus their website items (websiteTotals = the server's userTotals.website, keyed by e-mail,
// else lower-case name), and grandAll minus every website item. Never below 0; the input map is not changed.
// Used only on the posts archive page. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.subtractWebsiteExportsFromLifetimeTotals = function subtractWebsiteExportsFromLifetimeTotals(lifetime, websiteTotals) {
  if (!lifetime || typeof lifetime !== 'object' || !websiteTotals || typeof websiteTotals !== 'object') return lifetime;
  const perKey = Object.create(null);
  for (const group of [websiteTotals.editors, websiteTotals.editorsAuto]) {
    if (!group || typeof group !== 'object') continue;
    for (const key of Object.keys(group)) perKey[key] = (perKey[key] || 0) + (Number(group[key]) || 0);
  }
  const byNameWebsite = websiteTotals.byName && typeof websiteTotals.byName === 'object' ? websiteTotals.byName : null;
  const less = (map, counts) => {
    const copy = {};
    for (const key of Object.keys(map || {})) {
      const minus = Number(counts[String(key).trim().toLowerCase()]) || 0;
      copy[key] = Math.max(0, (Number(map[key]) || 0) - minus);
    }
    return copy;
  };
  const all = Number(websiteTotals.all) || 0;
  return {
    ...lifetime,
    byEmail: less(lifetime.byEmail, perKey),
    byName: less(lifetime.byName, byNameWebsite || perKey), // names: the server's website.byName (older servers: perKey)
    grandAll: Math.max(0, (Number(lifetime.grandAll) || 0) - all)
  };
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.subtractWebsiteExportsFromLifetimeTotals;
