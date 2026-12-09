window.QNA = window.QNA || {};

// Single-function module: Implements intelligent Street Fighter AI for the virtual opponent (Ken/Bot) with Hadouken spacing, Shoryuken anti-airs, and combos.
window.QNA.updateBoxingAi = function updateBoxingAi(state) {
  if (!state || !state.active || !state.isAiMatch) return;

  const ai = state.p2;
  const player = state.p1;
  const ctrl = state.ai;

  if (ai.state === 'ko' || ai.state === 'hit') return;

  ctrl.decisionCooldown = (ctrl.decisionCooldown || 0) - 1;
  ctrl.fireballCooldown = (ctrl.fireballCooldown || 0) - 1;
  if (ctrl.decisionCooldown > 0) return;

  ctrl.decisionCooldown = 6; // Quick 6-frame reaction time

  const dist = Math.abs((ai.x + ai.width / 2) - (player.x + player.width / 2));

  // 1. Anti-Air Shoryuken if player is jumping overhead
  if (player.y < 300 && dist < 110 && ai.stateTimer <= 0) {
    if (Math.random() < 0.7) {
      ai.state = 'shoryuken';
      ai.stateTimer = 26;
      ai.vy = -12;
      ai.vx = ai.facing * 4;
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('shoryuken');
      return;
    }
  }

  // 2. Incoming Fireball Reaction (Block or Jump)
  const incomingProj = state.projectiles.find(pr => pr.owner === 'p1');
  if (incomingProj && Math.abs(incomingProj.x - ai.x) < 160) {
    if (Math.random() < 0.8) {
      ai.guarding = true;
      ai.state = 'guard';
      ai.vx = 0;
      return;
    }
  }

  // 3. Spacing / Fireball Zone (Distance > 240px)
  if (dist > 240 && ctrl.fireballCooldown <= 0 && ai.stateTimer <= 0) {
    if (Math.random() < 0.5) {
      ai.state = 'hadouken';
      ai.stateTimer = 24;
      ai.vx = 0;
      ctrl.fireballCooldown = 90; // Fireball recovery rate
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('hadouken');

      state.projectiles.push({
        owner: 'p2',
        x: ai.x - 25,
        y: ai.y + 40,
        vx: -8.5,
        radius: 18,
        damage: 18,
        color: '#fb923c'
      });
      return;
    }
  }

  // 4. Close Combat Range (< 95px)
  if (dist < 95 && ai.stateTimer <= 0) {
    ai.vx = 0;
    const roll = Math.random();
    if (roll < 0.45) {
      ai.state = 'punch';
      ai.stateTimer = 14;
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
    } else if (roll < 0.8) {
      ai.state = 'kick';
      ai.stateTimer = 20;
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
    } else if (roll < 0.92) {
      ai.guarding = true;
      ai.state = 'guard';
    } else {
      // Step back
      ai.vx = ai.facing === 1 ? -4 : 4;
      ai.state = 'walk';
    }
  } else if (ai.stateTimer <= 0) {
    // Approach player
    ai.guarding = false;
    ai.vx = ai.x > player.x ? -4 : 4;
    ai.state = 'walk';
  }
};
