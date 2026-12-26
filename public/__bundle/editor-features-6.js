;try {
// «إزالة شعار قنا» — every text of the tool, Arabic / English by the interface language. {x} places are filled from values.
function getLogoRemoverText(key, values) {
  const lang = typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 1 : 0;
  const texts = {
    maximize: ['تكبير', 'Maximize'],
    minimize: ['تصغير', 'Minimize'],
    title: ['✨ تحرير الصورة AI', '✨ AI photo editing'],
    textTitle: ['✨ تحرير النص AI', '✨ AI text editing'],
    photosFromAbove: ['الصور التي ترفعها في صندوق «الصورة» أعلاه تظهر هنا جاهزة للتعديل.', 'Photos you upload in the image box above appear here, ready to edit.'],
    takePostPhoto: ['📌 افتح صورة المنشور للتعديل', '📌 Open the photo of the post for editing'],
    waiting: ['في الانتظار…', 'Waiting…'],
    scanning: ['🔎 Helium يفحص الصورة…', '🔎 Helium is checking the photo…'],
    removing: ['🧹 جارٍ إزالة الشعار…', '🧹 Removing the logo…'],
    editing: ['✏️ جارٍ تعديل المنطقة…', '✏️ Editing the area…'],
    sceneEditing: ['🎨 جارٍ تعديل الصورة كاملة…', '🎨 Editing the whole photo…'],
    generating: ['🎨 جارٍ توليد صورة جديدة…', '🎨 Creating a new image…'],
    checking: ['🔎 Helium يراجع النتيجة…', '🔎 Helium is reviewing the result…'],
    done: ['✅ أُزيل الشعار', '✅ Logo removed'],
    trimming: ['✂ جارٍ قص المساحات الفارغة…', '✂ Cutting off empty areas…'],
    trimmed: ['✅ تم قص المساحات الفارغة', '✅ Empty areas cut off'],
    trimmedToo: ['✂ تم أيضاً قص المساحات الفارغة الكبيرة.', '✂ Big empty areas were cut off too.'],
    nothingToTrim: ['لا توجد مساحة فارغة كبيرة يمكن قصها دون المساس بالعناصر المهمة.', 'There is no big empty area that can be cut without losing something important.'],
    trimRefused: ['لم أقص الصورة لأن القص يمس عنصراً مهماً: {note}', 'I did not cut the photo, because something important would be lost: {note}'],
    notExtended: ['لم تُضف مساحة لإكمال المقاس: {error}', 'No area was added to reach the shape: {error}'],
    centered: ['✅ أصبح الشخص في وسط الصورة', '✅ The person is in the middle now'],
    centeredAlready: ['الشخص في وسط الصورة أصلاً.', 'The person is in the middle already.'],
    peopleEdited: ['⚠️ تم التعديل. الوجه لم يتغير، لكن جزءاً من الجسم أو الملابس مولّد: راجع الصورة قبل اعتمادها', '⚠️ Edited. The face is unchanged, but part of the body or clothes is made with AI: check the photo before approving it'],
    faceChanged: ['غيّرت النتيجة وجهاً في الصورة، فلم تُستخدم.', 'The result changed a face, so it was not used.'],
    peopleNote: ['🤖 جزء من الجسم أو الملابس مولّد بالذكاء الاصطناعي', '🤖 Part of the body or clothes is made with AI'],
    extending: ['↕ جارٍ توسيع الصورة…', '↕ Extending the photo…'],
    extended: ['✅ تم توسيع الصورة', '✅ Photo extended'],
    fromPost: ['📌 صورة المنشور الحالية', '📌 Current photo of the post'],
    extendNote: ['🤖 الأطراف المضافة مولّدة بالذكاء الاصطناعي', '🤖 The added edges are made with AI'],
    extendReady: ['الصورة بمقاس {ratio} أصلاً. إن أردت مساحة إضافية فاكتب أين وكم، مثل: «أضف 20% سماء فوق».', 'The photo is already {ratio}. For more space, say where and how much, e.g. “add 20% sky on top”.'],
    extendBlocked: ['لا يمكن التوسيع في الاتجاه المطلوب، لأن طرف الصورة يقطع شخصاً أو عنصراً لا يصح إكماله.', 'The photo cannot grow in that direction: its edge cuts through a person or something that must not be invented.'],
    extendTooMuch: ['المساحة المطلوبة أكبر بكثير من الصورة نفسها. اختر صورة أعلى أو مقاساً أقرب.', 'The space to add is much larger than the photo itself. Use a taller photo or a closer shape.'],
    extendOneWay: ['أوسّع في اتجاه واحد كل مرة: فوق وتحت، أو يمين ويسار. ابدأ بأحدهما.', 'I extend one direction at a time: top and bottom, or left and right. Start with one.'],
    extendTooBig: ['الصورة كبيرة جداً للتوسيع.', 'The photo is too large to extend.'],
    newPeople: ['أضافت النتيجة أشخاصاً أو أجزاء من أشخاص، فلم تُستخدم.', 'The result added people or body parts, so it was not used.'],
    extend: ['↕ اضبط الصورة 4:3', '↕ Fit photo to 4:3'],
    extendAsk: ['اضبط الصورة لتملأ مساحة المنشور بمقاس أفقي 4:3: قص المساحات الفارغة الكبيرة ووسّع ما ينقص.', 'Fit the photo to the post area, landscape 4:3: cut off big empty areas and extend what is missing.'],
    noPostPhoto: ['لا توجد صورة: ارفع صورة في صندوق «الصورة» أعلاه أولاً.', 'There is no photo: upload one in the image box above first.'],
    edited: ['✅ تم التعديل', '✅ Edited'],
    scene: ['✅ تم تعديل الصورة كاملة', '✅ Whole photo edited'],
    generated: ['✅ صورة جديدة', '✅ New image'],
    generatedReady: ['✅ الصورة جاهزة في القائمة أعلاه.', '✅ The image is ready in the list above.'],
    generatedNote: ['🤖 صورة مولّدة بالذكاء الاصطناعي', '🤖 Image generated with AI'],
    aiNote: ['🤖 مشهد معدّل بالذكاء الاصطناعي', '🤖 Scene edited with AI'],
    review: ['⚠️ راجع النتيجة: {note}', '⚠️ Please review: {note}'],
    overFace: ['⚠️ الشعار كان فوق وجه: ما تحت الحروف أُعيد رسمه — كبّر الصورة وقارنها قبل النشر', '⚠️ The logo was on a face: what was under the letters is redrawn — zoom in and compare before publishing'],
    unchecked: ['⚠️ لم تتم مراجعة النتيجة آلياً — افتح الصورة وتأكد', '⚠️ The result was not reviewed automatically — open the photo and check it'],
    noLogo: ['ℹ️ لا يوجد شعار قنا مضاف على الصورة', 'ℹ️ No QNA logo added on this photo'],
    others: ['شعارات جهات أخرى بقيت كما هي: {names}', 'Other logos were left as they are: {names}'],
    failed: ['❌ {error}', '❌ {error}'],
    original: ['↩ الصورة الأصلية', '↩ Original photo'],
    before: ['قبل', 'Before'],
    after: ['بعد', 'After'],
    open: ['تكبير بملء الشاشة', 'Enlarge to full screen'],
    editNumber: ['تعديل {n}', 'Edit {n}'],
    fromAbove: ['📌 من صندوق الصورة أعلاه — جاهزة للتعديل', '📌 From the image box above — ready to edit'],
    noPhotoPlace: ['هذا القالب بلا صورة: نزّل النتيجة أو اختر قالباً آخر', 'This template has no photo: download the result or choose another template'],
    alreadyInPost: ['الصورة موجودة في المنشور — يُفعَّل الزر بعد تعديلها', 'Already in the post — active once the photo is edited'],
    cleanAll: ['🧹 إزالة شعار قنا من كل الصور ({n})', '🧹 Remove QNA logo from all photos ({n})'],
    removeLogo: ['🧹 إزالة شعار قنا', '🧹 Remove QNA logo'],
    insert: ['إدراج في المنشور', 'Use in post'],
    download: ['⬇ تنزيل', '⬇ Download'],
    approve: ['معتمدة', 'Approved'],
    sendUp: ['⬆ إرسال المعتمدة إلى صندوق الصور ({n})', '⬆ Send approved to the image box ({n})'],
    sendUpHint: ['الصورة المعدّلة تحل محل أصلها في الأعلى وتبقى الصور الأخرى. الصور الجديدة تحل محل الصور الحالية: الأولى رئيسية والباقي منشورات ثانوية.', 'An edited photo replaces its original above; the other photos stay. New photos replace the current ones: first = main, the rest = secondary posts.'],
    downloadAll: ['⬇ تنزيل الكل ({n})', '⬇ Download all ({n})'],
    undo: ['↩ تراجع', '↩ Undo'],
    retry: ['↻ إعادة', '↻ Retry'],
    remove: ['حذف من القائمة', 'Remove from the list'],
    clear: ['مسح القائمة', 'Clear list'],
    close: ['✕ إغلاق', '✕ Close'],
    markHint: ['اسحب على الصورة لتحديد منطقة', 'Drag on the photo to mark an area'],
    removeMarked: ['🧹 إزالة الشعار من المنطقة المحددة', '🧹 Remove the logo in the marked area'],
    marked: ['⬚ منطقة محددة — اكتب التعديل المطلوب لها', '⬚ Area marked — write the change you want there'],
    chatTitle: ['💬 محادثة Gemini Helium', '💬 Gemini Helium chat'],
    chatFor: ['عن الصورة: {name}', 'About: {name}'],
    headline: ['النص الرئيسي', 'Headline'],
    t2: ['التمهيدي', 'Subtitle'],
    emptyText: ['(فارغ)', '(empty)'],
    checkText: ['✍️ دقّق المنشور', '✍️ Check the post'],
    checkTextAsk: ['دقّق نص المنشور إملائياً ونحوياً وراجع المعاينة.', 'Check the spelling and grammar of the post and review the preview.'],
    suggestT2: ['💡 اقترح تمهيدي', '💡 Suggest a subtitle'],
    suggestT2Ask: ['اقترح تمهيدياً مناسباً للنص الرئيسي بأسلوب قنا.', 'Suggest a fitting subtitle for the headline in QNA style.'],
    suggestingT2: ['💡 Helium يبحث عن تفاصيل الخبر ويكتب الاقتراحات…', '💡 Helium is looking for the details of the news and writing suggestions…'],
    noT2Field: ['لا يوجد حقل تمهيدي ظاهر في هذا القالب.', 'This template shows no subtitle field.'],
    noT2Options: ['لم أجد تفاصيل مؤكدة أبني عليها التمهيدي. الصق نص الخبر هنا واطلبه مرة أخرى.', 'I found no confirmed details for a subtitle. Paste the news text here and ask again.'],
    t2From: ['التفصيل من', 'Detail from'],
    fromEditor: ['نصك', 'your text'],
    fromHeadline: ['النص الرئيسي', 'the headline'],
    checkSources: ['🌐 طابق المصادر', '🌐 Compare with sources'],
    checkSourcesAsk: ['طابق معلومات المنشور مع المصادر المعتمدة.', 'Compare the facts of the post with approved sources.'],
    checkingPost: ['🌐 Helium يبحث في المصادر المعتمدة… (حتى دقيقتين)', '🌐 Helium is searching approved sources… (up to two minutes)'],
    noOfficialSource: ['لا مصدر معتمد', 'no approved source'],
    official: ['رسمي', 'official'],
    newspaper: ['صحيفة قطرية', 'Qatari newspaper'],
    world: ['مصدر عالمي', 'world source'],
    noSources: ['لم أجد مصدراً معتمداً يؤكد معلومات المنشور. راجعها بنفسك.', 'I found no approved source for the facts of the post. Please check them yourself.'],
    textsChanged: ['✅ تم تعديل: {fields}. راجعه قبل النشر.', '✅ Changed: {fields}. Review it before publishing.'],
    textsSkipped: ['⚠️ تغيّر النص أو القالب أثناء العمل، فلم أعدّل: {fields}. أعد الطلب.', '⚠️ The text or template changed meanwhile, so I did not edit: {fields}. Ask again.'],
    textsSuggested: ['اقتراح التصحيح:', 'Suggested correction:'],
    newNumbers: ['⚠️ أرقام لم تكن في النص أو في طلبك، تأكد منها: {numbers}', '⚠️ Numbers that were not in the text or your request, check them: {numbers}'],
    applyTexts: ['✔ تطبيق على المنشور', '✔ Apply to the post'],
    applied: ['✔ تم التطبيق', '✔ Applied'],
    undoTexts: ['↩ تراجع عن تعديل النص', '↩ Undo text change'],
    textsUndone: ['↩ رجع النص كما كان.', '↩ The text is back as it was.'],
    newText: ['أضافت النتيجة كتابة إلى الصورة، فلم تُستخدم. الصور لا تحتوي على نص.', 'The result added writing to the image, so it was not used. Images never contain text.'],
    textNotChecked: ['⚠️ لم يُفحص خلو الصورة من الكتابة — تأكد قبل النشر', '⚠️ The image was not checked for writing — look before publishing'],
    chatEmpty: ['اسأل عن الصورة المختارة أو اطلب تعديلاً، مثل: «بقي أثر للشعار، نظّفه» أو «حوّل الصورة إلى ليل».', 'Ask about the selected photo or request a fix, e.g. “a trace of the logo is left, clean it” or “turn the photo to night”.'],
    chatEmptyFree: ['ارفع صورة في الأعلى لتعديلها، أو اطلب صورة جديدة، مثل: «ولّد صورة لكورنيش الدوحة وقت الغروب».', 'Upload a photo above to edit it, or ask for a new image, e.g. “create an image of the Doha Corniche at sunset”.'],
    textChatEmpty: ['اطلب تدقيق نص المنشور أو تعديله، مثل: «اختصر النص الرئيسي» أو «اجعل التمهيدي عن موعد الافتتاح».', 'Ask to check or edit the post text, e.g. “shorten the headline” or “make the subtitle about the opening date”.'],
    chatPlaceholder: ['اكتب إلى Helium…', 'Write to Helium…'],
    send: ['إرسال', 'Send'],
    thinking: ['Helium يكتب…', 'Helium is typing…'],
    nothingToUndo: ['لا يوجد تعديل للتراجع عنه.', 'There is nothing to undo.'],
    badType: ['«{name}»: يُقبل JPG و PNG و WEBP فقط (حتى 30 م.ب).', '“{name}”: only JPG, PNG or WEBP (up to 30 MB).'],
    tooMany: ['الحد الأقصى {n} صورة في القائمة.', 'At most {n} photos in the list.'],
    offline: ['تعذر الاتصال بالخادم.', 'Could not reach the server.'],
    tooLarge: ['المنطقة كبيرة جداً — اختر جزءاً أصغر حتى تبقى بقية الصورة كما هي.', 'The area is too large — pick a smaller part so the rest of the photo stays as it is.'],
    noStrokes: ['لم أستطع تمييز حروف الشعار بدقة، فلم تتغير الصورة. أعد المحاولة أو حدّد منطقة الشعار.', 'The strokes of the logo could not be recognised, so the photo was not changed. Try again or mark the logo area.'],
    misaligned: ['لم تتطابق النتيجة مع الصورة الأصلية، فلم تُطبَّق. أعد المحاولة.', 'The result did not line up with the original, so it was not applied. Try again.']
  };
  const text = (texts[key] || [key, key])[lang];
  return text.replace(/\{(\w+)\}/g, (all, name) => (values && values[name] !== undefined ? String(values[name]) : ''));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getLogoRemoverText = getLogoRemoverText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getLogoRemoverText;

;if (typeof getLogoRemoverText === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getLogoRemoverText')) window.getLogoRemoverText = getLogoRemoverText; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/get-logo-remover-text.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — POST /api/logo-remover/<name>. Resolves to the answer or throws an Error with a readable message.
// Server busy (429: two edits at a time for everyone) → waits and asks again, for up to about two minutes.
async function requestLogoRemover(name, body) {
  const text = window.QNA.getLogoRemoverText;
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const slow = name === 'generate' || name === 'post-check' || name === 'suggest-t2'; // may need a second try (v3.14.220)
  for (let attempt = 0; ; attempt += 1) {
    let response;
    try {
      response = await fetch(`/api/logo-remover/${name}`, {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ lang }, body)), signal: AbortSignal.timeout((slow ? 340 : 180) * 1000)
      });
    } catch (error) {
      console.warn('[QNA] logo-remover request failed', name, error);
      throw new Error(text('offline'));
    }
    let data = null;
    try { data = await response.json(); } catch (error) { data = null; }
    if (response.ok && data && data.success) return data;
    if (response.status === 429 && attempt < 24) { await new Promise((resolve) => setTimeout(resolve, 5000)); continue; }
    throw new Error((data && data.error) || `${text('offline')} (${response.status})`);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.requestLogoRemover = requestLogoRemover;
}
if (typeof module !== 'undefined' && module.exports) module.exports = requestLogoRemover;

;if (typeof requestLogoRemover === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'requestLogoRemover')) window.requestLogoRemover = requestLogoRemover; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/request-logo-remover.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — one activity line for the activity log and @QNAhtmlEditorBOT (v3.14.219, Hasan). The server writes the wording
// (server/telegram/format-logo-remover-activity-line.js). item: photo or null; more: { file, detail, count, total }. Never throws.
// A photo cleared meanwhile (new post) is not logged, so its line cannot land on the next post.
function logLogoRemoverActivity(event, item, more) {
  try {
    if (item && item.removed) return;
    const template = typeof state === 'object' && state ? state.template : ''; // the editor's state: posts bot, right section
    window.QNA.logActivity('logo_remover', Object.assign({ event, file: item && item.name ? item.name : '', template }, more || {}));
  } catch (error) { console.warn('[QNA] logo-remover activity not logged', error); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logLogoRemoverActivity = logLogoRemoverActivity;
}
if (typeof module !== 'undefined' && module.exports) module.exports = logLogoRemoverActivity;

;if (typeof logLogoRemoverActivity === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'logLogoRemoverActivity')) window.logLogoRemoverActivity = logLogoRemoverActivity; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/log-logo-remover-activity.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — logs how a job on one photo ended, from the status its card shows (v3.14.219).
// how: 'edit' | 'scene' | 'extend' for a chat edit (the instruction goes in the line); otherwise a logo removal.
function logLogoRemoverResult(item, how, instruction) {
  const values = item.statusValues || {};
  const event = {
    done: 'logo_removed', noLogo: 'no_logo', review: 'needs_review', overFace: 'over_face', unchecked: 'not_checked',
    failed: 'failed', edited: 'photo_edited', scene: 'scene_edited', extended: 'photo_extended', trimmed: 'photo_trimmed',
    centered: 'photo_centered', peopleEdited: 'body_edited'
  }[item.status];
  if (!event) return;
  const isEdit = ['edit', 'scene', 'extend'].includes(how);
  const name = ['centered', 'peopleEdited'].includes(item.status) ? event : isEdit && item.status !== 'failed' ? ({ scene: 'scene_edited', extend: (item.patches[0] || {}).mode === 'trim' ? 'photo_trimmed' : 'photo_extended' }[how] || 'photo_edited') : event;
  const problem = item.status === 'review' ? `needs review: ${values.note || ''}` : (item.status === 'unchecked' ? 'result not checked' : '');
  const detail = isEdit ? [instruction, problem].filter(Boolean).join(' — ') : (values.error || values.note || '');
  window.QNA.logLogoRemoverActivity(name, item, { detail });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logLogoRemoverResult = logLogoRemoverResult;
}
if (typeof module !== 'undefined' && module.exports) module.exports = logLogoRemoverResult;

