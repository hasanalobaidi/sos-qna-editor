window.QNA = window.QNA || {};

// Temporarily prefixes the browser tab title with a new infographic indicator when the tab is inactive.
// Automatically restores the original document title as soon as the user returns to the tab.
window.QNA.updateInfographicTabBadge = function updateInfographicTabBadge(titleText) {
  try {
    if (document.hasFocus && document.hasFocus()) return;

    if (!window.QNA._infographicOriginalTitle) {
      window.QNA._infographicOriginalTitle = document.title;
    }

    const base = window.QNA._infographicOriginalTitle;
    const prefix = '(📊 جديد) ';
    document.title = `${prefix}${base}`;

    const onFocus = () => {
      document.title = window.QNA._infographicOriginalTitle || base;
      window.removeEventListener('focus', onFocus);
    };
    window.addEventListener('focus', onFocus);
  } catch (_) {}
};
