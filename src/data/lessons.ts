import { juniorLessons } from './juniorLessons';
import { intermediateLessons } from './intermediateLessons';
import { advancedLessons } from './advancedLessons';
import { Lesson, LevelId } from '../types/grammar';

export const ALL_LESSONS: Lesson[] = [
  ...juniorLessons,
  ...intermediateLessons,
  ...advancedLessons
];

export interface LevelMeta {
  id: LevelId;
  label: string;
  tagline: string;
  description: string;
  accentHex: string;
  badgeClass: string;
}

export const LEVELS: LevelMeta[] = [
  {
    id: 'junior',
    label: 'Junior',
    tagline: 'Core Foundations',
    description:
      'Build rock-solid confidence with articles, pronouns, everyday present/past tenses, and time/place prepositions.',
    accentHex: '#059669',
    badgeClass: 'level-junior'
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    tagline: 'Fluency & Structure',
    description:
      'Connect timelines, express plans and rules naturally, unlock conditionals, and master passive & relative clauses.',
    accentHex: '#4F46E5',
    badgeClass: 'level-intermediate'
  },
  {
    id: 'advanced',
    label: 'Advanced',
    tagline: 'Mastery & Nuance',
    description:
      'Refine style with mixed conditionals, formal subjunctive, dramatic inversion, participle flow, and past deduction.',
    accentHex: '#B45309',
    badgeClass: 'level-advanced'
  }
];

export function getLessonsByLevel(level: LevelId): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.level === level).sort(
    (a, b) => a.order - b.order
  );
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}
