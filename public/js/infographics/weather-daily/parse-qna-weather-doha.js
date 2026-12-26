// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي»: read Doha's temperature from a QNA weather bulletin (الأرصاد الجوية).
// QNA gives ONE number per bulletin (checked on every bulletin 12–26 Oct 2026):
//   morning: «أعلى درجة حرارة متوقعة في الدوحة /37/ درجة مئوية» (or «… في الدوحة 36 درجة مئوية»)
//   evening: «أدنى درجة حرارة متوقعة في الدوحة /27/ درجة مئوية»
// Returns { high, low } as strings of digits; a number the text does not state stays undefined (never guessed).
// Arabic-Indic digits and the tatweel «ـ» are accepted. Used by the server route and by the card's paste box.
// One function per file (Rule A1).

function parseQnaWeatherDoha(text) {
  const out = {};
  if (!text) return out;
  const clean = String(text)
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
    .replace(/ـ/g, '')
    .replace(/\s+/g, ' ');
  const re = /(أعلى|أدنى|اعلى|ادنى)\s+درجة\s+حرارة\s+(?:متوقعة\s+)?(?:اليوم\s+|الليلة\s+)?في\s+(?:مدينة\s+)?الدوحة\s*(?:هي\s+|ستكون\s+)?[\/(]?\s*(\d{1,2})\s*[\/)]?\s*(?:درجة|°)/g;
  let m;
  while ((m = re.exec(clean)) !== null) {
    const key = /عل/.test(m[1]) ? 'high' : 'low';
    const value = Number(m[2]);
    if (out[key] === undefined && value >= 0 && value <= 55) out[key] = String(value);
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseQnaWeatherDoha = parseQnaWeatherDoha;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseQnaWeatherDoha;
