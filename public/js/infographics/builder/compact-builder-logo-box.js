// v3.11.76 — Hasan (2026-10-20): «🏛️ الشعارات / الوزارات / أخرى» as a dropdown, like «خطوط الإرشاد والشبكة»
// (compact-general-infographic-guide-controls.js): the title becomes the <summary>, everything else (second-logo
// picker, «إضافة شعار آخر» rows, «رفع شعار جديد») goes inside. Closed by default; once opened it stays open for the
// session (QNA.infographicLogoMenuOpen), also when the panels are redrawn.
// Safe to call again: a redraw of the extra-logo rows (width guard) puts #infographicBuilderExtraLogos back on the
// box itself — it is moved inside again. The width warning (#qnaLogoWidthWarning) stays outside, so it shows even
// while closed. Nothing is removed: ids, values and handlers are unchanged.
function compactBuilderLogoBox(box) {
  if (!box) { console.warn('[QNA] logos dropdown: box missing'); return null; }
  const QNA = window.QNA = window.QNA || {};
  let details = box.querySelector(':scope > details.qna-builder-logos-dropdown');
  let content = details && details.querySelector(':scope > .qna-builder-logos-content');
  if (!details) {
    details = document.createElement('details');
    details.className = 'qna-builder-logos-dropdown';
    details.open = !!QNA.infographicLogoMenuOpen;
    const summary = document.createElement('summary');
    const title = box.querySelector(':scope > .infographic-builder-logo-box__title');
    summary.textContent = title ? title.textContent : '🏛️ الشعارات / الوزارات / أخرى';
    if (title) title.remove();
    content = document.createElement('div');
    content.className = 'qna-builder-logos-content';
    details.append(summary, content);
    details.addEventListener('toggle', () => { QNA.infographicLogoMenuOpen = details.open; });
    box.prepend(details);
  }
  for (const child of [...box.children]) {
    if (child !== details && child.id !== 'qnaLogoWidthWarning') content.append(child);
  }
  return details;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.compactBuilderLogoBox = compactBuilderLogoBox;
}
if (typeof module !== 'undefined' && module.exports) module.exports = compactBuilderLogoBox;
