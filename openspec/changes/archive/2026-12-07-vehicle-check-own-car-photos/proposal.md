## Why

The engine-bay questions in "Banden en vloeistoffen" use freely licensed photos of an Opel Corsa. The learner has now taken photos of his own car (a Toyota) and asked to have them in the course: finding the parts on the car he actually drives is the point of the questions. The earlier decision to leave out photos of the learner's car (see `content/vehicle-check/photo-credits.md`) is reversed at his request.

## What Changes

- Add four numbers-only quiz photos of the learner's car: engine bay (markers 1 to 7), coolant tank (marker 3), brake fluid reservoir (marker 4), washer fluid cap (marker 5). Location metadata (EXIF) is stripped.
- Point `q-42`, `q-43`, `q-44`, `q-46` at the engine-bay photo and `q-45` at the washer-cap photo, with new `alt` text and an own-photo note instead of a third-party credit.
- Add three questions: what you check at the coolant tank (and when), which fluid is in the brake reservoir, and which number is the radiator cap.
- Remove the two Opel photos, their two `sources` entries and the labelled Opel gallery image, since no question uses them any more.
- Keep labelled Dutch/English copies of the learner's photos in `content/vehicle-check/gallery/` (not shipped in the app).
- Test: own photos (file name ends in `-own.jpg`) need an own-photo note instead of an author and licence.

Out of scope: engine, schema or MCP changes; replacing the dipstick and TWI photos (they are not of the learner's car).

## Capabilities

### Modified Capabilities
- `vehicle-check-subject`: the engine-bay photo may be the learner's own car; own photos carry an own-photo note instead of a licence credit.

## Impact

- `public/images/vehicle-check/`: adds 4 `*-own.jpg`, removes `engine-bay-photo.jpg` and `washer-cap-photo.jpg`.
- `src/data/subjects/vehicle-check.json`: five questions edited, three added, two `sources` removed.
- `src/data/subjects/vehicle-check.test.ts`: credit test split into own photos and third-party photos.
- `content/vehicle-check/photo-credits.md` and `content/vehicle-check/gallery/`.
