window.QNA = window.QNA || {};

window.QNA.isColored51Section = function isColored51Section(section) {
  const sec = String(section || '').trim();
  return sec === 'local'
    || sec === 'general-intl'
    || sec === 'economy'
    || sec === 'culture'
    || sec === 'sports'
    || sec === 'tech'
    || sec === 'misc';
};
