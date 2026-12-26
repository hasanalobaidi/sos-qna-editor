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
