// Accept canonical values and the wording used by previously archived posts.
export function resolveImageToggleOption(field, value) {
  const options = field.imageOptions || [];
  const text = String(value == null || value === '' ? field.default || '' : value);
  return options.find(option => option.value === text)
    || options.find(option => option.keyword && text.includes(option.keyword))
    || options.find(option => option.value === field.default)
    || options[0];
}
