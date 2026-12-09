window.QNA = window.QNA || {};

// Anchor the (open or minimized) chat window to the chat bubble, so moving the
// bubble moves the window with it. The window stays position:fixed; we compute
// its top/left from the button's viewport rect: right edges aligned, opening
// below the button (or above if there isn't room), clamped to the viewport.
window.QNA.positionChatWindowToButton = function positionChatWindowToButton() {
  const button = document.getElementById('chatWidgetButton');
  const win = document.getElementById('chatWindow');
  if (!button || !win || win.hidden) return;

  const r = button.getBoundingClientRect();
  const winW = win.offsetWidth || 380;
  const winH = win.offsetHeight || 520;
  const margin = 8;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let left = r.right - winW;
  let top = r.bottom + margin;
  if (top + winH > vh - margin) {
    top = r.top - winH - margin;
  }
  left = Math.max(margin, Math.min(left, vw - winW - margin));
  top = Math.max(margin, Math.min(top, vh - winH - margin));

  win.style.left = left + 'px';
  win.style.top = top + 'px';
  win.style.right = 'auto';
  win.style.bottom = 'auto';
};
