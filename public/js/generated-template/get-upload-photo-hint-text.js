// v3.14.98 — Wording of the «upload a photo» note shown on an empty photo frame of a generated template
// (Hasan, 2026-12-04: «اضغط هنا لرفع الصورة / الصور in Arabic and all LTR»). Never exported.
export function getUploadPhotoHintText(lang) {
  const map = {
    ar: 'اضغط هنا لرفع الصورة / الصور',
    en: 'Click here to upload the image / images',
    fr: "Cliquez ici pour importer l'image / les images",
    de: 'Hier klicken, um das Bild / die Bilder hochzuladen',
    es: 'Haga clic aquí para subir la imagen / las imágenes',
    ru: 'Нажмите здесь, чтобы загрузить изображение / изображения'
  };
  const code = String(lang || 'ar').toLowerCase().slice(0, 2);
  return map[code] || map.en;
}
