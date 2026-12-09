function applyTextGapAvailability(meta) {
  const isAmir = meta && (meta.name === 'amir-post' || meta.name === 'amir-post-grey');
  for (const element of document.querySelectorAll('[data-template-control="text-gap"]')) {
    element.hidden = !isAmir;
  }
}
