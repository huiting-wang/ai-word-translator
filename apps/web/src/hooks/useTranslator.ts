export type TranslatePayload = {
  english: string;
};

export async function translateWord(payload: TranslatePayload): Promise<void> {
  if (!payload.english.trim()) {
    throw new Error("English word is required");
  }
}
