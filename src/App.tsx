import { useMemo, useState } from 'react';
import {
  BookOpen,
  Compass,
  Dumbbell,
  Flame,
  GraduationCap,
  Search,
  Sparkles,
  ArrowLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  RotateCcw,
  Zap,
  BookMarked
} from 'lucide-react';
import { ALL_LESSONS, LEVELS, getLessonById } from './data/lessons';
import { VOCAB_WORDS } from './data/vocabulary';
import { Exercise, LevelId, UserProgress } from './types/grammar';
import { WordStatus } from './types/vocabulary';
import {
  clearProgress,
  computeLessonCompletionPercent,
  getLessonProgress,
  getWordStatus,
  loadProgress,
  saveProgress
} from './utils/storage';
import { LearnTab } from './components/LearnTab';
import { PracticeTab } from './components/PracticeTab';
import { ExercisesTab } from './components/ExercisesTab';
import { VocabularyHub } from './components/VocabularyHub';

type LessonTab = 'learn' | 'practice' | 'exercises';
type AppSection = 'grammar' | 'vocabulary';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [section, setSection] = useState<AppSection>('grammar');
  const [selectedLevel, setSelectedLevel] = useState<LevelId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<LessonTab>('learn');
  const [mixedChallengeLevel, setMixedChallengeLevel] = useState<
    LevelId | 'all' | null
  >(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const activeLesson = activeLessonId ? getLessonById(activeLessonId) : undefined;

  const updateAndSaveProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  };

  const handleCompleteLearn = (lessonId: string) => {
    updateAndSaveProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      if (lp.learnCompleted) return prev;
      return {
        ...prev,
        xp: prev.xp + 15,
        lessons: {
          ...prev.lessons,
          [lessonId]: { ...lp, learnCompleted: true }
        }
      };
    });
  };

  const handleCompletePractice = (lessonId: string) => {
    updateAndSaveProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      if (lp.practiceCompleted) return prev;
      return {
        ...prev,
        xp: prev.xp + 15,
        lessons: {
          ...prev.lessons,
          [lessonId]: { ...lp, practiceCompleted: true }
        }
      };
    });
  };

  const handleRecordExerciseResult = (
    lessonId: string,
    exerciseId: string,
    correct: boolean
  ) => {
    updateAndSaveProgress((prev) => {
      const lp = getLessonProgress(prev, lessonId);
      const alreadySolved = lp.exerciseResults[exerciseId] === true;
      const nextResults = { ...lp.exerciseResults, [exerciseId]: correct };
      const lessonObj = getLessonById(lessonId);
      const total = lessonObj?.exercises.length ?? 6;
      const solvedCount = Object.values(nextResults).filter(Boolean).length;
      const scorePercent = Math.round((solvedCount / total) * 100);
      const gainedXp = correct && !alreadySolved ? 10 : 0;

      return {
        ...prev,
        xp: prev.xp + gainedXp,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lp,
            exerciseResults: nextResults,
            bestScorePercent: Math.max(lp.bestScorePercent, scorePercent)
          }
        }
      };
    });
  };

  const handleRecordMixedResult = (exerciseId: string, correct: boolean) => {
    const owner = ALL_LESSONS.find((l) =>
      l.exercises.some((ex) => ex.id === exerciseId)
    );
    if (owner) {
      handleRecordExerciseResult(owner.id, exerciseId, correct);
    }
  };

  const handleSetWordStatus = (wordId: string, status: WordStatus) => {
    updateAndSaveProgress((prev) => {
      const prevStatus = getWordStatus(prev, wordId);
      const gainedXp = status === 'mastered' && prevStatus !== 'mastered' ? 10 : 0;
      return {
        ...prev,
        xp: prev.xp + gainedXp,
        vocab: {
          ...(prev.vocab ?? {}),
          [wordId]: status
        }
      };
    });
  };

  const masteredVocabCount = useMemo(() => {
    return VOCAB_WORDS.filter((w) => getWordStatus(progress, w.id) === 'mastered')
      .length;
  }, [progress]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_LESSONS.filter((lesson) => {
      if (selectedLevel !== 'all' && lesson.level !== selectedLevel) {
        return false;
      }
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedLevel, searchQuery]);

  const mixedExercises: Exercise[] = useMemo(() => {
    if (mixedChallengeLevel === null) return [];
    const pool = ALL_LESSONS.filter(
      (l) => mixedChallengeLevel === 'all' || l.level === mixedChallengeLevel
    ).flatMap((l) => l.exercises.slice(0, 2));
    return pool.slice(0, 6);
  }, [mixedChallengeLevel]);

  const totalCompletedLessons = useMemo(() => {
    return ALL_LESSONS.filter((lesson) => {
      const lp = getLessonProgress(progress, lesson.id);
      return computeLessonCompletionPercent(lp, lesson.exercises.length) === 100;
    }).length;
  }, [progress]);

  const openLesson = (lessonId: string, tab: LessonTab = 'learn') => {
    setSection('grammar');
    setMixedChallengeLevel(null);
    setActiveLessonId(lessonId);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = (level?: LevelId | 'all') => {
    setActiveLessonId(null);
    setMixedChallengeLevel(null);
    if (level) setSelectedLevel(level);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchSection = (nextSection: AppSection) => {
    setSection(nextSection);
    setActiveLessonId(null);
    setMixedChallengeLevel(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      {/* Top Navigation */}
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => {
              setSection('grammar');
              goHome('all');
            }}
          >
            <div className="brand-mark">
              <GraduationCap size={20} />
            </div>
            <div className="brand-text">
              <span className="brand-title">LexiPath</span>
              <span className="brand-sub">Grammar &amp; Daily Vocab</span>
            </div>
          </button>

          <div className="section-switcher" role="tablist" aria-label="App sections">
            <button
              type="button"
              role="tab"
              aria-selected={section === 'grammar'}
              className={`section-switch-btn ${
                section === 'grammar' ? 'section-switch-btn--active' : ''
              }`}
              onClick={() => switchSection('grammar')}
            >
              <BookOpen size={15} />
              <span>Grammar</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={section === 'vocabulary'}
              className={`section-switch-btn ${
                section === 'vocabulary' ? 'section-switch-btn--active' : ''
              }`}
              onClick={() => switchSection('vocabulary')}
            >
              <BookMarked size={15} />
              <span>Daily Words</span>
              <span className="section-switch-badge">
                {masteredVocabCount}/{VOCAB_WORDS.length}
              </span>
            </button>
          </div>

          <nav className="level-nav" aria-label="Lesson categories">
            <button
              type="button"
              className={`nav-pill ${
                !activeLesson && mixedChallengeLevel === null && selectedLevel === 'all'
                  ? 'nav-pill--active'
                  : ''
              }`}
              onClick={() => goHome('all')}
            >
              All
            </button>
            {LEVELS.map((lvl) => {
              const isCurrent =
                activeLesson?.level === lvl.id ||
                (!activeLesson &&
                  mixedChallengeLevel === null &&
                  selectedLevel === lvl.id);
              return (
                <button
                  key={lvl.id}
                  type="button"
                  className={`nav-pill nav-pill--${lvl.id} ${
                    isCurrent ? 'nav-pill--active' : ''
                  }`}
                  onClick={() => goHome(lvl.id)}
                >
                  {lvl.label}
                </button>
              );
            })}
          </nav>

          <div className="stats-bar">
            <div className="stat-chip" title="Daily learning streak">
              <Flame size={15} className="stat-chip__flame" />
              <span>{progress.streakDays}d</span>
            </div>
            <div className="stat-chip" title="Total grammar XP earned">
              <Sparkles size={15} className="stat-chip__xp" />
              <span>{progress.xp} XP</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main-container">
        {section === 'vocabulary' ? (
          <VocabularyHub
            progress={progress}
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
            onSetWordStatus={handleSetWordStatus}
          />
        ) : mixedChallengeLevel !== null ? (
          <div className="lesson-workspace">
            <div className="breadcrumb-row">
              <button
                type="button"
                className="back-link"
                onClick={() => setMixedChallengeLevel(null)}
              >
                <ArrowLeft size={16} />
                <span>Back to Lessons</span>
              </button>
              <span className="level-badge level-badge--mixed">
                {mixedChallengeLevel === 'all'
                  ? 'All-Level Quick Challenge'
                  : `${
                      LEVELS.find((l) => l.id === mixedChallengeLevel)?.label
                    } Quick Challenge`}
              </span>
            </div>

            <ExercisesTab
              key={`mixed-${mixedChallengeLevel}`}
              title="Mixed Grammar Challenge"
              exercises={mixedExercises}
              savedResults={{}}
              onRecordResult={handleRecordMixedResult}
              onFinishAll={() => setMixedChallengeLevel(null)}
            />
          </div>
        ) : activeLesson ? (
          /* Active Lesson View */
          <div className="lesson-workspace">
            <div className="breadcrumb-row">
              <button
                type="button"
                className="back-link"
                onClick={() => goHome(activeLesson.level)}
              >
                <ArrowLeft size={16} />
                <span>
                  {LEVELS.find((l) => l.id === activeLesson.level)?.label} Lessons
                </span>
              </button>

              <span className={`level-badge level-badge--${activeLesson.level}`}>
                {LEVELS.find((l) => l.id === activeLesson.level)?.label} • Lesson{' '}
                {activeLesson.order}
              </span>
            </div>

            <div className="lesson-hero">
              <div className="lesson-hero__top">
                <div>
                  <h1 className="lesson-hero__title">{activeLesson.title}</h1>
                  <p className="lesson-hero__subtitle">{activeLesson.subtitle}</p>
                </div>
                <div className="lesson-hero__meta">
                  <span className="meta-pill">
                    <Clock size={14} />
                    {activeLesson.estimatedMinutes} min
                  </span>
                  <span className="meta-pill">
                    {computeLessonCompletionPercent(
                      getLessonProgress(progress, activeLesson.id),
                      activeLesson.exercises.length
                    )}
                    % Mastery
                  </span>
                </div>
              </div>

              {/* 3 Interactive Learning Tabs */}
              <div className="workspace-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'learn'}
                  className={`workspace-tab ${
                    activeTab === 'learn' ? 'workspace-tab--active' : ''
                  }`}
                  onClick={() => setActiveTab('learn')}
                >
                  <BookOpen size={17} />
                  <span>1. Easy Guide</span>
                  {getLessonProgress(progress, activeLesson.id).learnCompleted && (
                    <CheckCircle2 size={15} className="tab-done-icon" />
                  )}
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'practice'}
                  className={`workspace-tab ${
                    activeTab === 'practice' ? 'workspace-tab--active' : ''
                  }`}
                  onClick={() => setActiveTab('practice')}
                >
                  <Compass size={17} />
                  <span>2. Usage Practice</span>
                  {getLessonProgress(progress, activeLesson.id)
                    .practiceCompleted && (
                    <CheckCircle2 size={15} className="tab-done-icon" />
                  )}
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'exercises'}
                  className={`workspace-tab ${
                    activeTab === 'exercises' ? 'workspace-tab--active' : ''
                  }`}
                  onClick={() => setActiveTab('exercises')}
                >
                  <Dumbbell size={17} />
                  <span>
                    3. Exercises ({activeLesson.exercises.length})
                  </span>
                </button>
              </div>
            </div>

            {activeTab === 'learn' && (
              <LearnTab
                key={`learn-${activeLesson.id}`}
                lesson={activeLesson}
                isCompleted={
                  getLessonProgress(progress, activeLesson.id).learnCompleted
                }
                onCompleteLearn={() => handleCompleteLearn(activeLesson.id)}
                onGoToPractice={() => setActiveTab('practice')}
              />
            )}

            {activeTab === 'practice' && (
              <PracticeTab
                key={`practice-${activeLesson.id}`}
                lesson={activeLesson}
                isCompleted={
                  getLessonProgress(progress, activeLesson.id).practiceCompleted
                }
                onCompletePractice={() => handleCompletePractice(activeLesson.id)}
                onGoToExercises={() => setActiveTab('exercises')}
              />
            )}

            {activeTab === 'exercises' && (
              <ExercisesTab
                key={`ex-${activeLesson.id}`}
                exercises={activeLesson.exercises}
                savedResults={
                  getLessonProgress(progress, activeLesson.id).exerciseResults
                }
                onRecordResult={(exId, ok) =>
                  handleRecordExerciseResult(activeLesson.id, exId, ok)
                }
                onFinishAll={() => goHome(activeLesson.level)}
              />
            )}
          </div>
        ) : (
          /* Home Dashboard & Category Browser */
          <div className="dashboard">
            <section className="hero-banner">
              <div className="hero-banner__content">
                <span className="hero-eyebrow">Interactive English Grammar</span>
                <h1 className="hero-title">
                  Learn grammar clearly, practice real usage, and test yourself.
                </h1>
                <p className="hero-desc">
                  Choose your path from <strong>Junior</strong>,{' '}
                  <strong>Intermediate</strong>, or <strong>Advanced</strong>{' '}
                  lessons. Every topic includes visual sentence anatomy, audio
                  pronunciation, real-world dialogues, and hands-on exercises.
                </p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() =>
                      setMixedChallengeLevel(
                        selectedLevel === 'all' ? 'all' : selectedLevel
                      )
                    }
                  >
                    <Zap size={17} />
                    <span>
                      {selectedLevel === 'all'
                        ? 'Quick 6-Question Challenge'
                        : `Quick ${
                            LEVELS.find((l) => l.id === selectedLevel)?.label
                          } Challenge`}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => switchSection('vocabulary')}
                  >
                    <BookMarked size={17} />
                    <span>Daily Conversation Words</span>
                  </button>
                  <span className="hero-progress-note">
                    {totalCompletedLessons} of {ALL_LESSONS.length} lessons mastered
                  </span>
                </div>
              </div>
            </section>

            {/* Category Cards: Junior, Intermediate, Advanced */}
            <section aria-label="Skill Levels">
              <div className="section-heading-row">
                <h2 className="section-heading">Select Your Level</h2>
                {selectedLevel !== 'all' && (
                  <button
                    type="button"
                    className="clear-link-btn"
                    onClick={() => setSelectedLevel('all')}
                  >
                    Show All Levels
                  </button>
                )}
              </div>

              <div className="levels-grid">
                {LEVELS.map((lvl) => {
                  const lvlLessons = ALL_LESSONS.filter((l) => l.level === lvl.id);
                  const avgPercent = Math.round(
                    lvlLessons.reduce((acc, l) => {
                      const lp = getLessonProgress(progress, l.id);
                      return (
                        acc +
                        computeLessonCompletionPercent(lp, l.exercises.length)
                      );
                    }, 0) / Math.max(1, lvlLessons.length)
                  );
                  const isSelected = selectedLevel === lvl.id;

                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      className={`level-card level-card--${lvl.id} ${
                        isSelected ? 'level-card--selected' : ''
                      }`}
                      onClick={() =>
                        setSelectedLevel((prev) =>
                          prev === lvl.id ? 'all' : lvl.id
                        )
                      }
                    >
                      <div className="level-card__top">
                        <span className={`level-badge level-badge--${lvl.id}`}>
                          {lvl.label}
                        </span>
                        <span className="level-card__count">
                          {lvlLessons.length} Lessons
                        </span>
                      </div>
                      <h3 className="level-card__tagline">{lvl.tagline}</h3>
                      <p className="level-card__desc">{lvl.description}</p>

                      <div className="level-card__progress">
                        <div className="progress-track">
                          <div
                            className={`progress-fill progress-fill--${lvl.id}`}
                            style={{ width: `${avgPercent}%` }}
                          />
                        </div>
                        <span className="level-card__pct">{avgPercent}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Search & Lesson Catalog */}
            <section>
              <div className="catalog-toolbar">
                <h2 className="section-heading">
                  {selectedLevel === 'all'
                    ? 'All Grammar Lessons'
                    : `${
                        LEVELS.find((l) => l.id === selectedLevel)?.label
                      } Curriculum`}
                </h2>
                <div className="search-box">
                  <Search size={16} className="search-box__icon" />
                  <input
                    type="search"
                    placeholder="Search topics (e.g., conditionals, articles, modals)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search grammar lessons"
                  />
                </div>
              </div>

              {filteredLessons.length === 0 ? (
                <div className="card empty-state">
                  <p>No lessons matched “{searchQuery}”.</p>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedLevel('all');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="lessons-grid">
                  {filteredLessons.map((lesson) => {
                    const lp = getLessonProgress(progress, lesson.id);
                    const pct = computeLessonCompletionPercent(
                      lp,
                      lesson.exercises.length
                    );
                    const solvedCount = Object.values(lp.exerciseResults).filter(
                      Boolean
                    ).length;

                    return (
                      <article key={lesson.id} className="lesson-card">
                        <div className="lesson-card__header">
                          <span className={`level-badge level-badge--${lesson.level}`}>
                            {LEVELS.find((l) => l.id === lesson.level)?.label} • #
                            {lesson.order}
                          </span>
                          <span className="lesson-card__time">
                            <Clock size={13} />
                            {lesson.estimatedMinutes} min
                          </span>
                        </div>

                        <h3 className="lesson-card__title">{lesson.title}</h3>
                        <p className="lesson-card__sub">{lesson.subtitle}</p>

                        <div className="lesson-card__tags">
                          {lesson.tags.map((tag) => (
                            <span key={tag} className="topic-tag">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="lesson-card__footer">
                          <div className="lesson-card__stats">
                            <div className="progress-track progress-track--sm">
                              <div
                                className={`progress-fill progress-fill--${lesson.level}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span>
                              {pct}% • {solvedCount}/{lesson.exercises.length} exercises
                            </span>
                          </div>

                          <div className="lesson-card__btns">
                            <button
                              type="button"
                              className="btn btn--sm btn--subtle"
                              onClick={() => openLesson(lesson.id, 'exercises')}
                            >
                              Practice
                            </button>
                            <button
                              type="button"
                              className="btn btn--sm btn--primary"
                              onClick={() => openLesson(lesson.id, 'learn')}
                            >
                              <span>Open</span>
                              <ChevronRight size={15} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Footer & Reset */}
            <footer className="app-footer">
              <span>
                Progress is saved automatically in your browser.
              </span>
              {!confirmReset ? (
                <button
                  type="button"
                  className="clear-link-btn"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={13} /> Reset Progress
                </button>
              ) : (
                <div className="reset-confirm">
                  <span>Reset all XP & lesson progress?</span>
                  <button
                    type="button"
                    className="btn btn--sm btn--danger"
                    onClick={() => {
                      setProgress(clearProgress());
                      setConfirmReset(false);
                    }}
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn--sm btn--subtle"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
