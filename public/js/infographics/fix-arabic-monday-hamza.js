function fixArabicMondayHamza(text) {
  return String(text == null ? '' : text).replace(/الاثنين/g, 'الإثنين');
}
if (typeof window !== 'undefined') window.fixArabicMondayHamza = fixArabicMondayHamza;
if (typeof module !== 'undefined') module.exports = fixArabicMondayHamza;
