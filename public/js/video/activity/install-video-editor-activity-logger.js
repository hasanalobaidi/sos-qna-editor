// v3.12.88 — Hasan (2026-10-31): everything done in the Video Editor goes to @QNAeGRAPHICSbot —
// opening, edition / template / text / value edits, uploads (file names), button clicks. Typing is sent
// 1.5 s after it stops (final value). «حفظ» and the manual export are logged by the SERVER only when they
// succeed (server/video/activity/), so their buttons are skipped here; preview playback is not an edit.
function installVideoEditorActivityLogger() {
  if (window.__qnaVideoEditorLogger) return;
  window.__qnaVideoEditorLogger = true;
  const QNA = window.QNA || {};
  if (typeof QNA.sendVideoActivity !== 'function' || typeof QNA.shouldLogInfographicControl !== 'function') {
    console.warn('[QNA video] editor activity helpers missing');
    return;
  }
  const skip = new Set(['save', 'run', 'play', 'scrub']);
  const timers = new WeakMap();
  const lastSent = new WeakMap();
  const edition = () => {
    const el = document.getElementById('edition');
    return el ? el.value : '';
  };
  // field (control id) + raw (its value) let the server write the line in English (Hasan, 2026-10-31).
  const send = (kind, label, value, el) => {
    if (!label && !value) return;
    const raw = el && el.tagName === 'SELECT' ? el.value : '';
    QNA.sendVideoActivity({ template: 'video-editor', kind, label, value, edition: edition(), field: el ? el.id : '', raw });
  };
  send('open', 'فتح محرر الفيديو', '');
  document.addEventListener('click', (event) => {
    const el = event.target && event.target.closest ? event.target.closest('button, [role="button"], a') : null;
    if (!el || skip.has(el.id) || !QNA.shouldLogInfographicControl(el)) return;
    send('button', QNA.getInfographicControlLabel(el), '', el);
  }, true);
  const onEdit = (event, delay) => {
    const el = event.target;
    if (!el || !el.tagName || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) || skip.has(el.id) || !QNA.shouldLogInfographicControl(el)) return;
    clearTimeout(timers.get(el));
    timers.set(el, setTimeout(() => {
      const value = QNA.getInfographicControlValue(el);
      if (lastSent.get(el) === value) return;
      lastSent.set(el, value);
      send(QNA.getInfographicControlKind(el), QNA.getInfographicControlLabel(el), value, el);
    }, delay));
  };
  document.addEventListener('input', (event) => onEdit(event, 1500), true);
  document.addEventListener('change', (event) => onEdit(event, 0), true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installVideoEditorActivityLogger = installVideoEditorActivityLogger;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installVideoEditorActivityLogger);
  else installVideoEditorActivityLogger();
}
