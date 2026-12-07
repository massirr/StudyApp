## Decisions

1. **Numbers only in the app, names only in the gallery.** The quiz asks "Welk nummer is...?", so the quiz images carry numbers only. The labelled Dutch/English versions are for studying and live outside the app.
2. **Same numbering as before.** 1 dipstick, 2 oil filler cap, 3 coolant reservoir, 4 brake fluid reservoir, 5 washer fluid cap, 6 battery. Radiator cap is new as 7. Existing prompts and answer options stay valid.
3. **Offset markers.** Each marker sits next to its part with a short leader and a dot, so the part (for example the yellow dipstick loop) stays visible.
4. **Own photos are credit-free.** No author or licence applies, but the explanation says "eigen foto van de leerling" so the test can tell them apart. Files end in `-own.jpg`.
5. **Privacy.** Photos are re-saved without EXIF so no GPS location is shipped. No number plate is visible in any photo.
6. **Size.** Engine bay 1200 px wide, close-ups 900 px wide, JPEG quality 82, each under 250 KB.
7. **Answer balance.** The three new single-answer questions go to letters b, d, d so "Banden en vloeistoffen" stays within the allowed spread.
8. **Brake and coolant levels.** The tanks are cream or translucent and the MIN/MAX lines are not visible in the photos, so no question depends on seeing them.

## Risks

- The marker positions were set by eye on the learner's photos; each is checked at full size and at 400 px wide.
- Removing the Opel photos loses the second car for comparison; git history keeps them.
