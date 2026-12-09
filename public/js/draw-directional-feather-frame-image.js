function drawDirectionalFeatherFrameImage(ctx, img, frame, imageY = 0, imageX = 50, templateId = '') {
  if (!img) return;
  const feather = frame.image.feather || {};
  const bottom = Math.max(0, Math.min(frame.height, parseFloat(feather.bottom) || 0));
  const requestedImageY = (imageY !== undefined && imageY !== null && imageY !== '') ? parseFloat(imageY) : 0;
  const frameOffsetY = Number.isFinite(requestedImageY) && requestedImageY > 0 ? requestedImageY : 0;
  const top = frameOffsetY > 0 ? Math.min(50, frame.height) : Math.max(0, Math.min(frame.height, parseFloat(feather.top) || 0));
  const offscreen = document.createElement('canvas');
  offscreen.width = Math.max(1, Math.round(frame.width));
  offscreen.height = Math.max(1, Math.round(frame.height));
  const offscreenContext = offscreen.getContext('2d');
  const fit = frame.image.fit || 'cover';
  const scale = fit === 'contain'
    ? Math.min(frame.width / img.naturalWidth, frame.height / img.naturalHeight)
    : Math.max(frame.width / img.naturalWidth, frame.height / img.naturalHeight);
  const zoom = (frame && frame.picScale !== undefined && frame.picScale !== null) ? (parseFloat(frame.picScale) || 100) / 100 : 1.0;
  const drawWidth = img.naturalWidth * scale * zoom;
  const drawHeight = img.naturalHeight * scale * zoom;
  const posX = (imageX !== undefined && imageX !== null && imageX !== '') ? parseFloat(imageX) : 50;
  const posY = Number.isFinite(requestedImageY) && requestedImageY < 0 ? Math.abs(requestedImageY) : 0;
  
  const containerAspect = frame.width / frame.height;
  const imageAspect = img.naturalWidth / img.naturalHeight;
  let transY = 0;
  if (containerAspect <= imageAspect) {
    transY = -posY * 4;
  }
  
  const drawX = fit === 'contain'
    ? (frame.width - drawWidth) / 2
    : (frame.width - drawWidth) * ((isNaN(posX) ? 50 : posX) / 100);
  const drawY = fit === 'contain'
    ? (frame.height - drawHeight) / 2
    : (frame.height - drawHeight) * ((isNaN(posY) ? 50 : posY) / 100) + transY;
  offscreenContext.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  if (top > 0 || bottom > 0) {
    offscreenContext.globalCompositeOperation = 'destination-in';
    const mask = offscreenContext.createLinearGradient(0, 0, 0, frame.height);
    mask.addColorStop(0, top > 0 ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
    if (top > 0) mask.addColorStop(top / frame.height, 'rgba(0,0,0,1)');
    mask.addColorStop(Math.max(0, (frame.height - bottom) / frame.height), 'rgba(0,0,0,1)');
    mask.addColorStop(1, bottom > 0 ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
    offscreenContext.fillStyle = mask;
    offscreenContext.fillRect(0, 0, frame.width, frame.height);
  }
  ctx.drawImage(offscreen, frame.left, frame.top + frameOffsetY, frame.width, frame.height);
}
