import { describe, expect, it } from 'vitest';
import {
  getSubjects,
  getSubjectBySlug,
  getAllQuestions,
  getQuestionsForTopic,
  getCodeSnippetQuestionsForTopic,
  getQuestionCountForTopic,
  formatQuestionCount,
} from './index';

describe('subject registry', () => {
  it('loads dp-750', () => {
    const s = getSubjectBySlug('dp-750');
    expect(s?.name).toMatch(/DP-750/);
    expect(s?.topics).toHaveLength(6);
    expect(s?.questions.length).toBeGreaterThan(0);
  });
  it('lists dp-750 among subjects', () => {
    expect(getSubjects().map((s) => s.slug)).toContain('dp-750');
  });
  it('auto-discovers subject JSONs without registry edits (yb1398)', () => {
    expect(getSubjects().map((s) => s.slug)).toContain('yb1398');
  });
  it('returns undefined for unknown slug', () => {
    expect(getSubjectBySlug('nope')).toBeUndefined();
  });
});

describe('code-snippet tier split (D8)', () => {
  const s = getSubjectBySlug('dp-750')!;
  const topicId = s.topics[0].id;
  it('getAllQuestions excludes code-snippet questions', () => {
    expect(getAllQuestions(s).every((q) => !q.codeSnippet)).toBe(true);
  });
  it('getQuestionsForTopic returns only regular questions for that topic', () => {
    const regs = getQuestionsForTopic(s, topicId);
    expect(regs.every((q) => q.topicId === topicId && !q.codeSnippet)).toBe(true);
    expect(regs.length).toBeGreaterThan(0);
  });
  it('getCodeSnippetQuestionsForTopic returns only code questions for that topic', () => {
    const code = getCodeSnippetQuestionsForTopic(s, topicId);
    expect(code.every((q) => q.topicId === topicId && !!q.codeSnippet)).toBe(true);
  });
  it('topic counts add up to every stored question, code questions included', () => {
    for (const subject of getSubjects()) {
      const shown = subject.topics.reduce((n, t) => n + getQuestionCountForTopic(subject, t.id), 0);
      expect(shown, subject.slug).toBe(subject.questions.length);
    }
  });
  it('formats counts', () => {
    expect(formatQuestionCount(1)).toBe('1 question');
    expect(formatQuestionCount(4, 3)).toBe('4 questions, 3 with code');
  });
});
