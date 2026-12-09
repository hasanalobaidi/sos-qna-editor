// v3.11.64 — Hasan (2026-10-20): a search in «مكتبة الصور» (the infographic background list). A search box above the
// list keeps only the matching pictures (landmarks and AI-generated alike); every typed word must match and Arabic
// spelling details are ignored (tatweel, diacritics, أ / إ / آ → ا, ى → ي, ة → ه). Enter applies the first match,
// Esc clears. Re-filters when pictures are added to the list later (generated backgrounds). Nothing is removed.
function installInfographicImageLibrarySearch(section, select) {
  if (!section || !select) { console.warn('[QNA] image library search: list missing'); return null; }
  if (section.querySelector('#infographicImageLibrarySearch')) return section.querySelector('#infographicImageLibrarySearch');
  const norm = (s) => String(s || '').toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  const wrap = document.createElement('div');
  wrap.className = 'infographic-image-library-search';
  wrap.style.cssText = 'margin:0 0 8px;';
  const input = document.createElement('input');
  input.type = 'search';
  input.id = 'infographicImageLibrarySearch';
  input.dir = 'rtl';
  input.placeholder = '🔍 ابحث في مكتبة الصور…';
  input.setAttribute('aria-label', 'ابحث في مكتبة الصور');
  input.style.cssText = 'width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid #8A153866;border-radius:8px;background:#fff;color:#333;font:inherit;';
  const note = document.createElement('small');
  note.id = 'infographicImageLibrarySearchNote';
  note.style.cssText = 'display:block;margin-top:4px;color:#8A1538;font-weight:700;min-height:1em;';
  wrap.append(input, note);
  select.before(wrap);
  const apply = () => {
    const words = norm(input.value).split(' ').filter(Boolean);
    let shown = 0;
    for (const option of select.querySelectorAll('option')) {
      if (option.value === 'clean') continue; // the hidden «مكتبة الصور» placeholder
      const hit = !words.length || words.every((w) => norm(option.textContent).includes(w));
      option.hidden = !hit;
      if (hit) shown++;
    }
    for (const group of select.querySelectorAll('optgroup')) group.hidden = ![...group.children].some((o) => !o.hidden && o.value !== 'clean');
    note.textContent = words.length ? (shown ? `${shown} نتيجة — افتح القائمة للاختيار، أو Enter لأول نتيجة` : 'لا توجد نتائج') : '';
    return shown;
  };
  input.addEventListener('input', apply);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { input.value = ''; apply(); return; }
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const first = [...select.querySelectorAll('option')].find((o) => !o.hidden && o.value !== 'clean');
    if (first && select.value !== first.value) { select.value = first.value; select.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  new MutationObserver(() => { if (input.value) apply(); }).observe(select, { childList: true, subtree: true });
  // the generator button (and others) are put right before the list later: keep the search box directly above it
  new MutationObserver(() => { if (wrap.nextElementSibling !== select && select.parentElement) select.before(wrap); }).observe(section, { childList: true });
  window.QNA?.installImageLibraryResultList?.(wrap, select, input, note);
  return input;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicImageLibrarySearch = installInfographicImageLibrarySearch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicImageLibrarySearch;
