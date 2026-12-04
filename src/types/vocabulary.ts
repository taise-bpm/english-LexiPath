import { LevelId } from './grammar';

export type WordStatus = 'new' | 'studying' | 'mastered';

export interface WordForm {
  label: string;
  word: string;
}

export interface VocabWord {
  id: string;
  level: LevelId;
  word: string;
  partOfSpeech: string;
  ipa: string;
  phoneticHint: string;
  meaning: string;
  memoryTip: string;
  forms: WordForm[];
  synonyms: string[];
  antonyms?: string[];
  collocations: string[];
  conversation: {
    situation: string;
    speakerA: string;
    speakerB?: string;
  };
}
