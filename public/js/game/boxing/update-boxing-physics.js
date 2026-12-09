window.QNA = window.QNA || {};

// Single-function module: Updates Street Fighter physics, Hadouken projectile trajectories, Shoryuken aerials, and EX Super gauges.
window.QNA.updateBoxingPhysics = function updateBoxingPhysics(state) {
  if (!state || !state.active) return;

  const now = Date.now();
  if (now - state.lastTimeCheck >= 1000) {
    state.timeLeft = Math.max(0, state.timeLeft - 1);
    state.lastTimeCheck = now;
    const timerEl = document.getElementById('boxingTimer');
    if (timerEl) timerEl.textContent = state.timeLeft;

    if (state.timeLeft <= 0 && !state.winner) {
      if (state.p1.hp > state.p2.hp) state.winner = state.p1.name;
      else if (state.p2.hp > state.p1.hp) state.winner = state.p2.name;
      else state.winner = 'Draw';
      state.active = false;
    }
  }

  const p1 = state.p1;
  const p2 = state.p2;

  // Horizontal Movement & Air Gravity
  [p1, p2].forEach((p) => {
    p.x += p.vx;
    if (p.y < 330 || p.vy !== 0) {
      p.vy += 0.8; // Gravity
      p.y += p.vy;
      if (p.y >= 330) {
        p.y = 330;
        p.vy = 0;
        if (p.state === 'shoryuken') p.state = 'idle';
      }
    }
  });

  // Stage boundary limits (width 800)
  const minX = 60;
  const maxX = 740;
  p1.x = Math.max(minX, Math.min(maxX - p1.width, p1.x));
  p2.x = Math.max(minX, Math.min(maxX - p2.width, p2.x));

  // Auto-facing: fighters face each other
  p1.facing = p1.x < p2.x ? 1 : -1;
  p2.facing = p2.x < p1.x ? 1 : -1;

  // Process Melee Hitboxes
  const checkMelee = (attacker, defender) => {
    if (attacker.stateTimer > 0) {
      attacker.stateTimer--;

      const isPunch = attacker.state === 'punch';
      const isKick = attacker.state === 'kick';
      const isShoryuken = attacker.state === 'shoryuken';

      if (isPunch || isKick || isShoryuken) {
        const hitTriggerFrame = isPunch ? 8 : (isKick ? 10 : 18);
        if (attacker.stateTimer === hitTriggerFrame) {
          const reach = isPunch ? 75 : (isKick ? 90 : 85);
          const baseDamage = isPunch ? 10 : (isKick ? 16 : 24);

          const dist = Math.abs((attacker.x + attacker.width / 2) - (defender.x + defender.width / 2));
          const yDist = Math.abs(attacker.y - defender.y);

          if (dist < reach + defender.width / 2 && yDist < 60) {
            let dmg = baseDamage;
            if (defender.guarding) {
              dmg = Math.round(baseDamage * 0.15); // 85% block reduction
            } else {
              defender.state = 'hit';
              defender.stateTimer = 12;
              defender.x += attacker.facing * (isShoryuken ? 30 : 16);
              attacker.comboCount = (attacker.comboCount || 0) + 1;

              // Show Combo Text Pop
              const comboEl = document.getElementById('sfComboText');
              if (comboEl && attacker.comboCount > 1) {
                comboEl.style.display = 'block';
                comboEl.textContent = `${attacker.comboCount} HITS COMBO!`;
                setTimeout(() => { if (comboEl) comboEl.style.display = 'none'; }, 900);
              }
            }

            defender.hp = Math.max(0, defender.hp - dmg);
            attacker.exMeter = Math.min(attacker.maxEx, attacker.exMeter + 10);

            // Impact particles
            for (let i = 0; i < 6; i++) {
              state.particles.push({
                x: (defender.x + attacker.x) / 2 + 20,
                y: defender.y + 40,
                color: defender.guarding ? '#38bdf8' : '#fbbf24',
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 18
              });
            }

            if (window.QNA.playGameSynthSound) {
              window.QNA.playGameSynthSound(isShoryuken ? 'heavy_impact' : 'glove_hit');
            }

            if (defender.hp <= 0) {
              defender.state = 'ko';
              state.winner = attacker.name;
              state.active = false;
              if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('bell_ding');
            }
          }
        }
      }

      if (attacker.stateTimer <= 0 && attacker.state !== 'ko' && attacker.state !== 'hit' && attacker.y >= 330) {
        attacker.state = 'idle';
        attacker.comboCount = 0;
      }
    }

    if (defender.state === 'hit') {
      defender.stateTimer--;
      if (defender.stateTimer <= 0) defender.state = 'idle';
    }
  };

  checkMelee(p1, p2);
  checkMelee(p2, p1);

  // Update Projectiles (Hadouken Fireballs)
  for (let pi = state.projectiles.length - 1; pi >= 0; pi--) {
    const proj = state.projectiles[pi];
    proj.x += proj.vx;

    const target = proj.owner === 'p1' ? p2 : p1;
    const distToTarget = Math.abs(proj.x - (target.x + target.width / 2));
    const yDist = Math.abs(proj.y - (target.y + target.height / 2));

    if (distToTarget < proj.radius + target.width / 2 && yDist < 70) {
      // Fireball Connected!
      let fDamage = proj.damage;
      if (target.guarding) {
        fDamage = Math.round(proj.damage * 0.2);
      } else {
        target.state = 'hit';
        target.stateTimer = 14;
        target.x += Math.sign(proj.vx) * 22;
      }

      target.hp = Math.max(0, target.hp - fDamage);

      // Fireball explosion particles
      for (let s = 0; s < 12; s++) {
        state.particles.push({
          x: proj.x,
          y: proj.y,
          color: proj.color,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 0.5) * 10,
          life: 22
        });
      }

      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('heavy_impact');

      if (target.hp <= 0) {
        target.state = 'ko';
        state.winner = (proj.owner === 'p1' ? p1.name : p2.name);
        state.active = false;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('bell_ding');
      }

      state.projectiles.splice(pi, 1);
      continue;
    }

    // Remove if out of arena
    if (proj.x < 10 || proj.x > 790) {
      state.projectiles.splice(pi, 1);
    }
  }

  // Update Particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    if (pt.life <= 0) state.particles.splice(i, 1);
  }

  // Update DOM HUD (Health & Super EX Bars)
  const p1HpBar = document.getElementById('boxingP1HpBar');
  const p1HpText = document.getElementById('boxingP1HpText');
  const p2HpBar = document.getElementById('boxingP2HpBar');
  const p2HpText = document.getElementById('boxingP2HpText');
  const p1ExBar = document.getElementById('boxingP1ExBar');
  const p2ExBar = document.getElementById('boxingP2ExBar');

  if (p1HpBar) p1HpBar.style.width = `${Math.max(0, p1.hp)}%`;
  if (p1HpText) p1HpText.textContent = `${Math.round(p1.hp)}%`;
  if (p2HpBar) p2HpBar.style.width = `${Math.max(0, p2.hp)}%`;
  if (p2HpText) p2HpText.textContent = `${Math.round(p2.hp)}%`;
  if (p1ExBar) p1ExBar.style.width = `${Math.max(0, p1.exMeter)}%`;
  if (p2ExBar) p2ExBar.style.width = `${Math.max(0, p2.exMeter)}%`;
};
