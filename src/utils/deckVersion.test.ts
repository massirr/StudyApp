import { describe, expect, it } from 'vitest';
import { getSubjectBySlug } from '../data/subjects';
import { Subject } from '../types/study';
import { deckHash, isCompletionCurrent, isCurrentAttempt, topicHash } from './deckVersion';
import { emptySubjectProgress } from './progressStorage';

const subject = getSubjectBySlug('devops')!;
const topicId = subject.topics[0].id;
const extra = { ...subject.questions.find((q) => q.topicId === topicId)!, id: 'q-new' };
const grown: Subject = { ...subject, questions: [...subject.questions, extra] };
const attempt = { finishedAt: '2026-12-29T10:00:00Z', correct: 1, percent: 100 };

describe('deckHash', () => {
  const [q, ...rest] = subject.questions;
  it('is stable, and ignores explanations and sources', () => {
    expect(deckHash([{ ...q, explanation: 'x', sourceUrls: [] }, ...rest])).toBe(deckHash([q, ...rest]));
  });
  it('changes when a question is added or its answer changes', () => {
    expect(deckHash(rest)).not.toBe(deckHash([q, ...rest]));
    expect(deckHash([{ ...q, correctOptionIds: ['zz'] }, ...rest])).not.toBe(deckHash([q, ...rest]));
  });
});

describe('saved progress after the questions change', () => {
  it('reopens a completed topic', () => {
    const p = {
      ...emptySubjectProgress(),
      completedTopicIds: [topicId],
      completedDecks: { [topicId]: topicHash(subject, topicId) }
    };
    expect(isCompletionCurrent(subject, p, topicId)).toBe(true);
    expect(isCompletionCurrent(grown, p, topicId)).toBe(false);
  });
  it('judges data without a hash by its number of questions', () => {
    const old = { ...attempt, total: 999 };
    expect(isCurrentAttempt(subject, topicId, old)).toBe(false);
    const p = { ...emptySubjectProgress(), completedTopicIds: [topicId] };
    expect(isCompletionCurrent(subject, { ...p, attempts: { [topicId]: [old] } }, topicId)).toBe(false);
    expect(isCompletionCurrent(subject, p, topicId)).toBe(true);
  });
});
