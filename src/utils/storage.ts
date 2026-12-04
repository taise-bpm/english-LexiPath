import { LessonProgress, UserProgress } from '../types/grammar';
import { WordStatus } from '../types/vocabulary';

const STORAGE_KEY = 'lexipath_grammar_progress_v1';

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultProgress(): UserProgress {
  return {
    xp: 0,
    streakDays: 1,
    lastActiveDate: getTodayDateString(),
    lessons: {},
    vocab: {}
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as UserProgress;
    if (!parsed || typeof parsed !== 'object' || !parsed.lessons) {
      return createDefaultProgress();
    }
    return updateStreak({
      ...parsed,
      vocab: parsed.vocab ?? {}
    });
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): UserProgress {
  const fresh = createDefaultProgress();
  saveProgress(fresh);
  return fresh;
}

function updateStreak(progress: UserProgress): UserProgress {
  const today = getTodayDateString();
  if (progress.lastActiveDate === today) {
    return progress;
  }
  const prev = new Date(progress.lastActiveDate);
  const curr = new Date(today);
  const diffDays = Math.round(
    (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
  );
  const nextStreak = diffDays === 1 ? progress.streakDays + 1 : 1;
  const updated: UserProgress = {
    ...progress,
    streakDays: nextStreak,
    lastActiveDate: today
  };
  saveProgress(updated);
  return updated;
}

export function getLessonProgress(
  progress: UserProgress,
  lessonId: string
): LessonProgress {
  return (
    progress.lessons[lessonId] ?? {
      learnCompleted: false,
      practiceCompleted: false,
      exerciseResults: {},
      bestScorePercent: 0
    }
  );
}

export function computeLessonCompletionPercent(
  lessonProgress: LessonProgress,
  totalExercises: number
): number {
  const learnWeight = lessonProgress.learnCompleted ? 25 : 0;
  const practiceWeight = lessonProgress.practiceCompleted ? 25 : 0;
  const solvedCorrect = Object.values(lessonProgress.exerciseResults).filter(
    Boolean
  ).length;
  const exerciseWeight =
    totalExercises > 0
      ? Math.round((solvedCorrect / totalExercises) * 50)
      : 50;
  return Math.min(100, learnWeight + practiceWeight + exerciseWeight);
}

export function getWordStatus(
  progress: UserProgress,
  wordId: string
): WordStatus {
  return progress.vocab?.[wordId] ?? 'new';
}

