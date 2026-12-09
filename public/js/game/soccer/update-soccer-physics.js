window.QNA = window.QNA || {};

// Single-function module: Updates FIFA player stamina, slide tackles, 2D/3D curved physics ball motion, power shots, crossbar clangs, and goal detection.
window.QNA.updateSoccerPhysics = function updateSoccerPhysics(state) {
  if (!state || !state.active) return;

  const now = Date.now();
  // FIFA 90-minute match clock simulation (1 second = 1.5 in-game minutes)
  if (now - state.lastTimeCheck >= 1000) {
    state.timeLeft = Math.max(0, state.timeLeft - 1);
    state.lastTimeCheck = now;
    const timerEl = document.getElementById('soccerTimer');
    if (timerEl) {
      const matchMin = 90 - state.timeLeft;
      const displayMin = matchMin < 10 ? `0${matchMin}` : `${matchMin}`;
      timerEl.textContent = `${displayMin}:00`;
    }

    if (state.timeLeft <= 0 && !state.winner) {
      if (state.p1Goals > state.p2Goals) state.winner = state.p1.name;
      else if (state.p2Goals > state.p1Goals) state.winner = state.p2.name;
      else state.winner = 'Draw (Tied Match)';
      state.active = false;
    }
  }

  // Handle goal celebrations / reset kickoff
  if (state.goalCooldown > 0) {
    state.goalCooldown--;
    if (state.goalCooldown === 0) {
      const banner = document.getElementById('soccerGoalBanner');
      if (banner) banner.style.display = 'none';
      // Reset kickoff positions
      state.p1.x = 160;
      state.p1.y = 350;
      state.p1.vx = 0;
      state.p1.vy = 0;
      state.p1.sliding = 0;
      state.p2.x = 590;
      state.p2.y = 350;
      state.p2.vx = 0;
      state.p2.vy = 0;
      state.p2.sliding = 0;
      state.ball.x = 400;
      state.ball.y = 200;
      state.ball.vx = 0;
      state.ball.vy = 0;
      state.ball.spin = 0;
      state.ball.trail = [];
    }
    return;
  }

  const gravity = 0.55;
  const groundY = state.pitch.groundY;
  const p1 = state.p1;
  const p2 = state.p2;
  const ball = state.ball;

  // Update players (Stamina, Slide Tackle, Charging)
  [p1, p2].forEach((p, idx) => {
    // Sprint stamina drain / regeneration
    if (p.sprinting && Math.abs(p.vx) > 0.5) {
      p.stamina = Math.max(0, p.stamina - 0.6);
      if (p.stamina <= 5) p.sprinting = false;
    } else {
      p.stamina = Math.min(100, p.stamina + 0.35);
    }

    // Power shot charging
    if (p.chargingPower) {
      p.powerCharge = Math.min(100, (p.powerCharge || 0) + 2.8);
      const fillEl = document.getElementById('soccerPowerShotFill');
      if (fillEl && p === p1) fillEl.style.width = `${p.powerCharge}%`;
    }

    // Slide tackle progress
    if (p.sliding > 0) {
      p.sliding--;
      p.vx *= 0.94;
    }

    p.x += p.vx;
    p.vy += gravity;
    p.y += p.vy;

    if (p.y + p.height >= groundY) {
      p.y = groundY - p.height;
      p.vy = 0;
      p.grounded = true;
    }

    // Boundary constraints (inside field)
    p.x = Math.max(70, Math.min(730 - p.width, p.x));

    if (p.kickTimer > 0) p.kickTimer--;
  });

  p1.facing = p1.x < p2.x ? 1 : -1;
  p2.facing = p2.x < p1.x ? 1 : -1;

  // Update DOM stamina bars
  const p1StaminaEl = document.getElementById('soccerP1Stamina');
  const p2StaminaEl = document.getElementById('soccerP2Stamina');
  if (p1StaminaEl) p1StaminaEl.style.width = `${p1.stamina}%`;
  if (p2StaminaEl) p2StaminaEl.style.width = `${p2.stamina}%`;

  // FIFA Ball Physics (Magnus curve effect, air drag, spin rotation)
  ball.vy += 0.42; // Ball gravity
  // Curve Magnus force: spin curves the trajectory in Y & X
  ball.vy += ball.spin * 0.04;
  ball.vx += ball.spin * 0.02;
  ball.spin *= 0.985; // Spin decay

  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= 0.988; // Air friction
  ball.rot += ball.vx * 0.08 + ball.spin * 0.15;

  // Record particle trail for high-speed shots
  if (Math.abs(ball.vx) > 8 || Math.abs(ball.vy) > 8) {
    ball.trail.push({ x: ball.x, y: ball.y, radius: ball.radius * 0.8, alpha: 0.8, isFire: Math.abs(ball.vx) > 15 });
  }
  ball.trail.forEach(t => { t.alpha *= 0.82; t.radius *= 0.9; });
  ball.trail = ball.trail.filter(t => t.alpha > 0.05);

  // Ground bounce
  if (ball.y + ball.radius >= groundY) {
    ball.y = groundY - ball.radius;
    ball.vy = -ball.vy * 0.74;
    if (Math.abs(ball.vy) < 1) ball.vy = 0;
    ball.vx *= 0.94; // Grass friction
  }

  // Pitch side walls rebound (behind goals)
  if (ball.x - ball.radius <= 20) {
    ball.x = 20 + ball.radius;
    ball.vx = -ball.vx * 0.8;
  } else if (ball.x + ball.radius >= 780) {
    ball.x = 780 - ball.radius;
    ball.vx = -ball.vx * 0.8;
  }

  // Crossbar rebound (Goal posts at height 140px from ground: y = 285)
  const crossbarY = groundY - state.pitch.goalHeight;
  const checkPostHit = (postX) => {
    const dx = ball.x - postX;
    const dy = ball.y - crossbarY;
    return Math.sqrt(dx * dx + dy * dy) < ball.radius + 8;
  };

  if (checkPostHit(state.pitch.leftGoalX) || checkPostHit(state.pitch.rightGoalX)) {
    ball.vx = -ball.vx * 0.85;
    ball.vy = -ball.vy * 0.85;
    if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('post_clang');
  }

  // Player collisions, Kicking & HyperMotion Power Shots
  [p1, p2].forEach((p) => {
    const pCenterX = p.x + p.width / 2;
    const pCenterY = p.y + p.height / 2;
    const dx = ball.x - pCenterX;
    const dy = ball.y - pCenterY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Kicking zone or body push
    if (dist < ball.radius + p.width / 2 + 14) {
      if (p.kickTimer > 0) {
        const kickDir = p.facing;

        if (p.kickType === 'power') {
          // HyperMotion Power Shot
          const power = p.releasedPower || 80;
          const powerMult = 1 + (power / 100);
          ball.vx = kickDir * 18 * powerMult;
          ball.vy = -4.5 * powerMult;
          ball.spin = kickDir * 3.5; // Heavy dipping spin
          p.releasedPower = 0;
          if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('powershot');
        } else if (p.kickType === 'slide') {
          // Slide tackle steal & launch
          ball.vx = kickDir * 13;
          ball.vy = -7;
          ball.spin = kickDir * -2.0;
          if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('kick_thud');
        } else if (p.kickType === 'lob') {
          // Curving high lob / cross
          ball.vx = kickDir * 11;
          ball.vy = -13;
          ball.spin = kickDir * -3.0; // Backspin for drop
          if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('kick_thud');
        } else {
          // Low driven shot
          ball.vx = kickDir * 15;
          ball.vy = -3.5;
          ball.spin = kickDir * 1.5;
          if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('kick_thud');
        }
      } else {
        // Body / header push
        const pushX = dx / (dist || 1);
        const pushY = dy / (dist || 1);
        ball.vx += pushX * 2.8;
        ball.vy += pushY * 2.8;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('kick_thud');
      }
    }
  });

  // Goal Detection
  // Left goal: ball.x < 70 and ball.y > crossbarY (P2 scores on P1)
  if (ball.x < state.pitch.leftGoalX && ball.y > crossbarY && state.goalCooldown === 0) {
    state.p2Goals++;
    state.goalCooldown = 80;
    const banner = document.getElementById('soccerGoalBanner');
    if (banner) {
      banner.style.display = 'block';
      banner.textContent = `⚽ GOOOOOAL! ${state.p2.name} ⚽`;
    }
    if (window.QNA.playGameSynthSound) {
      window.QNA.playGameSynthSound('goal_horn');
      window.QNA.playGameSynthSound('referee_whistle');
    }
  }

  // Right goal: ball.x > 730 and ball.y > crossbarY (P1 scores on P2)
  if (ball.x > state.pitch.rightGoalX && ball.y > crossbarY && state.goalCooldown === 0) {
    state.p1Goals++;
    state.goalCooldown = 80;
    const banner = document.getElementById('soccerGoalBanner');
    if (banner) {
      banner.style.display = 'block';
      banner.textContent = `⚽ GOOOOOAL! ${state.p1.name} ⚽`;
    }
    if (window.QNA.playGameSynthSound) {
      window.QNA.playGameSynthSound('goal_horn');
      window.QNA.playGameSynthSound('referee_whistle');
    }
  }

  // Update Scoreboard HUD
  const p1GoalsEl = document.getElementById('soccerP1Goals');
  const p2GoalsEl = document.getElementById('soccerP2Goals');
  if (p1GoalsEl) p1GoalsEl.textContent = state.p1Goals;
  if (p2GoalsEl) p2GoalsEl.textContent = state.p2Goals;
};
