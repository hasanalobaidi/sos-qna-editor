function initInfographicsFeature() {
  window.installInfographicsDropdown?.();
  const rightPanel = document.querySelector('.panel-image-settings');
  const headline = document.getElementById('headlineSection');
  if (!rightPanel || !headline) return;
  let right = document.getElementById('generalInfographicsSection');
  if (!right) {
    right = document.createElement('section'); right.id = 'generalInfographicsSection'; right.className = 'field';
    right.style.cssText = 'display:none;border:1px solid #8A1538;border-radius:12px;padding:16px;margin-bottom:20px';
    rightPanel.prepend(right);
  }
  let left = document.getElementById('weeklyBriefingInputsSection');
  if (!left) {
    left = document.createElement('section'); left.id = 'weeklyBriefingInputsSection'; left.className = 'field';
    left.style.display = 'none'; headline.before(left);
  }
  window.infographicValues ||= {};
  if (typeof window.renderInfographicsTemplatesSubmenu === 'function') {
    window.renderInfographicsTemplatesSubmenu(right, window.QNA?.getDefaultGeneralInfographicId?.() || 'infographic-single-statement', window.selectGeneralInfographic); // v3.10.83
  } else {
    window.renderGeneralInfographicsMenu(right, 'infographic-weekly-briefing', window.selectGeneralInfographic);
  }
  document.getElementById('previewFrame')?.addEventListener('load', window.syncInfographicFrame);
}
window.initInfographicsFeature = initInfographicsFeature;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initInfographicsFeature);
else initInfographicsFeature();

