## 1. Images
- [x] 1.1 Make numbers-only quiz photos from the learner's four photos (offset markers, EXIF stripped, sized as in design.md)
- [x] 1.2 Check each at full size and at 400 px wide
- [x] 1.3 Make labelled NL/EN gallery copies in `content/vehicle-check/gallery/`

## 2. Subject
- [x] 2.1 Point `q-42` to `q-46` at the own photos with new `alt` and own-photo note
- [x] 2.2 Add `q-89` (coolant tank), `q-90` (brake reservoir), `q-91` (radiator cap)
- [x] 2.3 Remove the Opel photos, `src-photo-1`, `src-photo-4` and the Opel gallery image
- [x] 2.4 Update `content/vehicle-check/photo-credits.md`

## 3. Tests and checks
- [x] 3.1 Split the credit test into own photos and third-party photos; add an EXIF check
- [x] 3.2 `npm run test:unit`
- [x] 3.3 `npm run build`
- [x] 3.4 View the quiz at phone width and check the new images load
- [x] 3.5 Archive with `openspec archive vehicle-check-own-car-photos`
