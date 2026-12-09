// Icon category: Qatar — culture, people, landmarks and currency.
//
// These are ORIGINAL artwork, not from Lucide: a general-purpose icon set has no
// thobe-and-ghutra figure, no dallah and no Museum of Islamic Art, and filling this
// category with generic "person" and "building" glyphs would misrepresent it.
//
// They are deliberately simple pictograms in the same 24x24 stroke style as the
// rest of the library, so they sit together visually. The landmarks are STYLISED
// SILHOUETTES rather than accurate elevations — recognisable at icon size, which is
// what matters here, but a designer may want to replace them with exact artwork.
//
// Adding or replacing one is just an entry in this list: `svg` holds the inner
// markup of a 24x24 icon, and everything else (recolouring, export, search) follows.
export const CATEGORY = { id: 'qatar', ar: 'قطر', en: 'Qatar' };

export const ICONS = [
  // ---- People: the ghutra is drawn as a draped rectangle over the head, the
  // abaya/shayla as a full-length cloak, which is what reads at 24px.
  { id: 'qatari-man', en: 'Qatari man',
    svg: '<path d="M8.5 6.5a3.5 3.5 0 0 1 7 0"/><path d="M7.5 6.5h9l-1 3.5h-7z"/><circle cx="12" cy="10.5" r="1.6"/><path d="M9 12.2c-1.4.6-2.2 1.9-2.2 3.4V22h10.4v-6.4c0-1.5-.8-2.8-2.2-3.4"/><path d="M12 12.4V22"/>' },
  { id: 'qatari-woman', en: 'Qatari woman',
    svg: '<path d="M8.6 8.2a3.4 3.4 0 0 1 6.8 0"/><path d="M8.6 8.2c-.5 1.6-.4 3 .4 4.2M15.4 8.2c.5 1.6.4 3-.4 4.2"/><circle cx="12" cy="9.6" r="1.5"/><path d="M9 12.4c-1.6.8-2.5 2.2-2.5 4V22h11v-5.6c0-1.8-.9-3.2-2.5-4"/>' },
  { id: 'qatari-boy', en: 'Qatari boy',
    svg: '<path d="M9.4 8.6a2.6 2.6 0 0 1 5.2 0"/><path d="M8.8 8.6h6.4l-.7 2.6h-5z"/><circle cx="12" cy="11.4" r="1.2"/><path d="M9.8 13c-1.1.5-1.7 1.5-1.7 2.7V22h7.8v-6.3c0-1.2-.6-2.2-1.7-2.7"/>' },
  { id: 'qatari-girl', en: 'Qatari girl',
    svg: '<path d="M9.4 9.4a2.6 2.6 0 0 1 5.2 0"/><path d="M9.4 9.4c-.4 1.2-.3 2.2.3 3.1M14.6 9.4c.4 1.2.3 2.2-.3 3.1"/><circle cx="12" cy="10.6" r="1.1"/><path d="M9.9 13.2c-1.2.6-1.9 1.7-1.9 3V22h8v-5.8c0-1.3-.7-2.4-1.9-3"/>' },
  { id: 'qatari-family', en: 'Qatari family',
    svg: '<path d="M4.6 7.4a2.6 2.6 0 0 1 5.2 0"/><path d="M4.2 7.4h6l-.7 2.4h-4.6z"/><path d="M5 11c-1 .5-1.6 1.4-1.6 2.5V21h7.2v-7.5c0-1.1-.6-2-1.6-2.5"/><path d="M14.4 9.4a2.4 2.4 0 0 1 4.8 0"/><path d="M14.4 9.4c-.3 1.1-.2 2 .3 2.8M19.2 9.4c.3 1.1.2 2-.3 2.8"/><path d="M15 13c-1 .5-1.6 1.4-1.6 2.5V21h7.2v-5.5c0-1.1-.6-2-1.6-2.5"/>' },

  // ---- Flag: the nine-point serrated band is the identifying feature, so it is
  // drawn explicitly rather than as a plain rectangle.
  { id: 'qatar-flag', en: 'Qatar flag',
    svg: '<path d="M4 3v18"/><path d="M4 4h5l2.2 1.4L9 6.8l2.2 1.4L9 9.6l2.2 1.4L9 12.4l2.2 1.4L9 15.2l2.2 1.4L9 18H4z"/><path d="M9 4h11v14H9"/>' },
  { id: 'qatar-map', en: 'Qatar map',
    svg: '<path d="M10.2 3.2c1.6-.5 3 .1 3.6 1.6.6 1.5.4 3.1-.2 4.6-.5 1.3-.6 2.4-.2 3.6.5 1.6.4 3.3-.5 4.7-1 1.6-2.6 2.4-4.3 2-1.6-.4-2.6-1.8-2.7-3.5-.1-2 .5-3.9 1.2-5.7.6-1.6 1-3.2 1.1-4.9.1-1.1.8-2 2-2.4z"/>' },

  // ---- Landmarks: stylised silhouettes, recognisable at icon size.
  { id: 'qatar-museum', en: 'Museum of Islamic Art',
    svg: '<path d="M3 21h18"/><path d="M6 21v-7l6-4 6 4v7"/><path d="M9 10.5V7l3-2 3 2v3.5"/><path d="M10.5 5.2 12 3l1.5 2.2"/><path d="M9 21v-4h6v4"/>' },
  { id: 'qatar-tower', en: 'Tower',
    svg: '<path d="M12 2v2"/><path d="M10.5 4h3l1.5 5.5c.4 1.5-.6 2.9-2 3.4V21"/><path d="M10.5 4 9 9.5c-.4 1.5.6 2.9 2 3.4"/><path d="M8 21h8"/><circle cx="12" cy="11" r="2.4"/>' },
  { id: 'qatar-mosque', en: 'Mosque',
    svg: '<path d="M3 21h18"/><path d="M5 21v-6a7 7 0 0 1 14 0v6"/><path d="M12 8a3.5 3.5 0 0 0-3.5 3.5c0 .6.2 1.2.5 1.7h6c.3-.5.5-1.1.5-1.7A3.5 3.5 0 0 0 12 8z"/><path d="M12 5.5V8"/><path d="M4 21V10M20 21V10"/><path d="M4 10a1.4 1.4 0 0 1 2.8 0M17.2 10a1.4 1.4 0 0 1 2.8 0"/>' },
  { id: 'qatar-souq', en: 'Souq',
    svg: '<path d="M3 21h18"/><path d="M4 21v-8h16v8"/><path d="M3 13l2-4h14l2 4"/><path d="M8 13v8M16 13v8"/><path d="M10 21v-4h4v4"/>' },
  { id: 'qatar-skyline', en: 'Skyline',
    svg: '<path d="M2 21h20"/><path d="M4 21V12l3-2v11"/><path d="M9 21V7l3.5-3L16 7v14"/><path d="M18 21v-8l3 2v6"/><path d="M11.5 9h2M11.5 12h2M11.5 15h2"/>' },
  { id: 'qatar-pearl', en: 'Pearl',
    svg: '<circle cx="12" cy="10.5" r="3.5"/><path d="M10.6 9.3a1.6 1.6 0 0 1 1.2-.9"/><path d="M4 14.5c2.2 3.4 5 5 8 5s5.8-1.6 8-5"/><path d="M4 14.5c1.6-1.2 3.2-1.8 4.8-1.8M20 14.5c-1.6-1.2-3.2-1.8-4.8-1.8"/>' },
  { id: 'qatar-dhow', en: 'Dhow boat',
    svg: '<path d="M2 18c1.6 1.4 3.2 2 5 2h10c1.8 0 3.4-.6 5-2"/><path d="M3.5 16h17l-1.6-2.5H5.1z"/><path d="M12 13.5V3"/><path d="M12 4.5 6 12.5h6z"/><path d="M13.5 6.5 18 12.5h-4.5z"/>' },
  { id: 'qatar-desert', en: 'Desert dunes',
    svg: '<circle cx="18" cy="6.5" r="2.5"/><path d="M2 19c2.5 0 3.5-4 7-4s4.5 4 7 4 3-2.5 6-2.5"/><path d="M2 14c2 0 3-2.5 5.5-2.5"/>' },
  { id: 'qatar-palm', en: 'Palm tree',
    svg: '<path d="M12 21c0-5 .4-8.5 1.2-11"/><path d="M13 10c-2-1.8-4.4-2.2-6.6-1M13 10c1.4-2.3 3.6-3.4 6-3.4M13 10c-.6-2.6.2-4.9 2-6.6M13 10c2.4.4 4.2 1.9 5.2 4.2M13 10c-2.6.6-4.4 2.3-5.2 4.8"/><circle cx="13" cy="10" r="1"/><path d="M9 21h7"/>' },

  // ---- Currency
  { id: 'qatar-riyal', en: 'Qatari Riyal',
    svg: '<circle cx="12" cy="12" r="9"/><path d="M9 8.5v5.2c0 1.3 1 2.3 2.3 2.3h1.4"/><path d="M15 8.5v7"/><path d="M8 12.4h8"/>' },
  { id: 'qatar-coins', en: 'Coins',
    svg: '<ellipse cx="9" cy="7" rx="5.5" ry="2.6"/><path d="M3.5 7v3.4c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6V7"/><ellipse cx="15" cy="15.5" rx="5.5" ry="2.6"/><path d="M9.5 15.5v3.4c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6v-3.4"/>' },
  { id: 'qatar-banknote', en: 'Banknote',
    svg: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>' },
  { id: 'qatar-oil', en: 'Oil & gas',
    svg: '<path d="M3 21h18"/><path d="M7 21V8l5-5 5 5v13"/><path d="M7 12h10M7 16h10"/><path d="M12 3v18"/>' },
  { id: 'qatar-dallah', en: 'Dallah coffee pot',
    svg: '<path d="M9 21h7a2 2 0 0 0 2-2v-6a4 4 0 0 0-4-4h-3a4 4 0 0 0-4 4v6a2 2 0 0 0 2 2z"/><path d="M11 9V6.5"/><path d="M9.5 6.5h3L14 4"/><path d="M18 13c1.6 0 2.6 1 2.6 2.4S19.6 18 18 18"/><path d="M8 21h9"/>' },
  { id: 'qatar-falcon', en: 'Falcon',
    svg: '<path d="M12 5a2.4 2.4 0 0 1 2.4 2.4c0 1-.5 1.7-1.3 2.2"/><path d="M14.4 7.4 17 6.2"/><path d="M13.1 9.6c1.9.6 3.3 2 4 3.8.6 1.6.4 3.3-.6 4.7"/><path d="M13.1 9.6c-2.6.5-4.6 2.2-5.6 4.6-.7 1.7-.6 3.5.3 5"/><path d="M11 19.5V22M14 19.5V22"/>' },
  { id: 'qatar-oryx', en: 'Oryx',
    svg: '<path d="M9 8.5 7.5 3M11.5 8.5 13 3"/><path d="M8 8.5h4c1 0 1.8.8 1.8 1.8v1.2"/><path d="M13.8 11.5c2.6.4 4.7 2.2 5.4 4.7"/><path d="M6 11c-1.2.8-2 2.2-2 3.8V20"/><path d="M8 20v-3M12 20v-3M16 20v-3M19.2 16.2V20"/>' }
];
