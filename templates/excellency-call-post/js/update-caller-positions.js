// Dynamically adjusts vertical positions of t2 (Name) and t3 (Official capacity)
// in English mode for Excellency call when t1 or t2 span multiple lines.
window.QNA = window.QNA || {};
window.QNA.updateExcellencyCallerPositions = function() {
  const isLtr = document.documentElement.dir === 'ltr' ||
                document.documentElement.lang === 'en' ||
                (document.body && document.body.classList.contains('content-ltr')) ||
                (window.QNA.isLtrContent && window.QNA.isLtrContent(document.documentElement.lang || ''));
  if (!isLtr) return;

  const elT1 = document.getElementById('t1');
  const elT2 = document.getElementById('t2');

  const strT1 = elT1 ? String(elT1.textContent || '').trim() : '';
  const strT2 = elT2 ? String(elT2.textContent || '').trim() : '';

  const isT1Multi = strT1.includes('\n') && strT1.split('\n').filter(Boolean).length > 1;
  const isT2Multi = strT2.includes('\n') && strT2.split('\n').filter(Boolean).length > 1;

  const baseT2 = 737.68;
  const baseT3 = 775.68;
  const shiftT1 = isT1Multi ? 25 : 0;
  const shiftT2 = isT2Multi ? 25 : 0;

  const targetT2 = baseT2 + shiftT1;
  const targetT3 = baseT3 + shiftT1 + shiftT2;

  const canvas = document.getElementById('canvas') || document.body;
  if (canvas && canvas.style) {
    canvas.style.setProperty('--ex-call-en-t2-top', targetT2.toFixed(2) + 'px');
    canvas.style.setProperty('--ex-call-en-t3-top', targetT3.toFixed(2) + 'px');
  }
};
