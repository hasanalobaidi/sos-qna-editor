// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): read the 11 fields from the page URL on initial load.
// The server export renders the page directly from the URL without calling QNA.setAll(), while the editor preview updates
// fields through QNA.setAll(). Missing fields stay empty (no placeholder — Rule C6). One function per file (Rule A1).

export default function readRealestateWeeklyUrlValues() {
  const keys = [
    'week_range',
    'total_value',
    'total_deals',
    'top_value_municipality',
    'top_value_amount',
    'top_deals_municipality',
    'top_deals_count',
    'vacant_land',
    'residence',
    'mixed_building',
    'residential_units',
    'total_value_million_word', // v3.14.191 — empty = automatic «مليون / ملايين»
    'top_value_million_word',
    'mixed_building_type' // v3.14.192 — empty = «متنوعة»
  ];
  const params = new URLSearchParams(location.search);
  let supplied = {};
  try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) { supplied = {}; }
  const values = {};
  for (const key of keys) values[key] = String(supplied[key] ?? params.get(key) ?? '');
  return values;
}
