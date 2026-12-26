window.QNA = window.QNA || {};

// Single-function module: Renders FIFA broadcast 3D stadium, volumetric floodlights, dynamic turf mowing, player sprint trails, slide tackle dust, power shot fireballs, and 3D soccer ball.
window.QNA.renderSoccerScene = function renderSoccerScene(ctx, state) {
  if (!ctx || !state) return;

  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const groundY = state.pitch.groundY;
  const now = Date.now();

  // 1. FIFA Grand Broadcast Stadium Sky & Volumetric Atmosphere
  const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
  skyGrad.addColorStop(0, '#020b12');
  skyGrad.addColorStop(0.35, '#051926');
  skyGrad.addColorStop(0.7, '#072e20');
  skyGrad.addColorStop(1, '#0c4a30');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Volumetric Stadium Floodlight Beams
  const drawFloodlightCone = (poleX, swayAngle, beamColor) => {
    ctx.save();
    const lightTargetX = poleX + Math.sin(swayAngle) * 120;
    const coneGrad = ctx.createRadialGradient(poleX, 20, 10, lightTargetX, groundY, 340);
    coneGrad.addColorStop(0, 'rgba(255, 255, 255, 0.48)');
    coneGrad.addColorStop(0.4, beamColor);
    coneGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(poleX - 28, 18);
    ctx.lineTo(poleX + 28, 18);
    ctx.lineTo(lightTargetX + 280, groundY);
    ctx.lineTo(lightTargetX - 280, groundY);
    ctx.closePath();
    ctx.fill();

    // High-Tech Truss Tower
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(poleX - 20, 10, 40, 18);
    ctx.strokeStyle = '#C5A059';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(poleX - 20, 10, 40, 18);

    // Glowing LED Floodlight Bulbs
    for (let b = 0; b < 6; b++) {
      const bx = poleX - 16 + b * 6.5;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(bx, 19, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  drawFloodlightCone(130, now / 2000, 'rgba(186, 230, 253, 0.18)');
  drawFloodlightCone(w - 130, -now / 2000, 'rgba(186, 230, 253, 0.18)');

  // 2. Grandstand Crowds & Illuminated LED Ribbon Boards
  ctx.fillStyle = '#03140c';
  ctx.fillRect(0, 180, w, groundY - 180);

  // Stadium LED Advertising Ribbon Board (FIFA Sponsors)
  const ledGrad = ctx.createLinearGradient(0, 0, w, 0);
  ledGrad.addColorStop(0, '#8A1538');
  ledGrad.addColorStop(0.25, '#1e3a8a');
  ledGrad.addColorStop(0.5, '#C5A059');
  ledGrad.addColorStop(0.75, '#8A1538');
  ledGrad.addColorStop(1, '#1e3a8a');
  ctx.fillStyle = ledGrad;
  ctx.fillRect(0, 196, w, 22);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  const marqueeOffset = (now / 30) % 260;
  for (let mx = -260; mx < w + 260; mx += 260) {
    ctx.fillText('⚽ EA SPORTS FC™ · QNA FIFA CHAMPIONS CUP · OFFICIAL MATCH ⚽', mx + marqueeOffset, 211);
  }

  // Crowd Silhouettes with Flashbulbs
  ctx.fillStyle = '#051f14';
  for (let r = 0; r < 2; r++) {
    const ry = 175 + r * 13;
    for (let s = 0; s < 52; s++) {
      ctx.beginPath();
      ctx.arc(s * 19 + (r % 2) * 9, ry, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. 3D Stadium Pitch Grass & 3D Depth Mowing Stripes
  const pitchHeight = h - groundY;
  const stripeW = 46;
  for (let gx = 0; gx < w; gx += stripeW) {
    const isEven = Math.floor(gx / stripeW) % 2 === 0;
    const grassGrad = ctx.createLinearGradient(0, groundY, 0, h);
    grassGrad.addColorStop(0, isEven ? '#16a34a' : '#15803d');
    grassGrad.addColorStop(1, isEven ? '#0f5132' : '#08331e');
    ctx.fillStyle = grassGrad;
    ctx.fillRect(gx, groundY, stripeW, pitchHeight);
  }

  // 3D Perspective Lines on Pitch
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 3;
  // Main Touchline
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(w, groundY);
  ctx.stroke();

  // Halfway Line & 3D Skewed Center Circle
  ctx.beginPath();
  ctx.moveTo(w / 2, groundY);
  ctx.lineTo(w / 2, h);
  ctx.stroke();

  ctx.save();
  ctx.translate(w / 2, groundY + 30);
  ctx.scale(1, 0.35); // 3D Isometric tilt
  ctx.beginPath();
  ctx.arc(0, 0, 78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Center Spot
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(w / 2, groundY + 30, 4, 0, Math.PI * 2);
  ctx.fill();

  // 4. 3D Goal Posts with Depth Shadow and Hexagonal Netting
  const drawGoal3D = (gx, isLeft) => {
    const gw = 65;
    const gh = state.pitch.goalHeight;
    const depth = 25;

    ctx.save();
    // 3D Net Extrusion Box
    ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.beginPath();
    if (isLeft) {
      ctx.moveTo(gx, groundY - gh);
      ctx.lineTo(gx - depth, groundY - gh - 15);
      ctx.lineTo(gx - gw, groundY - 10);
      ctx.lineTo(gx - gw + depth, groundY);
      ctx.lineTo(gx, groundY);
    } else {
      ctx.moveTo(gx, groundY - gh);
      ctx.lineTo(gx + depth, groundY - gh - 15);
      ctx.lineTo(gx + gw, groundY - 10);
      ctx.lineTo(gx + gw - depth, groundY);
      ctx.lineTo(gx, groundY);
    }
    ctx.closePath();
    ctx.fill();

    // 3D Hexagonal / Diamond Mesh Pattern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = 1;
    for (let ny = groundY - gh; ny < groundY; ny += 12) {
      ctx.beginPath();
      ctx.moveTo(isLeft ? gx - gw : gx, ny);
      ctx.lineTo(isLeft ? gx : gx + gw, ny);
      ctx.stroke();
    }
    for (let nx = (isLeft ? gx - gw : gx); nx < (isLeft ? gx : gx + gw); nx += 12) {
      ctx.beginPath();
      ctx.moveTo(nx, groundY - gh);
      ctx.lineTo(nx, groundY);
      ctx.stroke();
    }

    // Cylindrical Metallic White Goal Posts with Specular Glow
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.shadowColor = 'rgba(255,255,255,0.7)';
    ctx.shadowBlur = 6;
    ctx.strokeRect(isLeft ? gx - gw : gx, groundY - gh, gw, gh);

    // Goal Post Ground Padding
    ctx.fillStyle = isLeft ? '#2563eb' : '#8A1538';
    ctx.fillRect(isLeft ? gx - 8 : gx, groundY - 15, 8, 15);
    ctx.restore();
  };

  drawGoal3D(state.pitch.leftGoalX, true);
  drawGoal3D(state.pitch.rightGoalX, false);

  // 5. Render High-End 3D Shaded Footballers (FIFA Kits, Sprint Trails & Slide Tackles)
  const drawPlayer3D = (p) => {
    ctx.save();
    ctx.translate(p.x + p.width / 2, p.y + p.height / 2);

    // Sprint Motion Trail Ghost Effect
    if (p.sprinting && Math.abs(p.vx) > 0.5) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(-p.facing * 18, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (p.facing === -1) ctx.scale(-1, 1);

    // 3D Dynamic Radial Drop Shadow on Pitch
    const distToGround = groundY - (p.y + p.height / 2);
    const shadowScale = Math.max(0.4, 1 - (distToGround - 37) / 120);
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(0, distToGround, 2, 0, distToGround, 24 * shadowScale);
    shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
    shadowGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.3)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(0, distToGround, 26 * shadowScale, 8 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Slide Tackle Dust & Turf Particles
    if (p.sliding > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(34, 197, 94, 0.6)';
      for (let sp = 0; sp < 4; sp++) {
        ctx.beginPath();
        ctx.arc(-22 - sp * 6, distToGround - Math.random() * 8, 3 + Math.random() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3D Pro Cleats / Boots with Studs
    ctx.fillStyle = '#0f172a';
    if (p.sliding > 0) {
      // Extended slide tackle leg
      ctx.save();
      ctx.rotate(0.5);
      ctx.fillStyle = '#f59e0b'; // Gold boot
      ctx.fillRect(8, 22, 22, 12);
      ctx.restore();
    } else if (p.kickTimer > 0) {
      // Extended kicking leg
      ctx.fillRect(-8, 36, 12, 18);
      ctx.save();
      ctx.rotate(p.kickType === 'lob' ? -0.75 : -0.45);
      ctx.fillStyle = '#fbbf24'; // Golden boot
      ctx.beginPath();
      ctx.roundRect(8, 26, 18, 22, 4);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.roundRect(-14, 38, 12, 18, 3);
      ctx.roundRect(2, 38, 12, 18, 3);
      ctx.fill();
      // Cleats white swoosh
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-12, 44, 8, 3);
      ctx.fillRect(4, 44, 8, 3);
    }

    // Pro Shorts with Team Accent Stripe
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-16, 22, 32, 18, [0, 0, 4, 4]);
    ctx.fill();
    ctx.fillStyle = p.color;
    ctx.fillRect(-16, 22, 6, 18);

    // 3D Form-Fitting Team Jersey with Shading
    const jerseyGrad = ctx.createLinearGradient(-16, 0, 16, 0);
    jerseyGrad.addColorStop(0, p.color);
    jerseyGrad.addColorStop(0.4, '#ffffff');
    jerseyGrad.addColorStop(0.6, p.color);
    jerseyGrad.addColorStop(1, '#09101d');
    ctx.fillStyle = jerseyGrad;
    ctx.beginPath();
    ctx.roundRect(-16, -2, 32, 26, 6);
    ctx.fill();

    // FIFA Kit Squad Number
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px system-ui, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(p === state.p1 ? '10' : '9', 0, 16);

    // 3D Head Sphere with Lighting
    const headGrad = ctx.createRadialGradient(-4, -18, 4, 0, -16, 24);
    headGrad.addColorStop(0, '#fef08a');
    headGrad.addColorStop(0.4, '#f59e0b');
    headGrad.addColorStop(1, '#92400e');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(0, -16, 22, 0, Math.PI * 2);
    ctx.fill();

    // Modern Athletic Fade Hair & Captain Armband
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(0, -22, 22, Math.PI, Math.PI * 2);
    ctx.fill();
    // Headband
    ctx.fillStyle = '#C5A059';
    ctx.fillRect(-22, -26, 44, 5);

    // Expressive Eyes
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(10, -16, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  drawPlayer3D(state.p1);
  drawPlayer3D(state.p2);

  // 6. Realistic 3D Shaded Soccer Ball with Particle Fire Trails & Magnus Spin
  const b = state.ball;

  // Render Motion / Power Shot Particle Trail
  if (b.trail && b.trail.length > 0) {
    b.trail.forEach(t => {
      ctx.save();
      ctx.fillStyle = t.isFire ? `rgba(239, 68, 68, ${t.alpha})` : `rgba(250, 204, 21, ${t.alpha})`;
      ctx.shadowColor = t.isFire ? '#ef4444' : '#f59e0b';
      ctx.shadowBlur = t.isFire ? 14 : 8;
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  ctx.save();
  ctx.translate(b.x, b.y);

  // 3D Radial Ball Drop Shadow on Turf
  const ballDistToGround = groundY - b.y;
  const ballShadowScale = Math.max(0.3, 1 - (ballDistToGround - b.radius) / 160);
  ctx.save();
  const bShadow = ctx.createRadialGradient(0, ballDistToGround, 2, 0, ballDistToGround, b.radius * 1.5 * ballShadowScale);
  bShadow.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
  bShadow.addColorStop(0.6, 'rgba(0, 0, 0, 0.25)');
  bShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bShadow;
  ctx.beginPath();
  ctx.ellipse(0, ballDistToGround, b.radius * 1.5 * ballShadowScale, 6 * ballShadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3D Sphere Shading
  ctx.rotate(b.rot);
  const sphereGrad = ctx.createRadialGradient(-b.radius * 0.35, -b.radius * 0.35, 2, 0, 0, b.radius);
  sphereGrad.addColorStop(0, '#ffffff');
  sphereGrad.addColorStop(0.6, '#e2e8f0');
  sphereGrad.addColorStop(0.85, '#94a3b8');
  sphereGrad.addColorStop(1, '#334155');
  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
  ctx.fill();

  // 3D Geometric Pentagon Patches with Depth
  ctx.fillStyle = '#0f172a';
  for (let a = 0; a < 5; a++) {
    const angle = (a * 2 * Math.PI) / 5;
    const px = Math.cos(angle) * 7.5;
    const py = Math.sin(angle) * 7.5;
    ctx.beginPath();
    ctx.arc(px, py, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // Center Pentagon
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  // Gloss Specular Highlight Reflection
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.beginPath();
  ctx.arc(-b.radius * 0.4, -b.radius * 0.4, b.radius * 0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};
