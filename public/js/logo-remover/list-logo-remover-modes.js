// «إزالة شعار قنا» — every kind of change made to a photo ('logo', 'edit', 'scene', 'extend', 'trim'; 'people' = a body or clothes drawn by AI), also those from before it changed
// its size (patch.previous), so an AI edit stays marked as one (v3.14.223).
function listLogoRemoverModes(item) {
  return item.patches.reduce((all, patch) => all.concat(patch.previous ? listLogoRemoverModes(patch.previous) : [], patch.mode || [], patch.people ? 'people' : []), []);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listLogoRemoverModes = listLogoRemoverModes;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listLogoRemoverModes;