;if (typeof logLogoRemoverResult === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'logLogoRemoverResult')) window.logLogoRemoverResult = logLogoRemoverResult; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/log-logo-remover-result.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — runs an upload to the main image box and logs what really arrived there (v3.14.219): the editor's uploadFiles does
// not report a failed upload, but every arrived photo gets a new address. items: the photos; upload(): sends them, → false when stopped, or how many arrived.
async function logLogoRemoverSent(items, upload) {
  const before = state.imageUrl;
  const result = await upload();
  if (result === false) return false;
  const arrived = typeof result === 'number' ? result : state.imageUrl && state.imageUrl !== before ? Math.min(items.length, multiImages.length || 1) : 0;
  window.QNA.logLogoRemoverActivity('sent_to_post', null, {
    file: items.map((item) => item.name).join(', '), count: arrived, total: items.length,
    detail: arrived ? (arrived > 1 ? 'first = main image, the rest = secondary posts' : '') : 'upload failed'
  });
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logLogoRemoverSent = logLogoRemoverSent;
}
if (typeof module !== 'undefined' && module.exports) module.exports = logLogoRemoverSent;

;if (typeof logLogoRemoverSent === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'logLogoRemoverSent')) window.logLogoRemoverSent = logLogoRemoverSent; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/log-logo-remover-sent.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — a data URL → a decoded image element.
function loadLogoRemoverImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('image failed'));
    image.src = src;
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadLogoRemoverImage = loadLogoRemoverImage;
}
if (typeof module !== 'undefined' && module.exports) module.exports = loadLogoRemoverImage;

