import { useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { Lesson } from '../types/grammar';
import { SpeakButton } from './SpeakButton';

interface LearnTabProps {
  lesson: Lesson;
  isCompleted: boolean;
  onCompleteLearn: () => void;
  onGoToPractice: () => void;
}

export function LearnTab({
  lesson,
  isCompleted,
  onCompleteLearn,
  onGoToPractice
}: LearnTabProps) {
  const { learn } = lesson;
  const [anatomyIdx, setAnatomyIdx] = useState(0);
  const [selectedPartIdx, setSelectedPartIdx] = useState(0);
  const [qcChoice, setQcChoice] = useState<number | null>(null);

  const activeAnatomy = learn.anatomy[anatomyIdx] ?? learn.anatomy[0];
  const activePart = activeAnatomy.parts[selectedPartIdx] ?? activeAnatomy.parts[0];
  const fullAnatomySentence = activeAnatomy.parts.map((p) => p.text).join(' ');

  const handleSelectExample = (idx: number) => {
    setAnatomyIdx(idx);
    setSelectedPartIdx(0);
  };

  const qcAnswered = qcChoice !== null;
  const qcCorrect = qcChoice === learn.quickCheck.correctIndex;

  return (
    <div className="tab-stack">
      {/* Big Idea + Analogy */}
      <section className="card card--highlight">
        <div className="section-kicker">
          <Lightbulb size={17} />
          <span>The Big Idea</span>
        </div>
        <p className="big-idea-text">{learn.bigIdea}</p>
        <div className="analogy-box">
          <Sparkles size={16} className="analogy-icon" />
          <div>
            <strong>Easy way to remember:</strong> {learn.analogy}
          </div>
        </div>
      </section>

      {/* Interactive Sentence Anatomy */}
      <section className="card">
        <div className="card-header-row">
          <div>
            <h3 className="card-title">Interactive Sentence Anatomy</h3>
            <p className="card-subtitle">
              Tap any colored part of the sentence to see what role it plays.
            </p>
          </div>
          <SpeakButton text={fullAnatomySentence} />
        </div>

        {learn.anatomy.length > 1 && (
          <div className="pill-tabs" role="tablist" aria-label="Anatomy examples">
            {learn.anatomy.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={idx === anatomyIdx}
                className={idx === anatomyIdx ? 'pill-tab pill-tab--active' : 'pill-tab'}
                onClick={() => handleSelectExample(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <div className="anatomy-sentence" aria-label="Sentence parts">
          {activeAnatomy.parts.map((part, idx) => (
            <button
              key={`${anatomyIdx}-${idx}`}
              type="button"
              onClick={() => setSelectedPartIdx(idx)}
              className={`anatomy-chip anatomy-chip--${part.color} ${
                idx === selectedPartIdx ? 'anatomy-chip--selected' : ''
              }`}
            >
              <span className="anatomy-chip__text">{part.text}</span>
              <span className="anatomy-chip__role">{part.role}</span>
            </button>
          ))}
        </div>

        {activePart && (
          <div className={`anatomy-detail anatomy-detail--${activePart.color}`}>
            <div className="anatomy-detail__header">
              <span className="anatomy-detail__token">“{activePart.text}”</span>
              <span className="anatomy-detail__badge">{activePart.role}</span>
            </div>
            <p className="anatomy-detail__desc">{activePart.explanation}</p>
          </div>
        )}
      </section>

      {/* When to Use & Core Rules */}
      <div className="two-col-grid">
        <section className="card">
          <h3 className="card-title">When to Use It</h3>
          <ul className="check-list">
            {learn.whenToUse.map((item, idx) => (
              <li key={idx}>
                <CheckCircle2 size={17} className="check-list__icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h3 className="card-title">Key Formulas & Shortcuts</h3>
          <div className="rules-list">
            {learn.rules.map((rule, idx) => (
              <div key={idx} className="rule-item">
                <div className="rule-item__title">{rule.title}</div>
                <code className="rule-item__formula">{rule.formula}</code>
                <p className="rule-item__desc">{rule.explanation}</p>
                <div className="rule-item__example">
                  <span>Example: {rule.example}</span>
                  <SpeakButton text={rule.example} compact />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Common Mistakes */}
      <section className="card">
        <div className="section-kicker section-kicker--amber">
          <AlertTriangle size={17} />
          <span>Common Mistakes to Avoid</span>
        </div>
        <div className="mistakes-grid">
          {learn.commonMistakes.map((item, idx) => (
            <div key={idx} className="mistake-card">
              <div className="mistake-line mistake-line--wrong">
                <span className="tag-badge tag-badge--wrong">Avoid</span>
                <span>{item.wrong}</span>
              </div>
              <div className="mistake-line mistake-line--right">
                <span className="tag-badge tag-badge--right">Better</span>
                <span>{item.right}</span>
                <SpeakButton text={item.right} compact />
              </div>
              <p className="mistake-why">{item.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Check */}
      <section className="card card--quick-check">
        <div className="section-kicker">
          <HelpCircle size={17} />
          <span>Quick Understanding Check</span>
        </div>
        <p className="qc-prompt">{learn.quickCheck.prompt}</p>
        <div className="qc-options">
          {learn.quickCheck.options.map((opt, idx) => {
            let stateClass = '';
            if (qcAnswered) {
              if (idx === learn.quickCheck.correctIndex) stateClass = 'option-btn--correct';
              else if (idx === qcChoice) stateClass = 'option-btn--wrong';
            }
            return (
              <button
                key={idx}
                type="button"
                className={`option-btn ${stateClass} ${
                  qcChoice === idx ? 'option-btn--picked' : ''
                }`}
                onClick={() => {
                  setQcChoice(idx);
                  if (idx === learn.quickCheck.correctIndex && !isCompleted) {
                    onCompleteLearn();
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
        {qcAnswered && (
          <div className={`feedback-banner ${qcCorrect ? 'feedback-banner--ok' : 'feedback-banner--bad'}`}>
            <strong>{qcCorrect ? 'Spot on!' : 'Not quite — look closely:'}</strong>{' '}
            {learn.quickCheck.explanation}
          </div>
        )}
      </section>

      {/* Footer CTA */}
      <div className="lesson-footer-actions">
        <button
          type="button"
          className={isCompleted ? 'btn btn--subtle' : 'btn btn--secondary'}
          onClick={onCompleteLearn}
        >
          <CheckCircle2 size={17} />
          <span>{isCompleted ? 'Guide Completed' : 'Mark Guide Complete (+15 XP)'}</span>
        </button>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => {
            if (!isCompleted) onCompleteLearn();
            onGoToPractice();
          }}
        >
          <span>Continue to Usage Practice</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
