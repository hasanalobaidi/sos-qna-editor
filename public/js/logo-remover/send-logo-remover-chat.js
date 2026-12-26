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
