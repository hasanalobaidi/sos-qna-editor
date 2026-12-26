// v3.14.103 — Doha Forum Amir «إخفاء التمهيدي» (Hasan, 2026-12-05): shows the hide-T2 checkbox only for templates
// whose meta has `t2Toggle: true`; while it is ticked the T2 text / size / alignment rows are hidden. Switching to a
// template without the option clears the setting, so no other template loses its T2 without a visible control.
function applyT2HideToggleAvailability(meta) {
  var row = document.getElementById('t2HideRow');
  var box = document.getElementById('t2Hide');
  if (!row || !box) return;
  // v3.14.104 — while a template is switching (e.g. a post opening from the archive) the editor may still pass the
  // previous template's meta: ignore it, or the archived «إخفاء التمهيدي» would be cleared before the new meta loads.
  var st = window.state || {};
  if (meta && st.template && meta.name && meta.name !== st.template) return;
  var allowed = Boolean(meta && meta.t2Toggle);
  row.hidden = !allowed;
  if (!allowed && box.checked && !st.isLoadingFromArchive) {
    box.checked = false;
    box.dispatchEvent(new Event('change', { bubbles: true }));
  }
  var hideRest = allowed && box.checked;
  document.querySelectorAll('[data-t2-detail]').forEach(function (el) { el.hidden = hideRest; });
  if (!box.dataset.t2ToggleWired) {
    box.dataset.t2ToggleWired = '1';
    box.addEventListener('change', function () {
      var current = window.QNA && window.QNA.activeTemplateMeta;
      var hide = Boolean(current && current.t2Toggle) && box.checked;
      document.querySelectorAll('[data-t2-detail]').forEach(function (el) { el.hidden = hide; });
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyT2HideToggleAvailability = applyT2HideToggleAvailability;
}
