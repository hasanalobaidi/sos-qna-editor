window.QNA.setT1 = function(text) {
  const formattedText = (window.QNA.wrapCallerLineAtLimit)
    ? window.QNA.wrapCallerLineAtLimit(text, 35)
    : (text || '');

  const el = document.getElementById('t1');
  if (el) {
    el.textContent = formattedText;
  }
  const cleanStr = String(formattedText || '').trim();
  const isMultiLine = cleanStr.includes('\n') && cleanStr.split('\n').filter(Boolean).length > 1;
  const canvas = document.getElementById('canvas') || document.body;
  if (canvas && canvas.style) {
    canvas.style.setProperty('--amir-call-en-t2-top', isMultiLine ? '757.33px' : '732.33px');
  }
  // A longer title may need to shrink to stay inside the portrait column
  if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
};
