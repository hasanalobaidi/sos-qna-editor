function applyLinkedPortraitSelectionUi(box, target) {
  const button=box?.querySelector('button[data-act="duplicate"]');
  if (!button) { console.warn('[QNA] linked portrait duplicate button missing'); return; }
  button.style.display=target?.linkedCaptionKey?'inline-block':'';
}
window.QNA ||= {};
window.QNA.applyLinkedPortraitSelectionUi=applyLinkedPortraitSelectionUi;
