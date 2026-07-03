'use client';

import { useState } from 'react';
import type { TranslateWordResponse } from '@ai-word-translator/shared';
import { createTranslateUrl } from '@/lib/api';

export function useTranslator() {
  const [result, setResult] = useState<TranslateWordResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const translate = async (word: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(createTranslateUrl(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ word, includeAudio: true })
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(payload?.message ?? 'Unable to translate word.');
      }

      const payload = (await response.json()) as TranslateWordResponse;
      setResult(payload);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unexpected translation error.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    translate,
    result,
    error,
    isLoading
  };
}
