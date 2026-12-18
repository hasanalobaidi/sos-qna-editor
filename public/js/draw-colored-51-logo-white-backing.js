function drawColored51LogoWhiteBacking(ctx, width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const backingCtx = canvas.getContext('2d');
  backingCtx.fillStyle = '#ffffff';
  backingCtx.fillRect(0, 0, width, height);

  const upperFeatherPx = 260;
  const lowerFeatherPx = 140;
  backingCtx.globalCompositeOperation = 'destination-in';
  const mask = backingCtx.createLinearGradient(0, 0, 0, height);
  const upperFeatherStop = Math.min(1, upperFeatherPx / height);
  const lowerFeatherStop = Math.max(0, (height - lowerFeatherPx) / height);
  mask.addColorStop(0, 'rgba(0,0,0,0)');
  mask.addColorStop(upperFeatherStop, 'rgba(0,0,0,1)');
  mask.addColorStop(lowerFeatherStop, 'rgba(0,0,0,1)');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  backingCtx.fillStyle = mask;
  backingCtx.fillRect(0, 0, width, height);

  ctx.drawImage(canvas, 0, 0);
}
