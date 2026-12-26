function isGray51Item(item) {
  return !!(
    item &&
    String(item.template || '').startsWith('new-templates-51') &&
    String(item.section || '').trim() === 'gray'
  );
}
