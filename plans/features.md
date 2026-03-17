# canopy/json — Features

## Json.Decode Additions (from json-extra)

- [ ] `optionalField : String -> Decoder a -> Decoder (Maybe a)` — Field that may not exist (different from `maybe`)
- [ ] `optionalNullableField : String -> Decoder a -> Decoder (Maybe a)` — Field that may not exist or be null
- [ ] `withDefault : a -> Decoder a -> Decoder a` — Provide default on failure
- [ ] `datetime : Decoder Posix` — Decode ISO 8601 timestamps
- [ ] `url : Decoder Url` — Decode URL strings
- [ ] `set : Decoder comparable -> Decoder (Set comparable)` — Decode into Set
- [ ] `dict2 : Decoder comparable -> Decoder v -> Decoder (Dict comparable v)` — Decode dict with non-string keys
- [ ] `sequence : List (Decoder a) -> Decoder (List a)` — Run decoders in sequence
- [ ] `fromResult : Result String a -> Decoder a` — Convert Result to Decoder
- [ ] `fromMaybe : String -> Maybe a -> Decoder a` — Convert Maybe to Decoder

## Json.Encode Additions

- [ ] `maybe : (a -> Value) -> Maybe a -> Value` — Encode Maybe (null for Nothing)
