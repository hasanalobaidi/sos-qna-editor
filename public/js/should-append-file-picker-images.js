function shouldAppendFilePickerImages(options = {}) {
  if (options.appendRequested) return true;
  if (options.isLogoTemplate) return false;
  if (options.source !== 'filePicker') return false;

  const hasExistingImage = Boolean(options.hasCurrentImage);
  const hasExistingQueue = Boolean(options.hasQueue);
  if (!hasExistingImage && !hasExistingQueue) return false;

  const ua = String(options.userAgent || '');
  const isAndroid = /Android/i.test(ua);
  return isAndroid;
}
