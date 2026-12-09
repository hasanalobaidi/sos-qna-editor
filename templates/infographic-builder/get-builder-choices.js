// The part chosen for each area. v3.11.06: an area not chosen yet stays empty (nothing drawn).
export function getBuilderChoices(values = {}) {
  return {
    head: values.builderHead || '',
    body: values.builderBody || '',
    base: values.builderBase || ''
  };
}
