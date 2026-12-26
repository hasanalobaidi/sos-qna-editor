import { isUnNewsBlueBased } from '../new-post-template/is-un-news-blue-based.js'; // v3.13.45 New Post Template

// Provides default preview values for UN 2026 templates when fields are not typed.
// Matches 51 templates behavior: 'التمهيدي' for T2 badge, 'النص الرئيسي' for headline,
// and the UN logo default image for the photo frame.
export function getUnPreviewDefaults(values = {}, isPreview = true) {
  const result = { ...(values || {}) };
  const isLtr = Boolean(result.isLtr || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function' && window.QNA.isLtrContent(result.contentLang || result.lang)) || ['en', 'fr', 'de', 'es', 'ru'].includes(String(result.contentLang || result.lang || '').toLowerCase()));

  if (isPreview) {
    const isStatement = result.template === 'un-statement-portrait' || result.template === 'un-statement-landscape' || ('quote' in result) || ('title' in result);
    if (result.badge == null || String(result.badge).trim() === '') {
      result.badge = isStatement
        ? (isLtr ? 'Exclusive Statement to QNA' : 'في تصريح خاص لـ "قنا"')
        : (isLtr ? 'Preliminary' : 'التمهيدي');
    }
    if (isStatement) {
      if (result.quote == null || String(result.quote).trim() === '') {
        result.quote = isLtr
          ? 'The United Nations Secretary-General addressed the General Assembly today, highlighting the vital importance of international cooperation, peace, and sustainable development across the globe.'
          : 'صرح المتحدث الرسمي باسم الأمم المتحدة خلال كلمته اليوم أمام الجمعية العامة بشأن المستجدات الدولية الراهنة وتعزيز مسارات التعاون والتنمية المستدامة.';
      }
      if (result.name == null || String(result.name).trim() === '') {
        result.name = isLtr ? 'António Guterres' : 'أنطونيو غوتيريش';
      }
      if (result.position == null || String(result.position).trim() === '') {
        result.position = isLtr ? 'Secretary-General of the United Nations' : 'الأمين العام للأمم المتحدة';
      }
      if (result.title == null || String(result.title).trim() === '') {
        result.title = isLtr ? 'Mr.' : 'السيد';
      }
    }
    if (result.headline == null || String(result.headline).trim() === '') {
      result.headline = isLtr
        ? 'Main text Main text\nMain text Main text\nMain text Main text'
        : 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي';
    }
  }

  if (result.image == null || String(result.image).trim() === '') {
    result.image = isUnNewsBlueBased(result.template)
      ? '/sos-qna-editor/templates/un-news-blue/assets/UNimage.png'
      : '/sos-qna-editor/templates/un-ameer-post/assets/UNimage.png';
  }

  return result;
}
