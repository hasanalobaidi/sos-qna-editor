// The template's shared state. Data only - no functions live here. init, setAll and ready all read
// and write this one object, which is what lets each of them sit in its own file.
export const gulfTemplateState = { values: {}, meta: null, assets: null, initialised: null };
