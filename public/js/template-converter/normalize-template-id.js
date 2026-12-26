// Turns whatever was typed into a usable template id, or '' if nothing usable remains.
//
// The id is not a name — it becomes a FOLDER (`templates/<id>/`) and a URL (`/sos-qna-editor/preview/<id>`),
// which is why the server accepts only lowercase letters, digits and hyphens and refuses
// everything else. The admin's actual names live in displayNameAr and displayName, and those
// are what editors read.
//
// Refusing outright was correct and unhelpful: typing `قالب الأخبار` or `Test 1` in that box is
// the obvious thing to do, and the answer was an error message after pressing Convert. Cleaning
// as it is typed means the rule is visible instead of explained — you watch `Test 1` become
// `test-1`.
//
// Arabic is dropped rather than transliterated. A transliteration would be a guess, and a guess
// baked into a folder name is worse than an empty box that says "type an English id": the id
// appears in the repository, in URLs, and in every future conversation about that template.
export function normalizeTemplateId(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')   // spaces, underscores, Arabic, punctuation
    .replace(/-+/g, '-')            // never two hyphens in a row
    .replace(/^-+|-+$/g, '')        // nor one at either end
    .slice(0, 60);
}
