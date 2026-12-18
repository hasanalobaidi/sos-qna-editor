// Picks a text direction from the content itself, so typing Arabic simply works
// without the editor first reaching for a setting.
//
// The rule is the first STRONG character: Arabic/Hebrew ranges mean RTL, Latin
// means LTR. Digits, spaces and punctuation are skipped because they are direction
// neutral and would otherwise decide the paragraph on a leading space or number.
const RTL_RANGE = /[֐-׿؀-ۿݐ-ݿࢠ-ࣿיִ-﷿ﹰ-﻿]/;
const LTR_RANGE = /[A-Za-zÀ-ɏ]/;

export function detectTextDirection(text) {
  const value = String(text || '');
  for (const ch of value) {
    if (RTL_RANGE.test(ch)) return 'rtl';
    if (LTR_RANGE.test(ch)) return 'ltr';
  }
  return 'rtl';
}
