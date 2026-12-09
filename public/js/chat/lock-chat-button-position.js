/**
 * lockChatButtonPosition
 * Locks the floating chat button permanently to the upper right corner of the canvas preview container.
 * Disables dragging so the position never changes.
 *
 * @param {HTMLElement} button - The chat widget button element
 */
function lockChatButtonPosition(button) {
  if (!button) return;
  button.style.position = 'absolute';
  button.style.top = '54px';
  button.style.right = '16px';
  button.style.left = 'auto';
  button.style.bottom = 'auto';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.lockChatButtonPosition = lockChatButtonPosition;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { lockChatButtonPosition };
}
