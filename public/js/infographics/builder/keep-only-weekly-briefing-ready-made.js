// v3.11.29 — Hasan (2026-10-19): in «عام» the ready-made templates dropdown «📋 القوالب الجاهزة»
// keeps only «الإحاطة الأسبوعية» (Arabic, or its English edition in LTR content), and the
// «نمط التوزيع صورة الخلفية» buttons (مع / بدون صورة أسفل) are no longer shown.
// Runs after convert-ready-made-list-to-dropdown.js on the same box (wiring in
// install-infographic-builder-panel.js). The other templates are NOT deleted: their hidden
// buttons stay, so archived infographics made with them still reopen and export as before.
function keepOnlyWeeklyBriefingReadyMade() {
  const box = document.getElementById('infographicsTemplatesSubmenuBox');
  const select = document.getElementById('infographicReadyMadeSelect');
  if (!box || !select) { console.warn('[QNA] weekly-only ready-made: dropdown missing'); return; }
  const list = box.children[1];
  const buttons = list ? Array.from(list.querySelectorAll('.infographic-template-submenu-btn')) : [];
  const isWeekly = (text) => /الإحاطة الأسبوعية|Weekly Briefing/i.test(text || '');
  let keptSelected = false;
  Array.from(select.options).forEach((option) => {
    if (option.value === '-1') return;
    const button = buttons[Number(option.value)];
    if (isWeekly(button ? button.textContent : option.textContent)) {
      if (option.selected) keptSelected = true;
      return;
    }
    option.remove();
  });
  if (!keptSelected) {
    let placeholder = select.querySelector('option[value="-1"]');
    if (!placeholder) {
      placeholder = document.createElement('option');
      placeholder.value = '-1';
      placeholder.textContent = '— اختر قالباً جاهزاً —';
      select.insertBefore(placeholder, select.firstChild);
    }
    select.value = '-1';
  }
  const modeButton = document.getElementById('btnModeWithLowerImage');
  const modeBox = modeButton ? modeButton.closest('#infographicsTemplatesSubmenuBox > div') : null;
  if (modeBox) {
    modeBox.hidden = true;
    modeBox.style.display = 'none';
    modeBox.dataset.qnaHiddenByWeeklyOnly = '1';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.keepOnlyWeeklyBriefingReadyMade = keepOnlyWeeklyBriefingReadyMade;
}
if (typeof module !== 'undefined' && module.exports) module.exports = keepOnlyWeeklyBriefingReadyMade;
