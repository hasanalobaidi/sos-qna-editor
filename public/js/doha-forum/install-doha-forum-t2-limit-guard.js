// v3.14.101 — Doha Forum, English / LTR only (Hasan, 2026-12-04): «the user should use 60 characters for T2 as max;
// with 61 letters export is blocked … any extra text will not show and the user will see an alert». Opt-in through
// meta.t2Limit = { ltrMaxChars, ltrMinFontSize } (the layout hides letters past the limit). This guard shows a live
// counter under the T2 field and stops every export button (capture phase) with an alert while the T2 is too long.
// Arabic posts are never touched. Installed once.
function installDohaForumT2LimitGuard() {
  if (window.QNA.dohaForumT2LimitGuardInstalled) return true;
  window.QNA.dohaForumT2LimitGuardInstalled = true;
  var read = function () {
    var meta = window.QNA.activeTemplateMeta;
    var limit = meta && meta.t2Limit && Number(meta.t2Limit.ltrMaxChars);
    var lang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
    var input = document.getElementById('t2Input');
    var hidden = window.state && window.state.t2Hide && meta && meta.t2Toggle; // v3.14.103 T2 hidden → no limit
    if (!limit || !input || lang === 'ar' || hidden) return { active: false, input: input };
    var count = String(input.value || '').trim().length;
    return { active: true, input: input, limit: limit, count: count, over: count > limit };
  };
  var paint = function () {
    var r = read();
    var hint = document.getElementById('dohaT2LimitHint');
    if (!r.input) return;
    if (!r.active) { if (hint) hint.remove(); return; }
    if (!hint) {
      hint = document.createElement('div');
      hint.id = 'dohaT2LimitHint';
      hint.style.cssText = 'font-size:13px;margin-top:4px;text-align:left;direction:ltr;font-weight:600;';
      r.input.insertAdjacentElement('afterend', hint);
    }
    hint.textContent = r.over
      ? r.count + ' / ' + r.limit + ' — T2 is too long: only the first ' + r.limit + ' characters show and export is blocked.'
      : r.count + ' / ' + r.limit;
    hint.style.color = r.over ? '#c0392b' : '#777';
    r.input.style.outline = r.over ? '2px solid #c0392b' : '';
  };
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 't2Input') paint(); }, true);
  document.addEventListener('change', paint, true);
  setInterval(paint, 1500); // template / language switches
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"], .btn-export, [data-export-action]') : null;
    if (!target) return;
    var r = read();
    if (!r.active || !r.over) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    paint();
    alert('T2 is ' + r.count + ' characters. The maximum is ' + r.limit + ' characters.\nShorten the T2 to export.\n\n'
      + 'التمهيدي (T2) ' + r.count + ' حرفاً، والحد الأقصى ' + r.limit + ' حرفاً. اختصره لتتمكن من التصدير.');
    if (r.input.focus) r.input.focus();
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installDohaForumT2LimitGuard = installDohaForumT2LimitGuard;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installDohaForumT2LimitGuard);
  else installDohaForumT2LimitGuard();
}
