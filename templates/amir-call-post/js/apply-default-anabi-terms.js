// Wraps every default anabi term in ** ** so it renders maroon, leaving text the
// editor already marked (** **) or explicitly suppressed (!! !!) untouched.
//
// Overlaps are resolved before anything is rewritten: all candidate matches are
// collected first, then accepted earliest-start / longest-first, skipping any that
// overlap an already-accepted range. Sequential string replacement cannot be used
// here — wrapping "حضرة صاحب السمو الشيخ تميم بن حمد آل ثاني" would leave the
// shorter "صاحب السمو" and "الشيخ تميم..." terms matching inside the markup it just
// inserted, producing nested and broken spans.
window.QNA.applyDefaultAnabiTerms = function(text, terms) {
  const raw = String(text == null ? '' : text);
  const list = Array.isArray(terms) ? terms : [];
  if (!raw || !list.length) return raw;

  // Only rewrite the parts outside the editor's manual ** ** and !! !! markers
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
