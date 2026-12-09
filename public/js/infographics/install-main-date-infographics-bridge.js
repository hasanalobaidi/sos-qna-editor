function installMainDateInfographicsBridge() {
  if (window.mainDateInfographicsBridgeInstalled) return;
  window.mainDateInfographicsBridgeInstalled = true;

  const triggerBridge = () => {
    if (window.state?.template?.startsWith('infographic-')) {
      delete window.state.archivedInfographicDateSelection;
    }
    setTimeout(() => {
      if (typeof window.applyMainDateToInfographics === 'function') {
        window.applyMainDateToInfographics();
      }
      if (window.QNA && typeof window.QNA.syncInfographicDataByDate === 'function') {
        window.QNA.syncInfographicDataByDate();
      } else if (typeof window.syncInfographicDataByDate === 'function') {
        window.syncInfographicDataByDate();
      }
    }, 0);
  };

  document.querySelectorAll('.date-quick .chip').forEach(chip => chip.addEventListener('click', triggerBridge));
  document.getElementById('dateInput')?.addEventListener('change', triggerBridge);
}

if (typeof window !== 'undefined') {
  window.installMainDateInfographicsBridge = installMainDateInfographicsBridge;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installMainDateInfographicsBridge);
  } else {
    installMainDateInfographicsBridge();
  }
}
if (typeof module !== 'undefined') module.exports = installMainDateInfographicsBridge;
