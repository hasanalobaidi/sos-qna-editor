// v3.14.160 — QND «قوالب الموقع» ids (qnd2026-website-*) do not start with «un-», so the editor's renderTemplateOptions()
// also lists them in «القوالب العادية» (it keeps only un-* templates out of that group). They belong ONLY in
// «قوالب اليوم الوطني 2026»: this removes every option of a registered QND template that sits in any other optgroup
// of #templateSelect. Runs whenever the dropdown is rebuilt (wired at the end of this file). Selection is unaffected:
// the QND group keeps an option with the same value.
window.QNA = window.QNA || {};

window.QNA.removeQndDuplicatesFromOtherGroups = function removeQndDuplicatesFromOtherGroups() {
  const select = document.getElementById('templateSelect');
  if (!select) return;
  const ids = new Set(['qnd2026-website-news', 'qnd2026-website-amir']); // exact ids (Hydrogen review v3.14.161)
  const qndLabels = new Set(['قوالب اليوم الوطني 2026', 'Qatar National Day 2026 Templates']);
  select.querySelectorAll('optgroup').forEach(group => {
    if (qndLabels.has(group.label)) return;
    let removed = false;
    group.querySelectorAll('option').forEach(option => {
      if (!ids.has(option.value)) return;
      // Removing the SELECTED option would make the select jump to its first option: select the QND copy first.
      const keep = [...select.querySelectorAll('optgroup')].filter(g => qndLabels.has(g.label))
        .map(g => [...g.querySelectorAll('option')].find(o => o.value === option.value)).find(Boolean);
      // v3.14.167 (Carbon review): no QND copy = the template is switched off for this language / by Admin → it must not
      // live on in «القوالب العادية». Only the option someone is working on right now stays (no jump mid-work).
      if (!keep && option.selected) return;
      if (keep && option.selected) keep.selected = true;
      option.remove();
      removed = true;
    });
    if (removed && !group.querySelector('option')) group.remove(); // only a group WE emptied
  });
};

// Wiring (IIFE: no top-level const, safe in the fast-boot bundle).
(function () {
  if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
  const clean = window.QNA.removeQndDuplicatesFromOtherGroups;
  const watch = new MutationObserver(clean);
  const attach = () => {
    const select = document.getElementById('templateSelect');
    if (!select) { console.warn('[QNA] QND duplicates: #templateSelect missing'); return; }
    watch.observe(select, { childList: true, subtree: true });
    clean();
  };
  if (document.getElementById('templateSelect')) attach();
  else document.addEventListener('DOMContentLoaded', attach);
})();
