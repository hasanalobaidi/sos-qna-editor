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
