// v3.14.234 (Hasan) — the warning shown when a phone call post ends without a portrait of its person. { ar, en }, null = nothing to say.
window.QNA = window.QNA || {};
window.QNA.getPhoneCallPhotoWarning = function getPhoneCallPhotoWarning(result, person) {
  const name = String(person || '').trim() || '—';
  if (result === 'removed') {
    return { ar: `لم يتم العثور على صورة لـ «${name}». أُزيلت صورة الشخص السابق — يرجى رفع الصورة الصحيحة.`, en: `No portrait found for "${name}". The previous person's photo was removed — please upload the right photo.` };
  }
  if (result === 'empty') {
    return { ar: `لم يتم العثور على صورة لـ «${name}» — يرجى رفع صورة.`, en: `No portrait found for "${name}" — please upload a photo.` };
  }
  if (result === 'kept') {
    return { ar: `لم يتم العثور على صورة لـ «${name}». بقيت الصورة الموجودة في المنشور — يرجى التأكد أنها للشخص نفسه.`, en: `No portrait found for "${name}". The photo already in the post was kept — please check that it is the right person.` };
  }
  return null;
};
