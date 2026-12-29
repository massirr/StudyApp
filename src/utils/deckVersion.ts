import { QuizQuestion } from '../types/quiz';
import { Subject, SubjectProgress, QuizAttempt } from '../types/study';
import { getCodeSnippetQuestionsForTopic, getQuestionsForTopic } from '../data/subjects';
import { latestAttempt, readAttempts } from './progressStorage';

/**
 * Fingerprint of a set of questions (32-bit FNV-1a). It changes when a question
 * is added, removed, moved or changed in a way that affects the answer, so data
 * saved in the browser can be tied to the questions it was made with.
 * Explanations and sources are left out: fixing a typo there keeps progress.
 */
export const deckHash = (questions: QuizQuestion[]): string => {
    const text = JSON.stringify(
        questions.map((q) => [
            q.id,
            q.type,
            q.prompt,
            q.codeSnippet?.code,
            q.options,
            q.correctOptionIds,
            q.acceptedAnswers,
            q.sampleAnswer
        ])
    );
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
    }
    return (hash >>> 0).toString(36);
};

const topicDecks = (subject: Subject, topicId: string) =>
    [
        getQuestionsForTopic(subject, topicId),
        getCodeSnippetQuestionsForTopic(subject, topicId)
    ].filter((deck) => deck.length > 0);

export const topicHash = (subject: Subject, topicId: string): string =>
    topicDecks(subject, topicId).map(deckHash).join('-');

/** Whether an attempt was made on the topic's present questions. Attempts saved
 *  before hashes existed are judged by their number of questions. */
export const isCurrentAttempt = (
    subject: Subject,
    topicId: string,
    attempt: QuizAttempt
): boolean =>
    topicDecks(subject, topicId).some((deck) =>
        attempt.deck ? attempt.deck === deckHash(deck) : attempt.total === deck.length
    );

/** Whether a completed topic still has the questions it was completed with. */
export const isCompletionCurrent = (
    subject: Subject,
    progress: SubjectProgress,
    topicId: string
): boolean => {
    const saved = progress.completedDecks?.[topicId];
    if (saved) return saved === topicHash(subject, topicId);
    const latest = latestAttempt(readAttempts(progress, topicId));
    return !latest || isCurrentAttempt(subject, topicId, latest);
};
