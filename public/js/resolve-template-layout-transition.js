window.QNA = window.QNA || {};

window.QNA.resolveTemplateLayoutTransition = function resolveTemplateLayoutTransition(options) {
  const fromTemplate = String(options && options.fromTemplate ? options.fromTemplate : '');
  const toTemplate = String(options && options.toTemplate ? options.toTemplate : '');
  const hasLast51Layout = !!(options && options.hasLast51Layout);
  const family51 = [
    'new-templates-51-local',
    'new-templates-51-general-intl',
    'new-templates-51-economy',
    'new-templates-51-culture',
    'new-templates-51-sports',
    'new-templates-51-tech',
    'new-templates-51-misc',
    'new-templates-51-gray'
  ];
  const amirFamily = ['amir-post', 'amir-post-grey'];
  const from51 = family51.includes(fromTemplate);
  const to51 = family51.includes(toTemplate);
  const fromAmir = amirFamily.includes(fromTemplate);
  const toAmir = amirFamily.includes(toTemplate);
  const layoutMode = options && options.state && options.state.logoMode ? 'white_logo' : 'normal_image';

  if (from51 && to51) {
    return {
      action: 'preserve_current',
      savePrevious51Layout: true,
      layoutSettingsPreserved: true,
      reason: 'same_51_family',
      layoutMode
    };
  }

  if (fromAmir && toAmir) {
    return {
      action: 'preserve_current',
      savePrevious51Layout: false,
      layoutSettingsPreserved: true,
      reason: 'same_amir_family',
      layoutMode
    };
  }

  if (from51 && toAmir) {
    return {
      action: 'reset_to_target_template',
      savePrevious51Layout: true,
      layoutSettingsPreserved: false,
      reason: 'switched_to_amir_layout',
      layoutMode
    };
  }

  if (fromAmir && to51 && hasLast51Layout) {
    return {
      action: 'restore_last_51',
      savePrevious51Layout: false,
      layoutSettingsPreserved: true,
      reason: 'returned_to_51_family',
      layoutMode
    };
  }

  return {
    action: 'reset_to_target_template',
    savePrevious51Layout: from51,
    layoutSettingsPreserved: false,
    reason: 'different_template_family',
    layoutMode
  };
};
