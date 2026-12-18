// v3.14.188 — «Weekly Real Estate Transactions» (English): the word after a count — singular for exactly 1, plural
// otherwise (0, 2+, empty). Unknown key → ''. One function per file (Rule A1).

// v3.14.192: optional buildingType ('mixed', 'residential', 'commercial', 'mixed-use') for the buildings row.
function pickRealestateWeeklyEnCountLabel(key, rawCount, buildingType) {
  const forms = {
    total_deals: ['Real estate deal', 'Real estate deals'],
    top_deals_count: ['deal', 'deals'],
    vacant_land: ['vacant land plot', 'vacant land plots'],
    residence: ['residence', 'residences'],
    mixed_building: ['mixed building', 'mixed buildings'],
    residential_units: ['residential unit', 'residential units']
  };
  const type = String(buildingType == null ? '' : buildingType).trim();
  const set = key === 'mixed_building' && type ? [type + ' building', type + ' buildings'] : forms[key];
  if (!set) return '';
  const digits = String(rawCount == null ? '' : rawCount).replace(/[,\s]/g, '');
  return /^0*1$/.test(digits) ? set[0] : set[1];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickRealestateWeeklyEnCountLabel = pickRealestateWeeklyEnCountLabel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickRealestateWeeklyEnCountLabel;
