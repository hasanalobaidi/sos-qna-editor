// The Khaleeji 27 trophy. Fixed on every state and for every venue, drawn IN FRONT of the venue
// cut-out (its stem runs down over the bowl) and CROPPED at the base, because in the designer's file
// the bowl's front rim covers the trophy's foot.
//
// That crop only makes sense while a bowl is there to hide it. When the venue has no drawing yet
// (name-only), the cut would float in mid-air, so the full trophy with its base is used instead.
//
// A venue can also have its OWN trophy placement (geometry.trophy.byVenue, v3.09.59): Hasan laid out
// استاد الأمير عبدالله الفيصل with the whole cup standing in its bowl, because the crop looked cut there.
export function buildGulfTrophy(host, geometry, hasVenueDrawing, stadiumId) {
  const own = hasVenueDrawing && geometry.trophy.byVenue && geometry.trophy.byVenue[stadiumId];
  const g = own ? Object.assign({}, geometry.trophy, own, { fileWithoutVenue: null }) : geometry.trophy;
  const cropped = hasVenueDrawing || !g.fileWithoutVenue;
  const img = document.createElement('img');
  img.className = 'gtrophy';
  img.src = '/sos-qna-editor/templates/infographic-gulf-cup-match-state/assets/' + (cropped ? g.file : g.fileWithoutVenue);
  img.alt = '';
  img.style.width = g.width + 'px';
  img.style.height = (cropped ? g.height : g.heightWithoutVenue) + 'px';
  img.style.left = g.left + 'px';
  img.style.top = g.top + 'px';
  host.append(img);
}
