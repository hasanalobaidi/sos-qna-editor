function getCurrent51Section(templateId = state.template) {
  if (!String(templateId || '').startsWith('new-templates-51')) return '';
  const section = String(templateId || '').replace('new-templates-51-', '');
  return section === 'new-templates-51' ? 'local' : section;
}
