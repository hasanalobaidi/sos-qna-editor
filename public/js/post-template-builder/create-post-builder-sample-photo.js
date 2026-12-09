// Generates a clean default sample image canvas for image-slot frames when no custom sample photo is uploaded.
export function createPostBuilderSamplePhoto(label = 'الصورة الرئيسية') {
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 800;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1080, 800);
  grad.addColorStop(0, '#2c3e50');
  grad.addColorStop(0.55, '#3b536b');
  grad.addColorStop(1, '#1f2b38');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 800);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  for (let x = 120; x < 1080; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 800);
    ctx.stroke();
  }
  for (let y = 120; y < 800; y += 120) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1080, y);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(138, 21, 56, 0.38)';
  ctx.beginPath();
  ctx.arc(540, 360, 110, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 5;
  ctx.strokeRect(475, 315, 130, 90);
  ctx.beginPath();
  ctx.arc(540, 360, 26, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '700 32px "DINNextArabic-Bold", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label || 'منطقة الصورة', 540, 520);

  return c;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createPostBuilderSamplePhoto = createPostBuilderSamplePhoto;
}
