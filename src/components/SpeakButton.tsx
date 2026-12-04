import { Volume2 } from 'lucide-react';
import { isSpeechSupported, speakEnglish } from '../utils/speech';

interface SpeakButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  rate?: number;
}

export function SpeakButton({
  text,
  label = 'Listen',
  compact = false,
  rate = 0.94
}: SpeakButtonProps) {
  if (!isSpeechSupported()) return null;

  return (
    <button
      type="button"
      className={compact ? 'speak-btn speak-btn--compact' : 'speak-btn'}
      onClick={(e) => {
        e.stopPropagation();
        speakEnglish(text, rate);
      }}
      title={`Listen: "${text}"`}
      aria-label={`Pronounce: ${text}`}
    >
      <Volume2 size={15} />
      {!compact && <span>{label}</span>}
    </button>
  );
}
