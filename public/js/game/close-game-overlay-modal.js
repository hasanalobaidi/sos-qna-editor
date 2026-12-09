window.QNA = window.QNA || {};

// Single-function module: Closes the Super QNA arcade modal, stops the animation loop, and cleans up listeners.
window.QNA.closeGameOverlayModal = function closeGameOverlayModal() {
  const modal = document.getElementById('qnaGameOverlay');
  if (modal) {
    modal.style.display = 'none';
  }

  // Cancel game loop
  if (window.QNA_GAME_RAF_ID) {
    cancelAnimationFrame(window.QNA_GAME_RAF_ID);
    window.QNA_GAME_RAF_ID = null;
  }

  // Cleanup keyboard controls
  if (window.QNA_GAME_CONTROLS_CLEANUP) {
    window.QNA_GAME_CONTROLS_CLEANUP();
    window.QNA_GAME_CONTROLS_CLEANUP = null;
  }

  window.QNA_GAME_ACTIVE = false;
};
