window.QNA = window.QNA || {};

// Fills a <select> with the stadiums of one region, plus a blank first option so the card can be
// made without a venue.
window.QNA.renderStadiumOptions = function renderStadiumOptions(select, region, selectedId) {
  if (!select || !region) return;
  select.replaceChildren();
  const blank = document.createElement('option');
  blank.value = '';
  blank.textContent = '— اختر الملعب —';
  select.append(blank);
  for (const stadium of region.stadiums) {
    const option = document.createElement('option');
    option.value = stadium.id;
    option.textContent = stadium.nameAr;
    select.append(option);
  }
  select.value = selectedId || '';
};
