## MODIFIED Requirements

### Requirement: Score screen offers Level 2 only when Level 2 exists
After a Level-1 quiz is completed for a topic, the score screen SHALL link to Level 2 at any score
when that topic has at least one Level-2 question, and SHALL NOT show the link when it has none.

#### Scenario: Topic with Level-2 questions
- **WHEN** a topic that has Level-2 questions is completed at any score
- **THEN** the score screen SHALL show the Level-2 call-to-action

#### Scenario: Topic without Level-2 questions
- **WHEN** a topic that has no Level-2 questions is completed at any score
- **THEN** the score screen SHALL NOT show the Level-2 call-to-action
