import { useContext } from 'react';
import { ProgressContext } from '../context/ProgressContext';
import { Subject, SubjectProgress } from '../types/study';
import { isCompletionCurrent, isCurrentAttempt, topicHash } from '../utils/deckVersion';
import {
    appendAttempt,
    bestAttempt,
    emptySubjectProgress,
    latestAttempt,
    readAttempts
} from '../utils/progressStorage';
import { scorePercent } from './useQuizState';

export const useProgress = (subject: Subject) => {
    const subjectId = subject.id;
    const ctx = useContext(ProgressContext);
    if (!ctx) {
        throw new Error('useProgress must be used within ProgressProvider');
    }

    const stored = ctx.state.subjects[subjectId] ?? emptySubjectProgress();
    // A topic whose questions changed since it was completed is open again.
    const progress: SubjectProgress = {
        ...stored,
        completedTopicIds: stored.completedTopicIds.filter((id) =>
            isCompletionCurrent(subject, stored, id)
        )
    };
    const complete = (p: SubjectProgress, topicId: string): SubjectProgress => ({
        ...p,
        completedTopicIds: [...new Set([...p.completedTopicIds, topicId])],
        completedDecks: { ...p.completedDecks, [topicId]: topicHash(subject, topicId) }
    });
    const attemptsFor = (topicId: string) => readAttempts(stored, topicId);
    const currentAttemptsFor = (topicId: string) =>
        attemptsFor(topicId).filter((a) => isCurrentAttempt(subject, topicId, a));

    return {
        progress,
        hasNewQuestions: (topicId: string) =>
            stored.completedTopicIds.includes(topicId) &&
            !progress.completedTopicIds.includes(topicId),
        toggleTopicComplete: (topicId: string) => {
            const isComplete = progress.completedTopicIds.includes(topicId);
            ctx.updateSubject(subjectId, (p) =>
                isComplete
                    ? { ...p, completedTopicIds: p.completedTopicIds.filter((id) => id !== topicId) }
                    : complete(p, topicId)
            );
        },
        markTopicComplete: (topicId: string) =>
            ctx.updateSubject(subjectId, (p) => complete(p, topicId)),
        setLastVisitedTopic: (slug: string) =>
            ctx.updateSubject(subjectId, (p) =>
                p.lastVisitedTopicSlug === slug ? p : { ...p, lastVisitedTopicSlug: slug }
            ),
        recordAttempt: (topicId: string, correct: number, total: number, deck: string) =>
            ctx.updateSubject(subjectId, (p) =>
                appendAttempt(p, topicId, {
                    finishedAt: new Date().toISOString(),
                    correct,
                    total,
                    percent: scorePercent(correct, total),
                    deck
                })
            ),
        attemptsFor,
        currentAttemptsFor,
        bestFor: (topicId: string) => bestAttempt(currentAttemptsFor(topicId)),
        latestFor: (topicId: string) => latestAttempt(currentAttemptsFor(topicId)),
        resetProgress: ctx.resetProgress
    };
};
