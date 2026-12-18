// v3.11.16 — Hasan (2026-10-17): the info bot also gets everything done in the infographics ARCHIVE —
// opening the archive, tabs (active / deleted), search, filters, view, edit, download, delete, restore,
// permanent delete. Logged with template 'infographic-archive'; a card button names the card's title.
function installInfographicsArchiveActivityLogger() {
  if (window.__qnaInfographicsArchiveLogger) return;
  window.__qnaInfographicsArchiveLogger = true;
  const QNA = window.QNA || {};
  const timers = new WeakMap();
  const lastSent = new WeakMap();
  const cardTitle = (el) => {
    const card = el.closest ? el.closest('.card') : null;
    const title = card ? card.querySelector('.card-title') : null;
    return title ? String(title.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120) : '';
  };
  const send = (kind, label, value) => {
    if (!label && !value) return;
    QNA.sendInfographicActivity({ template: 'infographic-archive', kind, label: `🗂️ الأرشيف — ${label}`.trim(), value, field: '', lang: document.documentElement.lang || '' });
  };
  send('section', 'فتح أرشيف الإنفوجرافيك', '');
  document.addEventListener('click', (event) => {
    const el = event.target && event.target.closest ? event.target.closest('button, [role="button"], a, .tab, .chip') : null;
    if (!el || !QNA.shouldLogInfographicControl(el)) return;
    const title = cardTitle(el);
    send('button', QNA.getInfographicControlLabel(el), title);
  }, true);
  const onEdit = (event, delay) => {
    const el = event.target;
    if (!el || !el.tagName || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) || !QNA.shouldLogInfographicControl(el)) return;
    clearTimeout(timers.get(el));
    timers.set(el, setTimeout(() => {
      const value = QNA.getInfographicControlValue(el);
      if (lastSent.get(el) === value) return;
      lastSent.set(el, value);
      send(QNA.getInfographicControlKind(el), QNA.getInfographicControlLabel(el), value);
    }, delay));
  };
  document.addEventListener('input', (event) => onEdit(event, 1500), true);
  document.addEventListener('change', (event) => onEdit(event, 0), true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicsArchiveActivityLogger = installInfographicsArchiveActivityLogger;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installInfographicsArchiveActivityLogger);
  else installInfographicsArchiveActivityLogger();
}
