export type LevelId = 'junior' | 'intermediate' | 'advanced';

export type PartColor = 'blue' | 'emerald' | 'amber' | 'purple' | 'rose';

export interface AnatomyPart {
  text: string;
  role: string;
  explanation: string;
  color: PartColor;
}

export interface AnatomyExample {
  label: string;
  parts: AnatomyPart[];
}

export interface GrammarRule {
  title: string;
  formula: string;
  explanation: string;
  example: string;
}

export interface CommonMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface SentenceLabVariant {
  id: string;
  label: string;
  group: string;
  sentence: string;
  highlight: string;
  note: string;
}

export interface ContextSnippet {
  title: string;
  setting: string;
  lines: {
    speaker?: string;
    segments: {
      text: string;
      tip?: string;
      highlight?: boolean;
    }[];
  }[];
}

export interface McqExercise {
  id: string;
  type: 'mcq';
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FillExercise {
  id: string;
  type: 'fill';
  promptBefore: string;
  promptAfter: string;
  hint: string;
  wordBank?: string[];
  acceptedAnswers: string[];
  explanation: string;
}

export interface ReorderExercise {
  id: string;
  type: 'reorder';
  instruction: string;
  words: string[];
  correctSentence: string;
  explanation: string;
}

export interface FixErrorExercise {
  id: string;
  type: 'fix';
  instruction: string;
  segments: {
    text: string;
    isError?: boolean;
  }[];
  correctionOptions: string[];
  correctOptionIndex: number;
  explanation: string;
}

export type Exercise =
  | McqExercise
  | FillExercise
  | ReorderExercise
  | FixErrorExercise;

export interface Lesson {
  id: string;
  level: LevelId;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  tags: string[];
  learn: {
    bigIdea: string;
    analogy: string;
    whenToUse: string[];
    anatomy: AnatomyExample[];
    rules: GrammarRule[];
    commonMistakes: CommonMistake[];
    quickCheck: McqExercise;
  };
  practice: {
    labPrompt: string;
    labVariants: SentenceLabVariant[];
    contexts: ContextSnippet[];
  };
  exercises: Exercise[];
}

export interface LessonProgress {
  learnCompleted: boolean;
  practiceCompleted: boolean;
  exerciseResults: Record<string, boolean>;
  bestScorePercent: number;
}

export interface UserProgress {
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  lessons: Record<string, LessonProgress>;
  vocab?: Record<string, 'new' | 'studying' | 'mastered'>;
}
