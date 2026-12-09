// v3.10.42 — English auto date for the English daily templates (-en), e.g. "Thursday, October 1, 2026".
// Moved out of get-infographic-auto-date.js (Gemini v3.10.41 added it inside the existing function;
// QNA rule: new behaviour goes in a new file, the existing function only wires it).
// One function per file (Rule A1).

function getEnglishDailyAutoDate(now) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Qatar'
  }).format(now || new Date());
}

if (typeof window !== 'undefined') window.getEnglishDailyAutoDate = getEnglishDailyAutoDate;
if (typeof module !== 'undefined' && module.exports) module.exports = getEnglishDailyAutoDate;
