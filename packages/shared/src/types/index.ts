export interface UserRecord {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface WordRecord {
  id: string;
  english: string;
  chinese: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  createdAt: string;
}

export interface TranslationHistoryRecord {
  id: string;
  userId: string;
  wordId: string;
  translatedAt: string;
}

export interface FavoriteRecord {
  id: string;
  userId: string;
  wordId: string;
  createdAt: string;
}

export interface TranslateWordRequest {
  word: string;
  userId?: string;
  includeAudio?: boolean;
}

export interface TranslateWordResponse {
  word: WordRecord;
  source: 'openai' | 'fallback' | 'cache';
  audioUrl: string | null;
}
