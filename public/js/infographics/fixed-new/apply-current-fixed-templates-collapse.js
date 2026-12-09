// v3.13.00 — From 1 Nov 2026 «القوالب الحالية» (the old «تصنيف الثوابت» menu) is no longer used (Hasan, 2026-10-31): its heading
// becomes a toggle button with a «لا تستخدم» badge and its two dropdowns start CLOSED. Only the menu's own five elements
// (exact ids from render-fixed-infographics-menu.js) go into the closed body — anything else the editor puts in the card
// (backgrounds, image inputs) is never hidden. renderFixedInfographicsMenu() redraws the card on every selection, so this
// runs again after each draw; the open / closed choice is kept on the card (data-current-open). One function per file (Rule A1).

function applyCurrentFixedTemplatesCollapse() {
  const host = document.getElementById('generalInfographicsSection');
  if (!host) return;
  const title = host.querySelector('#fixedCurrentTemplatesTitle');
  if (!title) {
    console.warn('[QNA] «القوالب الحالية»: heading missing; collapse not applied');
    return;
  }
  if (host.querySelector('#fixedCurrentTemplatesToggle')) return;
  const parts = [
    host.querySelector('label[for="fixedPeriodicitySelect"]'),
    host.querySelector('#fixedPeriodicitySelect'),
    host.querySelector('label[for="fixedInfographicTemplateSelect"]'),
    host.querySelector('#fixedInfographicTemplateSelect'),
    host.querySelector('#fixedTemplateNote')
  ].filter(Boolean);
  const open = host.dataset.currentOpen === '1';

  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'fixedCurrentTemplatesToggle';
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  button.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border:1px solid #8A1538;border-radius:8px;background:#ffffff;color:#8A1538;font:inherit;font-weight:700;cursor:pointer';
  const label = document.createElement('span');
  label.textContent = 'القوالب القديمة'; // v3.13.02 (Hasan, 2026-11-01): was «القوالب الحالية»
  const badge = document.createElement('span');
  badge.id = 'fixedCurrentTemplatesDoNotUse';
  badge.textContent = 'لا تستخدم';
  badge.style.cssText = 'margin-inline-start:8px;padding:2px 8px;border-radius:999px;background:#C62828;color:#ffffff;font-size:12px;font-weight:700';
  label.append(badge);
  const caret = document.createElement('span');
  caret.setAttribute('aria-hidden', 'true');
  caret.textContent = open ? '▴' : '▾';
  button.append(label, caret);

  const body = document.createElement('div');
  body.id = 'fixedCurrentTemplatesBody';
  body.style.marginTop = '12px';
  body.style.display = open ? '' : 'none';
  body.append(...parts);

  button.addEventListener('click', () => {
    const nowOpen = host.dataset.currentOpen !== '1';
    host.dataset.currentOpen = nowOpen ? '1' : '0';
    body.style.display = nowOpen ? '' : 'none';
    caret.textContent = nowOpen ? '▴' : '▾';
    button.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
  });

  title.replaceWith(button, body);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyCurrentFixedTemplatesCollapse = applyCurrentFixedTemplatesCollapse;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyCurrentFixedTemplatesCollapse;
