window.QNA = window.QNA || {};
window.QNA.getSecondaryDateTextOffset = function getSecondaryDateTextOffset(templateId, secondary, platformInfo) {
  const isSecondary = secondary === true || secondary === 'true' || secondary === '1' || secondary === 'secondary';
  if (!/^new-templates-51(?:-|$)/.test(String(templateId)) || !isSecondary) return 0;
  const info = platformInfo || navigator;
  const platform = String(info.userAgentData?.platform || info.platform || info.userAgent || '');
  return /\b(?:Windows(?: NT)?|Win32|Win64|WinNT)\b/i.test(platform) ? 3 : 0;
};
