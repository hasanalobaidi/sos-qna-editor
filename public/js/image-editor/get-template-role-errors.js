import { getUsableFieldName } from './get-usable-field-name.js';
import { formatArabicCount } from './format-arabic-count.js';

// Everything that would make a design unconvertible, as a list the admin can act on.
//
// Returned as messages rather than a boolean, because "cannot convert" without saying why
// is the kind of dead end that makes a tool feel broken. The conversion page shows these
// and keeps the Convert button disabled while any remain.
//
// The messages are in ARABIC, because the page they appear on is in Arabic and the person
// reading them is a designer, not a developer. They were written in English while this was a
// tool its own author was testing; an English refusal inside an Arabic interface reads as a
// malfunction rather than an instruction. Each one now names the offending box and says what to
// do about it. Ids, sizes and numbers stay as they are — those are not language.
//
// Checks, in the order an admin would hit them:
//   • the design is already at the template's canvas size — see below
//   • at least one editable field, or the template is just a picture
//   • every text field named — the name IS the editor's label
//   • names unique — two identical labels are indistinguishable in the post editor
//   • font sizes sane — the shrink-to-fit floor must not exceed the ceiling
export function getTemplateRoleErrors(layers, options = {}) {
  const errors = [];
  const list = Array.isArray(layers) ? layers : [];

  // The background is flattened at the DESIGN's export size while meta.json copies the same
  // layers' coordinates verbatim, so the two only agree while the design is already at the
  // template canvas. A 1600x1200 design converted against a 1080x1350 template would land
  // every field off by the ratio — silently, and only visible in an editor's export. Refusing
  // is right rather than scaling: scaling moves every box by a rounding error (v2.72.3).
  const targetW = Number(options.canvasWidth || 0);
  const targetH = Number(options.canvasHeight || 0);
  const designW = Number(options.designWidth || 0);
  const designH = Number(options.designHeight || 0);
  if (targetW && targetH && designW && designH && (designW !== targetW || designH !== targetH)) {
    errors.push(
      `مقاس التصميم ${designW}×${designH} بينما مقاس القالب ${targetW}×${targetH}. `
      + `اختر «${targetW} × ${targetH}» من قائمة مقاس اللوحة في ستوديو التصميم وأعد ترتيب العناصر — `
      + 'لا يتم تكبير التصميم أو تصغيره تلقائياً، لأن ذلك يزيح كل صندوق بمقدار خطأ تقريب.'
    );
  }

  const fields = list.filter(l => l.templateRole === 'text-field');
  const slots = list.filter(l => l.templateRole === 'image-slot');
  const dates = list.filter(l => l.templateRole === 'date-field');

  if (!fields.length && !slots.length) {
    errors.push('لا يوجد أي حقل قابل للتحرير: حدّد صندوق نص واحداً على الأقل أو إطار صورة، '
              + 'وإلا كان القالب صورة ثابتة لا يستطيع المحرر تغيير شيء فيها.');
  }

  // One post carries one date. Two boxes claiming it would both be filled with the same value
  // and only one could be `fields.date` in meta.json — the other would silently vanish.
  if (dates.length > 1) {
    // The adjective agrees with the count too, so it travels inside each form rather than being
    // appended after it — «صندوقان محدّدة» is the same machine-written shape the numeral was.
    const counted = formatArabicCount(dates.length, {
      one: 'صندوق واحد محدَّد', two: 'صندوقان محدَّدان',
      few: 'صناديق محدَّدة', many: 'صندوقاً محدَّداً'
    });
    errors.push(`${counted} كـ«التاريخ». المنشور يحمل تاريخاً واحداً — `
              + 'أبقِ صندوقاً واحداً وحوّل الباقي إلى «جزء من الخلفية» أو «حقل نص».');
  }

  // Slots are named for the same reason fields are: with two pictures, "Image" and "Image" is
  // an unusable panel. The name is the label, not decoration.
  const seen = new Map();
  for (const layer of [...fields, ...slots]) {
    const kind = layer.templateRole === 'image-slot' ? 'إطار صورة' : 'صندوق نص';
    const name = String(layer.fieldName || '').trim();
    if (!name) {
      errors.push(`${kind} بلا اسم. كل حقل قابل للتحرير يحتاج اسماً — هذا الاسم هو ما يقرأه `
                + 'المحرر فوق الحقل في صفحة المنشور، مثل «التمهيدي» أو «العنوان».');
      continue;
    }
    if (name.length > 32) {
      errors.push(`«${name.slice(0, 20)}…» طويل جداً كاسم حقل (${name.length} حرفاً). `
                + 'اسم الحقل كلمة أو كلمتان، مثل «التمهيدي».');
    }
    if (getUsableFieldName(name) === '' && name.length <= 32) {
      errors.push(`«${name}» يبدو اسم طبقة لا اسم حقل — اكتب مكانه ما يجب أن يقرأه المحرر فوق `
                + 'هذا الحقل. أسماء الطبقات تتغيّر تلقائياً مع محتواها أو مع اسم ملف الصورة، '
                + 'ولذلك لا تصلح أسماءً للحقول.');
    }
    if (seen.has(name)) {
      errors.push(`حقلان يحملان الاسم نفسه «${name}». لا يستطيع المحرر التمييز بينهما — `
                + 'غيّر اسم أحدهما.');
    }
    seen.set(name, true);
    if (layer.templateRole !== 'text-field') continue;

    const min = Number(layer.fontMin ?? options.fontMin ?? 0);
    const max = Number(layer.fontMax ?? options.fontMax ?? 0);
    const def = Number(layer.fontDefault ?? layer.fontSize ?? 0);
    if (min && max && min > max) {
      errors.push(`«${name}»: أصغر مقاس خط (${min}) أكبر من أكبر مقاس (${max}).`);
    }
    if (min && def && def < min) {
      errors.push(`«${name}»: المقاس الافتراضي (${def}) أصغر من الحد الأدنى (${min}).`);
    }
    if (max && def && def > max) {
      errors.push(`«${name}»: المقاس الافتراضي (${def}) أكبر من الحد الأعلى (${max}).`);
    }
  }

  return errors;
}
