window.QNA = window.QNA || {};

// Fills a <select> with one option per club, plus a blank first option so a table row can be
// left empty (competitions with fewer teams than the background has rank boxes).
window.QNA.renderSportClubOptions = function renderSportClubOptions(select, competition, selectedId) {
  if (!select || !competition) return;
  select.replaceChildren();
  const blank = document.createElement('option');
  blank.value = '';
  blank.textContent = '— اختر النادي —';
  select.append(blank);
  for (const club of competition.clubs) {
    const option = document.createElement('option');
    option.value = club.id;
    option.textContent = club.nameAr;
    select.append(option);
  }
  select.value = selectedId || '';
};
