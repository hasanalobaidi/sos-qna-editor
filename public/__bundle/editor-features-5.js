;try {
// True for the three templates that show a second party's portrait.
//
// One place decides this, because the answer is needed by the picker, by its availability rule
// and by anything added later — and the three ids are not guessable from a prefix the way the
// 51 sections are. `phone-call-post` is the grey call template; the other two are الأمير and
// معاليه. Adding a fourth call template means editing this list and nothing else.
window.QNA = window.QNA || {};
window.QNA.isPhoneCallTemplate = function isPhoneCallTemplate(templateId) {
  return ['amir-call-post', 'excellency-call-post', 'phone-call-post'].includes(String(templateId || ''));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-phone-call-template.js:", qnaErr); }
;try {
// Fetches the portrait library and fills the country dropdown, keeping the current selection.
//
// Called at start-up and again when the picker is re-shown, so a portrait synced while the
// editor was open appears without a reload — the same behaviour the logo pickers have.
window.QNA = window.QNA || {};
window.QNA.loadPortraits = async function loadPortraits() {
  const countrySelect = document.getElementById('portraitCountrySelect');
  if (!countrySelect) return;

  let countries = {};
  try {
    const res = await fetch('/api/portraits');
    countries = (await res.json()).countries || {};
  } catch (err) {
    // A failed fetch must leave the picker as it was rather than emptying it: the editor may
    // already have a country chosen, and a portrait already placed is unaffected either way.
    console.error('Portraits could not be loaded:', err);
    return;
  }

  window.QNA.portraitLibrary = countries;
  const previous = countrySelect.value;
  // The chosen PERSON must survive a refresh too. This runs whenever the picker becomes visible
  // — including right after a portrait is placed — so rebuilding the list without restoring the
  // selection snapped the dropdown back to "choose the official" a moment after choosing one.
  // The photo was applied and the picker looked as though it had forgotten. Same rule the logo
  // picker follows by passing its previous value back in.
  const personSelect = document.getElementById('portraitPersonSelect');
  const previousPerson = personSelect ? personSelect.value : '';
  const names = Object.keys(countries).sort((a, b) => a.localeCompare(b, 'ar'));

  countrySelect.length = 1;                       // keep the "choose a country" option
  for (const name of names) {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = `${name} (${countries[name].length})`;
    countrySelect.appendChild(option);
  }
  if (previous && countries[previous]) countrySelect.value = previous;
  if (typeof window.QNA.populatePortraitsForCountry === 'function') {
    window.QNA.populatePortraitsForCountry(countrySelect.value, previousPerson);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/portraits/load-portraits.js:", qnaErr); }
;try {
// Fills the person dropdown for one country, from the library already fetched.
//
// The label is the filename without its extension, which is how these files are named — so the
// picker reads "دونالد ترامب الرئيس الأمريكي" with no mapping table to maintain, and renaming a
// file is how you correct a title.
window.QNA = window.QNA || {};
window.QNA.populatePortraitsForCountry = function populatePortraitsForCountry(country, keepUrl) {
  const personSelect = document.getElementById('portraitPersonSelect');
  if (!personSelect) return;

  const people = (window.QNA.portraitLibrary || {})[country] || [];
  personSelect.length = 1;                        // keep the "choose a person" option
  personSelect.disabled = !people.length;

  for (const person of people) {
    const option = document.createElement('option');
    option.value = person.url;
    option.textContent = person.name;
    personSelect.appendChild(option);
  }
  // Used when the list is rebuilt under a selection that must survive — a background refresh
  // must not silently drop the portrait the editor just chose.
  if (keepUrl) personSelect.value = keepUrl;

  // The faces are drawn from the same list, so they cannot show a different set from the
  // dropdown above them.
  if (typeof window.QNA.renderPortraitThumbnails === 'function') {
    window.QNA.renderPortraitThumbnails(country, personSelect.value);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/portraits/populate-portraits-for-country.js:", qnaErr); }
;try {
// Draws the chosen country's portraits as clickable faces under the dropdown.
//
// WHY NOT IN THE DROPDOWN ITSELF: a native <select> renders its options as plain text. Browsers
// will not draw an image inside an <option>, and replacing the select with a custom widget would
// cost the keyboard behaviour, the screen-reader behaviour and the "type a letter to jump" that
// come free with it. So the select stays and the faces sit beside it, in sync both ways.
//
// Choosing an official by NAME is the hard part of this picker: several countries have two, the
// names are long, and an editor in a hurry recognises a face faster than a title. That is the
// whole reason for this.
//
// Clicking a face drives the SELECT rather than applying the picture directly — the select's
// change handler already places the portrait, logs it and keeps the selection. Two paths that
// both place a picture would drift the moment one of them is changed.
window.QNA = window.QNA || {};
window.QNA.renderPortraitThumbnails = function renderPortraitThumbnails(country, selectedUrl) {
  const strip = document.getElementById('portraitThumbnails');
  if (!strip) return;

  const people = (window.QNA.portraitLibrary || {})[country] || [];
  strip.textContent = '';
  strip.hidden = !people.length;

  for (const person of people) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'portrait-tile';
    tile.title = person.name;
    tile.setAttribute('aria-label', person.name);
    if (person.url === selectedUrl) tile.classList.add('is-selected');

    const img = document.createElement('img');
    img.src = person.url;
    img.alt = '';
    // Long ministerial titles do not fit under a thumbnail, so the label is the first three
    // words — enough for an Arabic name with its patronymic ("حمد بن عيسى"), where two words
    // cut it mid-name ("عبداللطيف بن"). The full name is on the tooltip and in the dropdown.
    const label = document.createElement('span');
    label.textContent = person.name.split(/\s+/).slice(0, 3).join(' ');

    tile.append(img, label);
    tile.addEventListener('click', () => {
      const personSelect = document.getElementById('portraitPersonSelect');
      if (!personSelect) return;
      personSelect.value = person.url;
      personSelect.dispatchEvent(new Event('change', { bubbles: true }));
    });
    strip.appendChild(tile);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/portraits/render-portrait-thumbnails.js:", qnaErr); }
;try {
// Shows the portrait picker only on the templates that have a portrait to show.
//
// The three call templates render a second party's photo in a fixed window. Every other
// template uses its image for something else entirely — a news picture, a ministry logo — so
// offering "choose an official" there would place a portrait into a frame that was never meant
// for one.
//
// This follows the same rule as the rest of the editor's panels: availability belongs to the
// CAPABILITY, not to a preference. It is called from applyTemplateUi, so it re-runs on every
// template change including the ones that come from reopening an archived post.
window.QNA = window.QNA || {};
window.QNA.applyPortraitPickerAvailability = function applyPortraitPickerAvailability(templateId) {
  const section = document.getElementById('portraitPickerSection');
  if (!section) return;

  const applies = typeof window.QNA.isPhoneCallTemplate === 'function'
    && window.QNA.isPhoneCallTemplate(templateId);

  section.hidden = !applies;
  // Refreshed when it becomes visible, so a portrait synced while the editor was open shows up
  // on the next call template selected rather than after a reload.
  if (applies && typeof window.QNA.loadPortraits === 'function') window.QNA.loadPortraits();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/portraits/apply-portrait-picker-availability.js:", qnaErr); }
;try {
// Wires the portrait picker: choose a country, choose a person, and their photo becomes the
// post's image.
//
// Placing it goes through `applyImageUrl` — the SAME path an uploaded file and a picked
// government logo take — so the portrait drags, scales, exports and archives with no code of
// its own. Hand-placing it into the template would be a second construction path, which is the
// mistake behind v2.40 and v2.50.
//
// `logoMode` is deliberately NOT set. A portrait is a photograph, not a logo: logo mode
// re-centres and re-fits the image for artwork on a white background, which would crop a face.
//
// Listeners are bound ONCE at start-up and read the selection at click time.
window.QNA = window.QNA || {};
window.QNA.installPortraitPicker = function installPortraitPicker() {
  const countrySelect = document.getElementById('portraitCountrySelect');
  const personSelect = document.getElementById('portraitPersonSelect');
  if (!countrySelect || !personSelect) return;

  countrySelect.addEventListener('change', () => {
    window.QNA.populatePortraitsForCountry(countrySelect.value);
  });

  personSelect.addEventListener('change', async () => {
    const url = personSelect.value;
    if (!url) return;
    const chosen = personSelect.options[personSelect.selectedIndex];

    // Which portrait, and from which country — a bare "image changed" line cannot answer
    // "whose picture went out on that post", which is the question anyone would ask later.
    if (typeof window.QNA.logActivity === 'function') {
      window.QNA.logActivity('portrait_selected', {
        template: (window.QNA.state && window.QNA.state.template) || '',
        portraitCountry: countrySelect.value || '',
        portraitName: chosen ? chosen.textContent : '',
        portraitUrl: url
      });
    }

    // Highlight the chosen face. Driven from the SELECT's handler, so a pick made with the
    // keyboard highlights the same tile a click would.
    if (typeof window.QNA.renderPortraitThumbnails === 'function') {
      window.QNA.renderPortraitThumbnails(countrySelect.value, url);
    }

    if (typeof window.QNA.applyImageUrl === 'function') {
      await window.QNA.applyImageUrl(url, { autoHeight: false });
    }
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/portraits/install-portrait-picker.js:", qnaErr); }
;try {
const scope = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
scope.QNA = scope.QNA || {};

// Determines if a given template supports the vertical image positioning slider (#imageY).
// Always returns true for all templates that feature a moveable image frame
// (51-templates variants, Amir templates, UN templates, standard post templates, etc.).
// Returns false for templates without a moveable main image (such as phone-call-post).
scope.QNA.supportsVerticalImageSlider = function supportsVerticalImageSlider(templateId) {
  if (!templateId || typeof templateId !== 'string') return false;
  const id = templateId.trim();
  if (id === 'phone-call-post') return false;
  if (id.startsWith('new-templates-51')) return true;
  if (id.startsWith('amir-post')) return true;
  if (id.startsWith('un-')) return true;
  if (id === 'post' || id === 'post-image') return true;
  if (id === 'amir-call-post' || id === 'excellency-call-post') return true;
  if (id === 'website-amir-call' || id === 'website-pm-call') return true; // «قوالب الموقع» calls: fixed photo window
  if (id === 'statements-post' || id === 'statements-landscape-post') return true;
  return false;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { supportsVerticalImageSlider: scope.QNA.supportsVerticalImageSlider };
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/supports-vertical-image-slider.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};
window.QNA.orderAmirXTemplate = function orderAmirXTemplate(templates) {
  const result=[];
  let xTemplate;
  for(const template of templates) {
    if(template.id==='amir-x-post') xTemplate=template;
    else result.push(template);
  }
  if(xTemplate) {
    let index=result.length;
    for(let i=0;i<result.length;i++) if(result[i].id==='amir-post') index=i+1;
    result.splice(index,0,xTemplate);
  }
  return result;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/order-amir-x-template.js:", qnaErr); }
;try {
window.QNA.updateAmirXControl = async function updateAmirXControl(event) {
  if(state.template!=='amir-x-post')return;
  const {getGeneratedFieldValues}=await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
  getGeneratedFieldValues()[event.target.dataset.amirField]=Number(event.target.value);
  event.target.parentElement.querySelector('output').textContent=event.target.value;
  syncPreview();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/update-amir-x-control.js:", qnaErr); }
;try {
window.QNA.importLatestAmirXText = async function importLatestAmirXText(event) {
  if (state.template !== 'amir-x-post' || window.QNA.amirXImportBusy) return;
  const { getGeneratedFieldValues } = await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
  const values = getGeneratedFieldValues();
  const previous = values.postText || '';
  if (event && previous && !window.confirm('استبدال النص الحالي بنص آخر منشور للأمير؟')) return;
  const status = document.getElementById('amirXImportStatus');
  window.QNA.amirXImportBusy = true;
  if (status) status.textContent = 'جارٍ تحميل نص المنشور…';
  try {
    const response = await fetch('/api/amir-x/latest-post?refresh=1', { cache: 'no-store' });
    const data = await response.json();
    const text = String(data && data.post && data.post.text || '').trim();
    if (!response.ok || !data.ok || !text) throw new Error((data && data.reason) || 'تعذر تحميل المنشور');
    if (text.length > 3000) throw new Error('النص أطول من سعة القالب (3000 حرف).');
    if (state.template !== 'amir-x-post') return;
    if (event && (values.postText || '') !== previous) return;
    values.postText = text;
    const input = document.querySelector('#generatedFieldsSection textarea');
    if (input) input.value = text;
    syncPreview();
    if (status) status.textContent = data.stale ? 'تم استيراد آخر منشور متوفر.' : 'تم استيراد النص.';
  } catch (error) {
    if (status) status.textContent = error.message;
  } finally {
    window.QNA.amirXImportBusy = false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/import-latest-amir-x-text.js:", qnaErr); }
;try {
// v3.10.96 — the Amir X panel labels in the editor's UI language (Arabic default, English for ui-en).
window.QNA = window.QNA || {};
window.QNA.getAmirXControlLabels = function getAmirXControlLabels() {
  const isEnUi = (document.documentElement && document.documentElement.lang === 'en')
    || (document.body && document.body.classList.contains('ui-en'));
  return isEnUi
    ? { size: 'Font Size', position: 'Text Box Vertical Position', importLatest: 'Import Latest Amir X Post Text', openAccount: 'Open Amir\'s X Account' }
    : { size: 'حجم الخط', position: 'موضع مربع النص عمودياً', importLatest: 'استيراد آخر نص للأمير على أكس', openAccount: 'فتح حساب الأمير على أكس' };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/get-amir-x-control-labels.js:", qnaErr); }
;try {
// v3.10.96 — when the editor switches between the Arabic and English UI, relabel the Amir X
// sliders and buttons in place (the panel is not always rebuilt on a UI switch).
window.QNA = window.QNA || {};
window.QNA.installAmirXLabelsOnUiChange = function installAmirXLabelsOnUiChange() {
  if (!document.body || window.QNA._amirXLabelsObserver) return;
  let lastEn = document.body.classList.contains('ui-en');
  const relabel = () => {
    const isEn = document.body.classList.contains('ui-en');
    if (isEn === lastEn) return;
    lastEn = isEn;
    if (typeof window.QNA.getAmirXControlLabels !== 'function') { console.warn('[QNA] getAmirXControlLabels missing'); return; }
    const labels = window.QNA.getAmirXControlLabels();
    const setSliderLabel = (field, text) => {
      const input = document.querySelector(`#amirXTextControls input[data-amir-field="${field}"]`);
      if (!input || !input.parentElement) return;
      input.setAttribute('aria-label', text);
      const first = input.parentElement.firstChild;
      if (first && first.nodeType === 3) first.textContent = text + ' ';
    };
    setSliderLabel('xFontSize', labels.size);
    setSliderLabel('xTextY', labels.position);
    const importBtn = document.getElementById('amirXImportLatest');
    if (importBtn) importBtn.textContent = labels.importLatest;
    const accountLink = document.getElementById('amirXAccountLink');
    if (accountLink) accountLink.textContent = labels.openAccount;
  };
  window.QNA._amirXLabelsObserver = new MutationObserver(relabel);
  window.QNA._amirXLabelsObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.QNA.installAmirXLabelsOnUiChange());
} else {
  window.QNA.installAmirXLabelsOnUiChange();
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-x-labels-on-ui-change.js:", qnaErr); }
;try {
window.QNA.installAmirXTextControls = async function installAmirXTextControls() {
  if(state.template!=='amir-x-post')return;
  const section=document.getElementById('generatedFieldsSection');
  if(!section||section.querySelector('#amirXTextControls'))return;
  const {getGeneratedFieldValues}=await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
  if(state.template!=='amir-x-post'||section.querySelector('#amirXTextControls'))return;
  const values=getGeneratedFieldValues();
  const input=section.querySelector('textarea');
  if(input){input.maxLength=3000;if(!input.dataset.amirXSized){input.dataset.amirXSized='1';input.style.height=(input.getBoundingClientRect().height*2)+'px';}}
  const labels=(window.QNA.getAmirXControlLabels?window.QNA.getAmirXControlLabels():{size:'حجم الخط',position:'موضع مربع النص عمودياً',importLatest:'استيراد آخر نص للأمير على أكس',openAccount:'فتح حساب الأمير على أكس'});
  const sizeLabel=labels.size,posLabel=labels.position,importLabel=labels.importLatest,openAccountLabel=labels.openAccount;
  const box=document.createElement('div');box.id='amirXTextControls';
  box.innerHTML=`<label>${sizeLabel} <output></output><input aria-label="${sizeLabel}" type="range" min="24" max="72" data-amir-field="xFontSize"></label><label>${posLabel} <output></output><input aria-label="${posLabel}" type="range" min="-20" max="80" data-amir-field="xTextY"></label>`;
  for(const slider of box.querySelectorAll('input')){
    slider.value=values[slider.dataset.amirField]??(slider.dataset.amirField==='xFontSize'?48:0);
    slider.parentElement.querySelector('output').textContent=slider.value;
    slider.addEventListener('input',window.QNA.updateAmirXControl);
  }
  document.getElementById('amirXRightActions')?.remove();
  const actions=document.createElement('section');actions.id='amirXRightActions';actions.className='field';
  actions.innerHTML=`<button type="button" id="amirXImportLatest" class="btn btn-primary">${importLabel}</button><a id="amirXAccountLink" class="btn btn-ghost" href="https://x.com/TamimBinHamad" target="_blank" rel="noopener noreferrer">${openAccountLabel}</a><p id="amirXImportStatus" role="status"></p>`;
  actions.querySelector('button').addEventListener('click',window.QNA.importLatestAmirXText);
  document.querySelector('.panel-image-settings').prepend(actions);
  section.appendChild(box);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-x-text-controls.js:", qnaErr); }
;try {
// v3.14.19 — Saves the Amir X «النسخة الشفافة للفيديو» PNG to the posts archive through its OWN route, which writes
// the file and its card details only: no activity log, no Telegram / VIP message, no toast, no duplicate check.
// (The normal archive upload would replace the main post's photo in the admin Telegram message.) Resolves the
// saved URL; throws on failure so the caller can say so. One function per file (QNA rule).
window.QNA = window.QNA || {};
window.QNA.saveAmirXTransparentCopy = async function saveAmirXTransparentCopy(blob, filename, metadata) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read the transparent copy.'));
    reader.readAsDataURL(blob);
  });
  const res = await fetch('/api/amir-x/transparent-copy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, dataUrl, metadata })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.error || `HTTP ${res.status}`);
  return data.savedUrl || '';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/save-amir-x-transparent-copy.js:", qnaErr); }
;try {
// v3.14.19 — Wiring for the Amir X «النسخة الشفافة للفيديو» (Hasan, 12 Nov 2026). AFTER the main post has been
// exported and saved ('qna:export-complete', fired by every export button only once the files exist), an ARABIC
// Amir X post also gets a transparent copy: same text on the transparent artwork, downloaded as PNG and saved to the
// posts archive with that title — silently (no Telegram, no toast, no activity line). The main post's export, archive
// card and Telegram message are not touched; a failure here is reported in the status line and never undoes them.
// Reads the editor's globals (state, editorProfile, downloadBlob, refreshArchive, setStatus) like the other
// amir-x scripts do. One function per file (QNA rule).
window.QNA = window.QNA || {};
window.QNA.installAmirXTransparentCopyOnExport = function installAmirXTransparentCopyOnExport() {
  if (window.QNA.amirXTransparentCopyInstalled) return;
  window.QNA.amirXTransparentCopyInstalled = true;
  document.addEventListener('qna:export-complete', async () => {
    if (typeof state === 'undefined' || !state || state.template !== 'amir-x-post') return;
    const lang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
    if (String(lang || 'ar').toLowerCase() !== 'ar') return;
    const isArabicUi = typeof uiLang === 'undefined' || uiLang === 'ar';
    const say = (ar, en, kind) => { if (typeof setStatus === 'function') setStatus(isArabicUi ? ar : en, kind); };
    try {
      const [{ getGeneratedFieldValues }, { renderAmirXTransparentCopyBlob }] = await Promise.all([
        import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js'),
        import('/sos-qna-editor/public/js/amir-x/render-amir-x-transparent-copy-blob.js?v=20261112_amirx_transparent')
      ]);
      const values = { ...getGeneratedFieldValues() };
      const meta = typeof getExportTemplateMeta === 'function'
        ? await getExportTemplateMeta('amir-x-post')
        : await (await fetch('/sos-qna-editor/templates/amir-x-post/meta.json')).json();
      // v3.14.21 — the editor page loads DIN only when asked (the main copy is drawn in the preview frame, which has
      // it): without this the transparent copy fell back to a system font (Hasan, 12 Nov 2026: «the font is changed»).
      if (typeof ensureExportFonts === 'function') await ensureExportFonts();
      await document.fonts.load('48px "DINNextArabic-Regular"', 'نص');
      const blob = await renderAmirXTransparentCopyBlob(meta, values);
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const filename = `amir_x_video_transparent_${stamp}.png`;
      if (typeof downloadBlob === 'function') downloadBlob(blob, filename);
      const profile = typeof editorProfile !== 'undefined' && editorProfile ? editorProfile : {};
      await window.QNA.saveAmirXTransparentCopy(blob, filename, {
        date: state.date || '',
        editorName: profile.name || '',
        editorEmail: profile.email || '',
        generatedFields: { postText: values.postText || '', xFontSize: values.xFontSize, xTextY: values.xTextY }
      });
      if (typeof refreshArchive === 'function') refreshArchive();
      say('✓ تم تصدير المنشور + النسخة الشفافة للفيديو وحفظهما في الأرشيف', '✓ Post + transparent video copy exported and saved to the archive', 'success');
    } catch (err) {
      console.warn('Amir X transparent copy failed:', err);
      say(`⚠️ تم تصدير المنشور، لكن تعذّر إنشاء النسخة الشفافة للفيديو: ${err.message}`,
        `⚠️ Post exported, but the transparent video copy failed: ${err.message}`, 'error');
    }
  });
};
window.QNA.installAmirXTransparentCopyOnExport();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-x-transparent-copy-on-export.js:", qnaErr); }
;try {
// v3.14.58 — Wiring for the Amir X «النسخة الشفافة للفيديو» of LTR posts (Hasan, 20 Nov 2026: «if any user opens the
// Arabic Amir X post and translates it to an LTR language, then saves it as LTR, we will add a transparent copy with
// it … it will be created after the LTR is done»). AFTER the main LTR post has been exported and saved
// ('qna:export-complete', fired by every export button only once the files exist), an Amir X post whose content
// language is LTR (en / fr / de / es / ru) also gets a transparent copy on the LTR transparent artwork: downloaded as
// PNG and saved to the posts archive silently through the existing /api/amir-x/transparent-copy route (Admin copy via
// the VIP bot on stable, nothing else). Arabic posts are handled ONLY by install-amir-x-transparent-copy-on-export.js,
// which this file never touches; automatic (server) Amir X posts are not affected. A failure here is reported in the
// status line and never undoes the main post. One function per file (QNA rule).
window.QNA = window.QNA || {};
window.QNA.installAmirXLtrTransparentCopyOnExport = function installAmirXLtrTransparentCopyOnExport() {
  if (window.QNA.amirXLtrTransparentCopyInstalled) return;
  window.QNA.amirXLtrTransparentCopyInstalled = true;
  document.addEventListener('qna:export-complete', async () => {
    if (typeof state === 'undefined' || !state || state.template !== 'amir-x-post') return;
    const lang = String((typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : '') || '').toLowerCase();
    const isLtr = typeof window.QNA.isLtrContent === 'function'
      ? window.QNA.isLtrContent(lang)
      : ['en', 'fr', 'de', 'es', 'ru'].includes(lang);
    if (!isLtr) return;
    const isArabicUi = typeof uiLang === 'undefined' || uiLang === 'ar';
    const say = (ar, en, kind) => { if (typeof setStatus === 'function') setStatus(isArabicUi ? ar : en, kind); };
    try {
      const [{ getGeneratedFieldValues }, { renderAmirXLtrTransparentCopyBlob }] = await Promise.all([
        import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js'),
        import('/sos-qna-editor/public/js/amir-x/render-amir-x-ltr-transparent-copy-blob.js?v=20261120_amirx_ltr_transparent')
      ]);
      const values = { ...getGeneratedFieldValues() };
      const meta = typeof getExportTemplateMeta === 'function'
        ? await getExportTemplateMeta('amir-x-post')
        : await (await fetch('/sos-qna-editor/templates/amir-x-post/meta.json')).json();
      // Same font as the main copy (the editor page loads DIN only when asked; see v3.14.21).
      if (typeof ensureExportFonts === 'function') await ensureExportFonts();
      await document.fonts.load('48px "DINNextArabic-Regular"', 'Text نص');
      const blob = await renderAmirXLtrTransparentCopyBlob(meta, values, lang);
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const filename = `amir_x_video_transparent_${lang}_${stamp}.png`;
      if (typeof downloadBlob === 'function') downloadBlob(blob, filename);
      const profile = typeof editorProfile !== 'undefined' && editorProfile ? editorProfile : {};
      await window.QNA.saveAmirXTransparentCopy(blob, filename, {
        date: state.date || '',
        contentLang: lang,
        editorName: profile.name || '',
        editorEmail: profile.email || '',
        generatedFields: { postText: values.postText || '', xFontSize: values.xFontSize, xTextY: values.xTextY }
      });
      if (typeof refreshArchive === 'function') refreshArchive();
      say('✓ تم تصدير المنشور + النسخة الشفافة للفيديو وحفظهما في الأرشيف', '✓ Post + transparent video copy exported and saved to the archive', 'success');
    } catch (err) {
      console.warn('Amir X LTR transparent copy failed:', err);
      say(`⚠️ تم تصدير المنشور، لكن تعذّر إنشاء النسخة الشفافة للفيديو: ${err.message}`,
        `⚠️ Post exported, but the transparent video copy failed: ${err.message}`, 'error');
    }
  });
};
window.QNA.installAmirXLtrTransparentCopyOnExport();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-x-ltr-transparent-copy-on-export.js:", qnaErr); }
;try {
window.QNA.initializeAmirXWindow = async function initializeAmirXWindow() {
  if(new URLSearchParams(location.search).get('amirX')!=='1')return;
  state.template='amir-x-post';state.imageUrl='';state.logoMode=false;
  document.getElementById('templateSelect').value='amir-x-post';
  const preview = document.getElementById('previewFrame');
  if (preview && typeof getTemplatePreviewUrl === 'function') {
    preview.src = getTemplatePreviewUrl('amir-x-post');
  }
  await loadTemplateRules('amir-x-post');
  const {renderGeneratedFieldsPanel}=await import('/sos-qna-editor/public/js/generated-template/render-generated-fields-panel.js');
  renderGeneratedFieldsPanel(document.getElementById('generatedFieldsSection'),activeTemplateMeta,syncPreview);
  await window.QNA.installAmirXTextControls();
  await window.QNA.importLatestAmirXText();
  syncPreview();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/initialize-amir-x-window.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.openAmirXInCurrentEditor = async function openAmirXInCurrentEditor(postText, options) {
  let text = String(postText || '').trim();
  let isStale = false;
  // v3.11.10 — options.noLatestImport: opened from an alarm. The alarm's own text or nothing:
  // never fetch "the latest" post, it may be a different (older or newer) post.
  const noLatestImport = Boolean(options && options.noLatestImport);
  if (!text && !noLatestImport) {
    try {
      const res = await fetch('/api/amir-x/latest-post?refresh=1', { cache: 'no-store' });
      const data = await res.json();
      if (data && data.ok && data.post && data.post.text) {
        text = String(data.post.text).trim();
        isStale = Boolean(data.stale);
      }
    } catch (e) {}
  }
  if (text) {
    window.QNA.pendingGeneratedFields = window.QNA.pendingGeneratedFields || {};
    window.QNA.pendingGeneratedFields.values = { postText: text };
  }
  state.template = 'amir-x-post';
  state.imageUrl = '';
  state.logoMode = false;
  const select = document.getElementById('templateSelect');
  if (select) select.value = 'amir-x-post';
  const preview = document.getElementById('previewFrame');
  if (preview && typeof getTemplatePreviewUrl === 'function') {
    preview.src = getTemplatePreviewUrl('amir-x-post');
  }
  if (typeof loadTemplateRules === 'function') {
    await loadTemplateRules('amir-x-post');
  }
  const generatedSection = document.getElementById('generatedFieldsSection');
  if (generatedSection && activeTemplateMeta) {
    const { renderGeneratedFieldsPanel } = await import('/sos-qna-editor/public/js/generated-template/render-generated-fields-panel.js');
    renderGeneratedFieldsPanel(generatedSection, activeTemplateMeta, () => {
      if (typeof syncPreview === 'function') syncPreview();
    });
  }
  if (typeof window.QNA.installAmirXTextControls === 'function') {
    await window.QNA.installAmirXTextControls();
  }
  if (text) {
    const { getGeneratedFieldValues } = await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
    getGeneratedFieldValues().postText = text;
    const input = document.querySelector('#generatedFieldsSection textarea');
    if (input) input.value = text;
    const status = document.getElementById('amirXImportStatus');
    if (status) status.textContent = isStale ? 'تم استيراد آخر منشور متوفر.' : 'تم استيراد النص.';
  } else if (noLatestImport) {
    const status = document.getElementById('amirXImportStatus');
    if (status) status.textContent = 'هذا المنشور بلا نص (صورة أو فيديو فقط) — أضف النص بنفسك.';
  } else if (typeof window.QNA.importLatestAmirXText === 'function') {
    await window.QNA.importLatestAmirXText();
  }
  if (typeof syncPreview === 'function') syncPreview();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/open-amir-x-in-current-editor.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};
// Preserve existing photo dimensions/position; protect only the baked-in 51 footer.
window.QNA.drawSecondaryPhotoWithFooterProtection = function drawSecondaryPhotoWithFooterProtection(ctx, photoCanvas, destY, templateId, isSecondary) {
  if (!isSecondary || !/^new-templates-51(?:-|$)/.test(String(templateId))) return false;
  if (!ctx || !photoCanvas || !Number.isFinite(destY)) { console.warn('[QNA] Secondary footer drawing inputs missing'); return false; }
  const safeBottom = 1240;
  const remainingHeight = safeBottom - destY;
  if (destY + photoCanvas.height > safeBottom) {
    const photoCtx = photoCanvas.getContext('2d');
    photoCtx.save();
    photoCtx.globalCompositeOperation = 'destination-in';
    const fade = photoCtx.createLinearGradient(0, Math.max(0, remainingHeight - 40), 0, Math.max(1, remainingHeight));
    fade.addColorStop(0, '#000'); fade.addColorStop(1, 'transparent');
    photoCtx.fillStyle = fade; photoCtx.fillRect(0, 0, photoCanvas.width, photoCanvas.height);
    photoCtx.restore();
  }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, safeBottom); ctx.clip();
  ctx.drawImage(photoCanvas, 0, destY); ctx.restore();
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/post-51-footer/draw-secondary-photo-with-footer-protection.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};
window.QNA.getSecondaryDateTextOffset = function getSecondaryDateTextOffset(templateId, secondary, platformInfo) {
  const isSecondary = secondary === true || secondary === 'true' || secondary === '1' || secondary === 'secondary';
  if (!/^new-templates-51(?:-|$)/.test(String(templateId)) || !isSecondary) return 0;
  const info = platformInfo || navigator;
  const platform = String(info.userAgentData?.platform || info.platform || info.userAgent || '');
  return /\b(?:Windows(?: NT)?|Win32|Win64|WinNT)\b/i.test(platform) ? 3 : 0;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/post-51-date/get-secondary-date-text-offset.js:", qnaErr); }
;try {
// v3.14.101 — Doha Forum, English / LTR only (Hasan, 2026-12-04): «the user should use 60 characters for T2 as max;
// with 61 letters export is blocked … any extra text will not show and the user will see an alert». Opt-in through
// meta.t2Limit = { ltrMaxChars, ltrMinFontSize } (the layout hides letters past the limit). This guard shows a live
// counter under the T2 field and stops every export button (capture phase) with an alert while the T2 is too long.
// Arabic posts are never touched. Installed once.
function installDohaForumT2LimitGuard() {
  if (window.QNA.dohaForumT2LimitGuardInstalled) return true;
  window.QNA.dohaForumT2LimitGuardInstalled = true;
  var read = function () {
    var meta = window.QNA.activeTemplateMeta;
    var limit = meta && meta.t2Limit && Number(meta.t2Limit.ltrMaxChars);
    var lang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
    var input = document.getElementById('t2Input');
    var hidden = window.state && window.state.t2Hide && meta && meta.t2Toggle; // v3.14.103 T2 hidden → no limit
    if (!limit || !input || lang === 'ar' || hidden) return { active: false, input: input };
    var count = String(input.value || '').trim().length;
    return { active: true, input: input, limit: limit, count: count, over: count > limit };
  };
  var paint = function () {
    var r = read();
    var hint = document.getElementById('dohaT2LimitHint');
    if (!r.input) return;
    if (!r.active) { if (hint) hint.remove(); return; }
    if (!hint) {
      hint = document.createElement('div');
      hint.id = 'dohaT2LimitHint';
      hint.style.cssText = 'font-size:13px;margin-top:4px;text-align:left;direction:ltr;font-weight:600;';
      r.input.insertAdjacentElement('afterend', hint);
    }
    hint.textContent = r.over
      ? r.count + ' / ' + r.limit + ' — T2 is too long: only the first ' + r.limit + ' characters show and export is blocked.'
      : r.count + ' / ' + r.limit;
    hint.style.color = r.over ? '#c0392b' : '#777';
    r.input.style.outline = r.over ? '2px solid #c0392b' : '';
  };
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 't2Input') paint(); }, true);
  document.addEventListener('change', paint, true);
  setInterval(paint, 1500); // template / language switches
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"], .btn-export, [data-export-action]') : null;
    if (!target) return;
    var r = read();
    if (!r.active || !r.over) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    paint();
    alert('T2 is ' + r.count + ' characters. The maximum is ' + r.limit + ' characters.\nShorten the T2 to export.\n\n'
      + 'التمهيدي (T2) ' + r.count + ' حرفاً، والحد الأقصى ' + r.limit + ' حرفاً. اختصره لتتمكن من التصدير.');
    if (r.input.focus) r.input.focus();
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installDohaForumT2LimitGuard = installDohaForumT2LimitGuard;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installDohaForumT2LimitGuard);
  else installDohaForumT2LimitGuard();
}

;if (typeof installDohaForumT2LimitGuard === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installDohaForumT2LimitGuard')) window.installDohaForumT2LimitGuard = installDohaForumT2LimitGuard; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/doha-forum/install-doha-forum-t2-limit-guard.js:", qnaErr); }
;try {
// QND «اليوم الوطني 2026» is Arabic only until its LTR designs are ready (Hasan, 2026-12-07: «we need to apply a block
// for ltr, before we apply to beta, stable, and till the ltr be ready»). True for a QND template in any content
// language other than Arabic — the dropdown, the gallery and the server matrix all treat it as OFF, whatever Admin set.
// v3.14.125 (Hasan, 2026-12-07: «i did the english, ltr backgrounds, for Amir, other QND templates … enable the ltr
// buttons»): the block is lifted for the QND templates that have an English design. Still Arabic only: the text-only
// «شعار QND» (its background IS the big Arabic «أنتم ذخر الوطن» art; no English version yet). To open it later, add its
// English background + language blocks and take it off this list.
// v3.14.127: wrapped in an IIFE — this file is in the fast-boot bundle, where a top-level const would share one
// scope with every other bundled script (scripts/verify-bundle-lexical-safety.js).
(function () {
  // v3.14.142 (Hasan, 2026-12-09): «شعار QND» has its English background now → no QND template is Arabic only.
  // Kept (empty) so a future QND template without an English design can be listed here again.
  const QND_LTR_ARABIC_ONLY = [];

  function isQndLtrBlocked(templateId, lang) {
    const id = String(templateId || '');
    return QND_LTR_ARABIC_ONLY.includes(id) && String(lang || 'ar').toLowerCase() !== 'ar';
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = isQndLtrBlocked;
  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.isQndLtrBlocked = isQndLtrBlocked;
  }
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/is-qnd-ltr-blocked.js:", qnaErr); }
;try {
// QND «اليوم الوطني 2026» is Arabic only until its LTR designs are ready (Hasan, 2026-12-07: «just make the ltr buttons
// un active»). While a QND template is open, every LTR language button is inactive: the «English» interface and content
// chips, «وحدة اللغات» and its French / German / Spanish / Russian items. Leaving QND gives each button back the state
// it had before (the content chips stay disabled in the Arabic interface, as always).
window.QNA = window.QNA || {};

window.QNA.applyQndLtrLanguageLock = function applyQndLtrLanguageLock(templateId) {
  const lock = typeof window.QNA.isQndLtrBlocked === 'function' && window.QNA.isQndLtrBlocked(templateId, 'en');
  const note = 'قوالب اليوم الوطني بالعربية فقط حالياً (Arabic only for now)';
  const buttons = document.querySelectorAll('[data-lang-choice="en"], [data-content-lang-choice="en"], #btnForeignLangToggle, [data-foreign-lang]');
  buttons.forEach(btn => {
    if (lock) {
      if (!btn.hasAttribute('data-qnd-ltr-lock')) {
        btn.setAttribute('data-qnd-ltr-lock', btn.disabled ? 'was-disabled' : 'was-enabled');
        btn.setAttribute('data-qnd-ltr-title', btn.getAttribute('title') || '');
      }
      btn.disabled = true;
      btn.setAttribute('aria-disabled', 'true');
      btn.title = note;
      btn.style.opacity = '0.4';
      btn.style.cursor = 'not-allowed';
    } else if (btn.hasAttribute('data-qnd-ltr-lock')) {
      // Content chips follow the CURRENT interface (disabled in the Arabic one — its field is hidden), not the state
      // saved when QND opened: the interface may have changed meanwhile (Gemini 4 Carbon review, v3.14.123).
      const contentField = btn.hasAttribute('data-content-lang-choice') ? document.querySelector('.content-language-field') : null;
      btn.disabled = contentField ? Boolean(contentField.hidden) : btn.getAttribute('data-qnd-ltr-lock') === 'was-disabled';
      btn.removeAttribute('aria-disabled');
      const title = btn.getAttribute('data-qnd-ltr-title');
      if (title) btn.title = title; else btn.removeAttribute('title');
      btn.removeAttribute('data-qnd-ltr-lock');
      btn.removeAttribute('data-qnd-ltr-title');
      btn.style.opacity = '';
      btn.style.cursor = '';
    }
  });
  const menu = document.getElementById('foreignLangMenu');
  if (lock && menu) menu.style.display = 'none';
  return lock;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/apply-qnd-ltr-language-lock.js:", qnaErr); }
;try {
// QND «قوالب الموقع» website templates (v3.14.160, Hasan 2026-12-11) are 1200x900 and photo only, but editor.css fixes the post
// preview at 1080x1350. While one of them is in the preview frame, this sizes the preview box (outer container,
// wrap, iframe) to 1200x900; when another template loads, it gives back 1080x1350 — only what it set itself.
// Post-side copy of the idea in infographics/apply-template-canvas-size.js (Post code never calls Infographics code).
// Runs on every change of the preview iframe's src / style (wired at the end of this file), so a reset made by other
// code while a website template is open is undone at once.
window.QNA = window.QNA || {};

window.QNA.syncWebsiteTemplateCanvasSize = function syncWebsiteTemplateCanvasSize() {
  const frame = document.getElementById('previewFrame');
  if (!frame) return;
  const outer = document.querySelector('.preview-outer-container');
  const wrap = document.querySelector('.preview-frame-wrap');
  const src = String(frame.getAttribute('src') || '');
  const isWebsite = /(?:^|[/=])(?:qnd2026-website-(?:news|amir)|website-(?:general|amir|amir-call|pm-call|flags))(?:[/?&.]|$)/.test(src);
  // Body class → public/css/qnd-website-template.css hides every text / date / logo / photo-slider control:
  // these templates are photo only (Hasan: «no text input or edit, no date, very simple»).
  const wasWebsite = !!(document.body && document.body.classList.contains('qnd-website-template'));
  if (document.body) document.body.classList.toggle('qnd-website-template', isWebsite);
  // v3.14.203: the zoom fits a 1200x900 post differently (get-website-preview-fit-scale.js): re-apply it on every switch.
  if (wasWebsite !== isWebsite && typeof window.applyPreviewZoom === 'function') window.applyPreviewZoom();
  // The two phone-call templates have a FIXED photo window: they keep the zoom and the two move sliders.
  if (document.body) document.body.classList.toggle('website-fixed-photo', /(?:^|[/=])website-(?:amir|pm)-call(?:[/?&.]|$)/.test(src));
  const label = document.querySelector('.preview-toolbar .preview-label');
  if (label && isWebsite && label.textContent.includes('1080 × 1350')) label.textContent = label.textContent.replace('1080 × 1350', '1200 × 900');
  if (!isWebsite && frame.dataset.qndWebsiteSized !== '1') return; // not ours: leave every other size (and label) alone
  // v3.14.167 (Carbon review): the label goes back only when leaving a size WE set — never another template's «1200 × 900».
  if (label && !isWebsite && label.textContent.includes('1200 × 900')) label.textContent = label.textContent.replace('1200 × 900', '1080 × 1350');
  if (isWebsite) {
    for (const el of [outer, wrap, frame]) {
      if (!el) continue;
      if (el.style.width !== '1200px') el.style.width = '1200px';
      if (el.style.height !== '900px') el.style.height = '900px';
    }
    frame.dataset.qndWebsiteSized = '1';
    return;
  }
  // Leaving: clear ONLY what still holds our values (Hydrogen review v3.14.161) — a size another template set meanwhile
  // (infographics 1080x1080 …) is kept, and editor.css's 1080x1350 comes back by itself.
  for (const el of [outer, wrap, frame]) {
    if (!el) continue;
    if (el.style.width === '1200px') el.style.width = '';
    if (el.style.height === '900px') el.style.height = '';
  }
  delete frame.dataset.qndWebsiteSized;
};

// Wiring (IIFE: no top-level const, safe in the fast-boot bundle). The preview frame exists in index.html before
// this script runs; the DOMContentLoaded path only covers a page where it does not yet.
(function () {
  if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
  const sync = window.QNA.syncWebsiteTemplateCanvasSize;
  const watch = new MutationObserver(sync);
  const attach = () => {
    const frame = document.getElementById('previewFrame');
    if (!frame) { console.warn('[QNA] website template size: #previewFrame missing'); return; }
    watch.observe(frame, { attributes: true, attributeFilter: ['src', 'style'] });
    // The size label is rewritten when the interface language changes: keep it right too.
    const toolbar = document.querySelector('.preview-toolbar');
    if (toolbar) watch.observe(toolbar, { childList: true, subtree: true, characterData: true });
    sync();
  };
  if (document.getElementById('previewFrame')) attach();
  else document.addEventListener('DOMContentLoaded', attach);
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/sync-website-template-canvas-size.js:", qnaErr); }
;try {
// «قوالب الموقع» 1200x900 preview (Hasan, 2026-12-21: «the preview looks small for 100%, too much space around»): the
// editor's zoom fits a 1350 px tall post to the stage height, which leaves a 900 px tall website post small. While a
// website template is open (body.qnd-website-template), 100% = the biggest size that fits BOTH the free height and the
// stage width. Returns null for every other template, so their zoom stays as it was.
window.QNA = window.QNA || {};
window.QNA.getWebsitePreviewFitScale = function getWebsitePreviewFitScale(stage, availableHeight) {
  if (!stage || !document.body || !document.body.classList.contains('qnd-website-template')) return null;
  const availableWidth = Math.max(320, stage.clientWidth - 48);
  return Math.min(availableHeight / 900, availableWidth / 1200);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/get-website-preview-fit-scale.js:", qnaErr); }
;try {
// v3.14.160 — QND «قوالب الموقع» ids (qnd2026-website-*) do not start with «un-», so the editor's renderTemplateOptions()
// also lists them in «القوالب العادية» (it keeps only un-* templates out of that group). They belong ONLY in
// «قوالب اليوم الوطني 2026»: this removes every option of a registered QND template that sits in any other optgroup
// of #templateSelect. Runs whenever the dropdown is rebuilt (wired at the end of this file). Selection is unaffected:
// the QND group keeps an option with the same value.
window.QNA = window.QNA || {};

window.QNA.removeQndDuplicatesFromOtherGroups = function removeQndDuplicatesFromOtherGroups() {
  const select = document.getElementById('templateSelect');
  if (!select) return;
  const ids = new Set(['qnd2026-website-news', 'qnd2026-website-amir']); // exact ids (Hydrogen review v3.14.161)
  const qndLabels = new Set(['قوالب اليوم الوطني 2026', 'Qatar National Day 2026 Templates']);
  select.querySelectorAll('optgroup').forEach(group => {
    if (qndLabels.has(group.label)) return;
    let removed = false;
    group.querySelectorAll('option').forEach(option => {
      if (!ids.has(option.value)) return;
      // Removing the SELECTED option would make the select jump to its first option: select the QND copy first.
      const keep = [...select.querySelectorAll('optgroup')].filter(g => qndLabels.has(g.label))
        .map(g => [...g.querySelectorAll('option')].find(o => o.value === option.value)).find(Boolean);
      // v3.14.167 (Carbon review): no QND copy = the template is switched off for this language / by Admin → it must not
      // live on in «القوالب العادية». Only the option someone is working on right now stays (no jump mid-work).
      if (!keep && option.selected) return;
      if (keep && option.selected) keep.selected = true;
      option.remove();
      removed = true;
    });
    if (removed && !group.querySelector('option')) group.remove(); // only a group WE emptied
  });
};

// Wiring (IIFE: no top-level const, safe in the fast-boot bundle).
(function () {
  if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
  const clean = window.QNA.removeQndDuplicatesFromOtherGroups;
  const watch = new MutationObserver(clean);
  const attach = () => {
    const select = document.getElementById('templateSelect');
    if (!select) { console.warn('[QNA] QND duplicates: #templateSelect missing'); return; }
    watch.observe(select, { childList: true, subtree: true });
    clean();
  };
  if (document.getElementById('templateSelect')) attach();
  else document.addEventListener('DOMContentLoaded', attach);
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/remove-qnd-duplicates-from-other-groups.js:", qnaErr); }
;try {
// v3.14.161 — An archive item made on a QND «قوالب الموقع» website template (Hasan, 2026-12-11: these go to
// «ارشيف الموقع» only). Decided by the saved template id — exact ids, never a substring.
window.QNA = window.QNA || {};

window.QNA.isWebsiteArchiveItem = function isWebsiteArchiveItem(item) {
  const template = item && item.metadata && item.metadata.template;
  return ['qnd2026-website-news', 'qnd2026-website-amir',
  'website-general', 'website-amir', 'website-amir-call', 'website-pm-call', 'website-flags'].includes(String(template || ''));
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.isWebsiteArchiveItem;

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-archive/is-website-archive-item.js:", qnaErr); }
;try {
// v3.14.243 (Hasan, 2026-12-23: «website posts … allowed size and be in jpg only», «max size can be 1.49 mb jpg»).
// The QNA website refuses any picture over 1.5 MB («Validation Error: Media item exceeds size limit: 1.5 MB»), and a
// 1200x900 PNG export is often 1.7–2 MB. This turns any image blob into a JPG of at most 1,490,000 bytes: transparent
// parts on white, the highest quality that fits (binary search), and only if even the lowest quality is too big, a
// smaller picture. Resolves to the JPG blob; throws when the picture cannot be read. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.convertImageBlobToWebsiteJpeg = async function convertImageBlobToWebsiteJpeg(blob, options) {
  const maxBytes = (options && options.maxBytes) || 1490000;
  if (!blob) throw new Error('No picture to convert');
  const url = URL.createObjectURL(blob);
  let image;
  try {
    image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('The picture could not be read'));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
  const encode = (scale, quality) => new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((out) => (out ? resolve(out) : reject(new Error('JPG encoding failed'))), 'image/jpeg', quality);
  });
  for (const scale of [1, 0.9, 0.8, 0.7, 0.6, 0.5]) {
    const best = await encode(scale, 0.95);
    if (best.size <= maxBytes) return best;
    let low = 0.5;
    let lowBlob = await encode(scale, low);
    if (lowBlob.size > maxBytes) continue;
    let high = 0.95;
    for (let step = 0; step < 6; step++) {
      const mid = (low + high) / 2;
      const midBlob = await encode(scale, mid);
      if (midBlob.size <= maxBytes) { low = mid; lowBlob = midBlob; } else { high = mid; }
    }
    return lowBlob;
  }
  throw new Error('The picture is too large to fit 1.49 MB as JPG');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-export/convert-image-blob-to-website-jpeg.js:", qnaErr); }
;try {
// v3.14.243 (Hasan, 2026-12-23: «no png save export for website posts … and from the website archive also»).
// Every download link to a «ارشيف الموقع» picture (/website-archive/exports/…) gives a JPG of at most 1.49 MB, also for
// the older PNG records: the click is taken over, the file fetched, converted (convert-image-blob-to-website-jpeg.js)
// and saved as «<name>.jpg». The click still reaches the archive activity tracker (no stopPropagation).
// On failure the normal download runs. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.installWebsiteArchiveJpegDownloads = function installWebsiteArchiveJpegDownloads() {
  if (window.QNA.websiteArchiveJpegDownloadsInstalled) return;
  window.QNA.websiteArchiveJpegDownloadsInstalled = true;
  document.addEventListener('click', async (event) => {
    const link = event.target && event.target.closest ? event.target.closest('a[download]') : null;
    if (!link || link.dataset.websiteJpegReady === '1') return;
    let target;
    try { target = new URL(link.href, window.location.href); } catch (_) { return; }
    if (target.origin !== window.location.origin || !/^\/website-archive\/exports\/[^/]+$/.test(target.pathname)) return;
    if (typeof window.QNA.convertImageBlobToWebsiteJpeg !== 'function') {
      console.warn('[QNA] website JPG converter missing — normal download');
      return;
    }
    event.preventDefault();
    const baseName = String(link.getAttribute('download') || decodeURIComponent(target.pathname.split('/').pop()) || 'website_post')
      .replace(/\.(png|jpe?g|webp)$/i, '');
    try {
      const response = await fetch(target.href, { credentials: 'same-origin' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const fetched = await response.blob();
      // Already a JPG that fits (every export since v3.14.243): saved as it is, no second compression.
      const jpeg = (fetched.type === 'image/jpeg' && fetched.size <= 1490000) ? fetched : await window.QNA.convertImageBlobToWebsiteJpeg(fetched);
      const objectUrl = URL.createObjectURL(jpeg);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = `${baseName}.jpg`;
      a.dataset.websiteJpegReady = '1';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    } catch (error) {
      console.warn('[QNA] website JPG download failed — normal download:', error && error.message);
      link.dataset.websiteJpegReady = '1';
      link.click();
      delete link.dataset.websiteJpegReady;
    }
  }, true);
};

window.QNA.installWebsiteArchiveJpegDownloads();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-export/install-website-archive-jpeg-downloads.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-5.js.map?v=a0b2c9d5e017