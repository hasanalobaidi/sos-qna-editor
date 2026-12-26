window.QNA = window.QNA || {};

// Determines the most relevant active or latest completed group-stage round (1, 2, or 3) from fixtures.
window.QNA.getCurrentGulfCupRound = function getCurrentGulfCupRound(fixtures) {
  if (!Array.isArray(fixtures) || !fixtures.length) return '1';

  let latestPlayedRound = 1;
  let activeTodayRound = null;

  const todayStr = (() => {
    try {
      const now = new Date();
      const d = String(now.getDate()).padStart(2, '0');
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const y = now.getFullYear();
      return `${d}/${m}/${y}`;
    } catch (_) {
      return '';
    }
  })();

  for (const f of fixtures) {
    if (!f) continue;
    const roundMatch = String(f.round || '').match(/(\d+)/);
    const rNum = roundMatch ? parseInt(roundMatch[1], 10) : 1;
    if (rNum < 1 || rNum > 3) continue;

    if (f.played || (f.homeScore !== null && f.homeScore !== undefined && f.homeScore !== '')) {
      if (rNum > latestPlayedRound) latestPlayedRound = rNum;
    }

    if (todayStr && f.date === todayStr) {
      if (activeTodayRound === null || rNum > activeTodayRound) {
        activeTodayRound = rNum;
      }
    }
  }

  const determined = activeTodayRound !== null ? Math.max(latestPlayedRound, activeTodayRound) : latestPlayedRound;
  return String(Math.min(3, Math.max(1, determined)));
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.getCurrentGulfCupRound;
}
