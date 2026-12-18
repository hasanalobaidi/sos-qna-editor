'use strict';
{
function autosizeInfographicTextInput(input) {
  if (!input || input.tagName !== 'TEXTAREA') return;
  const resize = () => {
    if (!input.isConnected || !input.getClientRects().length) return;
    input.style.height = 'auto'; input.style.maxHeight = 'none'; input.style.overflowY = 'hidden';
    const style = getComputedStyle(input);
    const border = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    const padding = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    input.style.height = Math.max(44, input.scrollHeight + (style.boxSizing === 'border-box' ? border : -padding)) + 'px';
  };
  input.addEventListener('input', resize);
  let width = -1;
  const observer = new ResizeObserver((entries) => { const w=entries[0].contentRect.width; if(w!==width){width=w;resize();} });
  observer.observe(input);
  requestAnimationFrame(resize);
}
window.QNA ||= {}; window.QNA.autosizeInfographicTextInput = autosizeInfographicTextInput;
}
