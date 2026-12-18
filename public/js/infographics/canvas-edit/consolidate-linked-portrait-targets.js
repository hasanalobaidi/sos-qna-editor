function consolidateLinkedPortraitTargets(targets, doc) {
  if (!doc) { console.warn('[QNA] linked portrait target document missing'); return targets; }
  const groups = Array.from(doc.querySelectorAll('#builderPortraits .builder-linked-portrait-half')).reverse();
  const members = new Set(groups.flatMap(group=>[group.dataset.linkedPortrait,group.dataset.linkedCaption]));
  const out = targets.filter(target=>!members.has(target.key));
  for (const el of groups) {
    if (!el.getClientRects().length || el.classList.contains('is-hidden')) continue;
    out.push({key:el.dataset.linkedPortrait,el,kind:'portrait',label:'الصورة الشخصية والنصوص',linkedCaptionKey:el.dataset.linkedCaption});
  }
  return out;
}
window.QNA ||= {};
window.QNA.consolidateLinkedPortraitTargets = consolidateLinkedPortraitTargets;
