import { state } from '../image-editor/state.js';
import { getTemplateRoleErrors } from '../image-editor/get-template-role-errors.js';
import { buildTemplateBackground } from '../image-editor/build-template-background.js';
import { buildTemplateMeta } from '../image-editor/build-template-meta.js';
import { saveGeneratedTemplate } from '../image-editor/save-generated-template.js';
import { switchToPage } from '../image-editor/switch-to-page.js';
import { formatArabicCount } from '../image-editor/format-arabic-count.js';

// Validate → flatten → describe → save, in that order, for one design.
//
// Nothing is written while any blocking problem remains, and the problems come back as
// messages naming the offending box. `dryRun` runs everything except the save, which is what
// the Preview button uses: the admin sees the real flattened background and the real meta.json
// before anything reaches templates/.
//
// A multi-page design is REFUSED rather than half-converted. Pages 2+ are secondary posts and
// they need their own backgrounds, which meta.json cannot yet name — converting page 1 alone
// would produce a template silently missing the slides the admin drew.
export async function runTemplateConversion(design, settings, options = {}) {
  const errors = getTemplateRoleErrors(state.layers, {
    canvasWidth: settings.canvasWidth || 1080,
    canvasHeight: settings.canvasHeight || 1350,
    designWidth: state.exportWidth,
    designHeight: state.exportHeight
  });

  // Extra pages are no longer automatically an error: a page can be another language's artwork.
  // Only pages that are neither claimed by a language nor page 1 are unhandled, and those are
  // secondary posts, which are still not converted.
  const claimed = new Set((settings.languages || [])
    .map(l => l && l.backgroundPage).filter(i => i != null));
  const unclaimed = (design.pages || []).slice(1).filter((_, i) => !claimed.has(i + 1));
  if (unclaimed.length) {
    const countedPages = formatArabicCount(unclaimed.length, {
      one: 'صفحة واحدة', two: 'صفحتان', few: 'صفحات', many: 'صفحة'
    });
    errors.push(`${countedPages} في التصميم ليست المنشور الرئيسي ولا خلفية لغة أخرى. `
              + 'المنشورات الثانوية لا تُحوَّل بعد — اربط كل صفحة بلغة من القائمة، أو احذفها من '
              + 'التصميم قبل التحويل.');
  }
  // The id is cleaned as it is typed, so what arrives here is already lowercase letters, digits
  // and hyphens. Length is the one rule cleaning cannot satisfy on its own, and it is checked
  // here so the admin reads it beside the box rather than as a server refusal after Convert.
  if (!settings.id) {
    errors.push('القالب يحتاج معرّفاً بالإنجليزية — حروف صغيرة وأرقام وشرطات فقط. '
              + 'الاسم العربي الذي يراه المحررون يُكتب في الحقل التالي له.');
  } else if (settings.id.length < 3) {
    errors.push(`«${settings.id}» قصير جداً كمعرّف قالب: ثلاثة أحرف على الأقل.`);
  }
  if (!settings.displayNameAr) {
    errors.push('القالب يحتاج اسماً بالعربية — هو ما يظهر في قائمة القوالب أمام كل محرر.');
  }

  if (errors.length) return { ok: false, errors };

  const background = await buildTemplateBackground();
  const meta = buildTemplateMeta(design, settings);

  // A language that was given its own page gets its own flattened artwork. The page is switched
  // the way the studio switches pages — state.layers is a live reference and must be re-pointed,
  // never replaced — and switched back afterwards, because the admin's design is borrowed here,
  // not owned.
  const backgrounds = {};
  const startedOn = state.currentPageId;
  try {
    for (const lang of settings.languages || []) {
      if (!lang || lang.backgroundPage == null) continue;
      const page = (design.pages || [])[lang.backgroundPage];
      if (!page) continue;
      switchToPage(page.id);
      backgrounds[lang.code] = await buildTemplateBackground();
    }
  } finally {
    if (state.currentPageId !== startedOn) switchToPage(startedOn);
  }

  if (options.dryRun) {
    return { ok: true, errors: [], meta, background, backgrounds, saved: null };
  }

  const saved = await saveGeneratedTemplate(settings.id, meta, background,
                                            { replace: settings.replace, backgrounds });
  return { ok: true, errors: [], meta, background, backgrounds, saved };
}
