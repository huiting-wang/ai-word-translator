import type { FastifyReply, FastifyRequest } from 'fastify';
import type { TranslateWordRequest, TranslateWordResponse, WordRecord } from '@ai-word-translator/shared';
import { addHistory, getWord, upsertWord } from './store.js';

const fallbackWords: Record<string, Omit<WordRecord, 'id' | 'createdAt'>> = {
  hello: {
    english: 'hello',
    chinese: '你好',
    phonetic: '/həˈloʊ/',
    partOfSpeech: 'interjection',
    definition: 'Used as a greeting or to begin a conversation.',
    example: 'Hello, it is nice to meet you.'
  },
  world: {
    english: 'world',
    chinese: '世界',
    phonetic: '/wɝːld/',
    partOfSpeech: 'noun',
    definition: 'The earth, together with all of its countries and peoples.',
    example: 'The world feels smaller because of the internet.'
  },
  serendipity: {
    english: 'serendipity',
    chinese: '意外發現美好事物的能力',
    phonetic: '/ˌserənˈdɪpəti/',
    partOfSpeech: 'noun',
    definition: 'The occurrence of events by chance in a happy or beneficial way.',
    example: 'Finding that little café on our walk was pure serendipity.'
  }
};

async function generateOpenAiTranslation(apiKey: string, word: string): Promise<Omit<WordRecord, 'id' | 'createdAt'>> {
  const authorizationHeader = ['Bearer', apiKey].join(' ');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: authorizationHeader
    },
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You translate a single English word to Chinese. Return compact JSON with english, chinese, phonetic, partOfSpeech, definition, example.'
        },
        {
          role: 'user',
          content: word
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with status ${response.status}`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{
      message?: {
        content?: string;
      };
    }>;
  };

  const content = payload.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('OpenAI response did not include translation content.');
  }

  const parsed = JSON.parse(content) as Omit<WordRecord, 'id' | 'createdAt'>;

  return {
    english: parsed.english ?? word,
    chinese: parsed.chinese,
    phonetic: parsed.phonetic,
    partOfSpeech: parsed.partOfSpeech,
    definition: parsed.definition,
    example: parsed.example
  };
}

function generateFallbackTranslation(word: string): Omit<WordRecord, 'id' | 'createdAt'> {
  return (
    fallbackWords[word] ?? {
      english: word,
      chinese: `待補上 ${word} 的中文翻譯`,
      phonetic: '/pending/',
      partOfSpeech: 'unknown',
      definition: 'OpenAI is not configured yet, so this is a scaffolded fallback definition.',
      example: `Use ${word} in a sentence once the real translation provider is configured.`
    }
  );
}

export async function translateWordHandler(
  request: FastifyRequest<{ Body: TranslateWordRequest }>,
  reply: FastifyReply
) {
  const normalizedWord = request.body.word.trim().toLowerCase();

  if (!normalizedWord) {
    return reply.code(400).send({ message: 'Word is required.' });
  }

  const existingWord = getWord(normalizedWord);
  const translation = existingWord
    ? existingWord
    : upsertWord(
        request.server.config.OPENAI_API_KEY
          ? await generateOpenAiTranslation(request.server.config.OPENAI_API_KEY, normalizedWord)
          : generateFallbackTranslation(normalizedWord)
      );

  if (request.body.userId) {
    addHistory(request.body.userId, translation.id);
  }

  const response: TranslateWordResponse = {
    word: translation,
    source: existingWord ? 'cache' : request.server.config.OPENAI_API_KEY ? 'openai' : 'fallback',
    audioUrl:
      request.body.includeAudio && request.server.config.TTS_API_KEY
        ? `${request.protocol}://${request.headers.host ?? 'localhost:3001'}/api/translate/${encodeURIComponent(normalizedWord)}/tts`
        : null
  };

  return reply.send(response);
}

export async function getTextToSpeechHandler(
  request: FastifyRequest<{ Params: { word: string } }>,
  reply: FastifyReply
) {
  if (!request.server.config.TTS_API_KEY) {
    return reply.code(503).send({ message: 'TTS_API_KEY is not configured.' });
  }

  return reply.send({
    word: request.params.word,
    message: 'Connect your preferred TTS provider here to stream pronunciation audio.'
  });
}
