// v3.14.161 — «ارشيف الموقع» (Hasan, 2026-12-11: website-template images in the website archive ONLY).
// Same storage and API as the posts archive; this picks the page's half of the list:
//   'posts'   → everything except the website-template items (as before for every other post),
//   'website' → only the website-template items.
// Keeps the list's day counts in step (v3.14.164, Hasan: «each one its own post counter»): dayCountItems carry
// metadata.website from the server (older servers: the website names known from the list); the whole-archive
// userTotals are split by the server — posts keep { editors, editorsAuto, auto }, the website page gets userTotals.website
// and allCount = every website item; the posts page also gets websiteUserTotals to take website exports out of the
// lifetime «إجمالي التصدير» numbers (subtract-website-exports-from-lifetime-totals.js).
// Needs window.QNA.isWebsiteArchiveItem (is-website-archive-item.js).
window.QNA = window.QNA || {};

window.QNA.splitArchiveFilesByKind = function splitArchiveFilesByKind(files, kind) {
  const list = Array.isArray(files) ? files : [];
  const isWebsite = window.QNA.isWebsiteArchiveItem;
  // v3.14.167 (Carbon review): helper missing → the website page shows nothing rather than every post.
  if (typeof isWebsite !== 'function') { console.warn('[QNA] website archive: isWebsiteArchiveItem missing'); return kind === 'website' ? [] : list; }
  const wantWebsite = kind === 'website';
  const out = list.filter(item => Boolean(isWebsite(item)) === wantWebsite);
  const websiteNames = new Set(list.filter(item => isWebsite(item)).map(item => item.name || item.id));
  if (Array.isArray(list.dayCountItems)) {
    const isWebsiteEntry = entry => Boolean(entry && ((entry.metadata && entry.metadata.website === true) || websiteNames.has(entry.name || entry.id)));
    out.dayCountItems = list.dayCountItems.filter(entry => isWebsiteEntry(entry) === wantWebsite);
  }
  const totals = list.userTotals;
  const websiteTotals = totals && totals.website && typeof totals.website === 'object' ? totals.website : null;
  if (!wantWebsite && totals) {
    out.userTotals = totals;
    if (websiteTotals) out.websiteUserTotals = websiteTotals;
  }
  if (wantWebsite && websiteTotals) {
    out.userTotals = websiteTotals;
    if (Number.isFinite(Number(websiteTotals.all))) out.allCount = Number(websiteTotals.all);
  }
  return out;
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.splitArchiveFilesByKind;
