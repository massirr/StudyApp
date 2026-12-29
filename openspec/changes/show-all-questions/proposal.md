## Why

Questions with a `codeSnippet` were left out of every count and stayed locked until Level 1 was
passed at 70%. DevOps stores 35 questions but showed 18, so the app looked incomplete.

Requested by the owner on 2026-12-29 ("I don't see the same amount of questions, you can improve
the code").

## What Changes

- Topic counts include both levels and say how many questions contain code.
- The subject picker and the dashboard show the subject's total.
- Level 2 is open from the start. The 70% lock, its hint and the stored unlock flag are removed.
- The split into Level 1 (no code) and Level 2 (code) stays.

- Data saved in the browser carries a hash of the questions it was made with. When the questions
  change, a half-finished quiz starts fresh, a completed topic opens again as "New questions", and
  older scores stay in the history but no longer count as best or latest. (Owner, 2026-12-29: "we
  need a new hash for the browser to know it's new and not link it to the previous data".)

## Impact

- `index.ts`, `TopicPage`, `DashboardPage`, `SubjectPickerPage`, `QuizPage`, `useProgress`.
- Adds `src/utils/deckVersion.ts`. No question schema or content change. An old `level2UnlockedTopicIds` value in localStorage is ignored.
