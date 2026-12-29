## ADDED Requirements

### Requirement: Displayed counts include every question
Question counts shown to the learner SHALL include questions with a `codeSnippet`.

#### Scenario: Topic counts match the stored questions
- **WHEN** the counts of all topics in a subject are added up
- **THEN** the sum SHALL equal the number of questions stored for that subject
