// Strips hashtags (#) and replaces underscores (_) with spaces for UN templates,
// while strictly preserving forward slashes (/), hyphens/dashes (-), and line breaks.
export function filterUnText(text) {
  if (text == null) return '';
  return String(text)
    .replace(/#/g, '')
    .replace(/_/g, ' ')
    .replace(/[^\S\r\n]+/g, ' ')
    .replace(/^[ \t]+|[ \t]+$/gm, '')
    .trim();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterUnText = filterUnText;
}
