window.QNA = window.QNA || {};
// Preserve existing photo dimensions/position; protect only the baked-in 51 footer.
window.QNA.drawSecondaryPhotoWithFooterProtection = function drawSecondaryPhotoWithFooterProtection(ctx, photoCanvas, destY, templateId, isSecondary) {
  if (!isSecondary || !/^new-templates-51(?:-|$)/.test(String(templateId))) return false;
  if (!ctx || !photoCanvas || !Number.isFinite(destY)) { console.warn('[QNA] Secondary footer drawing inputs missing'); return false; }
  const safeBottom = 1240;
  const remainingHeight = safeBottom - destY;
  if (destY + photoCanvas.height > safeBottom) {
    const photoCtx = photoCanvas.getContext('2d');
    photoCtx.save();
    photoCtx.globalCompositeOperation = 'destination-in';
    const fade = photoCtx.createLinearGradient(0, Math.max(0, remainingHeight - 40), 0, Math.max(1, remainingHeight));
    fade.addColorStop(0, '#000'); fade.addColorStop(1, 'transparent');
    photoCtx.fillStyle = fade; photoCtx.fillRect(0, 0, photoCanvas.width, photoCanvas.height);
    photoCtx.restore();
  }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, safeBottom); ctx.clip();
  ctx.drawImage(photoCanvas, 0, destY); ctx.restore();
  return true;
};
