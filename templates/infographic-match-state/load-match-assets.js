// Club crests and stadium drawings, both pre-trimmed to their ink box so a file's pixel size IS
// its render size. A failed fetch leaves an empty map: names and the background still print.
export async function loadMatchAssets(competitionFolder, stadiumFolder) {
  const clubs = {}, stadiums = {};
  try {
    const data = await (await fetch('/api/sport-clubs')).json();
    const comp = (data.competitions || []).find(c => c.folder === competitionFolder) || (data.competitions || [])[0];
    if (comp) for (const c of comp.clubs) {
      clubs[c.id] = { nameAr: c.nameAr,
        url: '/sos-qna-editor/sport-logos-static/' + encodeURIComponent(comp.folder) + '/' + encodeURIComponent(c.file)
             + (c.rev ? '?v=' + encodeURIComponent(c.rev) : '') };
    }
  } catch (err) { /* names still print */ }
  try {
    const data = await (await fetch('/api/sport-stadiums')).json();
    const region = (data.regions || []).find(r => r.folder === stadiumFolder) || (data.regions || [])[0];
    if (region) for (const s of region.stadiums) {
      stadiums[s.id] = { nameAr: s.nameAr, width: s.width, height: s.height,
        url: '/sos-qna-editor/sport-stadiums-static/' + encodeURIComponent(region.folder) + '/' + encodeURIComponent(s.file)
             + (s.rev ? '?v=' + encodeURIComponent(s.rev) : '') };
    }
  } catch (err) { /* stadium name still prints */ }
  return { clubs, stadiums };
}
