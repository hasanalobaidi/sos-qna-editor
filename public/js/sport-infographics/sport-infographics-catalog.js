// Three levels: the «رياضة» section holds competitions, each competition holds its templates.
// The flat [id, title] shape used by the «الثوابت» and «عام» catalogues cannot express that.
//
// `competitionFolder` ties a competition to its crest/flag store in sport-logos/<folder>/clubs.json.
// `ready:false` keeps a planned template visible in the menu but refuses to load it, so an entry
// can be listed before its template folder exists without giving anyone a broken preview.
window.sportInfographicsCatalog = [
  {
    id: 'doha-bank-stars-league',
    titleAr: 'دوري نجوم بنك الدوحة',
    competitionFolder: 'الدوري القطري',
    templates: [
      { id: 'infographic-sport-standings', titleAr: 'ترتيب الفرق بعد نهاية الجولة', ready: true },
      { id: 'infographic-match-state', titleAr: 'بداية ونهاية المباراة', ready: true }
    ]
  },
  {
    id: 'gulf-cup-27',
    titleAr: 'خليجي 27',
    competitionFolder: 'خليجي 27',
    templates: [
      { id: 'infographic-gulf-cup-standings', titleAr: 'ترتيب المجموعتين بعد نهاية الجولة', ready: true },
      { id: 'infographic-gulf-cup-match-state', titleAr: 'بداية ونهاية المباراة', ready: true }
    ]
  }
];
