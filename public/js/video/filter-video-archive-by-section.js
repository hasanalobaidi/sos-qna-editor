function filterVideoArchiveBySection(items, section) {
  const list = Array.isArray(items) ? items : [];
  const check = (typeof window !== 'undefined' && window.QNA && window.QNA.isLanguagesUnitVideoItem)
    || (typeof require === 'function' ? require('./is-languages-unit-video-item') : null);
  const mainItems = [];
  const languagesItems = [];
  for (let i = 0; i < list.length; i += 1) {
    const it = list[i];
    if (check && check(it)) {
      languagesItems.push(it);
    } else {
      mainItems.push(it);
    }
  }
  const normalizedSection = section === 'languages' ? 'languages' : 'main';
  return {
    section: normalizedSection,
    mainItems,
    languagesItems,
    currentItems: normalizedSection === 'languages' ? languagesItems : mainItems
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterVideoArchiveBySection = filterVideoArchiveBySection;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = filterVideoArchiveBySection;
}
