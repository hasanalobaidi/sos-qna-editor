// «قوالب الموقع» with two sides (phone calls, flags; meta.sidesToggle). Hasan, 2026-12-25: like qna.org.qa, the Amir / PM /
// Qatar stay on the RIGHT in every language; the editor's button switches one post to left to right.
// values.websiteSidesLtr holds the template id it was switched on for, so every other template opens on the default.
// Returns the layout to draw: null = the Arabic base (right to left). No-op for a template without meta.sidesToggle.
export function resolveWebsiteSidesLayout(meta, layout, values) {
  if (!meta || !meta.sidesToggle) return layout;
  const switched = Boolean(values && values.websiteSidesLtr && values.websiteSidesLtr === meta.name);
  return switched ? ((meta.languages && meta.languages.en) || layout) : null;
}
