function getBrowserVersionInfo() {
  const ua = navigator.userAgent || '';
  const platform = navigator.userAgentData && navigator.userAgentData.platform
    ? navigator.userAgentData.platform
    : navigator.platform || '';
  const brands = navigator.userAgentData && Array.isArray(navigator.userAgentData.brands)
    ? navigator.userAgentData.brands.map(item => `${item.brand} ${item.version}`).join(', ')
    : '';

  const rules = [
    ['Edge', /Edg\/(\d+(?:\.\d+)?)/],
    ['Chrome', /Chrome\/(\d+(?:\.\d+)?)/],
    ['Firefox', /Firefox\/(\d+(?:\.\d+)?)/],
    ['Safari', /Version\/(\d+(?:\.\d+)?).*Safari/]
  ];

  let name = 'Unknown';
  let version = '';
  for (const [candidateName, pattern] of rules) {
    const match = ua.match(pattern);
    if (match) {
      name = candidateName;
      version = match[1] || '';
      break;
    }
  }

  const major = parseInt(String(version).split('.')[0], 10) || 0;
  const isChromium = name === 'Chrome' || name === 'Edge' || /Chromium/i.test(ua);
  const summary = `${name}${version ? ` ${version}` : ''}${platform ? ` · ${platform}` : ''}`;

  return {
    browserName: name,
    browserVersion: version,
    browserMajor: major,
    browserPlatform: platform,
    browserBrands: brands,
    browserIsChromium: isChromium,
    browserSummary: summary,
    userAgent: ua
  };
}

window.QNA = window.QNA || {};
window.QNA.getBrowserVersionInfo = getBrowserVersionInfo;
