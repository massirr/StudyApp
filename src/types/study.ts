import { QuizQuestion } from './quiz';

export interface SourceLink {
    label: string;
    url: string;
}

export interface SourceReference {
    id: string;
    label: string;
    url: string;
    usageNote: string;
}

export interface ContentNote {
    id: string;
    topicId: string;
    text: string;
    sourceUrls: string[];
}

export interface Subtopic {
    id: string;
    title: string;
    summary: string;
}

export interface Topic {
    id: string;
    slug: string;
    title: string;
    summary: string;
    subtopics: Subtopic[];
    sourceLinks: SourceLink[];
    studyOrder: number;
    // Optional study media shown above the topic's question deck.
    passage?: { title?: string; text: string };
    audio?: { src: string; title?: string };
}

export interface ProgressPreferences {
    compactMode?: boolean;
    showCompletedTopics?: boolean;
}

export interface ProgressState {
    version: number;
    completedTopicIds: string[];
    completedSubtopicIds: Record<string, string[]>;
    lastVisitedTopicSlug?: string;
    preferences?: ProgressPreferences;
}

export type SourcePolicy = 'microsoft-only' | 'any';

export interface Subject {
    id: string;
    slug: string;
    name: string;
    shortLabel: string; // pixel hero; A-Z 0-9 hyphen space only
    tagline: string;
    sourcePolicy?: SourcePolicy; // defaults to 'any'
    sources: SourceReference[];
    topics: Topic[];
    questions: QuizQuestion[];
    notes: ContentNote[];
}

/** One finished quiz deck. Raw counts are kept alongside the percentage so an
 *  attempt stays interpretable if a topic's question count later changes. */
export interface QuizAttempt {
    finishedAt: string; // ISO 8601 — survives JSON round-tripping, sorts lexicographically
    correct: number;
    total: number;
    percent: number;
    deck?: string; // deckHash of the questions; absent on older attempts
}

export interface SubjectProgress {
    completedTopicIds: string[];
    completedSubtopicIds: Record<string, string[]>;
    lastVisitedTopicSlug?: string;
    // topicHash at the moment each topic was completed. Absent on older data.
    completedDecks?: Record<string, string>;
    // Finished attempts per topic id, oldest first, capped at ATTEMPT_LIMIT.
    // Optional so existing v2 payloads stay valid without a migration.
    attempts?: Record<string, QuizAttempt[]>;
}

export interface ProgressStateV2 {
    version: 2;
    subjects: Record<string, SubjectProgress>;
    preferences?: ProgressPreferences;
}
