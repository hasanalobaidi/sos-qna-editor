window.QNA = window.QNA || {};

// Opens the templates start page only after the editor identity window is closed, so the gallery
// never covers the login (the gallery overlay has a higher z-index than #identityGate).
window.QNA.openPostTemplatesModalAfterIdentity = function openPostTemplatesModalAfterIdentity() {
  const gate = document.getElementById('identityGate');
  const open = () => {
    const isInfographic = window.state && window.state.template && window.state.template.startsWith('infographic-');
    if (!isInfographic) window.QNA.openPostTemplatesModal();
  };
  if (!gate || gate.hidden) { open(); return; }
  const observer = new MutationObserver(() => {
    if (!gate.hidden) return;
    observer.disconnect();
    setTimeout(open, 250);
  });
  observer.observe(gate, { attributes: true, attributeFilter: ['hidden'] });
};
