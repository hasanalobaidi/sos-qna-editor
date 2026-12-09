// v3.11.30 — Search inside «🪄 الخلفيات المولّدة — تنزيل» (right panel dropdown). Shows only the rows whose
// description, «مولّدة / محفوظة», time or number contain every word typed (case and tatweel ignored).
// Returns how many rows are shown; the «لا توجد نتائج» line follows it.
function filterGeneratedBackgroundsDropdown(box, query) {
  if (!box) return 0;
  const clean = (text) => String(text || '').replace(/ـ/g, '').toLowerCase().trim();
  const words = clean(query).split(/\s+/).filter(Boolean);
  let shown = 0;
  box.querySelectorAll('.qna-gen-bg-dd__row').forEach((row) => {
    const haystack = clean(row.dataset.search);
    const match = words.every((word) => haystack.includes(word));
    row.hidden = !match;
    if (match) shown += 1;
  });
  const empty = box.querySelector('.qna-gen-bg-dd__empty');
  if (empty) empty.hidden = shown > 0;
  return shown;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterGeneratedBackgroundsDropdown = filterGeneratedBackgroundsDropdown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = filterGeneratedBackgroundsDropdown;
