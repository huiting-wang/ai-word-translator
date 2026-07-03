'use client';

import { useState } from 'react';
import type { TranslateWordResponse } from '@ai-word-translator/shared';
import { useTranslator } from '@/hooks/use-translator';

const sampleWords = ['hello', 'world', 'serendipity'];

export function TranslatorDashboard() {
  const [word, setWord] = useState('hello');
  const { translate, isLoading, error, result } = useTranslator();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await translate(word);
  };

  const translation = result as TranslateWordResponse | null;

  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <span className="inline-flex rounded-full bg-brand/20 px-3 py-1 text-sm font-medium text-blue-200">
          Monorepo starter
        </span>
        <h1 className="text-4xl font-semibold tracking-tight">AI Word Translator</h1>
        <p className="max-w-2xl text-slate-300">
          Translate English words to Chinese, capture history per user, and prepare for TTS audio generation with a Fastify backend.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <form onSubmit={onSubmit} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/30">
          <label htmlFor="word" className="mb-2 block text-sm font-medium text-slate-200">
            English word
          </label>
          <div className="flex flex-col gap-4 md:flex-row">
            <input
              id="word"
              value={word}
              onChange={(event) => setWord(event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-brand"
              placeholder="Type a word such as hello"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-xl bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? 'Translating...' : 'Translate'}
            </button>
          </div>

          {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

          {translation ? (
            <div className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">{translation.word.english}</h2>
                  <p className="text-sm text-slate-400">
                    {translation.word.phonetic} · {translation.word.partOfSpeech}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
                  {translation.source === 'openai' ? 'OpenAI' : 'Fallback'}
                </span>
              </div>
              <p className="text-xl text-blue-200">{translation.word.chinese}</p>
              <p className="text-slate-300">{translation.word.definition}</p>
              <p className="rounded-xl bg-slate-900 p-3 text-sm text-slate-400">
                Example: {translation.word.example}
              </p>
              <p className="text-sm text-slate-400">
                Audio: {translation.audioUrl ? `available at ${translation.audioUrl}` : 'configure TTS_API_KEY to enable pronunciation audio'}
              </p>
            </div>
          ) : null}
        </form>

        <aside className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-semibold text-white">Try one of these</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {sampleWords.map((sampleWord) => (
              <li key={sampleWord}>
                <button
                  type="button"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-left transition hover:border-brand hover:text-white"
                  onClick={() => setWord(sampleWord)}
                >
                  {sampleWord}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
