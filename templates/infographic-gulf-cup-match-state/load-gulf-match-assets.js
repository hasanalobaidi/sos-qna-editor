// National-team flags and venue cut-outs, both served from the shared sport stores so the editor
// and the template always see the same files. A failed fetch leaves an empty map: the names and
// the plate still print, which is far better than an empty card.
export async function loadGulfMatchAssets(competitionFolder, stadiumFolder) {
  const teams = {}, stadiums = {};
  try {
    const data = await (await fetch('/api/sport-clubs')).json();
    const comp = (data.competitions || []).find(c => c.folder === competitionFolder);
    if (comp) for (const c of comp.clubs) {
      teams[c.id] = { nameAr: c.nameAr,
        url: '/sos-qna-editor/sport-logos-static/' + encodeURIComponent(comp.folder) + '/' + encodeURIComponent(c.file)
             + (c.rev ? '?v=' + encodeURIComponent(c.rev) : '') };
    }
  } catch (err) { /* names still print */ }
  try {
    const data = await (await fetch('/api/sport-stadiums')).json();
    const region = (data.regions || []).find(r => r.folder === stadiumFolder);
    if (region) for (const s of region.stadiums) {
      // A venue may be NAME ONLY (file: null) while its cut-out is outstanding - no URL then, and the
      // template prints just the venue line.
      stadiums[s.id] = { nameAr: s.nameAr, width: s.width, height: s.height,
        url: s.file ? '/sos-qna-editor/sport-stadiums-static/' + encodeURIComponent(region.folder) + '/' + encodeURIComponent(s.file)
             + (s.rev ? '?v=' + encodeURIComponent(s.rev) : '') : '' };
    }
  } catch (err) { /* venue name still prints */ }
  return { teams, stadiums };
}
