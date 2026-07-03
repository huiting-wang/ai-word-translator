import { randomUUID } from 'node:crypto';
import type {
  FavoriteRecord,
  TranslationHistoryRecord,
  WordRecord
} from '@ai-word-translator/shared';

const words = new Map<string, WordRecord>();
const historyByUser = new Map<string, TranslationHistoryRecord[]>();
const favoritesByUser = new Map<string, FavoriteRecord[]>();

export function upsertWord(word: Omit<WordRecord, 'id' | 'createdAt'> & Partial<Pick<WordRecord, 'id' | 'createdAt'>>) {
  const record: WordRecord = {
    id: word.id ?? randomUUID(),
    createdAt: word.createdAt ?? new Date().toISOString(),
    ...word
  };

  words.set(record.english, record);
  return record;
}

export function listWords() {
  return Array.from(words.values());
}

export function getWord(english: string) {
  return words.get(english) ?? null;
}

export function addHistory(userId: string, wordId: string) {
  const entry: TranslationHistoryRecord = {
    id: randomUUID(),
    userId,
    wordId,
    translatedAt: new Date().toISOString()
  };

  const existingEntries = historyByUser.get(userId) ?? [];
  existingEntries.unshift(entry);
  historyByUser.set(userId, existingEntries);
  return entry;
}

export function listHistory(userId: string) {
  return historyByUser.get(userId) ?? [];
}

export function addFavorite(userId: string, wordId: string) {
  const existingFavorites = favoritesByUser.get(userId) ?? [];
  const duplicate = existingFavorites.find((favorite) => favorite.wordId === wordId);

  if (duplicate) {
    return duplicate;
  }

  const favorite: FavoriteRecord = {
    id: randomUUID(),
    userId,
    wordId,
    createdAt: new Date().toISOString()
  };

  existingFavorites.unshift(favorite);
  favoritesByUser.set(userId, existingFavorites);
  return favorite;
}

export function removeFavorite(userId: string, wordId: string) {
  const existingFavorites = favoritesByUser.get(userId) ?? [];
  const nextFavorites = existingFavorites.filter((favorite) => favorite.wordId !== wordId);
  favoritesByUser.set(userId, nextFavorites);
}

export function listFavorites(userId: string) {
  return favoritesByUser.get(userId) ?? [];
}
