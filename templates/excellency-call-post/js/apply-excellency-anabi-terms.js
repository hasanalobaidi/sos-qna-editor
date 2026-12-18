// Wraps every default anabi term in ** ** so it renders anabi, leaving text the editor
// already marked (** **) or explicitly suppressed (!! !!) untouched.
//
// Overlaps are resolved BEFORE anything is rewritten: all candidate matches are collected
// first, then accepted earliest-start / longest-first, skipping any that overlap an
// already-accepted range.
//
// Sequential string replacement must not be used here. Wrapping the long form
// "معالي رئيس مجلس الوزراء وزير الخارجية" would leave the shorter "رئيس مجلس الوزراء" and
// "وزير الخارجية" terms matching INSIDE the markup just inserted, producing nested spans
// and stray asterisks. This was a real bug on اتصال الأمير — do not reintroduce it here.
window.QNA.applyExcellencyAnabiTerms = function(text, terms) {
  const raw = String(text == null ? '' : text);
  const list = Array.isArray(terms) ? terms : [];
  if (!raw || !list.length) return raw;

  const segments = raw.split(/(\*\*[\s\S]*?\*\*|!![\s\S]*?!!)/);

  return segments.map(function(segment) {
    if (!segment || segment.startsWith('**') || segment.startsWith('!!')) return segment;

    const matches = [];
    list.forEach(function(term) {
      let from = 0;
      let at = segment.indexOf(term, from);
      while (at !== -1) {
        matches.push({ start: at, end: at + term.length });
        from = at + 1;
        at = segment.indexOf(term, from);
      }
    });
    if (!matches.length) return segment;

    matches.sort(function(a, b) {
      if (a.start !== b.start) return a.start - b.start;
      return (b.end - b.start) - (a.end - a.start);
    });

    const accepted = [];
    let coveredTo = 0;
    matches.forEach(function(match) {
      if (match.start < coveredTo) return;
      accepted.push(match);
      coveredTo = match.end;
    });

    let out = '';
    let cursor = 0;
    accepted.forEach(function(match) {
      out += segment.slice(cursor, match.start);
      out += '**' + segment.slice(match.start, match.end) + '**';
      cursor = match.end;
    });
    return out + segment.slice(cursor);
  }).join('');
};