;if (typeof loadLogoRemoverImage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'loadLogoRemoverImage')) window.loadLogoRemoverImage = loadLogoRemoverImage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/load-logo-remover-image.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — one uploaded photo → a list item. The original is kept as it is; every edit is a small patch in item.patches,
// so the shown picture = original + patches and undo = drop the last patch. Throws a readable Error for a wrong type / size.
async function createLogoRemoverItem(file) {
  const name = (file && file.name) || 'photo.jpg';
  const bad = () => new Error(window.QNA.getLogoRemoverText('badType', { name }));
  if (!file || !/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 30 * 1024 * 1024) throw bad();
  let image;
  try { image = await createImageBitmap(file); } catch (error) { throw bad(); }
  // iPhone photos are «Display P3» (wider colours): they are edited and saved in P3, so no colour is lost. All others: sRGB.
  const head = new TextDecoder('latin1').decode(await file.slice(0, 512 * 1024).arrayBuffer()).replace(/\0/g, '');
  return {
    colorSpace: head.includes('Display P3') ? 'display-p3' : 'srgb',
    id: `lr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name, type: file.type, file, image, width: image.width, height: image.height,
    patches: [], messages: [], status: 'waiting', statusValues: null, others: [], busy: false, area: null, thumbs: {}
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLogoRemoverItem = createLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLogoRemoverItem;

;if (typeof createLogoRemoverItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createLogoRemoverItem')) window.createLogoRemoverItem = createLogoRemoverItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/create-logo-remover-item.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — draws a photo with its patches (or the original only) on a new canvas.
// options: { original, region: { x, y, w, h } px (default: all), width, height (output px), maxSide, colorSpace (default sRGB) }
function drawLogoRemoverItem(item, options) {
  const opts = options || {};
  const region = opts.region || { x: 0, y: 0, w: item.width, h: item.height };
  const scale = opts.maxSide ? Math.min(1, opts.maxSide / Math.max(region.w, region.h)) : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, opts.width || Math.round(region.w * scale));
  canvas.height = Math.max(1, opts.height || Math.round(region.h * scale));
  const ctx = canvas.getContext('2d', { willReadFrequently: Boolean(opts.region), colorSpace: opts.colorSpace || 'srgb' });
  ctx.imageSmoothingQuality = 'high';
  const sx = canvas.width / region.w;
  const sy = canvas.height / region.h;
  ctx.drawImage(item.image, region.x, region.y, region.w, region.h, 0, 0, canvas.width, canvas.height);
  if (!opts.original) {
    item.patches.forEach((one) => (one.parts || [one]).forEach((patch) => { // an extended photo has one part per added strip
      ctx.drawImage(patch.canvas, (patch.x - region.x) * sx, (patch.y - region.y) * sy, patch.canvas.width * sx, patch.canvas.height * sy);
    }));
  }
  return canvas;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.drawLogoRemoverItem = drawLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = drawLogoRemoverItem;

;if (typeof drawLogoRemoverItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'drawLogoRemoverItem')) window.drawLogoRemoverItem = drawLogoRemoverItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/draw-logo-remover-item.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — which part of the photo goes to Nano Banana (pure, no DOM).
// box = shares { x, y, w, h } of a width × height photo. Returns px: { area (box + a small margin), crop (area + surroundings),
// aspectRatio (nearest one the model supports), imageSize, sendWidth, sendHeight }. The crop is resized to that exact ratio and back.
// wholePhoto: the crop is the full photo, at 2K.
function pickLogoRemoverCrop(box, width, height, padShare, wholePhoto) {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const pad = padShare === undefined ? 0.08 : padShare;
  const padX = Math.max(4, box.w * width * pad);
  const padY = Math.max(4, box.h * height * pad);
  const x0 = Math.floor(clamp(box.x * width - padX, 0, width - 1));
  const y0 = Math.floor(clamp(box.y * height - padY, 0, height - 1));
  const x1 = Math.ceil(clamp((box.x + box.w) * width + padX, x0 + 1, width));
  const y1 = Math.ceil(clamp((box.y + box.h) * height + padY, y0 + 1, height));
  const area = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  let w = Math.min(width, Math.max(area.w * 2.2, area.h * 1.3, 512));
  let h = Math.min(height, Math.max(area.h * 2.2, area.w * 1.3, 512));
  if (w / h > 16 / 9) h = Math.min(height, w * 9 / 16);
  if (h / w > 16 / 9) w = Math.min(width, h * 9 / 16);
  w = Math.round(w);
  h = Math.round(h);
  if (wholePhoto) { w = width; h = height; }
  const crop = {
    x: Math.round(clamp(area.x + area.w / 2 - w / 2, 0, width - w)),
    y: Math.round(clamp(area.y + area.h / 2 - h / 2, 0, height - h)),
    w, h
  };
  const ratios = [['1:1', 1], ['4:3', 4 / 3], ['3:4', 3 / 4], ['3:2', 1.5], ['2:3', 2 / 3], ['16:9', 16 / 9], ['9:16', 9 / 16]];
  const best = ratios.reduce((a, b) => (Math.abs(Math.log(b[1] / (w / h))) < Math.abs(Math.log(a[1] / (w / h))) ? b : a));
  const imageSize = wholePhoto || Math.max(w, h) > 1200 ? '2K' : '1K';
  const side = imageSize === '2K' ? 2048 : 1024;
  return { area, crop, aspectRatio: best[0], imageSize, sendWidth: Math.round(side * Math.sqrt(best[1])), sendHeight: Math.round(side / Math.sqrt(best[1])) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickLogoRemoverCrop = pickLogoRemoverCrop;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickLogoRemoverCrop;

;if (typeof pickLogoRemoverCrop === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'pickLogoRemoverCrop')) window.pickLogoRemoverCrop = pickLogoRemoverCrop; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/pick-logo-remover-crop.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — which pixels of the area are the logo itself (pure). before = the photo, clean = the model's picture already
// aligned and colour-matched (both RGBA, width × height). The logo is one flat colour (white, maroon, grey): its colour is read from the
// pixels the model changed; only pixels of that colour that really changed, their faint ends, a thin rim and the JPEG noise of the letters are marked. Everything between the
// letters stays the original photo, even when the model redrew it. spread = rim in px. strokesOnly = no noise cleaning (logo over a face: the skin stays the original).
// Returns { mask: Float32Array (0–1), colour: [r, g, b] | null, share (marked part of the area, 0–1) }.
function maskLogoRemoverStrokes(before, clean, width, height, area, spread, strokesOnly) {
  const mask = new Float32Array(width * height);
  const changed = [];
  const bins = new Map();
  for (let y = area.y; y < area.y + area.h; y += 1) {
    for (let x = area.x; x < area.x + area.w; x += 1) {
      const p = y * width + x;
      const i = p * 4;
      const d = Math.max(Math.abs(before[i] - clean[i]), Math.abs(before[i + 1] - clean[i + 1]), Math.abs(before[i + 2] - clean[i + 2]));
      if (d < 16) continue;
      changed.push(p);
      if (d < 20) continue;
      const key = (before[i] >> 5) * 64 + (before[i + 1] >> 5) * 8 + (before[i + 2] >> 5);
      const bin = bins.get(key) || { n: 0, sum: [0, 0, 0] };
      bin.n += 1;
      for (let c = 0; c < 3; c += 1) bin.sum[c] += before[i + c];
      bins.set(key, bin);
    }
  }
  const best = Array.from(bins.values()).reduce((a, b) => (!a || b.n > a.n ? b : a), null);
  const colour = best && best.n >= 12 ? best.sum.map((value) => value / best.n) : null;
  const marked = colour ? changed.filter((p) => Math.hypot(before[p * 4] - colour[0], before[p * 4 + 1] - colour[1], before[p * 4 + 2] - colour[2]) < 75) : [];
  // follow every stroke to its thin / faint ends (and where white lies on white): neighbours that are «clean picture + some logo colour»
  if (colour) {
    const seen = new Uint8Array(width * height);
    marked.forEach((p) => { seen[p] = 1; });
    for (let n = 0; n < marked.length; n += 1) {
      const p = marked[n];
      const x = p % width;
      const y = (p - x) / width;
      for (let dy = -2; dy <= 2; dy += 1) {
        for (let dx = -2; dx <= 2; dx += 1) {
          const qx = x + dx;
          const qy = y + dy;
          if (qx < area.x || qy < area.y || qx >= area.x + area.w || qy >= area.y + area.h) continue;
          const q = qy * width + qx;
          if (seen[q]) continue;
          seen[q] = 1;
          const full = [0, 1, 2].map((c) => colour[c] - clean[q * 4 + c]);
          const real = [0, 1, 2].map((c) => before[q * 4 + c] - clean[q * 4 + c]);
          const length = Math.hypot(...full);
          if (length < 6 || Math.hypot(...real) < 6) continue;
          const amount = (full[0] * real[0] + full[1] * real[1] + full[2] * real[2]) / (length * length);
          const rest = Math.hypot(...real.map((value, c) => value - amount * full[c]));
          if (amount <= 1.2 && amount * length >= Math.max(6, length * 0.12) && rest < Math.max(12, amount * length * 0.4)) marked.push(q);
        }
      }
    }
  }
  if (!marked.length) return { mask, colour, share: 0 };
  // distance (px) of every pixel to the nearest logo pixel, in two passes
  const far = new Float32Array(width * height).fill(1e6);
  marked.forEach((p) => { far[p] = 0; });
  const pass = (from, to, step, side) => {
    for (let p = from; p !== to; p += step) {
      const x = p % width;
      const back = side < 0 ? x > 0 : x < width - 1;
      const ahead = side < 0 ? x < width - 1 : x > 0;
      const row = p + side * width;
      const inside = row >= 0 && row < far.length;
      if (back) far[p] = Math.min(far[p], far[p + side] + 1, inside ? far[row + side] + 1.414 : 1e6);
      if (inside) far[p] = Math.min(far[p], far[row] + 1, ahead ? far[row - side] + 1.414 : 1e6);
    }
  };
  pass(0, far.length, 1, -1);
  pass(far.length - 1, -1, -1, 1);
  // 1) the strokes and their rim. 2) up to ~12 px around them: the faint JPEG noise the logo left there, replaced only where the photo
  // and the clean picture are nearly the same (5 × 5 mean difference < 6, none from 11, and the pixel itself < 14, none from 22) → a real detail always stays the original.
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const p = y * width + x;
      if (far[p] > 14) continue;
      let value = Math.max(0, Math.min(1, (spread + 1.5 - far[p]) / 1.5));
      if (!strokesOnly && value < 1 && x >= area.x && y >= area.y && x < area.x + area.w && y < area.y + area.h) {
        let sum = 0;
        let n = 0;
        for (let qy = Math.max(area.y, y - 2); qy <= Math.min(area.y + area.h - 1, y + 2); qy += 1) {
          for (let qx = Math.max(area.x, x - 2); qx <= Math.min(area.x + area.w - 1, x + 2); qx += 1) {
            const q = qy * width + qx;
            if (far[q] <= spread) continue; // the logo itself says nothing about the noise
            const i = q * 4;
            sum += Math.max(Math.abs(before[i] - clean[i]), Math.abs(before[i + 1] - clean[i + 1]), Math.abs(before[i + 2] - clean[i + 2]));
            n += 1;
          }
        }
        const o = p * 4;
        const own = Math.max(Math.abs(before[o] - clean[o]), Math.abs(before[o + 1] - clean[o + 1]), Math.abs(before[o + 2] - clean[o + 2]));
        const same = n ? Math.max(0, Math.min(1, (11 - sum / n) / 5, (22 - own) / 8)) : 0; // own: a small light or wire stays
        value = Math.max(value, same * Math.max(0, Math.min(1, (14 - far[p]) / 4)));
      }
      mask[p] = value;
    }
  }
  let total = 0;
  for (let i = 0; i < mask.length; i += 1) if (mask[i] > 0) total += 1;
  return { mask, colour, share: total / (area.w * area.h) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.maskLogoRemoverStrokes = maskLogoRemoverStrokes;
}
if (typeof module !== 'undefined' && module.exports) module.exports = maskLogoRemoverStrokes;

;if (typeof maskLogoRemoverStrokes === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'maskLogoRemoverStrokes')) window.maskLogoRemoverStrokes = maskLogoRemoverStrokes; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/mask-logo-remover-strokes.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — puts ONLY the edited area of the model's picture into the original cut-out (pure, on RGBA pixels).
// before / after: { data, width, height } of the same size; area = px inside them.
// limits: { maxShift, logoSpread (px; set = logo job → only the strokes of the logo are replaced) }. Steps: 1) find the small shift the model may have
// added, on the pixels outside the area; 2) match colour / light along the edge of the area; 3) soft edge.
// Returns { data (RGBA patch: transparent outside the area), mismatch (mean difference outside the area, 0–255; Infinity = nothing to compare), shift }.
function blendLogoRemoverPatch(before, after, area, limits) {
  const W = before.width;
  const H = before.height;
  const A = before.data;
  const B = after.data;
  const opts = limits || {};
  const maxShift = opts.maxShift === undefined ? Math.max(2, Math.round(Math.max(W, H) * 0.012)) : opts.maxShift;
  const feather = Math.max(2, Math.round(Math.min(area.w, area.h) * 0.05));
  const distance = (x, y) => Math.max(area.x - x, x - (area.x + area.w - 1), area.y - y, y - (area.y + area.h - 1), 0);

  // 1) shift: compare ~5000 pixels near (not in) the area, without their mean light difference
  const points = [];
  const step = Math.max(1, Math.floor(Math.sqrt((W * H) / 9000)));
  const margin = maxShift + 1;
  for (let y = margin; y < H - margin; y += step) {
    for (let x = margin; x < W - margin; x += step) if (distance(x, y) > feather) points.push(x, y);
  }
  const light = (data, x, y) => { const i = (y * W + x) * 4; return data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11; };
  const score = (dx, dy) => {
    let sum = 0;
    let squares = 0;
    const n = points.length / 2;
    for (let i = 0; i < points.length; i += 2) {
      const d = light(A, points[i], points[i + 1]) - light(B, points[i] + dx, points[i + 1] + dy);
      sum += d;
      squares += d * d;
    }
    return n ? squares / n - (sum / n) * (sum / n) : 0;
  };
  let shift = { x: 0, y: 0, score: score(0, 0) };
  for (let size = Math.max(1, Math.ceil(maxShift / 2)); points.length; size = Math.floor(size / 2)) {
    for (let moved = true; moved;) {
      moved = false;
      for (const [dx, dy] of [[size, 0], [-size, 0], [0, size], [0, -size], [size, size], [-size, -size], [size, -size], [-size, size]]) {
        const x = shift.x + dx;
        const y = shift.y + dy;
        if (Math.abs(x) > maxShift || Math.abs(y) > maxShift) continue;
        const value = score(x, y);
        if (value < shift.score * 0.98 - 0.01) { shift = { x, y, score: value }; moved = true; }
      }
    }
    if (size <= 1) break;
  }
  const from = (x, y) => (Math.max(0, Math.min(H - 1, y + shift.y)) * W + Math.max(0, Math.min(W - 1, x + shift.x))) * 4;

  // 2) colour difference at places just outside the area
  const samples = [];
  const reach = Math.max(2, Math.round(feather * 0.8));
  const sampleAt = (cx, cy) => {
    const total = [0, 0, 0];
    let n = 0;
    for (let y = cy - reach; y <= cy + reach; y += 1) {
      for (let x = cx - reach; x <= cx + reach; x += 1) {
        if (x < 0 || y < 0 || x >= W || y >= H || distance(x, y) === 0) continue;
        const a = (y * W + x) * 4;
        const b = from(x, y);
        for (let c = 0; c < 3; c += 1) total[c] += A[a + c] - B[b + c];
        n += 1;
      }
    }
    if (n >= reach * reach) samples.push({ x: cx, y: cy, d: total.map((value) => value / n) });
  };
  const around = 18;
  for (let i = 0; i <= around; i += 1) {
    const x = Math.round(area.x + (area.w * i) / around);
    const y = Math.round(area.y + (area.h * i) / around);
    if (area.y - reach >= 0) sampleAt(x, area.y - reach);
    if (area.y + area.h + reach < H) sampleAt(x, area.y + area.h + reach);
    if (area.x - reach >= 0) sampleAt(area.x - reach, y);
    if (area.x + area.w + reach < W) sampleAt(area.x + area.w + reach, y);
  }
  // the correction is smooth: computed on a coarse grid, read in between
  const cell = Math.max(4, Math.round(Math.max(area.w, area.h) / 40));
  const left = Math.max(0, area.x - feather);
  const top = Math.max(0, area.y - feather);
  const right = Math.min(W, area.x + area.w + feather);
  const bottom = Math.min(H, area.y + area.h + feather);
  const cols = Math.ceil((right - left) / cell) + 2;
  const rows = Math.ceil((bottom - top) / cell) + 2;
  const grid = new Float32Array(cols * rows * 3);
  for (let r = 0; r < rows; r += 1) {
    for (let k = 0; k < cols; k += 1) {
      let weights = 0;
      const sum = [0, 0, 0];
      for (const s of samples) {
        const dx = left + k * cell - s.x;
        const dy = top + r * cell - s.y;
        const weight = 1 / (dx * dx + dy * dy + cell * cell);
        weights += weight;
        for (let c = 0; c < 3; c += 1) sum[c] += s.d[c] * weight;
      }
      for (let c = 0; c < 3; c += 1) grid[(r * cols + k) * 3 + c] = weights ? sum[c] / weights : 0;
    }
  }

  // 3) the patch
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = top; y < bottom; y += 1) {
    for (let x = left; x < right; x += 1) {
      const t = 1 - distance(x, y) / (feather + 1);
      if (t <= 0) continue;
      const gx = (x - left) / cell;
      const gy = (y - top) / cell;
      const k = Math.floor(gx);
      const r = Math.floor(gy);
      const fx = gx - k;
      const fy = gy - r;
      const b = from(x, y);
      const o = (y * W + x) * 4;
      for (let c = 0; c < 3; c += 1) {
        const g = (row, col) => grid[(row * cols + col) * 3 + c];
        data[o + c] = B[b + c] + (g(r, k) * (1 - fx) + g(r, k + 1) * fx) * (1 - fy) + (g(r + 1, k) * (1 - fx) + g(r + 1, k + 1) * fx) * fy;
      }
      data[o + 3] = Math.round(255 * t * t * (3 - 2 * t));
    }
  }
  // logo jobs: keep only the logo's own strokes of the patch; all other pixels of the area stay the original photo
  let strokeShare = 1;
  if (opts.logoSpread) {
    const findStrokes = typeof window !== 'undefined' ? window.QNA.maskLogoRemoverStrokes : require('./mask-logo-remover-strokes');
    const strokes = findStrokes(A, data, W, H, area, opts.logoSpread, opts.strokesOnly);
    strokeShare = strokes.share;
    for (let i = 0; i < strokes.mask.length; i += 1) data[i * 4 + 3] = Math.round(data[i * 4 + 3] * strokes.mask[i]);
  }
  return { data, mismatch: points.length >= 100 ? Math.sqrt(Math.max(0, shift.score)) : Infinity, strokeShare, shift: { x: shift.x, y: shift.y } };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.blendLogoRemoverPatch = blendLogoRemoverPatch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = blendLogoRemoverPatch;

;if (typeof blendLogoRemoverPatch === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'blendLogoRemoverPatch')) window.blendLogoRemoverPatch = blendLogoRemoverPatch; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/blend-logo-remover-patch.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — one edit of one photo: cut-out → Nano Banana 3 → only the marked area comes back as a patch → Helium reviews it.
// request: { box (shares), mode: 'logo' | 'edit' | 'scene', instruction, people (a body / clothes edit the editor asked for), faces (boxes that keep their own pixels) } ('scene' = the whole photo is replaced, no box). onStage(status) for the list. A result that failed the review is
// tried once more; the last usable try stays. Returns { ok: true | false | null (not reviewed), note }.
async function applyLogoRemoverEdit(item, request, onStage) {
  const QNA = window.QNA;
  const whole = request.mode === 'scene';
  const box = whole ? { x: 0, y: 0, w: 1, h: 1 } : request.box;
  const editStage = { edit: 'editing', scene: 'sceneEditing' }[request.mode] || 'removing';
  if (!whole && (!box || !request.people && box.w * box.h > 0.5)) throw new Error(QNA.getLogoRemoverText('tooLarge')); // before anything is paid
  let instruction = request.instruction || '';
  let last = null;
  let problem = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (item.removed) throw new Error('removed'); // cleared / new post: no more paid work
    const plan = QNA.pickLogoRemoverCrop(box, item.width, item.height, attempt ? 0.16 : 0.08, whole);
    const { crop } = plan;
    const colorSpace = item.colorSpace;
    const local = { x: plan.area.x - crop.x, y: plan.area.y - crop.y, w: plan.area.w, h: plan.area.h };
    onStage(editStage);
    let answer;
    try {
      answer = await QNA.requestLogoRemover('edit', {
        image: QNA.drawLogoRemoverItem(item, { region: crop, width: plan.sendWidth, height: plan.sendHeight }).toDataURL('image/jpeg', 0.95),
        area: { x: local.x / crop.w, y: local.y / crop.h, w: local.w / crop.w, h: local.h / crop.h },
        mode: request.mode, instruction, people: request.people === true, aspectRatio: plan.aspectRatio, imageSize: plan.imageSize
      });
    } catch (error) {
      if (last) break; // the first try is there: keep it
      throw error;
    }
    const picture = await QNA.loadLogoRemoverImage(answer.image);
    const base = QNA.drawLogoRemoverItem(item, { region: crop, width: crop.w, height: crop.h, colorSpace });
    const resized = document.createElement('canvas');
    resized.width = crop.w;
    resized.height = crop.h;
    const resizedCtx = resized.getContext('2d', { willReadFrequently: true, colorSpace });
    resizedCtx.imageSmoothingQuality = 'high';
    resizedCtx.drawImage(picture, 0, 0, crop.w, crop.h);
    let canvas = resized; // whole photo: the new picture itself
    if (!whole) {
      const blended = QNA.blendLogoRemoverPatch(
        base.getContext('2d').getImageData(0, 0, crop.w, crop.h), resizedCtx.getImageData(0, 0, crop.w, crop.h), local,
        // thin rim around the letters (soft edges, JPEG noise); a rejected first try gets a wider one (shadow / glow)
        request.mode === 'logo' ? { logoSpread: Math.min(12, Math.max(2, Math.min(local.w, local.h) * (attempt ? 0.035 : 0.014))), strokesOnly: Boolean(item.overFace) } : {}
      );
      if (blended.mismatch > 30) { // another framing or another picture: never paste it
        console.warn('[QNA] logo-remover: result does not line up', blended.mismatch, blended.shift);
        problem = new Error(QNA.getLogoRemoverText('misaligned'));
        continue;
      }
      if (!blended.strokeShare) { // no logo strokes recognised: the photo stays as it is, and the editor is told
        problem = new Error(QNA.getLogoRemoverText('noStrokes'));
        continue;
      }
      const faces = (request.people && request.faces) || [];
      QNA.protectLogoRemoverFaces(blended.data, crop.w, crop.h, faces.map((face) => ({ x: face.x * item.width - crop.x, y: face.y * item.height - crop.y, w: face.w * item.width, h: face.h * item.height })));
      canvas = document.createElement('canvas');
      canvas.width = crop.w;
      canvas.height = crop.h;
      canvas.getContext('2d', { colorSpace }).putImageData(new ImageData(blended.data, crop.w, crop.h, { colorSpace }), 0, 0);
    }
    const patch = { x: crop.x, y: crop.y, canvas, mode: request.mode, people: request.people === true };
    if (item.removed) throw new Error('removed');
    onStage('checking');
    const shot = (patches) => QNA.drawLogoRemoverItem(Object.assign({}, item, { patches }), { region: crop, maxSide: 1200 }).toDataURL('image/jpeg', 0.93);
    let check = null;
    try {
      check = await QNA.requestLogoRemover('check', { before: shot(item.patches), after: shot(item.patches.concat(patch)), mode: request.mode, instruction: request.instruction || '', people: request.people === true });
    } catch (error) {
      console.warn('[QNA] logo-remover: review not available', error);
    }
    if (check && request.people && check.faceChanged) { // a face the tool did not know about
      problem = new Error(QNA.getLogoRemoverText('faceChanged'));
      instruction = `${request.instruction} (A first try was rejected: it changed a face.)`.slice(0, 1000);
      continue;
    }
    if (check && check.newText) { // AI images never get writing (Hasan): this try is not used
      problem = new Error(QNA.getLogoRemoverText('newText'));
      instruction = `${request.instruction} (A first try was rejected: it added writing.)`.slice(0, 1000);
      continue;
    }
    last = { patch, ok: check ? check.ok : null, note: check ? check.note : '' };
    if (!check || check.ok) break;
    if (request.mode !== 'logo') instruction = `${request.instruction} (A first try was rejected: ${check.note})`.slice(0, 1000);
  }
  if (!last) throw problem;
  item.patches.push(last.patch);
  item.thumbs = {};
  return { ok: last.ok, note: last.note };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverEdit = applyLogoRemoverEdit;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverEdit;

;if (typeof applyLogoRemoverEdit === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLogoRemoverEdit')) window.applyLogoRemoverEdit = applyLogoRemoverEdit; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/apply-logo-remover-edit.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — the main job for one photo: Helium finds the QNA logo → it is removed → Helium reviews the result.
// refresh() redraws the list. Never throws: every end state is shown on the photo's card.
async function processLogoRemoverItem(item, refresh) {
  const QNA = window.QNA;
  const setStatus = (status, values) => { item.status = status; item.statusValues = values || null; refresh(); };
  item.busy = true;
  try {
    setStatus('scanning');
    const scan = await QNA.requestLogoRemover('scan', { image: QNA.drawLogoRemoverItem(item, { maxSide: 1600 }).toDataURL('image/jpeg', 0.92) });
    item.others = scan.others || [];
    item.overFace = scan.logos.some((logo) => logo.overFace);
    if (scan.note) item.messages.push({ role: 'helium', text: scan.note });
    if (!scan.logos.length) { setStatus('noLogo'); return; }
    let result = { ok: true, note: '' };
    for (const logo of scan.logos) {
      const one = await QNA.applyLogoRemoverEdit(item, { box: logo.box, mode: 'logo' }, setStatus);
      if (one.ok !== true && result.ok !== false) result = one;
    }
    if (result.ok === false) setStatus('review', { note: result.note });
    else if (item.overFace) setStatus('overFace');
    else setStatus(result.ok === null ? 'unchecked' : 'done');
  } catch (error) {
    console.warn('[QNA] logo-remover failed', error);
    setStatus('failed', { error: error.message });
  } finally {
    QNA.logLogoRemoverResult(item);
    item.busy = false;
    refresh();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.processLogoRemoverItem = processLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = processLogoRemoverItem;

;if (typeof processLogoRemoverItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'processLogoRemoverItem')) window.processLogoRemoverItem = processLogoRemoverItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/process-logo-remover-item.js:", qnaErr); }
;try {
// «إزالة شعار قنا» chat — asks for a new image (Nano Banana 3) and turns it into a list item like an uploaded photo (v3.14.217).
// answer: { instruction, aspectRatio } from the Helium chat. The file name says it is AI-made.
async function createLogoRemoverGeneratedItem(answer) {
  const QNA = window.QNA;
  const result = await QNA.requestLogoRemover('generate', { instruction: answer.instruction, aspectRatio: answer.aspectRatio });
  const blob = await (await fetch(result.image)).blob();
  const stamp = new Date().toTimeString().slice(0, 8).replace(/:/g, '');
  const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
  const item = await QNA.createLogoRemoverItem(new File([blob], `ai-generated-${stamp}.${ext}`, { type: blob.type }));
  item.generated = true;
  item.textUnchecked = result.textChecked === false;
  item.status = 'generated';
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLogoRemoverGeneratedItem = createLogoRemoverGeneratedItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLogoRemoverGeneratedItem;

;if (typeof createLogoRemoverGeneratedItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createLogoRemoverGeneratedItem')) window.createLogoRemoverGeneratedItem = createLogoRemoverGeneratedItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/create-logo-remover-generated-item.js:", qnaErr); }
;try {
// Helium chat — the texts of the open post as the editor typed them (v3.14.220): { headline, t2, … }. headline / t2 = null when the
// template does not show the field; since v3.14.241 also the caller fields and the template's own fields (list-post-text-inputs.js).
function readPostTexts() {
  return Object.assign({ headline: null, t2: null }, Object.fromEntries(window.QNA.listPostTextInputs().map((one) => [one.key, one.input.value])));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readPostTexts = readPostTexts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readPostTexts;

;if (typeof readPostTexts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'readPostTexts')) window.readPostTexts = readPostTexts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/read-post-texts.js:", qnaErr); }
;try {
// Helium chat — the finished post as a picture, drawn by the same code as the PNG export (v3.14.220). JPEG data URL, or '' when it
// cannot be drawn (Helium is told that it does not see the preview). Nothing is saved or exported.
// options: { maxSide (default 1350), quality (default 0.9), item (default: the post as it is now) } — smaller for the draft in the bot (v3.14.227).
async function capturePostPreview(options) {
  const { maxSide = 1350, quality = 0.9, item } = options || {};
  let timer = 0;
  try {
    const late = new Promise((resolve, reject) => { timer = setTimeout(() => reject(new Error('preview timeout')), 20000); });
    const blob = await Promise.race([renderClientPngBlob(item || buildCurrentPreviewItem()), late]); // both in editor.js
    const picture = await createImageBitmap(blob);
    const scale = Math.min(1, maxSide / Math.max(picture.width, picture.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
    picture.close();
    return canvas.toDataURL('image/jpeg', quality);
  } catch (error) {
    console.warn('[QNA] Helium chat: preview not available', error);
    return '';
  } finally { clearTimeout(timer); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.capturePostPreview = capturePostPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = capturePostPreview;

;if (typeof capturePostPreview === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'capturePostPreview')) window.capturePostPreview = capturePostPreview; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/capture-post-preview.js:", qnaErr); }
;try {
// v3.14.227 (Hasan: the draft must not slow the editor) — the post as it is now, with a small copy of its photo, so that drawing it costs
// almost nothing. The big photo is read and made smaller by the browser in the background, not on the editor's own thread.
// Returns { item, release() }; release() frees the copy.
async function createLightPostItem(maxWidth) {
  const url = state.imageUrl;
  const response = await fetch(url, { cache: 'force-cache' });
  if (!response.ok) throw new Error(`photo ${response.status}`);
  const source = await response.blob();
  const small = await createImageBitmap(source, { resizeWidth: maxWidth, resizeQuality: 'medium' });
  const canvas = document.createElement('canvas');
  canvas.width = small.width;
  canvas.height = small.height;
  const draw = canvas.getContext('2d');
  draw.fillStyle = '#ffffff'; // transparent parts are white, like in the post
  draw.fillRect(0, 0, canvas.width, canvas.height);
  draw.drawImage(small, 0, 0);
  small.close();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error('small photo not made');
  const copy = URL.createObjectURL(blob);
  const item = buildCurrentPreviewItem(); // editor.js — read now, after the waiting above
  if (item.imageUrl !== url) { URL.revokeObjectURL(copy); throw new Error('photo changed meanwhile'); }
  return { item: Object.assign(item, { imageUrl: copy }), release: () => URL.revokeObjectURL(copy) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLightPostItem = createLightPostItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLightPostItem;

;if (typeof createLightPostItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createLightPostItem')) window.createLightPostItem = createLightPostItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/create-light-post-item.js:", qnaErr); }
;try {
// v3.14.227 — resolves true once nobody has typed, clicked, dragged or scrolled in the editor for quietMs and the browser is idle;
// false when that did not happen within maxMs. Used for background work that must never disturb the editor.
function waitForEditorPause(quietMs, maxMs) {
  return new Promise((resolve) => {
    const started = Date.now();
    let last = Date.now();
    const touch = (event) => { if (event.type !== 'pointermove' || event.buttons) last = Date.now(); };
    const events = ['keydown', 'input', 'pointerdown', 'pointerup', 'pointermove', 'wheel'];
    const places = [window];
    try { const frame = document.getElementById('previewFrame'); if (frame && frame.contentWindow.document) places.push(frame.contentWindow); } catch (error) { /* not readable */ }
    const each = (name) => places.forEach((place) => events.forEach((event) => { try { place[name](event, touch, { capture: true, passive: true }); } catch (error) { /* frame reloaded */ } }));
    each('addEventListener');
    const finish = (value) => { each('removeEventListener'); resolve(value); };
    const look = () => {
      if (Date.now() - started > maxMs) { finish(false); return; }
      if (Date.now() - last < quietMs) { setTimeout(look, 250); return; }
      const go = () => { if (Date.now() - last < quietMs) look(); else finish(true); };
      if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 2000 }); else go();
    };
    setTimeout(look, quietMs);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.waitForEditorPause = waitForEditorPause;
}
if (typeof module !== 'undefined' && module.exports) module.exports = waitForEditorPause;

;if (typeof waitForEditorPause === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'waitForEditorPause')) window.waitForEditorPause = waitForEditorPause; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/wait-for-editor-pause.js:", qnaErr); }
;try {
// v3.14.227 (Hasan) — keeps the «uploading» window open until the returned release() is called, at most maxMs, so it can never stay stuck.
// A hide asked for meanwhile (updateUploadProgressOverlay) happens at the release. Holding again starts the time again.
function holdUploadOverlay(maxMs) {
  const { QNA } = window;
  const own = holdUploadOverlay;
  clearTimeout(own.timer);
  QNA.uploadOverlayHeld = true;
  const release = () => {
    clearTimeout(own.timer);
    QNA.uploadOverlayHeld = false;
    if (QNA.uploadOverlayHideLater) QNA.updateUploadProgressOverlay({ visible: false });
  };
  own.timer = setTimeout(release, maxMs);
  return release;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.holdUploadOverlay = holdUploadOverlay;
}
if (typeof module !== 'undefined' && module.exports) module.exports = holdUploadOverlay;

;if (typeof holdUploadOverlay === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'holdUploadOverlay')) window.holdUploadOverlay = holdUploadOverlay; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/hold-upload-overlay.js:", qnaErr); }
;try {
// v3.14.236 — the post as it is now as a small JPEG data URL (640 px), or '' when it cannot be drawn. The photo is made small in the
// background first, so drawing costs almost nothing. Used for the draft after an upload and for /post_draft in the bot.
async function makePostDraftPicture() {
  const { QNA } = window;
  let light = null;
  try {
    light = state.imageUrl ? await QNA.createLightPostItem(640) : null; // a post without a photo is drawn as it is
    return await QNA.capturePostPreview({ maxSide: 640, quality: 0.7, item: light ? light.item : buildCurrentPreviewItem() });
  } finally {
    if (light) light.release();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makePostDraftPicture = makePostDraftPicture;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makePostDraftPicture;

;if (typeof makePostDraftPicture === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'makePostDraftPicture')) window.makePostDraftPicture = makePostDraftPicture; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/make-post-draft-picture.js:", qnaErr); }
;try {
// v3.14.227 (Hasan) — after an image upload: a small picture of the full post → @QNAhtmlEditorBOT, as a draft, as the last step of the
// upload: the «uploading» window stays until it is sent (at most 5 s). Called by uploadFile (editor.js) with the photo address the post
// had before. Text work never triggers it. It must never slow the editor: it waits until the new photo stands in the post and nobody
// types, clicks or drags, then draws once from a small copy of the photo. Uploads that come while it waits share one draft.
async function schedulePostDraftPreview(before) {
  const { QNA } = window;
  const own = schedulePostDraftPreview;
  const infographic = () => Boolean(QNA.isInfographicTemplate && QNA.isInfographicTemplate(state.template));
  if (infographic()) return;
  own.release = QNA.holdUploadOverlay(5000); // every photo of one upload starts the 5 s again
  if (own.waiting) return;
  own.waiting = true;
  const until = Date.now() + 3 * 60000;
  let uploadedAt = Date.now();
  let release = null;
  try {
    for (let last = ''; ;) {
      if (!await QNA.waitForEditorPause(300, Math.max(0, until - Date.now()))) return; // no pause in 3 minutes → no draft
      if (infographic()) return; // another section was opened meanwhile
      const now = state.imageUrl && state.imageUrl !== before ? JSON.stringify(buildCurrentPreviewItem()) : '';
      if (now && now === last) break; // the photo is in and its frame height has settled
      last = now;
      const overlay = document.getElementById('uploadProgressOverlay');
      if (now || (overlay && !overlay.hidden && !QNA.uploadOverlayHideLater)) uploadedAt = Date.now(); // more photos are still going up
      else if (Date.now() - uploadedAt > 3000) return; // it never came into the post (cleared, deleted): no draft
    }
    own.waiting = false; // from here on a new upload is a new draft
    release = own.release;
    const image = await QNA.makePostDraftPicture();
    if (!image) return;
    await fetch('/api/post-draft-preview', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image, editorName: editorProfile.name || '', editorEmail: editorProfile.email || '', template: state.template || '' })
    });
  } catch (error) {
    console.warn('[QNA] draft preview not sent', error);
  } finally {
    if (!release) own.waiting = false; // stopped before the draft began
    if (!own.waiting && (!release || release === own.release)) own.release(); // not while a newer upload holds the window
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.schedulePostDraftPreview = schedulePostDraftPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = schedulePostDraftPreview;

;if (typeof schedulePostDraftPreview === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'schedulePostDraftPreview')) window.schedulePostDraftPreview = schedulePostDraftPreview; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/schedule-post-draft-preview.js:", qnaErr); }
;try {
// v3.14.236 (Hasan: /post_draft in the bot) — answers the server over the chat connection: is a post open here, and its small picture when
// asked. The post as it is at that moment: it looks for a short pause in the typing for 2 s at most, then draws all the same (v3.14.239; about
// 0.02 s of work). Nothing shows in the editor, text work is untouched.
function installPostDraftRequestListener() {
  const { QNA } = window;
  const socket = typeof QNA.getAmirChatSocket === 'function' ? QNA.getAmirChatSocket() : null;
  if (!socket) { // the chat is still loading
    installPostDraftRequestListener.tries = (installPostDraftRequestListener.tries || 0) + 1;
    if (installPostDraftRequestListener.tries < 60) setTimeout(installPostDraftRequestListener, 1000);
    return;
  }
  const kind = () => (QNA.isInfographicTemplate && QNA.isInfographicTemplate(state.template) ? 'infographic' : 'post');
  let usedAt = Date.now(); // the page the editor used last is the right one when several are open
  const used = () => { usedAt = Date.now(); };
  ['keydown', 'pointerdown', 'focus'].forEach((name) => window.addEventListener(name, used, { capture: true, passive: true }));
  socket.on('post-draft:look', (data, answer) => answer({ kind: kind(), visible: document.visibilityState === 'visible', focused: document.hasFocus(), idleMs: Date.now() - usedAt }));
  socket.on('post-draft:make', async (data, answer) => {
    try {
      if (kind() !== 'post') { answer({ reason: 'infographic' }); return; }
      await QNA.waitForEditorPause(150, 2000);
      if (kind() !== 'post') { answer({ reason: 'infographic' }); return; }
      answer({ image: await QNA.makePostDraftPicture() });
    } catch (error) {
      console.warn('[QNA] draft for the bot not made', error);
      answer({ reason: 'failed' });
    }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installPostDraftRequestListener = installPostDraftRequestListener;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installPostDraftRequestListener);
  else installPostDraftRequestListener();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installPostDraftRequestListener;

;if (typeof installPostDraftRequestListener === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installPostDraftRequestListener')) window.installPostDraftRequestListener = installPostDraftRequestListener; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-post-draft-request-listener.js:", qnaErr); }
;try {
// v3.14.242 (Hasan: the work-area picture came without the photo) — for the vendored modern-screenshot (option fetchFn): url → data URL
// made from the picture that is already loaded on the page, or null (then the library fetches the file itself). The library downloads
// every picture again; a photo on a slow line, or one that a server update has removed while the editor still shows it, was left out.
// documents: where to look (the page and its preview frames). Files of the editor itself (templates, logos) stay with the browser cache.
function createLoadedPictureReader(documents) {
  const maxSide = 1600; // the preview is 1080 px wide
  const clean = (url) => { try { const link = new URL(url, window.location.href); link.hash = ''; return link.href; } catch (error) { return ''; } };
  const known = new Map();
  documents.forEach((one) => one.querySelectorAll('img').forEach((image) => {
    const url = clean(image.currentSrc || image.src);
    if (url && image.complete && image.naturalWidth && !/^data:|\.svg(\?|$)|\/(templates|public|logos|fonts)\//.test(url)) known.set(url, image);
  }));
  const made = new Map();
  let line = Promise.resolve(); // one photo at a time: large photos need memory
  const read = async (image, url) => {
    if (!image.complete || !image.naturalWidth || clean(image.currentSrc || image.src) !== url) return null; // another photo meanwhile
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => { canvas.toBlob(resolve, 'image/webp', 0.9); }); // keeps transparent parts
    canvas.width = 0; canvas.height = 0; // gives the memory back at once
    return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(blob); });
  };
  return async (address) => {
    const url = clean(address);
    if (!known.has(url)) return null;
    if (!made.has(url)) {
      line = line.then(() => read(known.get(url), url)).catch((error) => { console.warn('[QNA] loaded picture not readable', error); return null; });
      made.set(url, line);
    }
    return made.get(url);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLoadedPictureReader = createLoadedPictureReader;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLoadedPictureReader;

;if (typeof createLoadedPictureReader === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createLoadedPictureReader')) window.createLoadedPictureReader = createLoadedPictureReader; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/create-loaded-picture-reader.js:", qnaErr); }
;try {
// v3.14.240 (Hasan: /work_area in the bot) — the editor's whole tab as the editor sees it now (sidebar, fields, preview, panels), as a
// JPEG data URL, or '' when it cannot be drawn. The page is drawn by the vendored modern-screenshot; the preview and other frames on the
// page are drawn from their own documents and laid in their places. Nothing is saved or exported, and nothing shows in the editor.
// options: { maxSide (default 1600), quality (default 0.72), timeoutMs (default 25000) }.
async function makeWorkAreaPicture(options) {
  const MAX_URL = 900000; // characters of the data URL, under the 1 MB socket message limit
  const { maxSide = 1600, quality = 0.72, timeoutMs = 25000 } = options || {};
  const shot = window.modernScreenshot;
  if (!shot || typeof shot.domToCanvas !== 'function') return '';
  const width = document.documentElement.clientWidth || window.innerWidth;
  const height = window.innerHeight || document.documentElement.clientHeight;
  // timeout: a picture or font that does not load is left out after 2.5 s (the library waits 30 s by default; one such file made it 31 s).
  // photos: as they are loaded on the page, not downloaded again (v3.14.242)
  const frames = [...document.querySelectorAll('iframe')].map((frame) => { try { return frame.contentDocument; } catch (error) { return null; } }).filter(Boolean);
  const fetchFn = typeof window.QNA.createLoadedPictureReader === 'function' ? window.QNA.createLoadedPictureReader([document].concat(frames)) : null;
  const settings = (w, h) => ({ fetchFn, style: { margin: '0' }, width: w, height: h, scale: 1, backgroundColor: '#ffffff', timeout: 2500, fetch: { requestInit: { cache: 'force-cache' } } });
  let timer = 0;
  let stopped = false; // set when the time is up: the drawing stops at its next step
  let boxes = [];
  const putBack = () => { boxes.forEach(([box, text]) => { const typed = box.value; box.textContent = text; if (box.value !== typed) box.value = typed; }); boxes = []; };
  try {
    const late = new Promise((resolve, reject) => { timer = setTimeout(() => { stopped = true; putBack(); reject(new Error('work area timeout')); }, timeoutMs); });
    const draw = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      const pen = canvas.getContext('2d');
      pen.fillStyle = '#ffffff'; pen.fillRect(0, 0, width, height);
      // the library copies a text box without what was typed in it: its typed text goes into its default text for the copy (what
      // the editor shows does not change, the typed text stays), and the default text comes back right after
      boxes = [...document.querySelectorAll('textarea')].filter((box) => box.value !== box.textContent).map((box) => [box, box.textContent]);
      let page;
      try {
        boxes.forEach(([box]) => { box.textContent = box.value; });
        page = await shot.domToCanvas(document.body, settings(width + window.scrollX, height + window.scrollY)); // down to what is on screen
      } finally { putBack(); }
      if (stopped) return '';
      pen.drawImage(page, -window.scrollX, -window.scrollY);
      for (const frame of document.querySelectorAll('iframe')) { // the preview lives in a frame of its own
        const box = frame.getBoundingClientRect();
        if (box.width < 20 || box.height < 20 || box.bottom <= 0 || box.right <= 0 || box.top >= height || box.left >= width) continue;
        const spots = [[0.5, 0.5], [0.04, 0.04], [0.96, 0.04], [0.04, 0.96], [0.96, 0.96]].map(([x, y]) => [box.left + box.width * x, box.top + box.height * y]);
        const shown = spots.every(([x, y]) => x < 0 || y < 0 || x >= width || y >= height || document.elementFromPoint(x, y) === frame);
        if (!shown) continue; // a window, menu or panel is over part of it: the page already drew what shows there
        let inner = null;
        try { inner = frame.contentDocument && frame.contentDocument.documentElement; } catch (error) { inner = null; } // another site: left as it is
        if (!inner) continue;
        if (stopped) return '';
        try {
          // the preview frame is 1080 wide inside and made smaller on screen by a CSS scale: drawn at its own size, laid into its box
          const view = await shot.domToCanvas(inner, settings(frame.clientWidth || Math.round(box.width), frame.clientHeight || Math.round(box.height)));
          pen.drawImage(view, box.left, box.top, box.width, box.height);
        } catch (error) { /* this frame stays as the page drew it */ }
      }
      // the answer travels over the chat connection, whose messages stop at 1 MB: lower quality, then smaller, until it fits
      for (const [side, q] of [[maxSide, quality], [maxSide, 0.55], [Math.round(maxSide * 0.75), 0.55], [Math.round(maxSide * 0.5), 0.5]]) {
        if (stopped) return '';
        const scale = Math.min(1, side / Math.max(width, height));
        const small = document.createElement('canvas');
        small.width = Math.round(width * scale); small.height = Math.round(height * scale);
        small.getContext('2d').drawImage(canvas, 0, 0, small.width, small.height);
        const url = small.toDataURL('image/jpeg', q);
        if (url.length <= MAX_URL) return url;
      }
      return '';
    };
    return await Promise.race([draw(), late]);
  } catch (error) {
    console.warn('[QNA] work area picture not made', error);
    return '';
  } finally { clearTimeout(timer); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeWorkAreaPicture = makeWorkAreaPicture;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeWorkAreaPicture;

;if (typeof makeWorkAreaPicture === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'makeWorkAreaPicture')) window.makeWorkAreaPicture = makeWorkAreaPicture; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/make-work-area-picture.js:", qnaErr); }
;try {
// v3.14.240 (Hasan: /work_area in the bot) — answers the server over the chat connection with a picture of this editor's whole tab when
// asked. Like /post_draft, it waits for a short pause in the typing (2 s at most) and then draws all the same. Works in posts and
// infographics alike. Nothing shows in the editor, text work is untouched.
function installWorkAreaRequestListener() {
  const { QNA } = window;
  const socket = typeof QNA.getAmirChatSocket === 'function' ? QNA.getAmirChatSocket() : null;
  if (!socket) { // the chat is still loading
    installWorkAreaRequestListener.tries = (installWorkAreaRequestListener.tries || 0) + 1;
    if (installWorkAreaRequestListener.tries < 60) setTimeout(installWorkAreaRequestListener, 1000);
    return;
  }
  socket.on('work-area:make', async (data, answer) => {
    try {
      if (typeof QNA.waitForEditorPause === 'function') await QNA.waitForEditorPause(150, 2000);
      const image = await QNA.makeWorkAreaPicture();
      answer(image ? { image } : { reason: 'failed' });
    } catch (error) {
      console.warn('[QNA] work area for the bot not made', error);
      answer({ reason: 'failed' });
    }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWorkAreaRequestListener = installWorkAreaRequestListener;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installWorkAreaRequestListener);
  else installWorkAreaRequestListener();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installWorkAreaRequestListener;

;if (typeof installWorkAreaRequestListener === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installWorkAreaRequestListener')) window.installWorkAreaRequestListener = installWorkAreaRequestListener; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-work-area-request-listener.js:", qnaErr); }
;try {
// Helium chat — puts new texts in the post like typing them, so the preview, limits and logs work as usual (v3.14.220).
// texts: { headline?, t2?, … } (keys of list-post-text-inputs.js); expected: the texts Helium saw. A field the editor changed meanwhile is never overwritten.
// Returns { changed: [{ field, before, after }], skipped: [field] }.
function applyPostTexts(texts, expected) {
  const inputs = Object.fromEntries(window.QNA.listPostTextInputs().map((one) => [one.key, one.input]));
  const now = window.QNA.readPostTexts();
  const result = { changed: [], skipped: [] };
  Object.keys(texts).forEach((field) => {
    if (typeof texts[field] !== 'string') return;
    if (!inputs[field] || now[field] !== expected[field]) { result.skipped.push(field); return; }
    const input = inputs[field];
    input.value = texts[field];
    input.dispatchEvent(new Event('input', { bubbles: true }));
    result.changed.push({ field, before: now[field], after: input.value }); // a template may clean the text
  });
  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyPostTexts = applyPostTexts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyPostTexts;

;if (typeof applyPostTexts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyPostTexts')) window.applyPostTexts = applyPostTexts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/apply-post-texts.js:", qnaErr); }
;try {
// Helium chat — compares the post with official sources and returns the chat line (v3.14.220): { role, text, links, proposal, expected }.
async function checkPostOfficialSources(texts, preview) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const labels = QNA.getPostTextLabels();
  const answer = await QNA.requestLogoRemover('post-check', { texts, labels, preview });
  const marks = { confirmed: '✅', different: '❌', notFound: '❓' };
  const known = answer.items.filter((item) => item.status !== 'notFound');
  const lines = answer.items.map((item) => `${marks[item.status]} ${item.claim}${item.official && item.status === 'different' ? ` ← ${item.official}` : ''} (${item.source ? `${text(['newspaper', 'world'].includes(item.kind) ? item.kind : 'official')} · ${item.source}${item.account ? `/${item.account}` : ''}` : text('noOfficialSource')})`);
  return {
    role: 'helium',
    text: [known.length ? answer.summary : text('noSources')].concat(lines).filter(Boolean).join('\n'),
    links: known.length ? answer.sources : [],
    proposal: answer.texts,
    expected: texts,
    labels
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkPostOfficialSources = checkPostOfficialSources;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkPostOfficialSources;

;if (typeof checkPostOfficialSources === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'checkPostOfficialSources')) window.checkPostOfficialSources = checkPostOfficialSources; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/check-post-official-sources.js:", qnaErr); }
;try {
// Helium chat — one line of the conversation. line: { role, text, links?: [{ title, url }], proposal?, applied? }.
// apply(line): puts the suggested texts in the post (v3.14.220).
function renderLogoRemoverChatLine(line, apply) {
  const text = window.QNA.getLogoRemoverText;
  const node = document.createElement('div');
  node.className = `logo-remover__line is-${line.role}`;
  node.dir = 'auto';
  node.textContent = line.text;
  if (line.proposal) {
    line.labels = line.labels || window.QNA.getPostTextLabels(); // the names when it was suggested: the template may change later
    ['t2', 'headline'].concat(Object.keys(line.proposal).filter((field) => !['t2', 'headline'].includes(field))).filter((field) => typeof line.proposal[field] === 'string').forEach((field) => {
      const part = document.createElement('div');
      part.className = 'logo-remover__proposal';
      part.dir = 'auto';
      part.textContent = `${line.labels[field] || text(field)}: ${line.proposal[field] || text('emptyText')}`;
      node.append(part);
    });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'logo-remover__btn logo-remover__btn--main';
    button.dataset.action = 'apply-texts';
    button.textContent = text(line.applied ? 'applied' : 'applyTexts');
    button.disabled = Boolean(line.applied);
    button.addEventListener('click', () => apply(line));
    node.append(button);
  }
  (line.links || []).filter((link) => /^https:\/\//.test(link.url)).forEach((link) => {
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = `🔗 ${link.title || link.url}`;
    node.append(anchor);
  });
  return node;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderLogoRemoverChatLine = renderLogoRemoverChatLine;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderLogoRemoverChatLine;

;if (typeof renderLogoRemoverChatLine === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderLogoRemoverChatLine')) window.renderLogoRemoverChatLine = renderLogoRemoverChatLine; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/render-logo-remover-chat-line.js:", qnaErr); }
;try {
// Helium chat — how much to add around a photo so it fills the post's image area (pure; v3.14.221, Hasan: default 4:3 landscape).
// request: { aspectRatio: '4:3', sides: ['top', 'bottom'] | ['left', 'right'] (where the photo may grow), amount: % of the photo per side,
// 0 = until the ratio is reached, split: share of the first side (default half) }. Returns { width, height, x, y (place of the photo), bands: [{ side, x, y, w, h }] } in px,
// or { problem: 'extendReady' | 'extendBlocked' | 'extendTooMuch' | 'extendOneWay' }.
function planLogoRemoverExtend(width, height, request) {
  const [a, b] = String(request.aspectRatio || '4:3').split(':').map(Number);
  const ratio = a > 0 && b > 0 ? a / b : 4 / 3;
  const amount = Math.max(0, Math.min(100, Number(request.amount) || 0)) / 100;
  const wanted = Array.isArray(request.sides) ? request.sides : [];
  let vertical = width / height > ratio;
  if (amount) vertical = wanted.some((side) => side === 'top' || side === 'bottom');
  else if (Math.abs(Math.log(width / height / ratio)) < 0.01) return { problem: 'extendReady' };
  if (amount && vertical && wanted.some((side) => side === 'left' || side === 'right')) return { problem: 'extendOneWay' };
  const sides = (vertical ? ['top', 'bottom'] : ['left', 'right']).filter((side) => wanted.includes(side));
  if (!sides.length) return { problem: 'extendBlocked' };
  const length = vertical ? height : width;
  const total = Math.round(amount ? length * amount * sides.length : (vertical ? width / ratio - height : height * ratio - width));
  if (total < 1) return { problem: 'extendReady' };
  if (total > length * 1.6) return { problem: 'extendTooMuch' }; // more invented than real picture
  const first = sides.length === 2 ? Math.round(total * (request.split || 0.5)) : (sides[0] === 'top' || sides[0] === 'left' ? total : 0);
  const second = total - first;
  const w = vertical ? width : width + total;
  const h = vertical ? height + total : height;
  const bands = [
    vertical ? { side: 'top', x: 0, y: 0, w, h: first } : { side: 'left', x: 0, y: 0, w: first, h },
    vertical ? { side: 'bottom', x: 0, y: first + height, w, h: second } : { side: 'right', x: first + width, y: 0, w: second, h }
  ].filter((band) => band.w > 0 && band.h > 0);
  return { width: w, height: h, x: vertical ? 0 : first, y: vertical ? first : 0, bands };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.planLogoRemoverExtend = planLogoRemoverExtend;
}
if (typeof module !== 'undefined' && module.exports) module.exports = planLogoRemoverExtend;

;if (typeof planLogoRemoverExtend === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'planLogoRemoverExtend')) window.planLogoRemoverExtend = planLogoRemoverExtend; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/plan-logo-remover-extend.js:", qnaErr); }
;try {
// Helium chat — makes a photo larger (more sky / wall / ceiling / floor …) so it fills the post's image area (v3.14.221).
// Nano Banana 3 gets the photo on a larger grey picture and fills the grey; only the added strips are used: the photo itself keeps its
// own pixels, apart from a thin soft seam. request: { aspectRatio, sides, amount, split, instruction,
// completePeople (v3.14.225: the editor asked for it, so a body cut off at the edge is continued; never a face) }. An answer with new people or writing is
// never used; a rejected one is tried once more. Undo gives the photo back (patch.previous). Returns { ok: true | false | null, note }.
async function applyLogoRemoverExtend(item, request, onStage) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const plan = QNA.planLogoRemoverExtend(item.width, item.height, request);
  if (plan.problem) throw Object.assign(new Error(text(plan.problem, { ratio: request.aspectRatio || '4:3' })), { plain: true });
  const { width, height, bands } = plan;
  if (width > 16000 || height > 16000 || width * height > 100e6) throw new Error(text('extendTooBig'));
  const { colorSpace } = item;
  const base = document.createElement('canvas');
  base.width = width;
  base.height = height;
  const baseCtx = base.getContext('2d', { colorSpace });
  baseCtx.fillStyle = '#808080';
  baseCtx.fillRect(0, 0, width, height);
  baseCtx.drawImage(QNA.drawLogoRemoverItem(item, { colorSpace }), plan.x, plan.y);
  const grown = (patches) => Object.assign({}, item, { image: base, width, height, patches });
  const send = QNA.pickLogoRemoverCrop({ x: 0, y: 0, w: 1, h: 1 }, width, height, 0, true);
  const sides = bands.map((band) => band.side);
  let instruction = request.instruction || '';
  let last = null;
  let problem = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (item.removed) throw new Error('removed');
    onStage('extending');
    let answer;
    try {
      answer = await QNA.requestLogoRemover('edit', {
        image: QNA.drawLogoRemoverItem(grown([]), { width: send.sendWidth, height: send.sendHeight }).toDataURL('image/jpeg', 0.95),
        mode: 'extend', sides, instruction, people: request.completePeople === true, aspectRatio: send.aspectRatio, imageSize: '2K'
      });
    } catch (error) {
      if (last) break;
      throw error;
    }
    const picture = await QNA.loadLogoRemoverImage(answer.image);
    const parts = [];
    let mismatch = 0;
    for (const band of bands) {
      // the strip + the part of the photo next to it (to line up position and colours)
      const vertical = band.side === 'top' || band.side === 'bottom';
      const near = Math.round(Math.min(vertical ? item.height : item.width, Math.max(vertical ? band.h : band.w, (vertical ? item.height : item.width) * 0.3)));
      const region = vertical
        ? { x: 0, y: band.side === 'top' ? 0 : band.y - near, w: width, h: band.h + near }
        : { x: band.side === 'left' ? 0 : band.x - near, y: 0, w: band.w + near, h: height };
      const pixels = (source, scaled) => {
        const canvas = document.createElement('canvas');
        canvas.width = region.w;
        canvas.height = region.h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true, colorSpace });
        ctx.imageSmoothingQuality = 'high';
        if (scaled) ctx.drawImage(source, -region.x, -region.y, width, height);
        else ctx.drawImage(source, -region.x, -region.y);
        return ctx.getImageData(0, 0, region.w, region.h);
      };
      const blended = QNA.blendLogoRemoverPatch(pixels(base), pixels(picture, true), { x: band.x - region.x, y: band.y - region.y, w: band.w, h: band.h });
      mismatch = Math.max(mismatch, blended.mismatch);
      const canvas = document.createElement('canvas');
      canvas.width = region.w;
      canvas.height = region.h;
      canvas.getContext('2d', { colorSpace }).putImageData(new ImageData(blended.data, region.w, region.h, { colorSpace }), 0, 0);
      parts.push({ x: region.x, y: region.y, canvas });
    }
    if (mismatch > 30) {
      console.warn('[QNA] logo-remover: extended photo does not line up', mismatch);
      problem = new Error(text('misaligned'));
      continue;
    }
    if (item.removed) throw new Error('removed');
    onStage('checking');
    const patch = { mode: 'extend', parts, people: request.completePeople === true };
    let check = null;
    try {
      check = await QNA.requestLogoRemover('check', {
        before: QNA.drawLogoRemoverItem(item, { maxSide: 1400 }).toDataURL('image/jpeg', 0.92),
        after: QNA.drawLogoRemoverItem(grown([patch]), { maxSide: 1600 }).toDataURL('image/jpeg', 0.92),
        mode: 'extend', sides, instruction: request.instruction || '', people: request.completePeople === true
      });
    } catch (error) {
      console.warn('[QNA] logo-remover: review not available', error);
    }
    if (check && (check.newText || check.newPeople)) {
      problem = new Error(text(check.newPeople ? 'newPeople' : 'newText'));
      instruction = `${request.instruction || ''} (A first try was rejected: it added ${check.newPeople ? (request.completePeople ? 'another person or a face' : 'people or body parts') : 'writing'}.)`.slice(0, 1000);
      continue;
    }
    last = { patch, ok: check ? check.ok : null, note: check ? check.note : '' };
    if (!check || check.ok) break;
    instruction = `${request.instruction || ''} (A first try was rejected: ${check.note})`.slice(0, 1000);
  }
  if (!last) throw problem;
  if (item.removed) throw new Error('removed');
  last.patch.previous = { image: item.image, width: item.width, height: item.height, patches: item.patches };
  Object.assign(item, { image: base, width, height, patches: [last.patch], thumbs: {}, area: null });
  return { ok: last.ok, note: last.note };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverExtend = applyLogoRemoverExtend;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverExtend;

;if (typeof applyLogoRemoverExtend === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLogoRemoverExtend')) window.applyLogoRemoverExtend = applyLogoRemoverExtend; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/apply-logo-remover-extend.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — takes back the last change of a photo, or all of them (all = true). An extended photo gets its old size back.
function undoLogoRemoverPatch(item, all) {
  do {
    const patch = item.patches.pop();
    if (patch && patch.previous) Object.assign(item, patch.previous);
  } while (all && item.patches.length);
  item.thumbs = {};
  item.area = null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.undoLogoRemoverPatch = undoLogoRemoverPatch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = undoLogoRemoverPatch;

;if (typeof undoLogoRemoverPatch === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'undoLogoRemoverPatch')) window.undoLogoRemoverPatch = undoLogoRemoverPatch; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/undo-logo-remover-patch.js:", qnaErr); }
;try {
// Helium chat — the photo that is in the post now → a list item, without a logo scan (v3.14.221). null = the post has no photo.
async function takePostPhotoItem() {
  const url = typeof state !== 'undefined' && state ? state.imageUrl : ''; // state: editor.js
  if (!url) return null;
  const response = await fetch(url);
  if (!response.ok) throw new Error(window.QNA.getLogoRemoverText('offline'));
  const blob = await response.blob();
  const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
  const item = await window.QNA.createLogoRemoverItem(new File([blob], `post-photo.${ext}`, { type: blob.type }));
  item.status = 'fromPost';
  item.postUrl = url;
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.takePostPhotoItem = takePostPhotoItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = takePostPhotoItem;

;if (typeof takePostPhotoItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'takePostPhotoItem')) window.takePostPhotoItem = takePostPhotoItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/take-post-photo-item.js:", qnaErr); }
;try {
// «تحرير النص والصورة مع AI» — a photo uploaded in the upper «الصورة» box → an item of this box, ready for an edit when needed
// (v3.14.226, Hasan). Nothing is scanned or changed by itself. file: as it was uploaded; url: its address in the post (item.postUrl).
async function createPostUploadItem(file, url) {
  let photo = file;
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { // a PDF: the server made a picture of it
    const response = await fetch(url);
    if (!response.ok) throw new Error(window.QNA.getLogoRemoverText('offline'));
    const blob = await response.blob();
    const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
    photo = new File([blob], `${String(file.name || 'photo').replace(/\.[^.]+$/, '')}.${ext}`, { type: blob.type });
  }
  const item = await window.QNA.createLogoRemoverItem(photo);
  item.status = 'fromAbove';
  item.postUrl = url;
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createPostUploadItem = createPostUploadItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createPostUploadItem;

;if (typeof createPostUploadItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createPostUploadItem')) window.createPostUploadItem = createPostUploadItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/create-post-upload-item.js:", qnaErr); }
;try {
// «تحرير النص والصورة مع AI» — edited photos go back to the place of their own originals in a post with several photos; the other
// photos stay (v3.14.226). A photo without an original there is added at the end. Returns how many arrived, or null when none of the
// items belongs to a photo of the post (then the caller sends them as a normal upload). multiImages, state, uploadFile: editor.js.
async function replacePostPhotos(items, stopped) {
  const placeOf = (item) => (item.postUrl ? multiImages.findIndex((one) => one.url === item.postUrl) : -1);
  if (multiImages.length < 2 || !items.some((item) => placeOf(item) >= 0)) return null;
  let arrived = 0;
  for (const item of items) {
    const wasThere = placeOf(item) >= 0;
    const file = await window.QNA.exportLogoRemoverFile(item);
    if (stopped && stopped()) break;
    file.fromAiBox = true;
    const data = await uploadFile(file, { apply: false, noDraft: !(multiImages[placeOf(item)] || {}).active }); // a draft in the bot only for the main photo
    if (stopped && stopped()) break; // new post / list cleared: the photos are closed
    if (!data) continue;
    const place = placeOf(item); // looked up now: the editor may have deleted or moved photos meanwhile
    if (wasThere && place < 0) continue; // deleted from the post during the upload: it stays deleted
    if (place >= 0) multiImages[place] = Object.assign({}, multiImages[place], { url: data.url, name: data.name });
    else multiImages.push({ url: data.url, name: data.name, index: multiImages.length, active: false });
    item.postUrl = data.url;
    item.postEdited = item.patches.length > 0;
    arrived += 1;
    if (place >= 0 && multiImages[place].active) await applyQueuedImage(place);
    else renderMultiImageQueue();
  }
  return arrived;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.replacePostPhotos = replacePostPhotos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = replacePostPhotos;

;if (typeof replacePostPhotos === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'replacePostPhotos')) window.replacePostPhotos = replacePostPhotos; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/replace-post-photos.js:", qnaErr); }
;try {
// «تحرير النص والصورة مع AI» — after items went up as a normal upload: remember which photo of the post each one is (v3.14.226).
// Only when all of them arrived; otherwise the order is not certain and nothing is linked.
function linkPostPhotos(items, before) {
  if (!state.imageUrl || state.imageUrl === before) return;
  const link = (item, url) => { item.postUrl = url; item.postEdited = item.patches.length > 0; };
  if (items.length === 1 && multiImages.length < 2) link(items[0], state.imageUrl);
  else if (multiImages.length === items.length) items.forEach((item, index) => link(item, multiImages[index].url));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.linkPostPhotos = linkPostPhotos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = linkPostPhotos;

;if (typeof linkPostPhotos === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'linkPostPhotos')) window.linkPostPhotos = linkPostPhotos; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/link-post-photos.js:", qnaErr); }
;try {
// «تحرير النص والصورة مع AI» — does the post already show this photo exactly as it is here (unedited)? Then «إدراج في المنشور» has nothing
// to do and stays grey; it becomes active with the first edit (v3.14.226, Hasan). item: a photo or one version of it. state, multiImages: editor.js.
function isPhotoAlreadyInPost(item) {
  if (!item.postUrl || item.patches.length || item.postEdited) return false; // postEdited: the post shows an edited version of it
  return state.imageUrl === item.postUrl || multiImages.some((one) => one.url === item.postUrl);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isPhotoAlreadyInPost = isPhotoAlreadyInPost;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isPhotoAlreadyInPost;

;if (typeof isPhotoAlreadyInPost === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isPhotoAlreadyInPost')) window.isPhotoAlreadyInPost = isPhotoAlreadyInPost; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/is-photo-already-in-post.js:", qnaErr); }
;try {
// Helium chat — «التمهيدي» suggestions as chat lines, each with its own «تطبيق» button (v3.14.222). The editor may switch between them:
// group.known = subtitles that a suggestion may replace (the one Helium saw and the suggestions themselves).
async function suggestPostT2(texts, message, history) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const { options } = await QNA.requestLogoRemover('suggest-t2', { texts, message, history });
  if (!options.length) return [{ role: 'helium', text: text('noT2Options') }];
  const group = { known: [texts.t2].concat(options.map((option) => option.text)) };
  return options.map((option) => ({
    role: 'helium',
    text: `${text('t2From')}: ${option.kind ? `${text(option.kind)} · ${option.source}` : text(option.source === 'editor' ? 'fromEditor' : 'fromHeadline')}`,
    links: option.url ? [{ title: option.source, url: option.url }] : [],
    proposal: { t2: option.text },
    expected: texts,
    group
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.suggestPostT2 = suggestPostT2;
}
if (typeof module !== 'undefined' && module.exports) module.exports = suggestPostT2;

;if (typeof suggestPostT2 === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'suggestPostT2')) window.suggestPostT2 = suggestPostT2; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/suggest-post-t2.js:", qnaErr); }
;try {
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

;if (typeof listLogoRemoverModes === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listLogoRemoverModes')) window.listLogoRemoverModes = listLogoRemoverModes; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/list-logo-remover-modes.js:", qnaErr); }
;try {
// Helium chat — which part of a photo stays when big empty areas (sky, wall, ceiling, ground, street) are cut off (pure; v3.14.223, Hasan).
// request: { aspectRatio, crop, keep, sides } — crop = the frame Helium proposes, keep = everything important, both shares { x, y, w, h }.
// The frame always contains keep and grows inside the real photo towards the ratio, so as little as possible has to be added by AI.
// Returns { x, y, w, h (px), done (the ratio is reached) } or null = nothing worth cutting.
function planLogoRemoverTrim(width, height, request) {
  const { crop, keep } = request;
  if (!crop || !keep) return null;
  const [a, b] = String(request.aspectRatio || '4:3').split(':').map(Number);
  const ratio = a > 0 && b > 0 ? a / b : 4 / 3;
  const x0 = Math.max(0, Math.floor(Math.min(crop.x, keep.x) * width));
  const y0 = Math.max(0, Math.floor(Math.min(crop.y, keep.y) * height));
  const x1 = Math.min(width, Math.ceil(Math.max(crop.x + crop.w, keep.x + keep.w) * width));
  const y1 = Math.min(height, Math.ceil(Math.max(crop.y + crop.h, keep.y + keep.h) * height));
  if (!(x1 > x0 && y1 > y0)) return null;
  // smallest frame of the ratio around it, not smaller than the post is wide (1080 px)
  const wide = Math.max(x1 - x0, (y1 - y0) * ratio, Math.min(width, 1080));
  let w = Math.min(width, Math.round(wide));
  let h = Math.min(height, Math.round(wide / ratio));
  // only cut (sides = []): when the ratio leaves most of the empty area in, the shape may differ from it
  if (request.sides && !request.sides.length && w * h > width * height * 0.75) {
    w = Math.max(x1 - x0, Math.min(width, 1080));
    h = y1 - y0;
  }
  if (w * h > width * height * 0.92) return null;
  const place = (from, to, size, full) => Math.max(0, Math.min(full - size, Math.round((from + to - size) / 2)));
  return { x: place(x0, x1, w, width), y: place(y0, y1, h, height), w, h, done: Math.abs(Math.log(w / h / ratio)) < 0.01 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.planLogoRemoverTrim = planLogoRemoverTrim;
}
if (typeof module !== 'undefined' && module.exports) module.exports = planLogoRemoverTrim;

;if (typeof planLogoRemoverTrim === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'planLogoRemoverTrim')) window.planLogoRemoverTrim = planLogoRemoverTrim; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/plan-logo-remover-trim.js:", qnaErr); }
;try {
// Helium chat — makes a photo fit the post's image area (v3.14.223): big empty areas are cut off first, and only what is then still
// missing is added by AI (apply-logo-remover-extend.js). Helium compares before / after the cut; something important lost → no cut.
// One undo gives the whole photo back. Returns { ok, note, trimmed, extended, problem (why nothing was added) }.
async function applyLogoRemoverFit(item, request, onStage) {
  const QNA = window.QNA;
  const extend = async (target) => Object.assign({ extended: true }, await QNA.applyLogoRemoverExtend(target, request, onStage));
  const onlyCut = !request.sides.length;
  const stop = (words) => { throw Object.assign(new Error(words), { plain: true }); }; // shown to the editor as it is
  const frame = request.amount ? null : QNA.planLogoRemoverTrim(item.width, item.height, request);
  if (!frame && onlyCut) stop(QNA.getLogoRemoverText('nothingToTrim'));
  if (!frame) return extend(item);
  const canvas = QNA.drawLogoRemoverItem(item, { region: { x: frame.x, y: frame.y, w: frame.w, h: frame.h }, colorSpace: item.colorSpace });
  const previous = { image: item.image, width: item.width, height: item.height, patches: item.patches };
  const cut = Object.assign({}, item, { image: canvas, width: frame.w, height: frame.h, patches: [], thumbs: {}, area: null });
  Object.defineProperty(cut, 'removed', { enumerable: true, get: () => item.removed }); // a cleared list also stops the paid work here
  onStage('trimming');
  let check = null;
  try {
    check = await QNA.requestLogoRemover('check', {
      before: QNA.drawLogoRemoverItem(item, { maxSide: 1400 }).toDataURL('image/jpeg', 0.92),
      after: QNA.drawLogoRemoverItem(cut, { maxSide: 1400 }).toDataURL('image/jpeg', 0.92), mode: 'trim'
    });
  } catch (error) {
    console.warn('[QNA] logo-remover: review not available', error);
  }
  if (item.removed) throw new Error('removed');
  if (check && !check.ok) {
    console.warn('[QNA] logo-remover: cut refused', check.note);
    if (onlyCut) stop(QNA.getLogoRemoverText('trimRefused', { note: check.note }));
    return extend(item);
  }
  let result = { ok: check ? true : null, note: '' };
  let patch = { mode: 'trim', parts: [] };
  let problem = '';
  if (!frame.done && !onlyCut) { // no sides = only cut (asked so, or people at the edges)
    try {
      const added = await extend(cut);
      result = Object.assign(added, { ok: added.ok === false ? false : (check ? added.ok : null) });
      [patch] = cut.patches;
    } catch (error) { // the cut itself is good: keep it and say what is missing
      if (item.removed) throw error;
      console.warn('[QNA] logo-remover: cut kept, not extended', error);
      problem = error.message;
    }
  }
  patch.previous = previous;
  Object.assign(item, { image: cut.image, width: cut.width, height: cut.height, patches: [patch], thumbs: {}, area: null });
  return Object.assign(result, { trimmed: true, problem });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverFit = applyLogoRemoverFit;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverFit;

;if (typeof applyLogoRemoverFit === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLogoRemoverFit')) window.applyLogoRemoverFit = applyLogoRemoverFit; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/apply-logo-remover-fit.js:", qnaErr); }
;try {
// Helium chat — faces stay the photo's own pixels when a body or clothes are edited on request (pure; v3.14.225, Hasan).
// data = RGBA of the patch (width × height, changed in place); faces = boxes { x, y, w, h } in px of the patch. The patch becomes
// transparent in the shape of every face (hair, ears and chin included), with a soft edge outside it.
function protectLogoRemoverFaces(data, width, height, faces) {
  faces.forEach((face) => {
    const cx = face.x + face.w / 2;
    const cy = face.y + face.h / 2;
    const rx = Math.max(1, face.w * 0.53);
    const ry = Math.max(1, face.h * 0.52);
    const soft = 1.07;
    for (let y = Math.max(0, Math.floor(cy - ry * soft)); y < Math.min(height, Math.ceil(cy + ry * soft)); y += 1) {
      const power = y < cy ? 6 : 2.3; // hair, forehead and ears: almost the whole box; below them the round of the jaw (a collar stays free)
      for (let x = Math.max(0, Math.floor(cx - rx * soft)); x < Math.min(width, Math.ceil(cx + rx * soft)); x += 1) {
        const far = (Math.abs((x - cx) / rx) ** power + Math.abs((y - cy) / ry) ** power) ** (1 / power);
        if (far < soft) {
          const at = (y * width + x) * 4 + 3;
          data[at] = far <= 1 ? 0 : Math.round(data[at] * (far - 1) / (soft - 1));
        }
      }
    }
  });
  return data;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.protectLogoRemoverFaces = protectLogoRemoverFaces;
}
if (typeof module !== 'undefined' && module.exports) module.exports = protectLogoRemoverFaces;

;if (typeof protectLogoRemoverFaces === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'protectLogoRemoverFaces')) window.protectLogoRemoverFaces = protectLogoRemoverFaces; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/protect-logo-remover-faces.js:", qnaErr); }
;try {
// Helium chat — «ضع الشخص وسط الصورة» (pure; v3.14.225, Hasan): the frame that puts request.center (share of the width) in its middle.
// The far side is cut off, and what the photo does not have on the near side is added by AI afterwards. Full height, unless the photo is
// taller than the shape: then crop + keep (shares) decide which part of the height stays.
// Returns { x, y, w, h (the part of the photo that stays, px), sides, split (share of the first side) } or null = it is in the middle already.
function planLogoRemoverCenter(width, height, request) {
  const [a, b] = String(request.aspectRatio || '4:3').split(':').map(Number);
  const ratio = a > 0 && b > 0 ? a / b : 4 / 3;
  let y = 0;
  let h = height;
  const boxes = [request.crop, request.keep].filter(Boolean);
  if (width / height < ratio && boxes.length) {
    const top = Math.min(...boxes.map((box) => box.y)) * height;
    const bottom = Math.max(...boxes.map((box) => box.y + box.h)) * height;
    h = Math.min(height, Math.round(Math.max(bottom - top, width / ratio)));
    y = Math.max(0, Math.min(height - h, Math.round((top + bottom - h) / 2)));
  }
  const full = Math.round(h * ratio);
  const left = Math.round(request.center * width - full / 2); // left edge of the new frame; negative = missing there
  const missing = { left: Math.max(0, -left), right: Math.max(0, left + full - width) };
  if (Math.abs(left) < full * 0.02 && Math.abs(left + full - width) < full * 0.02 && h > height * 0.98) return null;
  ['left', 'right'].forEach((side) => { if (missing[side] < full * 0.01) missing[side] = 0; });
  const x = Math.max(0, left);
  const sides = ['left', 'right'].filter((side) => missing[side]);
  return { x, y, w: Math.min(width, left + full) - x, h, sides, split: sides.length === 2 ? missing.left / (missing.left + missing.right) : 0.5 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.planLogoRemoverCenter = planLogoRemoverCenter;
}
if (typeof module !== 'undefined' && module.exports) module.exports = planLogoRemoverCenter;

;if (typeof planLogoRemoverCenter === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'planLogoRemoverCenter')) window.planLogoRemoverCenter = planLogoRemoverCenter; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/plan-logo-remover-center.js:", qnaErr); }
;try {
// Helium chat — «ضع الشخص وسط الصورة» (v3.14.225): cuts the far side, then adds the near side by AI (apply-logo-remover-extend.js; a person
// cut off there is completed because the editor asked for it). The photo's own pixels, faces too, stay as they are. When the near side
// cannot be added, nothing changes. One undo gives the photo back. Returns { ok, note, extended, centered }.
async function applyLogoRemoverCenter(item, request, onStage) {
  const QNA = window.QNA;
  const frame = QNA.planLogoRemoverCenter(item.width, item.height, request);
  if (!frame) throw Object.assign(new Error(QNA.getLogoRemoverText('centeredAlready')), { plain: true });
  const canvas = QNA.drawLogoRemoverItem(item, { region: { x: frame.x, y: frame.y, w: frame.w, h: frame.h }, colorSpace: item.colorSpace });
  const previous = { image: item.image, width: item.width, height: item.height, patches: item.patches };
  const cut = Object.assign({}, item, { image: canvas, width: frame.w, height: frame.h, patches: [], thumbs: {}, area: null });
  Object.defineProperty(cut, 'removed', { enumerable: true, get: () => item.removed }); // a cleared list also stops the paid work here
  let result = { ok: true, note: '' };
  let patch = { mode: 'trim', parts: [] };
  if (frame.sides.length) {
    const added = Object.assign({}, request, { sides: frame.sides, split: frame.split, amount: 0 });
    result = Object.assign({ extended: true }, await QNA.applyLogoRemoverExtend(cut, added, onStage));
    [patch] = cut.patches;
  }
  if (item.removed) throw new Error('removed');
  patch.previous = previous;
  Object.assign(item, { image: cut.image, width: cut.width, height: cut.height, patches: [patch], thumbs: {}, area: null });
  return Object.assign(result, { centered: true });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverCenter = applyLogoRemoverCenter;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverCenter;

;if (typeof applyLogoRemoverCenter === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLogoRemoverCenter')) window.applyLogoRemoverCenter = applyLogoRemoverCenter; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/apply-logo-remover-center.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — every version of a photo, oldest first: the original, after each edit, and the photo as it is now (the item itself).
// Older ones are light copies that can be drawn and exported like an item (v3.14.225, Hasan: use any version in the post).
function listLogoRemoverVersions(item) {
  const versions = [item];
  let { image, width, height, patches } = item;
  while (patches.length) {
    const last = patches[patches.length - 1];
    if (last.previous) ({ image, width, height, patches } = last.previous); // before it changed its size
    else patches = patches.slice(0, -1);
    versions.unshift(Object.assign({}, item, { image, width, height, patches, thumbs: {}, area: null }));
  }
  return versions;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listLogoRemoverVersions = listLogoRemoverVersions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listLogoRemoverVersions;

;if (typeof listLogoRemoverVersions === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listLogoRemoverVersions')) window.listLogoRemoverVersions = listLogoRemoverVersions; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/list-logo-remover-versions.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — one chat message about one photo, or with no photo open (item.free).
// list: { full(): message or '', add(newItem) } for generated images (v3.14.217); { applyTexts(texts, expected), undoTexts() } for the
// post texts: both return the chat words (v3.14.220). Every message carries the texts and a picture of the finished post. Helium answers and may ask for an edit, which runs at once on its box only.
// list.scope (v3.14.241): 'photo' = «تحرير الصورة AI» (pictures only), 'text' = «تحرير النص AI» (post texts only, no photo).
// With no photo open Helium may ask for the photo of the post (openPostPhoto): it is opened and gets the same message (v3.14.221).
async function sendLogoRemoverChat(item, message, refresh, list) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const say = (words) => item.messages.push({ role: 'helium', text: words });
  const setStatus = (status, values) => { item.status = status; item.statusValues = values || null; refresh(); };
  const history = item.messages.slice(-10).map((line) => ({ role: line.role, text: line.text + (line.proposal ? `\nSuggested texts: ${JSON.stringify(line.proposal)}` : '') }));
  const before = [item.status, item.statusValues];
  item.messages.push({ role: 'user', text: message });
  QNA.logLogoRemoverActivity('chat_user', item, { detail: message });
  item.busy = true;
  item.thinking = true;
  refresh();
  let opened = null;
  try {
    const texts = QNA.readPostTexts();
    const labels = QNA.getPostTextLabels(); // as they are now: the template may change before the answer
    const preview = await QNA.capturePostPreview();
    if (item.removed) return;
    const answer = await QNA.requestLogoRemover('chat', {
      image: item.free ? '' : QNA.drawLogoRemoverItem(item, { maxSide: 1600 }).toDataURL('image/jpeg', 0.92),
      scope: list.scope, message, history, area: item.area, name: item.name, edited: item.patches.length, texts, labels, preview,
      size: item.free ? null : { width: item.width, height: item.height }, postPhoto: Boolean(item.free && list.hasPostPhoto && list.hasPostPhoto())
    });
    item.thinking = false;
    const isTextJob = ['checkPost', 'undoText', 'suggestT2'].includes(answer.action);
    if (list.scope && isTextJob !== (list.scope === 'text')) answer.action = 'none'; // the server keeps to the box too; this is for the minutes of an update
    if (list.scope === 'photo') answer.texts = null;
    if (item.removed) return; // cleared / new post while Helium was answering: no paid work
    const full = answer.action === 'generate' ? list.full() : '';
    say(full || answer.reply);
    QNA.logLogoRemoverActivity('chat_helium', item, { detail: full || answer.reply });
    if (answer.texts && answer.applyTexts) say(list.applyTexts(answer.texts, texts, labels));
    else if (answer.texts) item.messages.push({ role: 'helium', text: text('textsSuggested'), proposal: answer.texts, expected: texts, labels });
    if (answer.newNumbers && answer.newNumbers.length) say(text('newNumbers', { numbers: answer.newNumbers.join('، ') }));
    if (full) return; // no room in the list: nothing paid
    if (answer.action === 'generate') {
      setStatus('generating');
      const made = await QNA.createLogoRemoverGeneratedItem(answer);
      if (item.removed) { if (made.image && made.image.close) made.image.close(); return; }
      made.messages = [{ role: 'user', text: message }, { role: 'helium', text: answer.reply }];
      item.status = before[0];
      item.statusValues = before[1];
      say(text('generatedReady'));
      list.add(made);
      QNA.logLogoRemoverActivity('image_generated', made, { detail: `${made.width}×${made.height} — ${answer.instruction}` });
    } else if (answer.action === 'undoText') {
      say(list.undoTexts());
    } else if (answer.action === 'suggestT2') {
      item.checkingPost = 'suggestingT2';
      refresh();
      const lines = await QNA.suggestPostT2(QNA.readPostTexts(), message, history);
      if (item.removed) return;
      item.messages.push(...lines);
      QNA.logLogoRemoverActivity('t2_suggested', null, { detail: lines.map((line) => (line.proposal ? line.proposal.t2 : line.text)).join(' | ') });
    } else if (answer.action === 'checkPost') {
      item.checkingPost = 'checkingPost';
      refresh();
      const now = QNA.readPostTexts(); // with the edit made just now
      const line = await QNA.checkPostOfficialSources(now, answer.texts && answer.applyTexts ? await QNA.capturePostPreview() : preview);
      if (item.removed) return;
      item.messages.push(line);
      QNA.logLogoRemoverActivity('post_checked', null, { detail: line.text });
    } else if (answer.action === 'undo') {
      if (item.patches.length) { QNA.undoLogoRemoverPatch(item); setStatus(item.patches.length ? 'edited' : (item.generated ? 'generated' : 'original')); QNA.logLogoRemoverActivity('undo', item); } else say(text('nothingToUndo'));
    } else if (answer.action === 'openPostPhoto') {
      const known = list.postPhotoItem(); // uploaded above → already in the list
      const problem = known ? '' : list.full();
      if (problem) { say(problem); return; }
      const taken = known || await QNA.takePostPhotoItem();
      if (item.removed) return;
      if (taken && !known && list.full()) say(list.full());
      else if (taken) { list.add(taken); opened = taken; } else say(text('noPostPhoto'));
    } else if (['logo', 'edit', 'scene', 'extend'].includes(answer.action)) {
      const result = answer.action === 'extend' ? await QNA[answer.extend.center === null || answer.extend.center === undefined ? 'applyLogoRemoverFit' : 'applyLogoRemoverCenter'](item, Object.assign({ instruction: answer.instruction }, answer.extend), setStatus) : await QNA.applyLogoRemoverEdit(item, { box: answer.box, mode: answer.action, instruction: answer.instruction, people: answer.people, faces: answer.faces }, setStatus);
      item.area = null;
      const end = result.ok === false ? ['review', { note: result.note }] : [result.ok === null ? 'unchecked' : ({ logo: 'done', scene: 'scene', extend: result.extended ? 'extended' : 'trimmed' }[answer.action] || 'edited')];
      if (result.centered && result.ok) end[0] = 'centered';
      if (result.ok && (item.patches.slice(-1)[0] || {}).people) end[0] = 'peopleEdited'; // looked at by the editor, never approved by itself
      setStatus(end[0], end[1]);
      say(text(end[0], end[1]));
      if (result.trimmed && (result.extended || !result.ok)) say(text('trimmedToo'));
      if (result.problem) say(text('notExtended', { error: result.problem }));
      QNA.logLogoRemoverResult(item, answer.action, answer.instruction);
    }
  } catch (error) {
    console.warn('[QNA] logo-remover chat failed', error);
    say(error.plain ? error.message : text('failed', { error: error.message }));
    QNA.logLogoRemoverActivity('failed', item, { detail: error.message });
    item.status = before[0];
    item.statusValues = before[1];
  } finally {
    item.checkingPost = false;
    item.busy = false;
    item.thinking = false;
    refresh();
  }
  if (opened) await sendLogoRemoverChat(opened, message, refresh, list);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendLogoRemoverChat = sendLogoRemoverChat;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendLogoRemoverChat;

;if (typeof sendLogoRemoverChat === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'sendLogoRemoverChat')) window.sendLogoRemoverChat = sendLogoRemoverChat; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/send-logo-remover-chat.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — the finished photo as a File: full size, same format as the upload. Without any edit → the uploaded file itself.
async function exportLogoRemoverFile(item) {
  if (!item.patches.length) return item.file;
  const canvas = window.QNA.drawLogoRemoverItem(item, { colorSpace: item.colorSpace });
  const save = (quality) => new Promise((resolve) => canvas.toBlob(resolve, item.type, quality));
  let blob = await save(1); // top quality, so the untouched part stays as close to the upload as JPEG allows
  if (blob && blob.size > 25 * 1024 * 1024) blob = await save(0.95); // the post takes photos up to 30 MB
  if (!blob) throw new Error('export failed');
  const dot = item.name.lastIndexOf('.');
  const base = dot > 0 ? item.name.slice(0, dot) : item.name;
  const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
  const modes = window.QNA.listLogoRemoverModes(item);
  const suffix = item.generated || modes.includes('scene') || modes.includes('extend') || modes.includes('people') ? 'ai-edited' : (modes.every((mode) => mode === 'trim') ? 'cropped' : 'no-logo');
  return new File([blob], `${base}-${suffix}.${ext}`, { type: blob.type });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.exportLogoRemoverFile = exportLogoRemoverFile;
}
if (typeof module !== 'undefined' && module.exports) module.exports = exportLogoRemoverFile;

;if (typeof exportLogoRemoverFile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportLogoRemoverFile')) window.exportLogoRemoverFile = exportLogoRemoverFile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/export-logo-remover-file.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — saves the finished photo on the editor's computer.
async function downloadLogoRemoverItem(item) {
  const file = await window.QNA.exportLogoRemoverFile(item);
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.downloadLogoRemoverItem = downloadLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = downloadLogoRemoverItem;

;if (typeof downloadLogoRemoverItem === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'downloadLogoRemoverItem')) window.downloadLogoRemoverItem = downloadLogoRemoverItem; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/download-logo-remover-item.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — the photo in a large window: every version (قبل, each edit, بعد) with «إدراج في المنشور» for the one on screen;
// dragging on the current version marks an area (for the chat or for removing a logo there).
// actions: { removeMarked(item), insert(version), refresh() }; options: { first: true = open on «قبل» }. Returns { close }.
function openLogoRemoverViewer(item, actions, options) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const make = (tag, className, words) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (words) node.textContent = words;
    if (tag === 'button') node.type = 'button';
    return node;
  };
  document.querySelectorAll('.logo-remover-viewer').forEach((old) => (old.closeViewer ? old.closeViewer() : old.remove()));
  const layer = make('div', 'logo-remover-viewer');
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-label', item.name);
  const bar = make('div', 'logo-remover-viewer__bar');
  const versions = QNA.listLogoRemoverVersions(item);
  const last = versions.length - 1;
  const tabs = versions.map((version, index) => make('button', 'logo-remover__btn', index === 0 ? text('before') : (index === last ? text('after') : text('editNumber', { n: index }))));
  tabs.forEach((tab, index) => { tab.dataset.version = index; tab.hidden = !last; });
  const insert = make('button', 'logo-remover__btn logo-remover__btn--main', text('insert'));
  insert.dataset.action = 'insert-version';
  insert.disabled = Boolean(item.busy);
  let current = last;
  const removeMarked = make('button', 'logo-remover__btn logo-remover__btn--main', text('removeMarked'));
  const hint = make('span', 'logo-remover-viewer__hint');
  const close = make('button', 'logo-remover__btn', text('close'));
  bar.append(...tabs, insert, removeMarked, hint, close);
  const frame = make('div', 'logo-remover-viewer__frame');
  const box = make('div', 'logo-remover-viewer__box');
  frame.append(box);
  const stage = make('div', 'logo-remover-viewer__stage');
  stage.append(frame);
  layer.append(bar, stage);
  document.body.appendChild(layer);

  const show = (index) => {
    current = index;
    const takes = window.QNA.doesPostTakePhotos();
    insert.disabled = Boolean(item.busy) || !takes || window.QNA.isPhotoAlreadyInPost(versions[index]);
    insert.title = insert.disabled && !item.busy ? text(takes ? 'alreadyInPost' : 'noPhotoPlace') : '';
    const canvas = QNA.drawLogoRemoverItem(versions[index], { maxSide: 2400 });
    const old = frame.querySelector('canvas');
    if (old) old.remove();
    frame.prepend(canvas);
    tabs.forEach((tab, at) => tab.classList.toggle('is-active', at === index));
    frame.classList.toggle('is-old', index !== last);
    drawBox();
  };
  const drawBox = () => {
    const area = current === last ? item.area : null; // an area counts for the photo as it is now
    box.hidden = !area;
    removeMarked.hidden = !area;
    hint.textContent = area ? text('marked') : (current === last ? text('markHint') : '');
    if (area) Object.assign(box.style, { left: `${area.x * 100}%`, top: `${area.y * 100}%`, width: `${area.w * 100}%`, height: `${area.h * 100}%` });
  };
  let start = null;
  const at = (event) => {
    const r = frame.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (event.clientY - r.top) / r.height)) };
  };
  frame.addEventListener('pointerdown', (event) => {
    if (item.busy || current !== last) return;
    event.preventDefault();
    start = at(event);
    item.area = null;
    frame.setPointerCapture(event.pointerId);
  });
  frame.addEventListener('pointermove', (event) => {
    if (!start) return;
    const p = at(event);
    item.area = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    drawBox();
  });
  const end = () => {
    if (!start) return;
    start = null;
    if (item.area && (item.area.w < 0.02 || item.area.h < 0.02)) item.area = null; // a click clears the area
    drawBox();
    actions.refresh();
  };
  frame.addEventListener('pointerup', end);
  frame.addEventListener('pointercancel', end);
  const onKey = (event) => { if (event.key === 'Escape') shut(); };
  const shut = () => { document.removeEventListener('keydown', onKey); layer.remove(); };
  layer.closeViewer = shut;
  document.addEventListener('keydown', onKey);
  tabs.forEach((tab, index) => tab.addEventListener('click', () => show(index)));
  insert.addEventListener('click', () => { shut(); actions.insert(versions[current]); });
  close.addEventListener('click', shut);
  removeMarked.addEventListener('click', () => { shut(); actions.removeMarked(item); });
  layer.addEventListener('click', (event) => { if (event.target === stage) shut(); });
  show(options && options.first ? 0 : last);
  return { close: shut };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openLogoRemoverViewer = openLogoRemoverViewer;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openLogoRemoverViewer;

;if (typeof openLogoRemoverViewer === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'openLogoRemoverViewer')) window.openLogoRemoverViewer = openLogoRemoverViewer; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/open-logo-remover-viewer.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — draws the photo cards. actions: { select, approve(item, yes), open(item, side), insert, download, undo, retry, fit, remove } (each gets the item).
function renderLogoRemoverList(container, items, selectedId, actions) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const button = (label, action, item, options) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `logo-remover__btn${options && options.main ? ' logo-remover__btn--main' : ''}`;
    node.textContent = label;
    node.dataset.action = action;
    node.disabled = Boolean(item.busy || item.status === 'waiting');
    if (action === 'insert' && !QNA.doesPostTakePhotos()) { node.disabled = true; node.title = text('noPhotoPlace'); }
    else if (action === 'insert' && QNA.isPhotoAlreadyInPost(item)) { node.disabled = true; node.title = text('alreadyInPost'); }
    node.addEventListener('click', (event) => { event.stopPropagation(); actions[action](item, options && options.side); });
    return node;
  };
  container.replaceChildren(...items.map((item) => {
    const card = document.createElement('div');
    card.className = 'logo-remover__card';
    card.classList.toggle('is-selected', item.id === selectedId);
    card.dataset.itemId = item.id;
    card.dataset.status = item.status;
    card.addEventListener('click', () => actions.select(item));

    let first = item; // «قبل» = the photo before it changed its size
    while (first.patches[0] && first.patches[0].previous) first = first.patches[0].previous;
    const modes = QNA.listLogoRemoverModes(item);
    const shots = document.createElement('div');
    shots.className = 'logo-remover__shots';
    (item.patches.length ? ['before', 'after'] : ['before']).forEach((side) => {
      const original = side === 'before';
      if (!item.thumbs[side]) item.thumbs[side] = QNA.drawLogoRemoverItem(original ? first : item, { original, maxSide: 480 }).toDataURL('image/jpeg', 0.85);
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = item.thumbs[side];
      image.alt = `${item.name} — ${text(side)}`;
      image.addEventListener('click', () => { if (!item.busy && item.status !== 'waiting') actions.open(item, side); });
      const enlarge = button('🔍', 'open', item, { side });
      enlarge.classList.add('logo-remover__enlarge');
      enlarge.title = text('open');
      enlarge.setAttribute('aria-label', `${text('open')} — ${text(side)}`);
      figure.append(image, enlarge);
      if (item.patches.length) {
        const caption = document.createElement('figcaption');
        caption.textContent = text(side);
        figure.append(caption);
      }
      shots.append(figure);
    });

    const name = document.createElement('div');
    name.className = 'logo-remover__name';
    name.textContent = item.name;
    name.dir = 'auto';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'logo-remover__x';
    close.textContent = '✕';
    close.title = text('remove');
    close.setAttribute('aria-label', text('remove'));
    close.disabled = item.busy;
    close.addEventListener('click', (event) => { event.stopPropagation(); actions.remove(item); });
    const head = document.createElement('div');
    head.className = 'logo-remover__head';
    head.append(name, close);

    const status = document.createElement('div');
    status.className = 'logo-remover__status';
    status.setAttribute('role', 'status');
    status.textContent = text(item.status, item.statusValues);
    if (item.others.length && !item.busy) status.append(document.createElement('br'), text('others', { names: item.others.join('، ') }));

    if (item.generated) status.append(document.createElement('br'), text('generatedNote'), ...(item.textUnchecked ? [document.createElement('br'), text('textNotChecked')] : []));
    else if (modes.includes('people')) status.append(document.createElement('br'), text('peopleNote'));
    else if (modes.includes('scene')) status.append(document.createElement('br'), text('aiNote'));
    else if (modes.includes('extend')) status.append(document.createElement('br'), text('extendNote'));

    const row = document.createElement('div');
    row.className = 'logo-remover__row';
    row.append(button(text('insert'), 'insert', item, { main: true }), button(text('download'), 'download', item));
    if (item.patches.length) row.append(button(text('undo'), 'undo', item));
    if (['failed', 'review', 'noLogo', 'original', 'fromPost', 'fromAbove'].includes(item.status)) row.append(button(text(['fromPost', 'fromAbove'].includes(item.status) ? 'removeLogo' : 'retry'), 'retry', item));
    row.append(button(text('extend'), 'fit', item)); // beside «إزالة شعار قنا» (v3.14.231, Hasan)
    const approve = document.createElement('label');
    approve.className = 'logo-remover__approve';
    const tick = document.createElement('input');
    tick.type = 'checkbox';
    tick.checked = QNA.isLogoRemoverItemApproved(item);
    tick.disabled = Boolean(item.busy || item.status === 'waiting');
    tick.addEventListener('change', () => actions.approve(item, tick.checked));
    approve.addEventListener('click', (event) => event.stopPropagation());
    approve.append(tick, text('approve'));
    card.append(head, shots, status, approve, row);
    return card;
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderLogoRemoverList = renderLogoRemoverList;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderLogoRemoverList;

;if (typeof renderLogoRemoverList === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderLogoRemoverList')) window.renderLogoRemoverList = renderLogoRemoverList; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/render-logo-remover-list.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — is this photo approved for the post (v3.14.218, Hasan)? The user's tick wins; without one, clean results are
// approved and photos that need a look (check failed / not done, logo over a face, body made by AI, error) are not. A photo still in work never is.
function isLogoRemoverItemApproved(item) {
  if (item.busy || item.status === 'waiting') return false;
  const tick = item.approved; // { yes, status, patch }: counts only for the result it was given for; edited again → decide again
  if (tick && tick.status === item.status && tick.patch === (item.patches || []).slice(-1)[0]) return tick.yes;
  const modes = typeof window !== 'undefined' ? window.QNA.listLogoRemoverModes : require('./list-logo-remover-modes');
  if (modes(Object.assign({ patches: [] }, item)).includes('people')) return false; // also after a later edit or an undo
  return ['done', 'noLogo', 'edited', 'scene', 'generated', 'extended', 'trimmed', 'centered'].includes(item.status);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLogoRemoverItemApproved = isLogoRemoverItemApproved;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isLogoRemoverItemApproved;

;if (typeof isLogoRemoverItemApproved === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isLogoRemoverItemApproved')) window.isLogoRemoverItemApproved = isLogoRemoverItemApproved; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/is-logo-remover-item-approved.js:", qnaErr); }
;try {
// «إزالة شعار قنا» — sends the approved photos (one or more) up to the main upload box, like a normal upload (v3.14.218, Hasan):
// first = main image, the others = secondary image-only posts. They replace the images that are there now, except in a post with several
// photos that holds their originals: there each one replaces only its own original (v3.14.226). Returns how many were sent.
// stopped(): true when the list was cleared meanwhile → nothing is sent.
async function sendApprovedLogoRemoverItems(items, stopped) {
  const QNA = window.QNA;
  if (typeof window.uploadFiles !== 'function') throw new Error('uploadFiles missing');
  const placed = await QNA.replacePostPhotos(items, stopped);
  if (placed !== null) return placed;
  const files = [];
  for (const item of items) {
    const file = await QNA.exportLogoRemoverFile(item);
    // two photos may have the same name and size: a different time keeps the editor from taking them for one file
    files.push(Object.assign(new File([file], file.name, { type: file.type, lastModified: Date.now() + files.length }), { fromAiBox: true }));
  }
  if (!files.length || (stopped && stopped())) return 0;
  const before = state.imageUrl;
  await window.uploadFiles(files, { append: false });
  QNA.linkPostPhotos(items, before);
  return files.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendApprovedLogoRemoverItems = sendApprovedLogoRemoverItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendApprovedLogoRemoverItems;

;if (typeof sendApprovedLogoRemoverItems === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'sendApprovedLogoRemoverItems')) window.sendApprovedLogoRemoverItems = sendApprovedLogoRemoverItems; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/send-approved-logo-remover-items.js:", qnaErr); }
;try {
// «تحرير النص والصورة مع AI» — the photos that «إزالة شعار قنا من كل الصور» works on (v3.14.232, Hasan): not yet checked for the logo and
// without any edit, so nothing already done is lost. Photos in work, AI-made or already checked are left out.
function listPhotosForLogoRemoval(items) {
  return items.filter((item) => !item.busy && !item.generated && !item.patches.length && ['fromAbove', 'fromPost', 'original', 'failed'].includes(item.status));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listPhotosForLogoRemoval = listPhotosForLogoRemoval;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listPhotosForLogoRemoval;

;if (typeof listPhotosForLogoRemoval === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listPhotosForLogoRemoval')) window.listPhotosForLogoRemoval = listPhotosForLogoRemoval; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/list-photos-for-logo-removal.js:", qnaErr); }
;try {
// «تحرير الصورة AI» and «تحرير النص AI» — minimized (only the title, the default) or maximized (v3.14.228, Hasan). Only hides the content: photos,
// chat and running edits stay as they are.
function setLogoRemoverMinimized(section, minimized) {
  const text = window.QNA.getLogoRemoverText;
  section.classList.toggle('is-minimized', minimized);
  const button = section.querySelector('.logo-remover__toggle');
  button.setAttribute('aria-expanded', String(!minimized));
  button.textContent = minimized ? '▼' : '▲'; // icon only (Hasan); the word is the tooltip and for screen readers
  button.title = text(minimized ? 'maximize' : 'minimize');
  button.setAttribute('aria-label', button.title);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setLogoRemoverMinimized = setLogoRemoverMinimized;
}
if (typeof module !== 'undefined' && module.exports) module.exports = setLogoRemoverMinimized;

;if (typeof setLogoRemoverMinimized === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setLogoRemoverMinimized')) window.setLogoRemoverMinimized = setLogoRemoverMinimized; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/set-logo-remover-minimized.js:", qnaErr); }
;try {
// «✨ تحرير الصورة AI» — fills #logoRemoverSection in the right panel of the post editor (docs/LOGO-REMOVER.md): photos only.
// The photos come from the upper «الصورة» box (addPostUploadToAiBox; no upload box here since v3.14.241, Hasan) → list + Gemini Helium chat.
// The post texts have their own box in the left panel: public/js/ai-text-editor/install-ai-text-editor.js.
function installLogoRemover() {
  const section = document.getElementById('logoRemoverSection');
  if (!section) { console.warn('[QNA] logo remover section missing'); return; }
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const maxItems = 20;
  const newFree = () => ({ free: true, name: '', messages: [], patches: [], area: null, status: 'ready', busy: false });
  const state = { items: [], selectedId: '', working: false, free: newFree() }; // free = the chat while no photo is open
  section.innerHTML = '<div class="logo-remover__title" id="logoRemoverHead"><span data-text="title"></span><button type="button" class="logo-remover__btn logo-remover__toggle" id="logoRemoverToggle"></button></div>'
    + '<div class="logo-remover__alert" id="logoRemoverAlert" role="alert" hidden></div>'
    + '<div class="logo-remover__hint" id="logoRemoverFromAbove" data-text="photosFromAbove"></div>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--wide" id="logoRemoverTakePost" data-text="takePostPhoto" hidden></button>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--main logo-remover__btn--wide" id="logoRemoverCleanAll" hidden></button>'
    + '<div class="logo-remover__list" id="logoRemoverList"></div>'
    + '<div class="logo-remover__row" id="logoRemoverAll" hidden><button type="button" class="logo-remover__btn logo-remover__btn--main logo-remover__btn--wide" id="logoRemoverSendUp"></button><small class="logo-remover__hint" id="logoRemoverSendUpHint" data-text="sendUpHint"></small><button type="button" class="logo-remover__btn" id="logoRemoverDownloadAll"></button>'
    + '<button type="button" class="logo-remover__btn" id="logoRemoverClear" data-text="clear"></button></div>'
    + '<div class="logo-remover__chat" id="logoRemoverChat"><div class="logo-remover__chat-title"><span data-text="chatTitle"></span><small id="logoRemoverChatFor" dir="auto"></small></div>'
    + '<div class="logo-remover__log" id="logoRemoverLog" aria-live="polite"></div><div class="logo-remover__marked" id="logoRemoverMarked" hidden></div>'
    + '<div class="logo-remover__write"><textarea id="logoRemoverText" rows="2" maxlength="6000" dir="auto"></textarea>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--main" id="logoRemoverSend" data-text="send"></button></div></div>';
  const $ = (id) => section.querySelector(`#${id}`);
  const box = $('logoRemoverText');
  const selected = () => state.items.find((item) => item.id === state.selectedId) || null;

  let minimized = true; // only the title until the editor opens it
  const refresh = () => {
    section.querySelectorAll('[data-text]').forEach((node) => { node.textContent = text(node.dataset.text); });
    QNA.setLogoRemoverMinimized(section, minimized);
    QNA.renderLogoRemoverList($('logoRemoverList'), state.items, state.selectedId, actions);
    const edited = state.items.filter((item) => item.patches.length && !item.busy);
    $('logoRemoverAll').hidden = !state.items.length;
    $('logoRemoverFromAbove').hidden = Boolean(state.items.length);
    refreshTakePost();
    const toClean = QNA.listPhotosForLogoRemoval(state.items).length;
    $('logoRemoverCleanAll').hidden = toClean < 2; // one photo has its own button
    $('logoRemoverCleanAll').textContent = text('cleanAll', { n: toClean });
    $('logoRemoverCleanAll').disabled = Boolean(state.sending);
    const approved = state.items.filter(QNA.isLogoRemoverItemApproved);
    $('logoRemoverSendUp').textContent = text('sendUp', { n: approved.length });
    $('logoRemoverSendUp').title = QNA.doesPostTakePhotos() ? '' : text('noPhotoPlace');
    $('logoRemoverSendUp').disabled = !QNA.doesPostTakePhotos() || !approved.length || Boolean(state.sending) || state.items.some((item) => item.busy || item.status === 'waiting');
    $('logoRemoverDownloadAll').hidden = edited.length < 2;
    $('logoRemoverDownloadAll').textContent = text('downloadAll', { n: edited.length });
    $('logoRemoverClear').disabled = Boolean(state.sending) || state.free.busy || state.items.some((item) => item.busy);
    const item = selected() || state.free;
    $('logoRemoverChatFor').textContent = item.free ? '' : text('chatFor', { name: item.name });
    const lines = item.messages.length ? item.messages.slice() : [{ role: 'hint', text: text(item.free ? 'chatEmptyFree' : 'chatEmpty') }];
    if (item.thinking) lines.push({ role: 'hint', text: text('thinking') });
    if (item.checkingPost) lines.push({ role: 'hint', text: text(item.checkingPost) });
    if (item.status === 'generating') lines.push({ role: 'hint', text: text('generating') });
    $('logoRemoverLog').replaceChildren(...lines.map((line) => QNA.renderLogoRemoverChatLine(line)));
    $('logoRemoverLog').scrollTop = $('logoRemoverLog').scrollHeight;
    $('logoRemoverMarked').hidden = !item.area;
    $('logoRemoverMarked').textContent = text('marked');
    box.placeholder = text('chatPlaceholder');
    box.dir = box.value.trim() ? 'auto' : (document.documentElement.dir || 'rtl');
    $('logoRemoverSend').disabled = item.busy || item.status === 'waiting' || !box.value.trim();
  };
  const refreshTakePost = () => { // the post has a photo that was not uploaded just now (an opened post, or the list was cleared)
    $('logoRemoverTakePost').hidden = Boolean(state.items.length) || !QNA.doesPostTakePhotos() || !hasPostPhoto();
    $('logoRemoverTakePost').disabled = state.taking === state.free || state.free.busy;
  };
  const alertUser = (message) => { $('logoRemoverAlert').textContent = message; $('logoRemoverAlert').hidden = !message; };
  const work = async () => { // one photo at a time
    if (state.working) return;
    state.working = true;
    try {
      for (let item = state.items.find((one) => one.status === 'waiting'); item; item = state.items.find((one) => one.status === 'waiting')) {
        await QNA.processLogoRemoverItem(item, refresh);
        if (item.status === 'waiting') break; // it never started: do not loop on it
      }
    } catch (error) {
      console.warn('[QNA] logo-remover queue stopped', error);
      alertUser(text('failed', { error: error.message }));
    } finally { state.working = false; }
  };
  const log = (event, item, more) => QNA.logLogoRemoverActivity(event, item, more);
  const guarded = (job) => async (item) => {
    try { await job(item); } catch (error) { console.warn('[QNA] logo-remover action failed', error); alertUser(text('failed', { error: error.message })); }
  };
  const actions = {
    select: (item) => { if (state.selectedId !== item.id) { state.selectedId = item.id; refresh(); } },
    approve: (item, yes) => { item.approved = { yes, status: item.status, patch: item.patches.slice(-1)[0] }; log(yes ? 'approved' : 'unapproved', item); refresh(); },
    open: (item, side) => {
      state.selectedId = item.id;
      refresh();
      QNA.openLogoRemoverViewer(item, {
        refresh,
        insert: actions.insert,
        removeMarked: async (one) => {
          if (one.busy || !one.area) return;
          const setStatus = (status, values) => { one.status = status; one.statusValues = values || null; refresh(); };
          one.busy = true;
          try {
            const result = await QNA.applyLogoRemoverEdit(one, { box: one.area, mode: 'logo' }, setStatus);
            one.area = null;
            if (result.ok === false) setStatus('review', { note: result.note });
            else setStatus(result.ok === null ? 'unchecked' : 'done');
          } catch (error) { setStatus('failed', { error: error.message }); } finally { QNA.logLogoRemoverResult(one); one.busy = false; refresh(); }
        }
      }, { first: side === 'before' });
    },
    insert: guarded(async (item) => {
      if (!QNA.doesPostTakePhotos()) throw new Error(text('noPhotoPlace'));
      if (typeof window.uploadFiles !== 'function') throw new Error('uploadFiles missing');
      const own = state.items.find((one) => one.id === item.id) || item; // item may be an older version from the full screen
      await QNA.logLogoRemoverSent([item], async () => {
        const placed = await QNA.replacePostPhotos([item], () => own.removed);
        if (placed !== null) return own.removed ? false : placed;
        const file = await QNA.exportLogoRemoverFile(item);
        file.fromAiBox = true;
        const before = window.state.imageUrl;
        await window.uploadFiles([file], { source: 'logoRemover' });
        QNA.linkPostPhotos([item], before);
        return undefined;
      });
      own.postUrl = item.postUrl;
      own.postEdited = item.postEdited;
      refresh();
    }),
    download: guarded(async (item) => { await QNA.downloadLogoRemoverItem(item); log('downloaded', item); }),
    undo: (item) => { QNA.undoLogoRemoverPatch(item); item.status = item.patches.length ? 'edited' : (item.generated ? 'generated' : 'original'); item.statusValues = null; log('undo', item); refresh(); },
    retry: (item) => { log('retry', item); QNA.undoLogoRemoverPatch(item, true); item.status = 'waiting'; refresh(); work(); },
    fit: (item) => { state.selectedId = item.id; refresh(); send(text('extendAsk')); },
    remove: (item, quiet) => {
      if (quiet !== true) log('removed', item);
      item.removed = true;
      state.items = state.items.filter((one) => one !== item);
      if (item.image.close && !item.busy) item.image.close(); // a running job may still read it
      if (state.selectedId === item.id) state.selectedId = state.items.length ? state.items[0].id : '';
      refresh();
    }
  };
  const postPhotoItem = () => { // the photo of the post, when it is already in the list
    const url = hasPostPhoto() ? window.state.imageUrl : '';
    return (url && state.items.find((item) => item.postUrl === url && !item.busy && item.status !== 'waiting')) || null;
  };
  const hasPostPhoto = () => typeof window.state !== 'undefined' && Boolean(window.state && window.state.imageUrl);
  const send = (words) => {
    const item = selected() || state.free;
    const message = typeof words === 'string' ? words : box.value.trim();
    if (!item || item.busy || item.status === 'waiting' || !message) return;
    if (typeof words !== 'string') box.value = '';
    QNA.sendLogoRemoverChat(item, message, refresh, {
      scope: 'photo',
      hasPostPhoto,
      postPhotoItem,
      full: () => (state.items.length >= maxItems ? text('tooMany', { n: maxItems }) : ''),
      add: (made) => { // newest image on top, open for the next request
        if (!state.items.includes(made)) state.items.unshift(made);
        state.selectedId = made.id;
        refresh();
      }
    });
  };

  $('logoRemoverHead').addEventListener('click', () => { minimized = !minimized; QNA.setLogoRemoverMinimized(section, minimized); }); // the button and the whole title line
  box.addEventListener('input', refresh);
  $('logoRemoverTakePost').addEventListener('click', async () => {
    const { free } = state;
    alertUser('');
    state.taking = free;
    refresh();
    try {
      const taken = await QNA.takePostPhotoItem();
      if (free.removed || state.items.length) { if (taken && taken.image.close) taken.image.close(); return; } // a new post, or a photo came from above meanwhile
      if (!taken) { alertUser(text('noPostPhoto')); return; }
      state.items.push(taken);
      if (!free.busy) state.selectedId = taken.id; // never take a running chat away
    } catch (error) {
      console.warn('[QNA] photo of the post not opened', error);
      if (!free.removed) alertUser(text('failed', { error: error.message }));
    } finally { if (state.taking === free) state.taking = null; refresh(); }
  });
  section.addEventListener('pointerenter', () => { // photos of the post may have been changed or deleted above
    refreshTakePost();
    const stale = state.items.some((item) => {
      const insert = section.querySelector(`[data-item-id="${item.id}"] .logo-remover__row [data-action="insert"]`);
      return insert && !item.busy && item.status !== 'waiting' && insert.disabled !== (!QNA.doesPostTakePhotos() || QNA.isPhotoAlreadyInPost(item));
    });
    if (stale) QNA.renderLogoRemoverList($('logoRemoverList'), state.items, state.selectedId, actions); // only the cards: the chat stays where it was scrolled
  });
  box.addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); send(); } });
  $('logoRemoverSend').addEventListener('click', () => send());
  $('logoRemoverSendUp').addEventListener('click', guarded(async () => {
    alertUser('');
    if (!QNA.doesPostTakePhotos()) throw new Error(text('noPhotoPlace'));
    state.sending = true;
    refresh();
    try {
      const items = state.items.filter(QNA.isLogoRemoverItemApproved);
      const sent = await QNA.logLogoRemoverSent(items, async () => {
        const places = items.map((item) => item.postUrl);
        await QNA.sendApprovedLogoRemoverItems(items, () => items.some((item) => item.removed));
        if (items.some((item) => item.removed)) return false;
        return items.filter((item, index) => item.postUrl !== places[index]).length || undefined; // new address = arrived; none → the log looks at the post itself
      });
      if (!sent) return;
      const top = document.getElementById('dropZone');
      if (top) top.scrollIntoView({ block: 'center', behavior: 'smooth' }); // show where they went
    } finally { state.sending = false; refresh(); }
  }));
  $('logoRemoverCleanAll').addEventListener('click', () => { // one click for all: the queue cleans them one after the other
    QNA.listPhotosForLogoRemoval(state.items).forEach((item) => { log('retry', item); item.status = 'waiting'; item.statusValues = null; });
    refresh();
    work();
  });
  $('logoRemoverDownloadAll').addEventListener('click', async () => {
    for (const item of state.items.filter((one) => one.patches.length && !one.busy)) {
      await actions.download(item);
      await new Promise((resolve) => setTimeout(resolve, 400)); // browsers drop downloads started in the same moment
    }
  });
  const clearAll = () => {
    document.querySelectorAll('.logo-remover-viewer').forEach((viewer) => viewer.closeViewer && viewer.closeViewer());
    state.items.slice().forEach((item) => actions.remove(item, true)); // one new post, not one line per photo
    state.free.removed = true;
    state.free = newFree();
    box.value = '';
    alertUser('');
    refresh();
  };
  $('logoRemoverClear').addEventListener('click', clearAll);
  // every photo uploaded in the upper «الصورة» box also stands here, ready for an edit (Hasan, 2026-12-23). One after the other keeps the order.
  let uploads = Promise.resolve();
  QNA.addPostUploadToAiBox = (file, url, first) => {
    const { free } = state;
    uploads = uploads.then(async () => {
      if (free.removed) return; // a new post was started meanwhile
      const now = selected();
      const mayOpen = first && !box.value.trim() && !(now || state.free).busy && (now || !state.free.messages.length); // never take a running chat away
      if (state.items.length >= maxItems) { alertUser(text('tooMany', { n: maxItems })); return; }
      const item = await QNA.createPostUploadItem(file, url);
      if (free.removed) { if (item.image.close) item.image.close(); return; }
      state.items.push(item);
      if (mayOpen) state.selectedId = item.id;
      refresh();
    }).catch((error) => { console.warn('[QNA] uploaded photo not shown in the AI box', error); });
    return uploads;
  };
  let took = QNA.doesPostTakePhotos();
  QNA.syncLogoRemoverTemplate = () => { if (took !== QNA.doesPostTakePhotos()) { took = !took; refresh(); } }; // the buttons follow the template
  QNA.resetLogoRemover = clearAll; // «تفريغ الحقول / منشور جديد» (editor.js): photos + chat start empty with every new post
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installLogoRemover = installLogoRemover;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installLogoRemover;

