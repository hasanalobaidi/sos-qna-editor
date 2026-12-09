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
