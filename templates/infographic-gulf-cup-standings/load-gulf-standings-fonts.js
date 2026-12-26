// Preload template fonts explicitly so export does not capture fallback fonts.
export async function loadGulfStandingsFonts() {
  if (!document.fonts || !document.fonts.load) return;
  const faces = [
    '23.5px dingulfmedium',
    '36px dingulfmedium',
    '28.75px dingulfregular',
    '32.75px dingulfbold'
  ];
  await Promise.all(faces.map(f => document.fonts.load(f).catch(() => null)));
  if (document.fonts.ready) await document.fonts.ready;
}
