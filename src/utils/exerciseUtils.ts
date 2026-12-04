import { FillExercise } from '../types/grammar';

/**
 * Normalizes smart quotes, whitespace, and casing so learners are not penalized
 * for typing straight apostrophes (') vs curly apostrophes (’).
 */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ');
}

export function isFillAnswerCorrect(
  userInput: string,
  exercise: Pick<FillExercise, 'acceptedAnswers'>
): boolean {
  const normalizedUser = normalizeAnswer(userInput);
  if (!normalizedUser) return false;
  return exercise.acceptedAnswers.some(
    (accepted) => normalizeAnswer(accepted) === normalizedUser
  );
}

export function isReorderAnswerCorrect(
  selectedWords: string[],
  correctSentence: string
): boolean {
  return normalizeAnswer(selectedWords.join(' ')) === normalizeAnswer(correctSentence);
}

/**
 * Deterministic shuffle seeded by exercise ID so tiles start scrambled consistently.
 */
export function getScrambledWords(words: string[], seed: string): string[] {
  const copy = [...words];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  for (let i = copy.length - 1; i > 0; i -= 1) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}
