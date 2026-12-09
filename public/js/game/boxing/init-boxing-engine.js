window.QNA = window.QNA || {};

// Single-function module: Initializes state for Street Fighter combat (fighters, positions, health, Super EX meters, and fireballs).
window.QNA.initBoxingEngine = function initBoxingEngine(opts) {
  const options = opts || {};
  const isMultiplayer = Boolean(options.isMultiplayer);
  const myRole = options.myRole || 'p1';

  return {
    isMultiplayer: isMultiplayer,
    myRole: myRole,
    matchId: options.matchId || null,
    isAiMatch: !isMultiplayer,
    active: true,
    timeLeft: 99,
    lastTimeCheck: Date.now(),
    winner: null,
    p1: {
      name: options.p1Name || 'Ryu (You)',
      x: 180,
      y: 330,
      width: 70,
      height: 130,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      exMeter: 40,
      maxEx: 100,
      facing: 1,
      state: 'idle', // idle, walk, punch, kick, hadouken, shoryuken, guard, hit, ko
      stateTimer: 0,
      guarding: false,
      comboCount: 0,
      color: '#1d4ed8', // Ryu Blue Gi
      beltColor: '#000000',
      headbandColor: '#ef4444',
      gloveColor: '#b91c1c'
    },
    p2: {
      name: options.p2Name || (isMultiplayer ? 'Ken (Opponent)' : '🤖 Ken (Virtual Fighter)'),
      x: 650,
      y: 330,
      width: 70,
      height: 130,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      exMeter: 40,
      maxEx: 100,
      facing: -1,
      state: 'idle',
      stateTimer: 0,
      guarding: false,
      comboCount: 0,
      color: '#8A1538', // Ken Maroon / Red Gi
      beltColor: '#000000',
      headbandColor: '#fbbf24',
      gloveColor: '#b45309'
    },
    projectiles: [], // Hadouken energy fireballs
    particles: [],
    ai: {
      decisionCooldown: 0,
      fireballCooldown: 0
    }
  };
};
