window.QNA = window.QNA || {};

// Single-function module: Renders high-end 3D Street Fighter battle stage, Ryu & Ken martial artists, glowing Hadouken fireballs, and Shoryuken flame trails.
window.QNA.renderBoxingScene = function renderBoxingScene(ctx, state) {
  if (!ctx || !state) return;

  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const now = Date.now();

  // 1. Street Fighter Iconic Rooftop / Sunset Temple Stage Background
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#100b24');
  skyGrad.addColorStop(0.35, '#2e103b');
  skyGrad.addColorStop(0.65, '#831843');
  skyGrad.addColorStop(0.85, '#ea580c');
  skyGrad.addColorStop(1, '#fde047');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Giant Golden Sunset Sun
  ctx.save();
  ctx.fillStyle = 'rgba(254, 240, 138, 0.4)';
  ctx.beginPath();
  ctx.arc(w / 2, 220, 140, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fffbeb';
  ctx.beginPath();
  ctx.arc(w / 2, 220, 75, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Distant Temple Pagoda & Doha Tower Silhouettes
  ctx.fillStyle = '#1e0c25';
  for (let bx = 40; bx < w; bx += 220) {
    // Pagoda tiers
    ctx.beginPath();
    ctx.moveTo(bx, 280);
    ctx.lineTo(bx + 40, 240);
    ctx.lineTo(bx + 80, 280);
    ctx.fill();
    ctx.fillRect(bx + 20, 280, 40, 60);
  }

  // 2. 3D Wooden Tile Dojo Floor with Perspective Depth
  const stageGroundY = 460;
  const floorGrad = ctx.createLinearGradient(0, 320, 0, h);
  floorGrad.addColorStop(0, '#2e1065');
  floorGrad.addColorStop(0.3, '#3b0764');
  floorGrad.addColorStop(0.7, '#1f132b');
  floorGrad.addColorStop(1, '#09050d');
  ctx.fillStyle = floorGrad;
  ctx.beginPath();
  ctx.moveTo(40, 320);
  ctx.lineTo(w - 40, 320);
  ctx.lineTo(w, stageGroundY + 20);
  ctx.lineTo(0, stageGroundY + 20);
  ctx.closePath();
  ctx.fill();

  // 3D Perspective Planks & Dojo Tatami Lines
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
  ctx.lineWidth = 2;
  for (let px = 60; px < w; px += 60) {
    ctx.beginPath();
    ctx.moveTo(px, 320);
    ctx.lineTo((px - w / 2) * 1.5 + w / 2, stageGroundY + 20);
    ctx.stroke();
  }

  // Street Fighter Stage Edge Lanterns with Flickering Flame
  const drawLantern = (lx, ly) => {
    ctx.save();
    ctx.fillStyle = '#451a03';
    ctx.fillRect(lx - 12, ly - 30, 24, 30);
    // Glowing Flame
    ctx.fillStyle = '#f97316';
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(lx, ly - 15, 8 + Math.sin(now / 120) * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawLantern(70, 380);
  drawLantern(w - 70, 380);

  // 3. Render Street Fighter Karate Masters (Ryu & Ken)
  const drawFighter = (p) => {
    ctx.save();
    ctx.translate(p.x + p.width / 2, p.y + p.height / 2);
    if (p.facing === -1) ctx.scale(-1, 1);

    if (p.state === 'ko') {
      // Fallen K.O.
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(-24, -50, 48, 100, 10);
      ctx.fill();
      ctx.restore();
      return;
    }

    // Dynamic 3D Radial Ground Shadow
    ctx.save();
    const shadowDist = 65 + (p.y - 330);
    const shadowScale = Math.max(0.4, 1 - Math.abs(p.y - 330) / 100);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 68, 36 * shadowScale, 12 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Barefoot Martial Artist Feet
    ctx.fillStyle = '#fcd34d';
    ctx.beginPath();
    ctx.roundRect(-22, 54, 16, 12, 4);
    ctx.roundRect(8, 54, 16, 12, 4);
    ctx.fill();

    // Karate Gi Pants (Wide, Dynamic Folds)
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.roundRect(-26, 18, 22, 38, 5);
    ctx.roundRect(4, 18, 22, 38, 5);
    ctx.fill();

    // Black Belt (Karate Obi tied around waist with dangling ends)
    ctx.fillStyle = p.beltColor;
    ctx.fillRect(-24, 12, 48, 8);
    ctx.fillRect(8, 18, 6, 22);

    // Torso / Gi Top (Torn sleeves in Street Fighter style)
    const giGrad = ctx.createLinearGradient(-26, 0, 26, 0);
    giGrad.addColorStop(0, p.color);
    giGrad.addColorStop(0.5, '#ffffff');
    giGrad.addColorStop(0.7, p.color);
    ctx.fillStyle = giGrad;
    ctx.beginPath();
    ctx.roundRect(-24, -36, 48, 50, 6);
    ctx.fill();

    // V-Neck revealing muscular chest
    ctx.fillStyle = '#fcd34d';
    ctx.beginPath();
    ctx.moveTo(-12, -36);
    ctx.lineTo(12, -36);
    ctx.lineTo(0, -12);
    ctx.closePath();
    ctx.fill();

    // Muscular Arms with Fingerless Combat Gloves
    ctx.fillStyle = '#fcd34d';
    ctx.fillRect(-34, -30, 12, 28);
    ctx.fillRect(22, -30, 12, 28);

    // Red/Brown Fingerless Combat Gloves
    ctx.fillStyle = p.gloveColor;
    ctx.fillRect(-36, -6, 14, 14);
    ctx.fillRect(22, -6, 14, 14);

    // Head with Spiky Anime Hair
    ctx.fillStyle = '#fcd34d';
    ctx.beginPath();
    ctx.arc(0, -50, 18, 0, Math.PI * 2);
    ctx.fill();

    // Iconic Flowing Headband (Ryu Red / Ken Yellow)
    ctx.fillStyle = p.headbandColor;
    ctx.fillRect(-20, -56, 40, 6);
    // Headband ribbon tails waving in wind
    ctx.beginPath();
    ctx.moveTo(-20, -54);
    ctx.quadraticCurveTo(-38, -48 + Math.sin(now / 150) * 4, -46, -42);
    ctx.lineTo(-44, -36);
    ctx.quadraticCurveTo(-36, -44, -20, -50);
    ctx.fill();

    // Spiky Hair
    ctx.fillStyle = p === state.p1 ? '#18181b' : '#f59e0b'; // Ryu Dark / Ken Blonde
    ctx.beginPath();
    ctx.arc(0, -54, 18, Math.PI, Math.PI * 2);
    ctx.fill();

    // Action Poses:
    if (p.state === 'hadouken') {
      // Thrusting both palms forward with blue plasma aura
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(38, -12, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (p.state === 'shoryuken') {
      // Soaring Dragon Uppercut with rising spiral flame trail
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 25;
      ctx.beginPath();
      ctx.moveTo(0, 40);
      ctx.lineTo(24, -40);
      ctx.lineTo(16, -70);
      ctx.stroke();
      ctx.restore();
    } else if (p.state === 'punch') {
      // Direct snapping straight punch
      ctx.fillStyle = p.gloveColor;
      ctx.fillRect(18, -26, 32, 14);
    } else if (p.state === 'kick') {
      // Roundhouse kick leg
      ctx.fillStyle = p.color;
      ctx.fillRect(8, 0, 36, 16);
      ctx.fillStyle = '#fcd34d';
      ctx.fillRect(44, -2, 14, 18);
    } else if (p.state === 'guard') {
      // Crossed forearm block with shield energy
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.strokeRect(10, -42, 14, 34);
      ctx.restore();
    }

    ctx.restore();
  };

  drawFighter(state.p1);
  drawFighter(state.p2);

  // 4. Render Glowing Hadouken Energy Fireballs
  for (const pr of state.projectiles) {
    ctx.save();
    ctx.translate(pr.x, pr.y);

    // Outer plasma sphere
    const glowGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, pr.radius);
    glowGrad.addColorStop(0, '#ffffff');
    glowGrad.addColorStop(0.4, pr.color);
    glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glowGrad;
    ctx.shadowColor = pr.color;
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(0, 0, pr.radius, 0, Math.PI * 2);
    ctx.fill();

    // Comet trail tail
    ctx.fillStyle = pr.color;
    ctx.beginPath();
    ctx.moveTo(0, -pr.radius * 0.7);
    ctx.lineTo(-Math.sign(pr.vx) * 36, 0);
    ctx.lineTo(0, pr.radius * 0.7);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // 5. Render Impact Sparks
  for (const pt of state.particles) {
    ctx.save();
    ctx.fillStyle = pt.color;
    ctx.shadowColor = pt.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, Math.max(2, pt.life / 2.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
};
