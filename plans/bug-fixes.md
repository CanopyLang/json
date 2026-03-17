# canopy/json — Upstream Bug Fixes

From elm-janitor/json stack-1.1.3. All kernel JS fixes.

---

## oneOf Decoder Equality (HIGH)

- [x] **Fix `_Json_equality` for MAP decoders.** (elm/json#32)
  `_Json_equality` called `_Json_listEquality` on what is actually a JS array (not an Elm linked list). This caused incorrect virtual DOM diffing — decoders that were equal appeared unequal, forcing unnecessary DOM recreation and event handler re-registration.
  Fix: rename old `_Json_listEquality` to `_Json_arrayEquality` (for JS arrays), and add new `_Json_listEquality` that correctly traverses Elm linked lists (using `.a` for head and `.b` for tail).
  Note: lydell's virtual-dom rewrite eliminates `_Json_equality` entirely by always updating mutable handler references — but this fix is still needed if we don't adopt the full rewrite.

## TouchList Support (MEDIUM)

- [x] **Make `Json.Decode.list`/`array` work on `TouchList` objects.** (elm/json#9)
  Touch events produce `TouchList` objects that fail the `_Json_isArray` check. Add `TouchList` to the array type check.

## HTMLCollection and NodeList Support (MEDIUM)

- [x] **Make `Json.Decode.list`/`array` work on `HTMLCollection` and `NodeList`.** (elm/json#22)
  `element.children` returns `HTMLCollection`, `document.querySelectorAll` returns `NodeList` — both fail `_Json_isArray`. Add both to the check.