;if (typeof installLogoRemover === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installLogoRemover')) window.installLogoRemover = installLogoRemover; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/install-logo-remover.js:", qnaErr); }
;try {
// «تحرير الصورة AI» — shown on every post template (v3.14.241, Hasan: also the Amir ones), right ABOVE «الصور الرسمية» (v3.14.230, Hasan); where the
// Amir / ministers portraits box stands with it, above both; without them above «استوديو التصميم». Hidden on infographics. It moves only when its place changes, so typing in its chat is never interrupted.
function applyLogoRemoverAvailability(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  const section = document.getElementById('logoRemoverSection');
  if (!section) { console.warn('[QNA] logo remover section missing'); return; }
  const isInfographic = Boolean(window.QNA && typeof window.QNA.isInfographicTemplate === 'function' && window.QNA.isInfographicTemplate(id));
  section.hidden = isInfographic;
  if (typeof window.QNA.syncLogoRemoverTemplate === 'function') window.QNA.syncLogoRemoverTemplate();
  if (section.hidden) return;
  const shown = (one) => Boolean(one) && one.parentNode === section.parentNode && getComputedStyle(one).display !== 'none';
  const picker = document.getElementById('officialPhotosSection');
  const portraits = document.getElementById('unAmeerOfficialPhotoSection'); // Amir / ministers: stays together with the picker
  let below = shown(picker) ? picker : document.querySelector('.panel-image-settings .logo-editor-section');
  // also when it is hidden: nothing may stand between the two, the other module would move them again and again
  if (portraits && (portraits.nextElementSibling === picker && below === picker || (!shown(picker) && shown(portraits)))) below = portraits;
  if (!below || below.parentNode !== section.parentNode) return;
  // the fixed marker of the portraits box must stay directly above that box (apply-official-portraits-layout.js)
  if (below.previousElementSibling && below.previousElementSibling.id === 'officialPortraitsHome') below = below.previousElementSibling;
  if (below.previousElementSibling !== section) below.before(section); // only when needed: moving it would interrupt typing
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyLogoRemoverAvailability = applyLogoRemoverAvailability;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyLogoRemoverAvailability;

;if (typeof applyLogoRemoverAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLogoRemoverAvailability')) window.applyLogoRemoverAvailability = applyLogoRemoverAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/apply-logo-remover-availability.js:", qnaErr); }
;try {
// «✨ تحرير الصورة AI» — these two post templates have no photo place at all: a picture can be made or edited there and downloaded, but
// not put in the post (v3.14.241; the box itself is on every post template, Hasan).
function doesPostTakePhotos() {
  return !['amir-x-post', 'un-npt-qnd2026-slogan'].includes(typeof state === 'object' && state ? state.template : ''); // state: editor.js
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.doesPostTakePhotos = doesPostTakePhotos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = doesPostTakePhotos;

;if (typeof doesPostTakePhotos === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'doesPostTakePhotos')) window.doesPostTakePhotos = doesPostTakePhotos; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/logo-remover/does-post-take-photos.js:", qnaErr); }
;try {
// «✨ تحرير النص AI» — every text field of the open post that is printed on it (v3.14.241, Hasan: «can see all text boxes»):
// [{ key, input, label }]. headline / t2, the caller fields of the phone-call posts, and the fields a template builds itself
// (statements, the Amir's X post, Builder templates; key = field_<name>). Fields the template does not show are left out.
function listPostTextInputs() {
  if (document.body.classList.contains('qnd-website-template')) return []; // website pictures have no text (hidden by CSS only)
  const text = window.QNA.getLogoRemoverText;
  const fixed = { t2: 't2Input', headline: 'headlineInput', callT1: 'callT1Input', callT2: 'callT2Input', callT3: 'callT3Input', exT1: 'exT1Input', exT2: 'exT2Input', exT3: 'exT3Input' };
  const shown = (input) => Boolean(input) && !input.disabled && !input.closest('[hidden], .is-hidden');
  const list = Object.keys(fixed).map((key) => {
    const input = document.getElementById(fixed[key]);
    const name = document.getElementById(`${key}Label`); // caller fields
    return { key, input, label: name ? name.textContent.trim() : text(key) };
  });
  document.querySelectorAll('#generatedFieldsSection textarea[data-field-name]').forEach((input) => {
    const key = `field_${input.dataset.fieldName}`;
    if (!/^field_[\w-]{1,50}$/.test(key)) return;
    const name = input.parentElement.querySelector('label');
    list.push({ key, input, label: (name && name.textContent.trim()) || input.dataset.fieldName });
  });
  return list.filter((one) => shown(one.input)).slice(0, 20);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listPostTextInputs = listPostTextInputs;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listPostTextInputs;

;if (typeof listPostTextInputs === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'listPostTextInputs')) window.listPostTextInputs = listPostTextInputs; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/ai-text-editor/list-post-text-inputs.js:", qnaErr); }
;try {
// «✨ تحرير النص AI» — { key: label } of the text fields of the open post, as the panel names them (v3.14.241). For Helium and the chat lines.
function getPostTextLabels() {
  return Object.fromEntries(window.QNA.listPostTextInputs().map((one) => [one.key, one.label]));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getPostTextLabels = getPostTextLabels;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getPostTextLabels;

;if (typeof getPostTextLabels === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getPostTextLabels')) window.getPostTextLabels = getPostTextLabels; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/ai-text-editor/get-post-text-labels.js:", qnaErr); }
;try {
// «✨ تحرير النص AI» — the texts Helium put in the post, newest last, with undo (moved out of install-logo-remover.js, v3.14.241).
// apply(texts, expected, labels) → { words: the chat line, used: the fields as the post took them, or null }; undo() → the chat line.
// Undo works only while the post still has that text, so nothing the editor typed later is lost.
function createPostTextEdits() {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  let edits = []; // { changed: [{ field, before, after }] }
  let names = {}; // key → label, also of a template that is closed meanwhile
  const nameOf = (field) => names[field] || text(field);
  const fieldNames = (fields) => fields.map(nameOf).join('، ');
  const pick = (changed, key) => Object.fromEntries(changed.map((one) => [one.field, one[key]]));
  const isStillInPost = (used) => { const now = QNA.readPostTexts(); return Object.keys(used).every((field) => now[field] === used[field]); };
  const canUndo = () => Boolean(edits.length) && isStillInPost(pick(edits[edits.length - 1].changed, 'after'));
  return {
    isStillInPost,
    canUndo,
    clear: () => { edits = []; },
    apply: (texts, expected, labels) => {
      names = Object.assign({}, names, labels, QNA.getPostTextLabels());
      const { changed, skipped } = QNA.applyPostTexts(texts, expected);
      if (changed.length) {
        edits.push({ changed });
        changed.forEach((one) => QNA.logLogoRemoverActivity('text_edited', null, { file: nameOf(one.field), detail: one.after || '(empty)' }));
      }
      return {
        words: [changed.length ? text('textsChanged', { fields: fieldNames(changed.map((one) => one.field)) }) : '',
          skipped.length ? text('textsSkipped', { fields: fieldNames(skipped) }) : ''].filter(Boolean).join('\n'),
        used: changed.length ? pick(changed, 'after') : null
      };
    },
    undo: () => {
      if (!canUndo()) return text('nothingToUndo');
      const last = edits.pop();
      QNA.applyPostTexts(pick(last.changed, 'before'), pick(last.changed, 'after'));
      QNA.logLogoRemoverActivity('text_undone', null, { file: last.changed.map((one) => nameOf(one.field)).join(', ') });
      return text('textsUndone');
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createPostTextEdits = createPostTextEdits;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createPostTextEdits;

;if (typeof createPostTextEdits === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'createPostTextEdits')) window.createPostTextEdits = createPostTextEdits; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/ai-text-editor/create-post-text-edits.js:", qnaErr); }
;try {
// «✨ تحرير النص AI» (v3.14.241, Hasan) — fills #aiTextEditorSection, left panel, right below «مقاس الرئيسي»: a Gemini Helium chat for the post
// texts only (spelling, sources, subtitle ideas, rewriting). It sees the finished post, never makes or changes a picture; photos have their
// own box in the right panel (install-logo-remover.js). Minimized by default. Works with the chat code of public/js/logo-remover/.
function installAiTextEditor() {
  const section = document.getElementById('aiTextEditorSection');
  if (!section) { console.warn('[QNA] AI text section missing'); return; }
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const newChat = () => ({ free: true, name: '', messages: [], patches: [], area: null, status: 'ready', busy: false });
  let chat = newChat();
  let minimized = true;
  section.innerHTML = '<div class="logo-remover__title" id="aiTextHead"><span data-text="textTitle"></span><button type="button" class="logo-remover__btn logo-remover__toggle" id="aiTextToggle"></button></div>'
    + '<div class="logo-remover__alert" id="aiTextAlert" role="alert" hidden></div>'
    + '<div class="logo-remover__row logo-remover__quick"><button type="button" class="logo-remover__btn" id="aiTextCheck" data-text="checkText"></button>'
    + '<button type="button" class="logo-remover__btn" id="aiTextSources" data-text="checkSources"></button>'
    + '<button type="button" class="logo-remover__btn" id="aiTextSuggestT2" data-text="suggestT2"></button>'
    + '<button type="button" class="logo-remover__btn" id="aiTextUndo" data-text="undoTexts" hidden></button></div>'
    + '<div class="logo-remover__chat-title" data-text="chatTitle"></div><div class="logo-remover__log" id="aiTextLog" aria-live="polite"></div>'
    + '<div class="logo-remover__write"><textarea id="aiTextInput" rows="2" maxlength="6000" dir="auto"></textarea>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--main" id="aiTextSend" data-text="send"></button></div>';
  const $ = (id) => section.querySelector(`#${id}`);
  const box = $('aiTextInput');
  const alertUser = (message) => { $('aiTextAlert').textContent = message; $('aiTextAlert').hidden = !message; };
  const edits = QNA.createPostTextEdits();
  const refresh = () => {
    section.querySelectorAll('[data-text]').forEach((node) => { node.textContent = text(node.dataset.text); });
    QNA.setLogoRemoverMinimized(section, minimized);
    const lines = chat.messages.length ? chat.messages.slice() : [{ role: 'hint', text: text('textChatEmpty') }];
    if (chat.thinking) lines.push({ role: 'hint', text: text('thinking') });
    if (chat.checkingPost) lines.push({ role: 'hint', text: text(chat.checkingPost) });
    chat.messages.filter((line) => line.used).forEach((line) => { line.applied = edits.isStillInPost(line.used); });
    $('aiTextLog').replaceChildren(...lines.map((line) => QNA.renderLogoRemoverChatLine(line, (one) => {
      const now = QNA.readPostTexts().t2; // subtitle suggestions may replace each other
      const { words, used } = edits.apply(one.proposal, one.group && one.group.known.includes(now) ? Object.assign({}, one.expected, { t2: now }) : one.expected, one.labels);
      if (used) one.used = used;
      chat.messages.push({ role: 'helium', text: words });
      refresh();
    })));
    $('aiTextLog').scrollTop = $('aiTextLog').scrollHeight;
    box.placeholder = text('chatPlaceholder');
    box.dir = box.value.trim() ? 'auto' : (document.documentElement.dir || 'rtl');
    ['aiTextCheck', 'aiTextSources', 'aiTextSuggestT2'].forEach((id) => { $(id).disabled = chat.busy; });
    $('aiTextUndo').hidden = !edits.canUndo();
    $('aiTextSend').disabled = chat.busy || !box.value.trim();
  };
  const send = (words) => {
    const message = typeof words === 'string' ? words : box.value.trim();
    if (chat.busy || !message) return;
    if (typeof words !== 'string') box.value = '';
    alertUser('');
    QNA.sendLogoRemoverChat(chat, message, refresh, { scope: 'text', applyTexts: (...args) => edits.apply(...args).words, undoTexts: edits.undo });
  };
  $('aiTextHead').addEventListener('click', () => { minimized = !minimized; QNA.setLogoRemoverMinimized(section, minimized); });
  $('aiTextCheck').addEventListener('click', () => send(text('checkTextAsk')));
  $('aiTextSources').addEventListener('click', () => send(text('checkSourcesAsk')));
  $('aiTextSuggestT2').addEventListener('click', () => { if (QNA.readPostTexts().t2 === null) alertUser(text('noT2Field')); else send(text('suggestT2Ask')); });
  $('aiTextUndo').addEventListener('click', () => { chat.messages.push({ role: 'helium', text: edits.undo() }); refresh(); });
  $('aiTextSend').addEventListener('click', () => send());
  box.addEventListener('input', refresh);
  box.addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); send(); } });
  const sync = () => { // the texts or the template changed: «تم التطبيق» and undo follow
    if (chat.messages.some((line) => line.used && line.applied !== edits.isStillInPost(line.used))) refresh(); else $('aiTextUndo').hidden = !edits.canUndo();
  };
  document.querySelector('.panel-text-settings').addEventListener('input', (event) => { if (!section.contains(event.target)) sync(); }); // whichever text field the template has
  // a template builds its own fields a moment after it is chosen: show the box, and find its place, when they are there
  const place = () => { QNA.applyAiTextEditorAvailability(typeof state === 'object' && state ? state.template : ''); $('aiTextSuggestT2').hidden = QNA.readPostTexts().t2 === null; sync(); };
  const watch = new MutationObserver(place);
  watch.observe(document.getElementById('generatedFieldsSection'), { attributes: true, attributeFilter: ['hidden'], childList: true });
  watch.observe(document.getElementById('headlineSection'), { attributes: true, attributeFilter: ['class', 'hidden'] });
  watch.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.querySelectorAll('[data-template-control="t2-input"]').forEach((one) => watch.observe(one, { attributes: true, attributeFilter: ['class', 'hidden'] }));
  QNA.resetAiTextEditor = () => { // a new post starts with an empty chat; a running answer is dropped
    chat.removed = true;
    chat = newChat();
    edits.clear();
    box.value = '';
    alertUser('');
    refresh();
  };
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
  place();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiTextEditor = installAiTextEditor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiTextEditor;

;if (typeof installAiTextEditor === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installAiTextEditor')) window.installAiTextEditor = installAiTextEditor; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/ai-text-editor/install-ai-text-editor.js:", qnaErr); }
;try {
// «✨ تحرير النص AI» — on every post template that has a text field (v3.14.241, Hasan: «show everywhere»): right below «مقاس الرئيسي», or,
// when the template has its own fields instead of a headline, right below those. Hidden without any text field and on infographics.
// It moves only when its place changes, so typing in its chat is never interrupted.
function applyAiTextEditorAvailability(templateId) {
  const section = typeof document === 'undefined' ? null : document.getElementById('aiTextEditorSection');
  if (!section) return;
  const QNA = window.QNA;
  let home = document.getElementById('aiTextEditorHome'); // remembers the place below «مقاس الرئيسي»
  if (!home) {
    home = document.createElement('span');
    home.id = 'aiTextEditorHome';
    home.hidden = true;
    section.before(home);
  }
  const isInfographic = Boolean(typeof QNA.isInfographicTemplate === 'function' && QNA.isInfographicTemplate(String(templateId || '').trim()));
  const keys = isInfographic ? [] : QNA.listPostTextInputs().map((one) => one.key);
  if (section.hidden !== !keys.length) section.hidden = !keys.length;
  const above = keys.length && !keys.includes('headline') ? document.getElementById('generatedFieldsSection') : home;
  if (above.nextElementSibling !== section) above.after(section);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyAiTextEditorAvailability = applyAiTextEditorAvailability;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyAiTextEditorAvailability;

;if (typeof applyAiTextEditorAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyAiTextEditorAvailability')) window.applyAiTextEditorAvailability = applyAiTextEditorAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/ai-text-editor/apply-ai-text-editor-availability.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-6.js.map?v=efeb8b3c2c11