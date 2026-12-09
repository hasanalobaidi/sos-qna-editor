// v3.14.95 — A template whose meta.json says `behavesAs: '<other id>'` (Doha Forum statement templates →
// un-statement-portrait / -landscape) is laid out by the code written for that other template, which keys on
// meta.name. Returns a copy with name = behavesAs (and templateDir = the real folder for its background);
// any other meta comes back untouched.
export function resolveTemplateBehaviourMeta(meta) {
  if (!meta || !meta.behavesAs || meta.behavesAs === meta.name) return meta;
  return { ...meta, name: meta.behavesAs, templateDir: meta.templateDir || meta.name };
}
