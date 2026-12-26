// Works whichever panel renders first; moving the existing node preserves its controls and handlers.
function positionInfographicBackgroundBeforeReadyMade() {
  window.QNA.positionReadyMadeAboveDate?.();
  const background=document.getElementById('infographicBackgroundSection');
  const ready=document.getElementById('infographicsTemplatesSubmenuBox');
  if (!background || !ready || !ready.classList.contains('infographic-ready-made--dropdown')) return;
  if (background.parentElement !== ready.parentElement) return;
  if (ready.previousElementSibling !== background) ready.before(background);
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.positionInfographicBackgroundBeforeReadyMade=positionInfographicBackgroundBeforeReadyMade; }
