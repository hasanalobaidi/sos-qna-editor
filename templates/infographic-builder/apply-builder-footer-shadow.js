// Auto follows generated-image backgrounds; show/hide are explicit persisted editor choices.
export function applyBuilderFooterShadow(values = {}, background = null, url = null) {
  const shadow=document.querySelector('.builder-footer-shadow');
  if (!shadow) { console.warn('[QNA] builder footer shadow missing'); return false; }
  const mode=['show','hide'].includes(values.footerShadow) ? values.footerShadow : 'auto';
  const id=String(background?.id ?? (url !== null ? '' : values.backgroundId) ?? '');
  const src=url ?? values.backgroundImage ?? '';
  let generatedUrl=false;
  try { generatedUrl=new URL(src,location.href).pathname.startsWith('/generated-backgrounds/'); } catch (error) { console.warn('[QNA] footer background URL invalid'); }
  const solid=background?.type==='clean' || id==='clean' || id.startsWith('color-');
  const automatic=!solid && (background?.generated===true || id.startsWith('ai-') || generatedUrl);
  const shown=mode==='show' || (mode==='auto' && automatic);
  shadow.hidden=!shown;
  shadow.dataset.mode=mode;
  shadow.dataset.active=shown ? '1' : '0';
  return shown;
}
