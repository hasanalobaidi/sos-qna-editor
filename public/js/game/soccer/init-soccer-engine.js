window.QNA = window.QNA || {};

// Single-function module: Initializes state for a QNA FIFA Champions League match (players, stamina, power shots, curve physics ball, goals, timer).
window.QNA.initSoccerEngine = function initSoccerEngine(opts) {
  const options = opts || {};
  const isMultiplayer = Boolean(options.isMultiplayer);
  const myRole = options.myRole || 'p1';

  return {
    isMultiplayer: isMultiplayer,
    myRole: myRole,
    matchId: options.matchId || null,
    isAiMatch: !isMultiplayer,
    active: true,
    timeLeft: 90, // FIFA 90-minute format
    lastTimeCheck: Date.now(),
    goalCooldown: 0,
    p1Goals: 0,
    p2Goals: 0,
    winner: null,
    p1: {
      name: options.p1Name || 'P1 (You)',
      x: 160,
      y: 350,
      width: 44,
      height: 74,
      vx: 0,
      vy: 0,
      grounded: true,
      facing: 1,
      sprinting: false,
      stamina: 100, // 0 - 100
      sliding: 0, // slide tackle timer
      chargingPower: false,
      powerCharge: 0, // 0 - 100
      kickTimer: 0,
      kickType: null, // 'low', 'lob', 'slide', 'power'
      color: '#2563eb', // FIFA Blue
      headColor: '#fcd34d'
    },
    p2: {
      name: options.p2Name || (isMultiplayer ? 'P2 (Opponent)' : '🤖 FIFA Virtual Pro AI'),
      x: 590,
      y: 350,
      width: 44,
      height: 74,
      vx: 0,
      vy: 0,
      grounded: true,
      facing: -1,
      sprinting: false,
      stamina: 100,
      sliding: 0,
      chargingPower: false,
      powerCharge: 0,
      kickTimer: 0,
      kickType: null,
      color: '#8A1538', // QNA FIFA Anabi
      headColor: '#fcd34d'
    },
    ball: {
      x: 400,
      y: 200,
      radius: 14,
      vx: 0,
      vy: 0,
      spin: 0, // Magnus curve spin effect
      rot: 0,
      trail: [] // Dynamic motion particle trail
    },
    pitch: {
      groundY: 425,
      leftGoalX: 70,
      rightGoalX: 730,
      goalHeight: 140
    },
    ai: {
      reactionTimer: 0,
      decisionCooldown: 0
    }
  };
};
