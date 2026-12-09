window.QNA = window.QNA || {};

// Single-function module: Generates and renders a pure mathematical vector landscape of Doha (Corniche, West Bay Towers, MIA).
window.QNA.renderVectorDohaLandscape = function renderVectorDohaLandscape(ctx, cameraX, canvasWidth, canvasHeight) {
  if (!ctx) return;

  const w = canvasWidth;
  const h = canvasHeight;

  // 1. Twilight / Golden Hour Arabian Sky Gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#0c102b');    // Deep Arabian Night Blue
  sky.addColorStop(0.35, '#2c193a'); // Sunset Violet
  sky.addColorStop(0.65, '#7a1f3d'); // QNA Royal Maroon
  sky.addColorStop(0.85, '#d97736'); // Golden Desert Amber
  sky.addColorStop(1, '#f6c177');    // Horizon Glow
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // 2. Distant Crescent Moon & Stars
  ctx.save();
  ctx.fillStyle = '#fffbe8';
  ctx.shadowColor = 'rgba(255, 251, 232, 0.6)';
  ctx.shadowBlur = 15;
  // Crescent Moon
  const moonX = w - 140 - (cameraX * 0.02) % (w + 200);
  ctx.beginPath();
  ctx.arc(moonX, 80, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0c102b';
  ctx.beginPath();
  ctx.arc(moonX + 10, 74, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Distant Stars
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  for (let st = 0; st < 30; st++) {
    const starX = ((st * 73 + 120) - (cameraX * 0.03)) % w;
    const actualX = starX < 0 ? starX + w : starX;
    const starY = 25 + (st * 37) % 110;
    const starSize = (st % 3 === 0) ? 2 : 1.2;
    ctx.fillRect(actualX, starY, starSize, starSize);
  }

  // 3. Doha Bay Arabian Gulf Water (Sea with Vector Light Reflections)
  const seaY = h - 160;
  const seaGrad = ctx.createLinearGradient(0, seaY, 0, h);
  seaGrad.addColorStop(0, '#10223b');
  seaGrad.addColorStop(0.5, '#0a1728');
  seaGrad.addColorStop(1, '#050c17');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, seaY, w, 160);

  // Water reflection shimmer ripples
  ctx.fillStyle = 'rgba(246, 193, 119, 0.15)';
  const rippleOffset = (cameraX * 0.1) % 120;
  for (let r = 0; r < 20; r++) {
    const ry = seaY + 12 + r * 6;
    const rx = ((r * 68) - rippleOffset) % (w + 80);
    const actualRx = rx < -80 ? rx + w + 80 : rx;
    const rWidth = 40 + (r * 7);
    ctx.fillRect(actualRx, ry, rWidth, 2);
  }

  // 4. Far Background Doha West Bay Vector Skyline (Deep Maroon-Navy Silhouette)
  ctx.save();
  const farOffset = (cameraX * 0.08) % 1000;
  ctx.fillStyle = '#2b1028';
  for (let base = -1000; base < w + 1000; base += 480) {
    const bx = base - farOffset;

    // Al Bidda Tower (Curving spiral form)
    ctx.beginPath();
    ctx.moveTo(bx + 20, seaY);
    ctx.lineTo(bx + 28, seaY - 180);
    ctx.lineTo(bx + 48, seaY - 190);
    ctx.lineTo(bx + 56, seaY);
    ctx.closePath();
    ctx.fill();

    // Burj Doha / Doha Tower (Cylindrical dome with intricate diamond tip)
    ctx.beginPath();
    ctx.moveTo(bx + 90, seaY);
    ctx.lineTo(bx + 90, seaY - 210);
    ctx.arc(bx + 115, seaY - 210, 25, Math.PI, 0);
    ctx.lineTo(bx + 140, seaY);
    ctx.closePath();
    ctx.fill();
    // Spire needle
    ctx.fillRect(bx + 114, seaY - 245, 3, 15);

    // Tornado Tower (Hourglass hyperbolic shape)
    ctx.beginPath();
    ctx.moveTo(bx + 180, seaY);
    ctx.lineTo(bx + 195, seaY - 110);
    ctx.lineTo(bx + 188, seaY - 225);
    ctx.lineTo(bx + 232, seaY - 225);
    ctx.lineTo(bx + 225, seaY - 110);
    ctx.lineTo(bx + 240, seaY);
    ctx.closePath();
    ctx.fill();

    // Palm Tower / Modern stepped geometric blocks
    ctx.fillRect(bx + 270, seaY - 165, 45, 165);
    ctx.fillRect(bx + 280, seaY - 195, 25, 30);

    // Aspire Spire (Distant iconic tapered needle)
    ctx.beginPath();
    ctx.moveTo(bx + 350, seaY);
    ctx.lineTo(bx + 360, seaY - 240);
    ctx.lineTo(bx + 364, seaY - 240);
    ctx.lineTo(bx + 374, seaY);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(bx + 362, seaY - 242, 6, 0, Math.PI * 2);
    ctx.fill();

    // Geometric Corniche buildings
    ctx.fillRect(bx + 400, seaY - 140, 50, 140);
    ctx.fillRect(bx + 420, seaY - 170, 20, 30);
  }
  ctx.restore();

  // 5. Midground Vector Layer: Museum of Islamic Art (MIA) Iconic Architectural Silhouette
  // Geometric cascading cubic forms and Islamic arch cuts
  ctx.save();
  const midOffset = (cameraX * 0.16) % 800;
  ctx.fillStyle = '#160e22'; // Dark foreground silhouette
  for (let miaBase = -800; miaBase < w + 800; miaBase += 560) {
    const mx = miaBase - midOffset;

    // MIA Main Step-Pyramid Massing
    // Ground platform
    ctx.fillRect(mx + 40, seaY - 40, 240, 40);
    // Lower tier
    ctx.fillRect(mx + 70, seaY - 80, 180, 40);
    // Middle tier
    ctx.fillRect(mx + 100, seaY - 120, 120, 40);
    // Upper tier
    ctx.fillRect(mx + 125, seaY - 150, 70, 30);
    // Central faceted octagonal top
    ctx.beginPath();
    ctx.moveTo(mx + 135, seaY - 150);
    ctx.lineTo(mx + 160, seaY - 180);
    ctx.lineTo(mx + 185, seaY - 150);
    ctx.closePath();
    ctx.fill();

    // Islamic arch cutout windows (lit with glowing gold/dusk)
    ctx.fillStyle = 'rgba(246, 193, 119, 0.4)';
    ctx.beginPath();
    ctx.arc(mx + 160, seaY - 95, 12, Math.PI, 0);
    ctx.lineTo(mx + 172, seaY - 60);
    ctx.lineTo(mx + 148, seaY - 60);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#160e22';

    // Traditional Qatari Dhow boat with lateen sail sailing across the bay
    const dhowX = mx + 340;
    const dhowY = seaY + 18;
    // Wooden Hull
    ctx.beginPath();
    ctx.moveTo(dhowX, dhowY);
    ctx.lineTo(dhowX + 48, dhowY);
    ctx.lineTo(dhowX + 38, dhowY + 12);
    ctx.lineTo(dhowX + 6, dhowY + 12);
    ctx.closePath();
    ctx.fill();
    // Mast
    ctx.fillRect(dhowX + 22, dhowY - 32, 3, 32);
    // Triangular Lateen Sail
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.moveTo(dhowX + 24, dhowY - 34);
    ctx.lineTo(dhowX + 46, dhowY - 6);
    ctx.lineTo(dhowX + 16, dhowY - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#160e22';
  }
  ctx.restore();

  // 6. Corniche Promenade Vector Stone Wall & Palm Trees
  ctx.save();
  ctx.fillStyle = '#120b1c';
  const cornicheOffset = (cameraX * 0.28) % 360;
  for (let px = -360; px < w + 360; px += 180) {
    const treeX = px - cornicheOffset;
    // Palm trunk (slight curved arc)
    ctx.beginPath();
    ctx.moveTo(treeX, seaY + 40);
    ctx.quadraticCurveTo(treeX + 10, seaY - 15, treeX + 8, seaY - 65);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#120b1c';
    ctx.stroke();

    // Palm fronds
    ctx.fillStyle = '#181024';
    const fx = treeX + 8;
    const fy = seaY - 65;
    for (let f = 0; f < 6; f++) {
      const angle = (f * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(fx + Math.cos(angle) * 30, fy + Math.sin(angle) * 22 + 10, fx + Math.cos(angle) * 38, fy + Math.sin(angle) * 28);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#181024';
      ctx.stroke();
    }
  }
  ctx.restore();
};
