window.QNA = window.QNA || {};

window.QNA.applySportsDefaultTemplate = (profile, state, templateSelect, loadTemplateRules) => {
  if (!profile || !profile.name) return false;
  const isSports = window.QNA.isSportsEditor && window.QNA.isSportsEditor(profile.name, profile.email);
  
  if (isSports) {
    if (!state.template || state.template === 'new-templates-51-general-intl' || state.template === 'post' || state.template === 'new-templates-51') {
      state.template = 'new-templates-51-sports';
      if (templateSelect) templateSelect.value = 'new-templates-51-sports';
      if (typeof loadTemplateRules === 'function') loadTemplateRules('new-templates-51-sports');
      return true;
    }
  } else {
    if (!state.template || state.template === 'new-templates-51-sports' || state.template === 'new-templates-51') {
      state.template = 'new-templates-51-general-intl';
      if (templateSelect) templateSelect.value = 'new-templates-51-general-intl';
      if (typeof loadTemplateRules === 'function') loadTemplateRules('new-templates-51-general-intl');
      return true;
    }
  }
  return false;
};
