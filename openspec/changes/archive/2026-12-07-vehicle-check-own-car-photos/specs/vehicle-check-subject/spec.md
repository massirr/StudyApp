## MODIFIED Requirements

### Requirement: Engine-bay questions use a real photo
The engine-bay questions SHALL use a photograph of a real car with numbered markers, and the numbers named in prompts and answers SHALL match the markers in the photo. The photo MAY show the learner's own car. A close-up photo MAY be used for a part, with the same number on its marker as in the main photo. No engine-bay question SHALL use a schematic diagram. The images SHALL carry numbers only, never part names.

#### Scenario: Marker numbers match the questions
- **WHEN** a question asks "Welk nummer is de oliepeilstok?"
- **THEN** the correct option SHALL be the number printed next to the dipstick in the photo

#### Scenario: Washer fluid question uses a photo
- **WHEN** a question asks "Wat is nummer 5 in het Engels?"
- **THEN** its image SHALL be a photograph (not an SVG) with marker 5 on the washer fluid cap

## ADDED Requirements

### Requirement: Own photos are marked and carry no location data
A photograph taken by the learner SHALL be stored with a file name ending in `-own.jpg`, SHALL have its EXIF metadata removed, and its question explanation SHALL say it is the learner's own photo. It does not need an author or licence credit.

#### Scenario: Own photo note
- **WHEN** a question uses a `-own.jpg` image
- **THEN** its explanation SHALL contain "eigen foto van de leerling"

#### Scenario: No metadata
- **WHEN** an `-own.jpg` file is read
- **THEN** it SHALL contain no EXIF entries
