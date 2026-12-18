// Reveals the "design → template" link in Design Studio, for the admin only.
//
// Whether to show it is decided by ASKING THE ROUTE, with a HEAD request that runs the real
// `requireLocalAdmin` and answers 200 or 403. There is deliberately no second rule here: a
// client-side copy ("is the email h.hussein@…") would be a rule that can disagree with the
// server, and it would get local desktop mode wrong, where the admin is whoever is at the Mac
// and may have no profile stored at all.
//
// HEAD, not GET: the answer is the status code, and the page body is of no use.
//
// Hiding the link is TIDINESS, not security — the server refuses the route either way. That is
// the whole point of asking it rather than guessing: the link can never appear for someone the
// route would turn away, and can never be missing for someone it would let in.
export function installTemplateConverterLink() {
  const link = document.getElementById('templateConverterLink');
  if (!link) return;

  fetch('/template-converter', { method: 'HEAD', credentials: 'same-origin' })
    .then(res => { link.hidden = !res.ok; })
    .catch(() => { link.hidden = true; });
}
