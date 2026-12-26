window.QNA = window.QNA || {};

// Single-function module: Persists a new Super QNA high score to localStorage.
window.QNA.saveGameHighScore = function saveGameHighScore(score) {
  try {
    const current = window.QNA.getGameHighScore();
    if (score > current) {
      localStorage.setItem('qna_super_mario_high_score', String(score));
      return true;
    }
  } catch (_) {}
  return false;
};
