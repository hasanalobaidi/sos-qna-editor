window.QNA = window.QNA || {};

// Re-reads the admin switch and applies it; a failed request leaves the dropdown as it is.
window.QNA.refreshInfographicsEnabled = async function refreshInfographicsEnabled() {
  const enabled = await window.QNA.fetchInfographicsEnabled();
  if (enabled === null) {
    if (typeof window.QNA.infographicsEnabled === 'boolean') {
      window.QNA.applyInfographicsDropdownEnabled(window.QNA.infographicsEnabled);
    }
    return;
  }
  window.QNA.applyInfographicsDropdownEnabled(enabled);
};
