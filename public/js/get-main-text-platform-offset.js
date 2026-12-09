window.QNA = window.QNA || {};

window.QNA.getMainTextPlatformOffset = function getMainTextPlatformOffset() {
  const platform = String(
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  ).toLowerCase();
  return platform.includes('win') ? 7 : 0;
};
