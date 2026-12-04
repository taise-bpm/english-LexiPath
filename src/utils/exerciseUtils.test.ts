import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonsByLevel } from '../data/lessons';
import { VOCAB_WORDS, getVocabByLevel } from '../data/vocabulary';
import {
  getScrambledWords,
  isFillAnswerCorrect,
  isReorderAnswerCorrect,
  normalizeAnswer
} from './exerciseUtils';
import { createDefaultProgress, getWordStatus } from './storage';

describe('exerciseUtils', () => {
  it('normalizes curly apostrophes and extra whitespace', () => {
    expect(normalizeAnswer("  Didn’t   Find ")).toBe("didn't find");
  });

  it('checks fill answers flexibly across smart quotes and case', () => {
    expect(
      isFillAnswerCorrect("Didn't find", {
        acceptedAnswers: ["didn’t find", 'did not find']
      })
    ).toBe(true);
    expect(
      isFillAnswerCorrect('found', { acceptedAnswers: ["didn't find"] })
    ).toBe(false);
  });

  it('checks reorder sentences and deterministic scrambling', () => {
    const words = ['They', 'adopted', 'a', 'dog.'];
    const scrambled = getScrambledWords(words, 'seed-1');
    expect(scrambled.sort()).toEqual([...words].sort());
    expect(
      isReorderAnswerCorrect(['They', 'adopted', 'a', 'dog.'], 'They adopted a dog.')
    ).toBe(true);
  });
});

describe('curriculum integrity', () => {
  it('contains 5 lessons in each of Junior, Intermediate, and Advanced', () => {
    expect(getLessonsByLevel('junior')).toHaveLength(5);
    expect(getLessonsByLevel('intermediate')).toHaveLength(5);
    expect(getLessonsByLevel('advanced')).toHaveLength(5);
    expect(ALL_LESSONS).toHaveLength(15);
  });

  it('validates every exercise and practice highlight across all 15 lessons', () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.learn.anatomy.length).toBeGreaterThan(0);
      expect(lesson.exercises.length).toBeGreaterThanOrEqual(6);

      for (const variant of lesson.practice.labVariants) {
        const parts = variant.highlight
          .split('...')
          .map((p) => p.trim())
          .filter(Boolean);
        let searchFrom = 0;
        const lower = variant.sentence.toLowerCase();
        for (const part of parts) {
          const foundIdx = lower.indexOf(part.toLowerCase(), searchFrom);
          expect(
            foundIdx,
            `Lesson ${lesson.id} variant ${variant.id} highlight part "${part}" not found in "${variant.sentence}"`
          ).toBeGreaterThanOrEqual(0);
          searchFrom = foundIdx + part.length;
        }
      }

      for (const ex of lesson.exercises) {
        if (ex.type === 'mcq') {
          expect(ex.correctIndex).toBeGreaterThanOrEqual(0);
          expect(ex.correctIndex).toBeLessThan(ex.options.length);
        } else if (ex.type === 'fill') {
          expect(ex.acceptedAnswers.length).toBeGreaterThan(0);
        } else if (ex.type === 'reorder') {
          const expectedTokens = ex.correctSentence.split(' ').sort();
          const actualTokens = [...ex.words].sort();
          expect(
            actualTokens,
            `Reorder word mismatch in ${ex.id}`
          ).toEqual(expectedTokens);
        } else if (ex.type === 'fix') {
          const errorSegments = ex.segments.filter((s) => s.isError);
          expect(errorSegments, `Fix exercise ${ex.id} error segment count`).toHaveLength(1);
          expect(ex.correctOptionIndex).toBeGreaterThanOrEqual(0);
          expect(ex.correctOptionIndex).toBeLessThan(ex.correctionOptions.length);
        }
      }
    }
  });
});

describe('vocabulary curriculum integrity', () => {
  it('contains 10 daily conversation words in each of Junior, Intermediate, and Advanced', () => {
    expect(getVocabByLevel('junior')).toHaveLength(10);
    expect(getVocabByLevel('intermediate')).toHaveLength(10);
    expect(getVocabByLevel('advanced')).toHaveLength(10);
    expect(VOCAB_WORDS).toHaveLength(30);
  });

  it('validates pronunciation, word forms, synonyms, and progress tracking for every word', () => {
    const ids = new Set<string>();
    const progress = createDefaultProgress();

    for (const item of VOCAB_WORDS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.ipa.trim().length).toBeGreaterThan(0);
      expect(item.phoneticHint.trim().length).toBeGreaterThan(0);
      expect(item.forms.length).toBeGreaterThanOrEqual(2);
      expect(item.synonyms.length).toBeGreaterThanOrEqual(2);
      expect(item.collocations.length).toBeGreaterThanOrEqual(2);
      expect(item.conversation.speakerA.trim().length).toBeGreaterThan(0);
      expect(getWordStatus(progress, item.id)).toBe('new');
    }
  });
});
