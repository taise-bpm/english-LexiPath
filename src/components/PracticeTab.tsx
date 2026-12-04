import { useState } from 'react';
import {
  Sliders,
  MessageSquareText,
  CheckCircle2,
  ArrowRight,
  Info
} from 'lucide-react';
import { Lesson } from '../types/grammar';
import { SpeakButton } from './SpeakButton';

interface PracticeTabProps {
  lesson: Lesson;
  isCompleted: boolean;
  onCompletePractice: () => void;
  onGoToExercises: () => void;
}

function renderHighlightedSentence(sentence: string, highlight: string) {
  if (!highlight) return <span>{sentence}</span>;
  const parts = highlight
    .split('...')
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) return <span>{sentence}</span>;

  const ranges: { start: number; end: number }[] = [];
  let searchFrom = 0;
  const lower = sentence.toLowerCase();

  for (const part of parts) {
    const idx = lower.indexOf(part.toLowerCase(), searchFrom);
    if (idx !== -1) {
      ranges.push({ start: idx, end: idx + part.length });
      searchFrom = idx + part.length;
    }
  }

  if (ranges.length === 0) return <span>{sentence}</span>;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  ranges.forEach((r, i) => {
    if (r.start > cursor) {
      nodes.push(<span key={`t-${i}`}>{sentence.slice(cursor, r.start)}</span>);
    }
    nodes.push(
      <mark key={`m-${i}`} className="lab-highlight">
        {sentence.slice(r.start, r.end)}
      </mark>
    );
    cursor = r.end;
  });
  if (cursor < sentence.length) {
    nodes.push(<span key="tail">{sentence.slice(cursor)}</span>);
  }
  return <>{nodes}</>;
}

export function PracticeTab({
  lesson,
  isCompleted,
  onCompletePractice,
  onGoToExercises
}: PracticeTabProps) {
  const { practice } = lesson;
  const [selectedVariantId, setSelectedVariantId] = useState(
    practice.labVariants[0]?.id ?? ''
  );
  const [exploredIds, setExploredIds] = useState<string[]>(
    practice.labVariants[0] ? [practice.labVariants[0].id] : []
  );
  const [activeTip, setActiveTip] = useState<{
    contextIdx: number;
    phrase: string;
    tip: string;
  } | null>(null);

  const activeVariant =
    practice.labVariants.find((v) => v.id === selectedVariantId) ??
    practice.labVariants[0];

  const handleSelectVariant = (id: string) => {
    setSelectedVariantId(id);
    if (!exploredIds.includes(id)) {
      const next = [...exploredIds, id];
      setExploredIds(next);
      if (next.length >= Math.min(3, practice.labVariants.length) && !isCompleted) {
        onCompletePractice();
      }
    }
  };

  return (
    <div className="tab-stack">
      {/* Interactive Sentence Lab */}
      <section className="card">
        <div className="card-header-row">
          <div>
            <div className="section-kicker">
              <Sliders size={17} />
              <span>Interactive Sentence Lab</span>
            </div>
            <p className="card-subtitle">{practice.labPrompt}</p>
          </div>
          <span className="progress-pill">
            Explored {exploredIds.length}/{practice.labVariants.length}
          </span>
        </div>

        <div className="lab-variant-grid">
          {practice.labVariants.map((variant) => {
            const active = variant.id === activeVariant?.id;
            return (
              <button
                key={variant.id}
                type="button"
                className={active ? 'lab-btn lab-btn--active' : 'lab-btn'}
                onClick={() => handleSelectVariant(variant.id)}
              >
                <span className="lab-btn__group">{variant.group}</span>
                <span className="lab-btn__label">{variant.label}</span>
              </button>
            );
          })}
        </div>

        {activeVariant && (
          <div className="lab-stage">
            <div className="lab-stage__sentence-row">
              <p className="lab-stage__sentence">
                {renderHighlightedSentence(
                  activeVariant.sentence,
                  activeVariant.highlight
                )}
              </p>
              <SpeakButton text={activeVariant.sentence} />
            </div>
            <div className="lab-stage__note">
              <Info size={16} />
              <span>{activeVariant.note}</span>
            </div>
          </div>
        )}
      </section>

      {/* Real-world Context Dialogues */}
      <section className="card">
        <div className="section-kicker">
          <MessageSquareText size={17} />
          <span>Real-World Usage Explorer</span>
        </div>
        <p className="card-subtitle">
          Tap any <span className="inline-sample-pill">highlighted phrase</span> inside the
          real-world scenes below to see why the speaker chose it.
        </p>

        <div className="contexts-stack">
          {practice.contexts.map((ctx, ctxIdx) => {
            const fullDialogueText = ctx.lines
              .map((line) => line.segments.map((s) => s.text).join(''))
              .join(' ');
            return (
              <div key={ctx.title} className="context-box">
                <div className="context-box__header">
                  <div>
                    <h4 className="context-box__title">{ctx.title}</h4>
                    <span className="context-box__setting">{ctx.setting}</span>
                  </div>
                  <SpeakButton text={fullDialogueText} label="Listen Scene" />
                </div>

                <div className="context-lines">
                  {ctx.lines.map((line, lIdx) => (
                    <div key={lIdx} className="context-line">
                      {line.speaker && (
                        <span className="context-speaker">{line.speaker}:</span>
                      )}
                      <p className="context-text">
                        {line.segments.map((seg, sIdx) =>
                          seg.highlight && seg.tip ? (
                            <button
                              key={sIdx}
                              type="button"
                              className={`context-token ${
                                activeTip?.contextIdx === ctxIdx &&
                                activeTip?.phrase === seg.text
                                  ? 'context-token--active'
                                  : ''
                              }`}
                              onClick={() => {
                                setActiveTip({
                                  contextIdx: ctxIdx,
                                  phrase: seg.text,
                                  tip: seg.tip ?? ''
                                });
                                if (!isCompleted) onCompletePractice();
                              }}
                            >
                              {seg.text}
                            </button>
                          ) : (
                            <span key={sIdx}>{seg.text}</span>
                          )
                        )}
                      </p>
                    </div>
                  ))}
                </div>

                {activeTip?.contextIdx === ctxIdx && (
                  <div className="context-tip-banner">
                    <strong>“{activeTip.phrase}”</strong> — {activeTip.tip}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="lesson-footer-actions">
        <button
          type="button"
          className={isCompleted ? 'btn btn--subtle' : 'btn btn--secondary'}
          onClick={onCompletePractice}
        >
          <CheckCircle2 size={17} />
          <span>{isCompleted ? 'Practice Completed' : 'Mark Practice Complete (+15 XP)'}</span>
        </button>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => {
            if (!isCompleted) onCompletePractice();
            onGoToExercises();
          }}
        >
          <span>Start Interactive Exercises</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
