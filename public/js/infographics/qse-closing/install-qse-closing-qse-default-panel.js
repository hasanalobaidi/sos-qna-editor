// v3.13.18 — «اغلاق البورصة»: the official Qatar Stock Exchange closing report is the DEFAULT source (Hasan, 1 Nov 2026).
// Wraps renderInfographicsAutoSyncPanel once (after install-qse-closing-auto-sync-panel.js). On «اغلاق البورصة» only,
// when the card is mounted: the «⚡ بورصة قطر» button moves to the top as «(المصدر الافتراضي)» with the brand colour,
// the QNA bulletin button becomes «(اختياري — يملأ الأرقام العليا فقط)», the QSE mode is «جميع البيانات». The automatic
// fetch on opening is the existing template-open data fetch (v3.12.53), told to press THIS button for «اغلاق البورصة»
// (install-qse-closing-open-data-qse-button.js) — it keeps filled / archived work as before.
// «ختام البورصة» shares the card's ids: a card relabelled here is rebuilt when «ختام البورصة» opens, and a plain card
// is rebuilt when «اغلاق البورصة» opens (data-qse-default marks it). Every other template goes to the renderer it wraps
// unchanged. One function per file (Rule A1).

function installQseClosingQseDefaultPanel() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicsAutoSyncPanel || window.renderInfographicsAutoSyncPanel;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicsAutoSyncPanel missing; «اغلاق البورصة» QSE default not installed');
    return false;
  }
  if (original.qnaQseClosingQseDefaultWrapped) return true;
  const wrapped = function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    const mounted = container && container.querySelector('#qna-stock-closing-live-bar');
    if (mounted && (id === 'infographic-qse-closing') !== (mounted.dataset.qseDefault === '1')) mounted.remove();
    const before = container && container.querySelector('#qna-stock-closing-live-bar');
    const result = original(container, templateId);
    if (id !== 'infographic-qse-closing' || !container || before) return result;
    const bar = container.querySelector('#qna-stock-closing-live-bar');
    const qnaBtn = bar && bar.querySelector('#qna-stock-closing-qna-btn');
    const liveBtn = bar && bar.querySelector('#qna-stock-closing-live-btn');
    const mode = bar && bar.querySelector('#qna-stock-closing-qe-mode');
    if (!bar || !qnaBtn || !liveBtn) {
      console.warn('[QNA] «اغلاق البورصة»: closing card buttons missing');
      return result;
    }
    liveBtn.innerHTML = '⚡ جلب من بورصة قطر الرسمية بعد إغلاق الجلسة (المصدر الافتراضي)';
    liveBtn.style.background = '#8A1538';
    liveBtn.style.color = '#ffffff';
    liveBtn.style.border = '1px solid #8A1538';
    liveBtn.onmouseenter = () => { liveBtn.style.background = '#6b102b'; };
    liveBtn.onmouseleave = () => { liveBtn.style.background = '#8A1538'; };
    bar.dataset.qseDefault = '1';
    qnaBtn.innerHTML = '📰 جلب من نشرة وكالة قنا الرسمية (اختياري — يملأ الأرقام العليا فقط)';
    qnaBtn.style.background = '#f0f4f8';
    qnaBtn.style.color = '#8A1538';
    qnaBtn.style.border = '1px solid #d0d7de';
    qnaBtn.onmouseenter = () => { qnaBtn.style.background = '#e8f5e9'; };
    qnaBtn.onmouseleave = () => { qnaBtn.style.background = '#f0f4f8'; };
    qnaBtn.parentNode.insertBefore(liveBtn, qnaBtn);
    if (mode) {
      mode.value = 'all';
      qnaBtn.parentNode.insertBefore(mode, qnaBtn);
    }
    return result;
  };
  for (const key of Object.keys(original)) if (/^qna.*Wrapped$/.test(key)) wrapped[key] = original[key];
  wrapped.qnaQseClosingQseDefaultWrapped = true;
  window.QNA.renderInfographicsAutoSyncPanel = wrapped;
  window.renderInfographicsAutoSyncPanel = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingQseDefaultPanel = installQseClosingQseDefaultPanel;
  installQseClosingQseDefaultPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingQseDefaultPanel;
