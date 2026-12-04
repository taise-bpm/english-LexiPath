import { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Eye,
  HelpCircle,
  Layers,
  Lightbulb,
  MessageCircle,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
  Bookmark
} from 'lucide-react';
import { LEVELS } from '../data/lessons';
import { VOCAB_WORDS } from '../data/vocabulary';
import { LevelId, UserProgress } from '../types/grammar';
import { VocabWord, WordStatus } from '../types/vocabulary';
import { getWordStatus } from '../utils/storage';
import { speakEnglish } from '../utils/speech';
import { SpeakButton } from './SpeakButton';

interface VocabularyHubProps {
  progress: UserProgress;
  selectedLevel: LevelId | 'all';
  onSelectLevel: (level: LevelId | 'all') => void;
  onSetWordStatus: (wordId: string, status: WordStatus) => void;
}

type VocabMode = 'browse' | 'flashcards' | 'quiz';
type StatusFilter = 'all' | 'studying' | 'mastered' | 'new';

interface VocabQuizItem {
  id: string;
  wordObj: VocabWord;
  questionType: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function VocabularyHub({
  progress,
  selectedLevel,
  onSelectLevel,
  onSetWordStatus
}: VocabularyHubProps) {
  const [mode, setMode] = useState<VocabMode>('browse');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [onlyUnmastered, setOnlyUnmastered] = useState(true);

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const stats = useMemo(() => {
    let mastered = 0;
    let studying = 0;
    for (const w of VOCAB_WORDS) {
      const s = getWordStatus(progress, w.id);
      if (s === 'mastered') mastered += 1;
      else if (s === 'studying') studying += 1;
    }
    return {
      total: VOCAB_WORDS.length,
      mastered,
      studying
    };
  }, [progress]);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCAB_WORDS.filter((w) => {
      if (selectedLevel !== 'all' && w.level !== selectedLevel) return false;
      const st = getWordStatus(progress, w.id);
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.synonyms.some((s) => s.toLowerCase().includes(q)) ||
        w.forms.some((f) => f.word.toLowerCase().includes(q))
      );
    });
  }, [selectedLevel, statusFilter, searchQuery, progress]);

  const flashcardDeck = useMemo(() => {
    const levelPool = VOCAB_WORDS.filter(
      (w) => selectedLevel === 'all' || w.level === selectedLevel
    );
    if (!onlyUnmastered) return levelPool;
    const unmastered = levelPool.filter(
      (w) => getWordStatus(progress, w.id) !== 'mastered'
    );
    return unmastered.length > 0 ? unmastered : levelPool;
  }, [selectedLevel, onlyUnmastered, progress]);

  const safeCardIdx = flashcardDeck.length > 0 ? cardIdx % flashcardDeck.length : 0;
  const activeCard = flashcardDeck[safeCardIdx];

  const quizQuestions: VocabQuizItem[] = useMemo(() => {
    const pool = VOCAB_WORDS.filter(
      (w) => selectedLevel === 'all' || w.level === selectedLevel
    );
    const rotated = pool.map((_, i) => pool[(i + quizSeed) % pool.length]);
    const picked = rotated.slice(0, Math.min(5, rotated.length));

    return picked.map((target, idx) => {
      const distractors = VOCAB_WORDS.filter((w) => w.id !== target.id)
        .slice(idx * 2, idx * 2 + 3);
      while (distractors.length < 3) {
        const fallback = VOCAB_WORDS.find(
          (w) => w.id !== target.id && !distractors.includes(w)
        );
        if (!fallback) break;
        distractors.push(fallback);
      }

      if (idx % 3 === 0) {
        // Synonym match
        const correctSyn = target.synonyms[0];
        const wrongSyns = distractors.map((d) => d.synonyms[0]);
        const options = [correctSyn, ...wrongSyns];
        const shift = (idx + quizSeed) % options.length;
        const rotatedOpts = options.map((_, i) => options[(i + shift) % options.length]);
        return {
          id: `vq-${target.id}-${quizSeed}`,
          wordObj: target,
          questionType: 'Synonym Match',
          prompt: `Which word or phrase is closest in meaning to "${target.word}"?`,
          options: rotatedOpts,
          correctIndex: rotatedOpts.indexOf(correctSyn),
          explanation: `"${target.word}" (${target.ipa}) means: ${target.meaning} Common synonyms: ${target.synonyms.join(', ')}.`
        };
      }

      if (idx % 3 === 1) {
        // Meaning -> Word
        const options = [target.word, ...distractors.map((d) => d.word)];
        const shift = (idx + 1 + quizSeed) % options.length;
        const rotatedOpts = options.map((_, i) => options[(i + shift) % options.length]);
        return {
          id: `vq-${target.id}-${quizSeed}`,
          wordObj: target,
          questionType: 'Daily Meaning',
          prompt: `Which word means: "${target.meaning}"`,
          options: rotatedOpts,
          correctIndex: rotatedOpts.indexOf(target.word),
          explanation: `"${target.word}" (${target.phoneticHint}) fits! Example: "${target.conversation.speakerA}"`
        };
      }

      // Word family / conversation usage
      const options = [target.word, ...distractors.map((d) => d.word)];
      const shift = (idx + 2 + quizSeed) % options.length;
      const rotatedOpts = options.map((_, i) => options[(i + shift) % options.length]);
      return {
        id: `vq-${target.id}-${quizSeed}`,
        wordObj: target,
        questionType: 'Memory Tip Match',
        prompt: `Which word matches this conversation tip: "${target.memoryTip}"`,
        options: rotatedOpts,
        correctIndex: rotatedOpts.indexOf(target.word),
        explanation: `"${target.word}" — ${target.memoryTip}`
      };
    });
  }, [selectedLevel, quizSeed]);

  const activeQuiz = quizQuestions[quizIdx];

  const handleRestartQuiz = () => {
    setQuizSeed((s) => s + 1);
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  return (
    <div className="dashboard">
      {/* Vocab Hero */}
      <section className="hero-banner hero-banner--vocab">
        <div className="hero-banner__content">
          <span className="hero-eyebrow">Daily Conversation Vocabulary</span>
          <h1 className="hero-title">
            Speak naturally with essential daily words, forms &amp; synonyms.
          </h1>
          <p className="hero-desc">
            Explore <strong>{stats.total} high-impact conversation words</strong> across{' '}
            <strong>Junior</strong>, <strong>Intermediate</strong>, and{' '}
            <strong>Advanced</strong> levels. Listen to normal or slow pronunciation,
            master word families, and save your study progress automatically.
          </p>

          <div className="vocab-stats-row">
            <div className="vocab-stat-pill vocab-stat-pill--ok">
              <CheckCircle2 size={16} />
              <span>
                <strong>{stats.mastered}</strong>/{stats.total} Mastered
              </span>
            </div>
            <div className="vocab-stat-pill vocab-stat-pill--study">
              <Bookmark size={16} />
              <span>
                <strong>{stats.studying}</strong> Currently Studying
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Level Category Cards */}
      <section aria-label="Vocabulary Levels">
        <div className="section-heading-row">
          <h2 className="section-heading">Vocabulary Categories</h2>
          {selectedLevel !== 'all' && (
            <button
              type="button"
              className="clear-link-btn"
              onClick={() => {
                onSelectLevel('all');
                setCardIdx(0);
                setFlipped(false);
              }}
            >
              Show All Levels
            </button>
          )}
        </div>

        <div className="levels-grid">
          {LEVELS.map((lvl) => {
            const words = VOCAB_WORDS.filter((w) => w.level === lvl.id);
            const masteredCount = words.filter(
              (w) => getWordStatus(progress, w.id) === 'mastered'
            ).length;
            const studyingCount = words.filter(
              (w) => getWordStatus(progress, w.id) === 'studying'
            ).length;
            const pct = Math.round((masteredCount / Math.max(1, words.length)) * 100);
            const isSelected = selectedLevel === lvl.id;

            return (
              <button
                key={lvl.id}
                type="button"
                className={`level-card level-card--${lvl.id} ${
                  isSelected ? 'level-card--selected' : ''
                }`}
                onClick={() => {
                  onSelectLevel(selectedLevel === lvl.id ? 'all' : lvl.id);
                  setCardIdx(0);
                  setFlipped(false);
                  handleRestartQuiz();
                }}
              >
                <div className="level-card__top">
                  <span className={`level-badge level-badge--${lvl.id}`}>
                    {lvl.label}
                  </span>
                  <span className="level-card__count">
                    {words.length} Words • {studyingCount} Studying
                  </span>
                </div>
                <h3 className="level-card__tagline">
                  {lvl.id === 'junior'
                    ? 'Everyday Essentials'
                    : lvl.id === 'intermediate'
                    ? 'Smooth Daily Fluency'
                    : 'Polished Nuance'}
                </h3>
                <p className="level-card__desc">
                  {lvl.id === 'junior'
                    ? 'Must-know verbs and adjectives for travel, schedules, requests, and polite chats.'
                    : lvl.id === 'intermediate'
                    ? 'Natural phrases for clarifying, compromising, showing gratitude, and workplace talks.'
                    : 'Expressive words to sound articulate, candid, pragmatic, and persuasive.'}
                </p>

                <div className="level-card__progress">
                  <div className="progress-track">
                    <div
                      className={`progress-fill progress-fill--${lvl.id}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="level-card__pct">
                    {masteredCount}/{words.length}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mode Switcher */}
      <section className="vocab-toolbar-card card">
        <div className="vocab-modes" role="tablist" aria-label="Vocabulary study modes">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'browse'}
            className={`workspace-tab ${
              mode === 'browse' ? 'workspace-tab--active' : ''
            }`}
            onClick={() => setMode('browse')}
          >
            <BookMarked size={17} />
            <span>Word Cards ({filteredWords.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'flashcards'}
            className={`workspace-tab ${
              mode === 'flashcards' ? 'workspace-tab--active' : ''
            }`}
            onClick={() => {
              setMode('flashcards');
              setFlipped(false);
            }}
          >
            <Layers size={17} />
            <span>Flashcard Memory ({flashcardDeck.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            className={`workspace-tab ${
              mode === 'quiz' ? 'workspace-tab--active' : ''
            }`}
            onClick={() => setMode('quiz')}
          >
            <HelpCircle size={17} />
            <span>Quick Recall Quiz</span>
          </button>
        </div>

        {mode === 'browse' && (
          <div className="vocab-filters-row">
            <div className="pill-tabs" role="group" aria-label="Filter by study status">
              {(
                [
                  { id: 'all', label: 'All Words' },
                  { id: 'studying', label: 'Studying' },
                  { id: 'mastered', label: 'Mastered' },
                  { id: 'new', label: 'New' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={
                    statusFilter === tab.id ? 'pill-tab pill-tab--active' : 'pill-tab'
                  }
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="search-box">
              <Search size={16} className="search-box__icon" />
              <input
                type="search"
                placeholder="Search word, form, or synonym..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search vocabulary words"
              />
            </div>
          </div>
        )}
      </section>

      {/* MODE 1: BROWSE WORD CARDS */}
      {mode === 'browse' && (
        <>
          {filteredWords.length === 0 ? (
            <div className="card empty-state">
              <p>No words match your current filter.</p>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  setStatusFilter('all');
                  setSearchQuery('');
                  onSelectLevel('all');
                }}
              >
                Show All Words
              </button>
            </div>
          ) : (
            <div className="vocab-grid">
              {filteredWords.map((item) => {
                const status = getWordStatus(progress, item.id);
                return (
                  <article
                    key={item.id}
                    className={`vocab-card vocab-card--${status}`}
                  >
                    <div className="vocab-card__top">
                      <div className="vocab-card__title-group">
                        <div className="vocab-card__word-row">
                          <h3 className="vocab-card__word">{item.word}</h3>
                          <span className="vocab-pos">{item.partOfSpeech}</span>
                          <span className={`level-badge level-badge--${item.level}`}>
                            {item.level}
                          </span>
                        </div>
                        <div className="vocab-pronunciation">
                          <span className="vocab-ipa">{item.ipa}</span>
                          <span className="vocab-phonetic">“{item.phoneticHint}”</span>
                        </div>
                      </div>

                      <div className="vocab-audio-btns">
                        <SpeakButton text={item.word} label="Listen" />
                        <SpeakButton text={item.word} label="Slow" rate={0.65} />
                      </div>
                    </div>

                    <p className="vocab-meaning">{item.meaning}</p>

                    <div className="vocab-memory-tip">
                      <Lightbulb size={15} className="vocab-memory-tip__icon" />
                      <span>{item.memoryTip}</span>
                    </div>

                    {/* Different Word Forms */}
                    <div className="vocab-section">
                      <span className="vocab-section__label">Word Forms (tap to hear)</span>
                      <div className="vocab-chips">
                        {item.forms.map((f) => (
                          <button
                            key={`${item.id}-${f.label}-${f.word}`}
                            type="button"
                            className="form-chip"
                            onClick={() =>
                              speakEnglish(f.word.replace(/\(.*?\)/g, '').trim())
                            }
                            title={`Pronounce "${f.word}"`}
                          >
                            <span className="form-chip__label">{f.label}:</span>
                            <span className="form-chip__word">{f.word}</span>
                            <Volume2 size={12} className="form-chip__icon" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Synonyms & Antonyms */}
                    <div className="vocab-section">
                      <span className="vocab-section__label">Synonyms &amp; Phrases</span>
                      <div className="vocab-chips">
                        {item.synonyms.map((syn) => (
                          <button
                            key={syn}
                            type="button"
                            className="syn-chip"
                            onClick={() => speakEnglish(syn)}
                            title={`Listen to synonym "${syn}"`}
                          >
                            ≈ {syn}
                          </button>
                        ))}
                        {item.antonyms?.map((ant) => (
                          <span key={ant} className="ant-chip">
                            ≠ {ant}
                          </span>
                        ))}
                      </div>
                      <div className="vocab-collocations">
                        {item.collocations.map((col) => (
                          <span key={col} className="topic-tag">
                            “{col}”
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Daily Conversation Example */}
                    <div className="vocab-dialogue">
                      <div className="vocab-dialogue__head">
                        <span className="vocab-dialogue__sit">
                          <MessageCircle size={14} /> {item.conversation.situation}
                        </span>
                        <SpeakButton
                          text={`${item.conversation.speakerA} ${
                            item.conversation.speakerB ?? ''
                          }`}
                          label="Play Chat"
                        />
                      </div>
                      <p className="vocab-dialogue__line">
                        <strong>A:</strong> {item.conversation.speakerA}
                      </p>
                      {item.conversation.speakerB && (
                        <p className="vocab-dialogue__line">
                          <strong>B:</strong> {item.conversation.speakerB}
                        </p>
                      )}
                    </div>

                    {/* Study Status Actions */}
                    <div className="vocab-card__actions">
                      <button
                        type="button"
                        className={`status-btn ${
                          status === 'studying' ? 'status-btn--studying' : ''
                        }`}
                        onClick={() =>
                          onSetWordStatus(
                            item.id,
                            status === 'studying' ? 'new' : 'studying'
                          )
                        }
                      >
                        <Bookmark size={15} />
                        <span>
                          {status === 'studying' ? 'Studying ✓' : 'Mark Studying'}
                        </span>
                      </button>

                      <button
                        type="button"
                        className={`status-btn ${
                          status === 'mastered' ? 'status-btn--mastered' : ''
                        }`}
                        onClick={() =>
                          onSetWordStatus(
                            item.id,
                            status === 'mastered' ? 'studying' : 'mastered'
                          )
                        }
                      >
                        <CheckCircle2 size={15} />
                        <span>
                          {status === 'mastered'
                            ? 'Mastered ✓'
                            : 'Mark Mastered (+10 XP)'}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* MODE 2: FLASHCARD MEMORY MODE */}
      {mode === 'flashcards' && activeCard && (
        <section className="card flashcard-stage">
          <div className="flashcard-topbar">
            <span className="progress-pill">
              Card {safeCardIdx + 1} of {flashcardDeck.length}
            </span>
            <label className="flashcard-toggle">
              <input
                type="checkbox"
                checked={onlyUnmastered}
                onChange={(e) => {
                  setOnlyUnmastered(e.target.checked);
                  setCardIdx(0);
                  setFlipped(false);
                }}
              />
              <span>Focus on unmastered words</span>
            </label>
          </div>

          <div className={`flashcard ${flipped ? 'flashcard--flipped' : ''}`}>
            <div className="flashcard__badges">
              <span className={`level-badge level-badge--${activeCard.level}`}>
                {activeCard.level}
              </span>
              <span className="vocab-pos">{activeCard.partOfSpeech}</span>
              <span className="topic-tag">
                Status: {getWordStatus(progress, activeCard.id)}
              </span>
            </div>

            <h3 className="flashcard__word">{activeCard.word}</h3>
            <p className="flashcard__pronunciation">
              {activeCard.ipa} • <em>“{activeCard.phoneticHint}”</em>
            </p>

            <div className="flashcard__audio">
              <SpeakButton text={activeCard.word} label="Listen" />
              <SpeakButton text={activeCard.word} label="Slow" rate={0.65} />
            </div>

            {!flipped ? (
              <button
                type="button"
                className="btn btn--primary flashcard__flip-btn"
                onClick={() => setFlipped(true)}
              >
                <Eye size={17} />
                <span>Reveal Meaning, Forms &amp; Synonyms</span>
              </button>
            ) : (
              <div className="flashcard__reveal">
                <p className="flashcard__meaning">{activeCard.meaning}</p>

                <div className="vocab-memory-tip">
                  <Lightbulb size={15} className="vocab-memory-tip__icon" />
                  <span>{activeCard.memoryTip}</span>
                </div>

                <div className="flashcard__meta-grid">
                  <div>
                    <span className="vocab-section__label">Word Forms</span>
                    <div className="vocab-chips">
                      {activeCard.forms.map((f) => (
                        <span key={`${f.label}-${f.word}`} className="form-chip">
                          <span className="form-chip__label">{f.label}:</span>{' '}
                          {f.word}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="vocab-section__label">Synonyms</span>
                    <div className="vocab-chips">
                      {activeCard.synonyms.map((syn) => (
                        <span key={syn} className="syn-chip">
                          ≈ {syn}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vocab-dialogue">
                  <p className="vocab-dialogue__line">
                    <strong>Example:</strong> {activeCard.conversation.speakerA}
                  </p>
                  {activeCard.conversation.speakerB && (
                    <p className="vocab-dialogue__line">
                      <strong>Reply:</strong> {activeCard.conversation.speakerB}
                    </p>
                  )}
                </div>

                <div className="flashcard__actions">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => {
                      onSetWordStatus(activeCard.id, 'studying');
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % flashcardDeck.length);
                    }}
                  >
                    <RotateCw size={16} />
                    <span>Keep Studying</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => {
                      onSetWordStatus(activeCard.id, 'mastered');
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % Math.max(1, flashcardDeck.length - 1));
                    }}
                  >
                    <CheckCircle2 size={16} />
                    <span>Got It — Mastered (+10 XP)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* MODE 3: QUICK RECALL QUIZ */}
      {mode === 'quiz' && (
        <section className="card exercise-card">
          {quizDone || !activeQuiz ? (
            <div className="summary-card">
              <div className="summary-trophy">
                <Sparkles size={30} />
              </div>
              <h3 className="summary-title">Vocabulary Check Complete!</h3>
              <p className="summary-score">
                You scored <strong>{quizScore}</strong> out of{' '}
                <strong>{quizQuestions.length}</strong>.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleRestartQuiz}
              >
                <RotateCw size={16} />
                <span>Play Another Round</span>
              </button>
            </div>
          ) : (
            <div>
              <div className="exercise-header">
                <div>
                  <span className="exercise-kicker">{activeQuiz.questionType}</span>
                  <h3 className="exercise-counter">
                    Question {quizIdx + 1} of {quizQuestions.length}
                  </h3>
                </div>
                <SpeakButton text={activeQuiz.wordObj.word} label="Hear Target Word" />
              </div>

              <p className="exercise-prompt">{activeQuiz.prompt}</p>

              <div className="qc-options">
                {activeQuiz.options.map((opt, idx) => {
                  let cls = '';
                  if (quizPicked !== null) {
                    if (idx === activeQuiz.correctIndex) cls = 'option-btn--correct';
                    else if (idx === quizPicked) cls = 'option-btn--wrong';
                  }
                  return (
                    <button
                      key={`${activeQuiz.id}-${opt}-${idx}`}
                      type="button"
                      disabled={quizPicked !== null}
                      className={`option-btn ${cls}`}
                      onClick={() => {
                        setQuizPicked(idx);
                        if (idx === activeQuiz.correctIndex) {
                          setQuizScore((s) => s + 1);
                          onSetWordStatus(activeQuiz.wordObj.id, 'mastered');
                        } else {
                          onSetWordStatus(activeQuiz.wordObj.id, 'studying');
                        }
                      }}
                    >
                      <span className="option-letter">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {quizPicked !== null && (
                <>
                  <div
                    className={`feedback-banner ${
                      quizPicked === activeQuiz.correctIndex
                        ? 'feedback-banner--ok'
                        : 'feedback-banner--bad'
                    }`}
                  >
                    <strong>
                      {quizPicked === activeQuiz.correctIndex
                        ? 'Nice! Word marked Mastered (+10 XP).'
                        : 'Saved to Studying for review!'}
                    </strong>{' '}
                    {activeQuiz.explanation}
                  </div>
                  <div className="exercise-actions">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => {
                        if (quizIdx + 1 < quizQuestions.length) {
                          setQuizIdx((i) => i + 1);
                          setQuizPicked(null);
                        } else {
                          setQuizDone(true);
                        }
                      }}
                    >
                      <span>
                        {quizIdx + 1 < quizQuestions.length
                          ? 'Next Question'
                          : 'See Quiz Score'}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
