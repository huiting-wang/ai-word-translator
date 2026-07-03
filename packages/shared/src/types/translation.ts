export type WordTranslation = {
  english: string;
  chinese: string;
  phonetic: string | null;
  partOfSpeech: string | null;
  definition: string | null;
  example: string | null;
};

export type TranslationHistoryItem = {
  id: string;
  userId: string;
  wordId: string;
  translatedAt: string;
};
