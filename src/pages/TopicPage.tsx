import React, { useEffect } from 'react';
import { formatQuestionCount, getCodeSnippetQuestionsForTopic, getContentNotesForTopic, getQuestionCountForTopic, getSourceByUrl } from '../data/subjects';
import { Subject, Topic } from '../types/study';
import { useProgress } from '../hooks/useProgress';
import { bestAttempt, latestAttempt } from '../utils/progressStorage';

interface TopicPageProps {
    subject: Subject;
    topic: Topic;
}

const TopicPage: React.FC<TopicPageProps> = ({ subject, topic }) => {
    const { setLastVisitedTopic, attemptsFor, currentAttemptsFor } = useProgress(subject);
    const notes = getContentNotesForTopic(subject, topic.id);
    const questionCount = getQuestionCountForTopic(subject, topic.id);
    const level2Count = getCodeSnippetQuestionsForTopic(subject, topic.id).length;
    const level1Count = questionCount - level2Count;
    // Derive from the list already in hand — bestFor/latestFor would each re-read
    // and re-validate the same stored array.
    const attempts = attemptsFor(topic.id);
    const currentAttempts = currentAttemptsFor(topic.id);
    const best = bestAttempt(currentAttempts);
    const latest = latestAttempt(currentAttempts);

    useEffect(() => {
        setLastVisitedTopic(topic.slug);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [topic.slug]);

    return (
        <section className="topic-page" aria-label={`Topic ${topic.title}`}>
            <nav className="breadcrumbs" aria-label="Breadcrumbs">
                <a href={`/${subject.slug}`}>Dashboard</a>
                <span>/</span>
                <span>{topic.title}</span>
            </nav>

            <header className="topic-header-block">
                <h1>{topic.title}</h1>
                <p>{topic.summary}</p>
            </header>

            <section className="topic-section">
                <h2>Subtopics</h2>
                <ul className="subtopic-list">
                    {topic.subtopics.map((subtopic) => (
                        <li key={subtopic.id}>
                            <h3>{subtopic.title}</h3>
                            <p>{subtopic.summary}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="topic-section">
                <h2>{subject.sourcePolicy === 'microsoft-only' ? 'Official Microsoft Sources' : 'Sources'}</h2>
                <ul className="source-list">
                    {topic.sourceLinks.map((source) => {
                        const sourceRef = getSourceByUrl(subject, source.url);
                        return (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noreferrer">
                                    {source.label}
                                </a>
                                {sourceRef?.usageNote && <p>{sourceRef.usageNote}</p>}
                            </li>
                        );
                    })}
                </ul>
            </section>

            {notes.length > 0 && (
                <section className="topic-section">
                    <h2>Study Notes</h2>
                    <ul className="subtopic-list">
                        {notes.map((note) => (
                            <li key={note.id}>
                                <p>{note.text}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {attempts.length > 0 && (
                <section className="topic-section">
                    <h2>Your attempts</h2>
                    <div className="attempt-summary">
                        <div className="attempt-stat">
                            <span className="attempt-stat-value">{best ? `${best.percent}%` : '-'}</span>
                            <span className="attempt-stat-label">Best</span>
                        </div>
                        <div className="attempt-stat">
                            <span className="attempt-stat-value">{latest ? `${latest.percent}%` : '-'}</span>
                            <span className="attempt-stat-label">Latest</span>
                        </div>
                        <div className="attempt-stat">
                            <span className="attempt-stat-value">{attempts.length}</span>
                            <span className="attempt-stat-label">
                                {attempts.length === 1 ? 'Attempt' : 'Attempts'}
                            </span>
                        </div>
                    </div>
                    <ul className="attempt-list">
                        {[...attempts].reverse().map((a) => (
                            <li key={a.finishedAt}>
                                <span className="attempt-date">
                                    {new Date(a.finishedAt).toLocaleDateString(undefined, {
                                        day: 'numeric',
                                        month: 'short'
                                    })}
                                </span>
                                <span className="attempt-score">
                                    {a.correct}/{a.total} · {a.percent}%
                                    {!currentAttempts.includes(a) && ' · older questions'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section className="topic-section">
                <h2>Knowledge Check</h2>
                <p>Use the quiz to validate your understanding for this topic.</p>
                <p>This topic has {formatQuestionCount(questionCount, level2Count)}.</p>
                {level1Count > 0 && (
                    <p>
                        <a
                            className="primary-button"
                            href={`/${subject.slug}/quiz?topic=${encodeURIComponent(topic.slug)}`}
                        >
                            {level2Count > 0
                                ? `Level 1: ${formatQuestionCount(level1Count)}`
                                : 'Open Quiz'}
                        </a>
                    </p>
                )}
                {level2Count > 0 && (
                    <p>
                        <a
                            className="primary-button"
                            href={`/${subject.slug}/quiz?topic=${encodeURIComponent(topic.slug)}&level=2`}
                        >
                            Level 2: {formatQuestionCount(level2Count)} with code
                        </a>
                    </p>
                )}
            </section>
        </section>
    );
};

export default TopicPage;
