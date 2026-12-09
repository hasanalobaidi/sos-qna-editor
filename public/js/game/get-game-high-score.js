window.QNA = window.QNA || {};

// Single-function module: Retrieves the player's saved Super QNA high score from localStorage.
window.QNA.getGameHighScore = function getGameHighScore() {
  try {
    const saved = localStorage.getItem('qna_super_mario_high_score');
    return saved ? parseInt(saved, 10) || 0 : 0;
  } catch (_) {
    return 0;
  }
};
