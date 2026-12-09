// v3.11.16 — Hasan (2026-10-17): the info bot must get everything any user does in the infographics
// section, in all details — text typed, uploads, language and section / sub-section switches, options,
// sliders, buttons. One listener on the page (capture phase, so no panel code is touched):
//   • typing and sliders: sent 1.5 s after the editor stops, with the final value;
//   • selects, switches, uploads, colours: sent at once;
//   • button clicks: sent at once with the button's name.
// Only while the open template is an «infographic-*» one (checked at the event and just after it, so the
// switch INTO an infographic section is logged too). The same value is never sent twice in a row.
function installInfographicActivityLogger() {
  if (window.__qnaInfographicActivityLogger) return;
  window.__qnaInfographicActivityLogger = true;
  const QNA = window.QNA || {};
  const lastSent = new WeakMap();
  const timers = new WeakMap();
  const currentTemplate = () => String((window.state && window.state.template) || '');
  const isInfo = (template) => template.startsWith('infographic-');
  const report = (el, templateAtEvent) => {
    setTimeout(() => {
      const now = currentTemplate();
      const template = isInfo(now) ? now : (isInfo(templateAtEvent) ? templateAtEvent : '');
      if (!template) return;
      const kind = QNA.getInfographicControlKind(el);
      const label = QNA.getInfographicControlLabel(el);
      const value = kind === 'button' ? '' : QNA.getInfographicControlValue(el);
      const key = `${template}|${label}|${value}`;
      if (lastSent.get(el) === key) return;
      lastSent.set(el, key);
      if (!label && !value) return;
      QNA.sendInfographicActivity({
        template, kind, label, value,
        field: el.getAttribute('data-field') || el.id || '',
        lang: (window.state && (window.state.contentLanguage || window.state.contentLang)) || document.documentElement.lang || ''
      });
    }, 250);
  };
  const onEdit = (event, delay) => {
    const el = event.target;
    if (!el || !el.tagName || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
    if (!QNA.shouldLogInfographicControl(el)) return;
    const templateAtEvent = currentTemplate();
    clearTimeout(timers.get(el));
    if (!delay) { report(el, templateAtEvent); return; }
    timers.set(el, setTimeout(() => report(el, templateAtEvent), delay));
  };
  document.addEventListener('input', (event) => {
    const type = String((event.target && event.target.type) || '').toLowerCase();
    const typed = event.target && (event.target.tagName === 'TEXTAREA' || /^(text|search|number|range|url|tel|email|)$/.test(type));
    if (typed) onEdit(event, 1500);
  }, true);
  document.addEventListener('change', (event) => onEdit(event, 0), true);
  document.addEventListener('click', (event) => {
    const el = event.target && event.target.closest ? event.target.closest('button, [role="button"], a.btn, .chip') : null;
    if (!el || !QNA.shouldLogInfographicControl(el)) return;
    report(el, currentTemplate());
    lastSent.delete(el);
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicActivityLogger = installInfographicActivityLogger;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installInfographicActivityLogger);
  else installInfographicActivityLogger();
}
