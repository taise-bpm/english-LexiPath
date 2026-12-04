import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Trophy,
  Sparkles
} from 'lucide-react';
import {
  Exercise,
  FillExercise,
  FixErrorExercise,
  McqExercise,
  ReorderExercise
} from '../types/grammar';
import {
  getScrambledWords,
  isFillAnswerCorrect,
  isReorderAnswerCorrect
} from '../utils/exerciseUtils';
import { SpeakButton } from './SpeakButton';

interface ExercisesTabProps {
  exercises: Exercise[];
  savedResults: Record<string, boolean>;
  onRecordResult: (exerciseId: string, correct: boolean) => void;
  onFinishAll?: () => void;
  title?: string;
}

export function ExercisesTab({
  exercises,
  savedResults,
  onRecordResult,
  onFinishAll,
  title = 'Interactive Exercises'
}: ExercisesTabProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [sessionResults, setSessionResults] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completedSummary, setCompletedSummary] = useState(false);

  // Per-type interactive state
  const [mcqSelected, setMcqSelected] = useState<number | null>(null);
  const [fillValue, setFillValue] = useState('');
  const [reorderPicked, setReorderPicked] = useState<number[]>([]);
  const [fixPickedSegment, setFixPickedSegment] = useState<number | null>(null);
  const [fixCorrectionIdx, setFixCorrectionIdx] = useState<number | null>(null);

  const exercise = exercises[currentIdx];

  const scrambledWords = useMemo(() => {
    if (!exercise || exercise.type !== 'reorder') return [];
    return getScrambledWords(exercise.words, exercise.id);
  }, [exercise]);

  const resetCurrentInputs = () => {
    setSubmitted(false);
    setIsCorrect(false);
    setMcqSelected(null);
    setFillValue('');
    setReorderPicked([]);
    setFixPickedSegment(null);
    setFixCorrectionIdx(null);
  };

  if (!exercise) {
    return null;
  }

  const handleSubmit = () => {
    if (submitted) return;
    let passed = false;

    if (exercise.type === 'mcq') {
      if (mcqSelected === null) return;
      passed = mcqSelected === exercise.correctIndex;
    } else if (exercise.type === 'fill') {
      if (!fillValue.trim()) return;
      passed = isFillAnswerCorrect(fillValue, exercise);
    } else if (exercise.type === 'reorder') {
      if (reorderPicked.length !== scrambledWords.length) return;
      const chosenWords = reorderPicked.map((idx) => scrambledWords[idx]);
      passed = isReorderAnswerCorrect(chosenWords, exercise.correctSentence);
    } else if (exercise.type === 'fix') {
      if (fixPickedSegment === null || fixCorrectionIdx === null) return;
      const pickedIsError = Boolean(exercise.segments[fixPickedSegment]?.isError);
      passed = pickedIsError && fixCorrectionIdx === exercise.correctOptionIndex;
    }

    setSubmitted(true);
    setIsCorrect(passed);
    setSessionResults((prev) => ({ ...prev, [exercise.id]: passed }));
    onRecordResult(exercise.id, passed);
  };

  const handleNext = () => {
    if (currentIdx + 1 < exercises.length) {
      setCurrentIdx((prev) => prev + 1);
      resetCurrentInputs();
    } else {
      setCompletedSummary(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSessionResults({});
    setCompletedSummary(false);
    resetCurrentInputs();
  };

  const canSubmit = (() => {
    if (submitted) return false;
    if (exercise.type === 'mcq') return mcqSelected !== null;
    if (exercise.type === 'fill') return fillValue.trim().length > 0;
    if (exercise.type === 'reorder')
      return reorderPicked.length === scrambledWords.length;
    if (exercise.type === 'fix')
      return fixPickedSegment !== null && fixCorrectionIdx !== null;
    return false;
  })();

  const correctCount = Object.values(sessionResults).filter(Boolean).length;
  const totalCount = exercises.length;
  const scorePercent =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  if (completedSummary) {
    return (
      <section className="card summary-card">
        <div className="summary-trophy">
          <Trophy size={32} />
        </div>
        <h3 className="summary-title">Practice Complete!</h3>
        <p className="summary-score">
          You scored <strong>{correctCount}</strong> out of{' '}
          <strong>{totalCount}</strong> ({scorePercent}%)
        </p>

        <div className="summary-breakdown">
          {exercises.map((ex, idx) => {
            const ok = sessionResults[ex.id] ?? savedResults[ex.id];
            return (
              <button
                key={ex.id}
                type="button"
                className={`summary-dot ${ok ? 'summary-dot--ok' : 'summary-dot--bad'}`}
                onClick={() => {
                  setCompletedSummary(false);
                  setCurrentIdx(idx);
                  resetCurrentInputs();
                }}
                title={`Review Question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="summary-actions">
          <button type="button" className="btn btn--secondary" onClick={handleRestart}>
            <RotateCcw size={16} />
            <span>Try Again</span>
          </button>
          {onFinishAll && (
            <button type="button" className="btn btn--primary" onClick={onFinishAll}>
              <Sparkles size={16} />
              <span>Back to Lesson Hub</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <div className="tab-stack">
      <section className="card exercise-card">
        {/* Top bar */}
        <div className="exercise-header">
          <div>
            <span className="exercise-kicker">{title}</span>
            <h3 className="exercise-counter">
              Question {currentIdx + 1} of {exercises.length}
            </h3>
          </div>
          <div className="exercise-dots" aria-label="Question progress">
            {exercises.map((ex, idx) => {
              const res = sessionResults[ex.id] ?? savedResults[ex.id];
              let cls = 'ex-dot';
              if (idx === currentIdx) cls += ' ex-dot--current';
              else if (res === true) cls += ' ex-dot--ok';
              else if (res === false) cls += ' ex-dot--bad';
              return (
                <button
                  key={ex.id}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setCurrentIdx(idx);
                    resetCurrentInputs();
                  }}
                  aria-label={`Jump to question ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>

        {/* Exercise Body by Type */}
        {exercise.type === 'mcq' && (
          <McqBody
            exercise={exercise}
            selected={mcqSelected}
            submitted={submitted}
            onSelect={setMcqSelected}
          />
        )}

        {exercise.type === 'fill' && (
          <FillBody
            exercise={exercise}
            value={fillValue}
            submitted={submitted}
            isCorrect={isCorrect}
            onChange={setFillValue}
            onEnter={handleSubmit}
          />
        )}

        {exercise.type === 'reorder' && (
          <ReorderBody
            exercise={exercise}
            scrambledWords={scrambledWords}
            pickedIndices={reorderPicked}
            submitted={submitted}
            isCorrect={isCorrect}
            onPick={(idx) => setReorderPicked((prev) => [...prev, idx])}
            onRemove={(pos) =>
              setReorderPicked((prev) => prev.filter((_, i) => i !== pos))
            }
            onClear={() => setReorderPicked([])}
          />
        )}

        {exercise.type === 'fix' && (
          <FixBody
            exercise={exercise}
            pickedSegment={fixPickedSegment}
            pickedCorrection={fixCorrectionIdx}
            submitted={submitted}
            onPickSegment={setFixPickedSegment}
            onPickCorrection={setFixCorrectionIdx}
          />
        )}

        {/* Feedback */}
        {submitted && (
          <div
            className={`feedback-banner ${
              isCorrect ? 'feedback-banner--ok' : 'feedback-banner--bad'
            }`}
          >
            <div className="feedback-banner__row">
              {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              <div>
                <strong>{isCorrect ? 'Correct! (+10 XP)' : 'Not quite!'}</strong>{' '}
                <span>{exercise.explanation}</span>
              </div>
            </div>
            {exercise.type === 'reorder' && (
              <div className="feedback-answer-audio">
                <span>Answer: “{exercise.correctSentence}”</span>
                <SpeakButton text={exercise.correctSentence} compact />
              </div>
            )}
          </div>
        )}

        {/* Controls */}
        <div className="exercise-actions">
          {!submitted ? (
            <button
              type="button"
              className="btn btn--primary"
              disabled={!canSubmit}
              onClick={handleSubmit}
            >
              <span>Check Answer</span>
            </button>
          ) : (
            <button type="button" className="btn btn--primary" onClick={handleNext}>
              <span>
                {currentIdx + 1 < exercises.length ? 'Next Question' : 'View Results'}
              </span>
              <ArrowRight size={17} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function McqBody({
  exercise,
  selected,
  submitted,
  onSelect
}: {
  exercise: McqExercise;
  selected: number | null;
  submitted: boolean;
  onSelect: (idx: number) => void;
}) {
  return (
    <div className="exercise-body">
      <span className="exercise-type-badge">Multiple Choice</span>
      <p className="exercise-prompt">{exercise.prompt}</p>
      <div className="qc-options">
        {exercise.options.map((opt, idx) => {
          let stateClass = '';
          if (submitted) {
            if (idx === exercise.correctIndex) stateClass = 'option-btn--correct';
            else if (idx === selected) stateClass = 'option-btn--wrong';
          } else if (idx === selected) {
            stateClass = 'option-btn--picked';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={submitted}
              className={`option-btn ${stateClass}`}
              onClick={() => onSelect(idx)}
            >
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FillBody({
  exercise,
  value,
  submitted,
  isCorrect,
  onChange,
  onEnter
}: {
  exercise: FillExercise;
  value: string;
  submitted: boolean;
  isCorrect: boolean;
  onChange: (val: string) => void;
  onEnter: () => void;
}) {
  return (
    <div className="exercise-body">
      <span className="exercise-type-badge">Fill in the Blank</span>
      <div className="fill-sentence">
        <span>{exercise.promptBefore} </span>
        <input
          type="text"
          className={`fill-input ${
            submitted
              ? isCorrect
                ? 'fill-input--ok'
                : 'fill-input--bad'
              : ''
          }`}
          value={value}
          disabled={submitted}
          placeholder={exercise.hint}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onEnter();
          }}
          aria-label="Fill in the blank answer"
        />
        <span> {exercise.promptAfter}</span>
      </div>

      {exercise.wordBank && exercise.wordBank.length > 0 && (
        <div className="word-bank">
          <span className="word-bank__label">Quick word bank:</span>
          {exercise.wordBank.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={submitted}
              className={`word-chip ${value === chip ? 'word-chip--active' : ''}`}
              onClick={() => onChange(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {submitted && !isCorrect && (
        <p className="accepted-hint">
          Accepted answer: <strong>{exercise.acceptedAnswers[0]}</strong>
        </p>
      )}
    </div>
  );
}

function ReorderBody({
  exercise,
  scrambledWords,
  pickedIndices,
  submitted,
  isCorrect,
  onPick,
  onRemove,
  onClear
}: {
  exercise: ReorderExercise;
  scrambledWords: string[];
  pickedIndices: number[];
  submitted: boolean;
  isCorrect: boolean;
  onPick: (idx: number) => void;
  onRemove: (pos: number) => void;
  onClear: () => void;
}) {
  return (
    <div className="exercise-body">
      <span className="exercise-type-badge">Sentence Builder</span>
      <p className="exercise-prompt">{exercise.instruction}</p>

      <div
        className={`reorder-tray ${
          submitted ? (isCorrect ? 'reorder-tray--ok' : 'reorder-tray--bad') : ''
        }`}
      >
        {pickedIndices.length === 0 ? (
          <span className="reorder-placeholder">
            Tap the word tiles below in order to build the sentence...
          </span>
        ) : (
          pickedIndices.map((wordIdx, pos) => (
            <button
              key={`${wordIdx}-${pos}`}
              type="button"
              disabled={submitted}
              className="word-chip word-chip--placed"
              onClick={() => onRemove(pos)}
            >
              {scrambledWords[wordIdx]}
            </button>
          ))
        )}
      </div>

      <div className="reorder-pool">
        {scrambledWords.map((word, idx) => {
          const used = pickedIndices.includes(idx);
          return (
            <button
              key={`${word}-${idx}`}
              type="button"
              disabled={submitted || used}
              className={`word-chip ${used ? 'word-chip--used' : ''}`}
              onClick={() => onPick(idx)}
            >
              {word}
            </button>
          );
        })}
        {!submitted && pickedIndices.length > 0 && (
          <button type="button" className="clear-link-btn" onClick={onClear}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

function FixBody({
  exercise,
  pickedSegment,
  pickedCorrection,
  submitted,
  onPickSegment,
  onPickCorrection
}: {
  exercise: FixErrorExercise;
  pickedSegment: number | null;
  pickedCorrection: number | null;
  submitted: boolean;
  onPickSegment: (idx: number) => void;
  onPickCorrection: (idx: number) => void;
}) {
  return (
    <div className="exercise-body">
      <span className="exercise-type-badge">Spot & Fix the Error</span>
      <p className="exercise-prompt">{exercise.instruction}</p>

      <div className="fix-sentence-box">
        <span className="fix-step-label">1. Tap the part that contains the mistake:</span>
        <div className="fix-segments">
          {exercise.segments.map((seg, idx) => {
            let cls = 'fix-seg';
            if (submitted) {
              if (seg.isError) cls += ' fix-seg--error-revealed';
              else if (pickedSegment === idx) cls += ' fix-seg--wrong-pick';
            } else if (pickedSegment === idx) {
              cls += ' fix-seg--selected';
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                className={cls}
                onClick={() => onPickSegment(idx)}
              >
                {seg.text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="fix-correction-box">
        <span className="fix-step-label">2. Choose the correct replacement:</span>
        <div className="qc-options">
          {exercise.correctionOptions.map((opt, idx) => {
            let cls = '';
            if (submitted) {
              if (idx === exercise.correctOptionIndex) cls = 'option-btn--correct';
              else if (idx === pickedCorrection) cls = 'option-btn--wrong';
            } else if (idx === pickedCorrection) {
              cls = 'option-btn--picked';
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                className={`option-btn ${cls}`}
                onClick={() => onPickCorrection(idx)}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
