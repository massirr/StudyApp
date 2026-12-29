## RENAMED Requirements

- FROM: `### Requirement: Short-text results feed scoring and Level-2 unlock`
- TO: `### Requirement: Short-text results feed scoring`

## MODIFIED Requirements

### Requirement: Short-text results feed scoring
A `shortText` result SHALL contribute to the topic's completion score exactly as a scored MCQ does.

#### Scenario: Short-text counts toward the score
- **WHEN** a deck containing short-text questions is completed
- **THEN** each correct short-text answer SHALL count as one correct answer in the score
