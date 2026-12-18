// v3.12.13 — Until 1 Nov 2026 «القوالب الجديدة بدءًا من ١ نوفمبر» is a submenu (Hasan, 2026-10-27): the card shows only a
// button with that title; clicking it opens / closes «التصنيف» and «قوالب «…»» under it. It starts closed, and opens by itself
// while one of the new templates is the open one (so the selection is always visible). The open / closed choice is kept on
// the card (data-open) across re-draws. To show the card fully again on 1 Nov, remove the one call in
// render-fixed-new-templates-panel.js. One function per file (Rule A1).

function applyFixedNewPanelCollapse(panel, isNewTemplateOpen) {
  if (!panel) return;
  const parts = Array.from(panel.children);
  const title = parts.shift();
  if (!title) {
    console.warn('[QNA] «القوالب الجديدة»: card has no title to turn into a button');
    return;
  }
  // v3.13.00 (Hasan, 2026-10-31): the new templates are the main الثوابت card — OPEN by default; closing it is kept.
  if (isNewTemplateOpen || panel.dataset.open === undefined) panel.dataset.open = '1';
  const open = panel.dataset.open === '1';

  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'fixedNewTemplatesToggle';
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  button.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border:1px solid #8A1538;border-radius:8px;background:#8A1538;color:#ffffff;font:inherit;font-weight:700;cursor:pointer';
  const label = document.createElement('span');
  label.textContent = title.textContent;
  const caret = document.createElement('span');
  caret.setAttribute('aria-hidden', 'true');
  caret.textContent = open ? '▴' : '▾';
  button.append(label, caret);

  const body = document.createElement('div');
  body.id = 'fixedNewTemplatesBody';
  body.style.marginTop = '12px';
  body.style.display = open ? '' : 'none';
  body.append(...parts);

  button.addEventListener('click', () => {
    const nowOpen = panel.dataset.open !== '1';
    panel.dataset.open = nowOpen ? '1' : '0';
    body.style.display = nowOpen ? '' : 'none';
    caret.textContent = nowOpen ? '▴' : '▾';
    button.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
  });

  panel.replaceChildren(button, body);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyFixedNewPanelCollapse = applyFixedNewPanelCollapse;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyFixedNewPanelCollapse;
