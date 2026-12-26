window.QNA = window.QNA || {};

/**
 * makeChatButtonDraggable
 * Position is locked to the upper right corner of the canvas panel container.
 * Dragging is permanently disabled per requirement ("never to change its position").
 */
window.QNA.makeChatButtonDraggable = function makeChatButtonDraggable(button) {
  if (!button) return;
  if (typeof window.QNA.lockChatButtonPosition === 'function') {
    window.QNA.lockChatButtonPosition(button);
  }
};
