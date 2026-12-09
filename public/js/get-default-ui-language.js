function getDefaultUiLanguage(storage) {
  const migrationKey = 'qnaEditorArabicDefault20260701';
  try {
    if (!storage.getItem(migrationKey)) {
      storage.setItem(migrationKey, '1');
      storage.setItem('qnaEditorLang', 'ar');
      return 'ar';
    }
    return storage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
  } catch (_) {
    return 'ar';
  }
}
