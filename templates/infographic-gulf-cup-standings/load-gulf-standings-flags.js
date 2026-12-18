// Resolves flag image URLs and country metadata for Gulf Cup 27 teams.
export function loadGulfStandingsFlags() {
  const flags = {
    ksa: { id: 'ksa', nameAr: 'السعودية', flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/saudi_arabia_fluttering_flag_640.png' },
    qat: { id: 'qat', nameAr: 'قطر',     flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/qatar_fluttering_flag_640.png' },
    kuw: { id: 'kuw', nameAr: 'الكويت',   flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/kuwait_fluttering_flag_640.png' },
    uae: { id: 'uae', nameAr: 'الإمارات', flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/united_arab_emirates_fluttering_flag_640.png' },
    bhr: { id: 'bhr', nameAr: 'البحرين',  flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/bahrain_fluttering_flag_640.png' },
    oma: { id: 'oma', nameAr: 'عمان',    flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/oman_fluttering_flag_640.png' },
    irq: { id: 'irq', nameAr: 'العراق',   flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/iraq_fluttering_flag_640.png' },
    yem: { id: 'yem', nameAr: 'اليمن',    flagUrl: '/sos-qna-editor/templates/infographic-gulf-cup-standings/assets/flags/yemen_fluttering_flag_640.png' }
  };

  const lookup = {};
  for (const [code, info] of Object.entries(flags)) {
    lookup[code] = info;
    lookup[code.toUpperCase()] = info;
    lookup[info.nameAr] = info;
  }
  // Common aliases
  lookup['الامارات'] = flags.uae;
  lookup['سلطنة عمان'] = flags.oma;
  lookup['المنتخب السعودي'] = flags.ksa;
  lookup['المنتخب القطري'] = flags.qat;
  lookup['العنابي'] = flags.qat;

  return lookup;
}
