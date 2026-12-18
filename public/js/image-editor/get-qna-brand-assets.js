// The QNA brand marks offered in Design Studio: the logo and the footer strip, each in
// white and in anabi (عنابي, the QNA maroon).
//
// The two logo files are byte-identical to templates/*/assets/qna-logo-{white,anabi}.png,
// copied here so the studio owns its own assets rather than reaching into a template
// folder that belongs to the post editor. NOTE FOR A REBRAND: new logo artwork must be
// updated in BOTH places or the studio and the posts will drift apart.
//
// The footers are new — no template uses them.
export function getQnaBrandAssets() {
  return [
    {
      id: 'qna-logo-anabi',
      url: '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png',
      ar: 'شعار قنا عنابي',
      en: 'QNA logo — anabi',
      kind: 'logo',
      // Preview tiles are drawn on a light or dark swatch depending on the mark's own
      // colour: a white logo on a light tile is invisible, which makes the picker useless.
      onDark: false
    },
    {
      id: 'qna-logo-white',
      url: '/sos-qna-editor/public/qna-brand/qna-logo-white.png',
      ar: 'شعار قنا أبيض',
      en: 'QNA logo — white',
      kind: 'logo',
      onDark: true
    },
    {
      id: 'qna-footer-anabi',
      url: '/sos-qna-editor/public/qna-brand/qna-footer-anabi.png',
      ar: 'فوتر قنا عنابي',
      en: 'QNA footer — anabi',
      kind: 'footer',
      onDark: false
    },
    {
      id: 'qna-footer-white',
      url: '/sos-qna-editor/public/qna-brand/qna-footer-white.png',
      ar: 'فوتر قنا أبيض',
      en: 'QNA footer — white',
      kind: 'footer',
      onDark: true
    }
  ];
}
