window.QNA = window.QNA || {};

window.QNA.getDefaultTemplateForEditor = (profile) => {
  if (!profile || !profile.name) return 'new-templates-51-general-intl';
  if (window.QNA.isSportsEditor && window.QNA.isSportsEditor(profile.name, profile.email)) {
    return 'new-templates-51-sports';
  }
  return 'new-templates-51-general-intl';
};
