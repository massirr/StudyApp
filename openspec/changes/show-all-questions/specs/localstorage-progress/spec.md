## ADDED Requirements

### Requirement: Saved data is tied to the questions it was made with
In-progress quizzes, topic completion and attempts SHALL store a hash of the questions they were
made with. Data whose hash differs from the present questions SHALL NOT be applied to them, and
attempt history SHALL be kept. The hash SHALL ignore explanations and sources.

#### Scenario: Half-finished quiz
- **WHEN** a quiz was left half-finished and its questions have changed since
- **THEN** the quiz SHALL start at the first question with no answers counted

#### Scenario: Completed topic
- **WHEN** a completed topic's questions have changed since
- **THEN** the dashboard SHALL show it as "New questions" and count it as remaining

#### Scenario: Older attempts
- **WHEN** an attempt was made on a previous set of questions
- **THEN** it SHALL stay in the history, marked as older, and SHALL NOT count as best or latest

#### Scenario: Attempts without a hash
- **WHEN** an attempt was saved before hashes existed
- **THEN** it SHALL count as current only if its number of questions matches a present level
