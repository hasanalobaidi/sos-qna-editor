window.QNA = window.QNA || {};

window.QNA.shouldPreserveArchivedInfographicDate = function shouldPreserveArchivedInfographicDate(state, templateId) {
  const saved = state && state.archivedInfographicDateSelection;
  if (!saved || saved.template !== templateId) return false;
  if ((state.pickedDate || null) === saved.pickedDate
    && Number(state.dateOffset || 0) === saved.dateOffset) return true;
  delete state.archivedInfographicDateSelection;
  return false;
};
