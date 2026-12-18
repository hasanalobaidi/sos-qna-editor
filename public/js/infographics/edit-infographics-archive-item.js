window.QNA = window.QNA || {};

window.QNA.editInfographicsArchiveItem = function editInfographicsArchiveItem(id) {
  if (!id) {
    console.warn('[QNA] Infographics archive edit filename missing');
    return;
  }
  window.location.href = `/?editInfographic=${encodeURIComponent(id)}`;
};
