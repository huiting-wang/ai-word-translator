import type { FastifyPluginAsync } from 'fastify';
import { getTextToSpeechHandler, translateWordHandler } from '../controllers/translateController.js';

const translateRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post(
    '/',
    {
      schema: {
        body: {
          type: 'object',
          required: ['word'],
          properties: {
            word: { type: 'string', minLength: 1 },
            userId: { type: 'string' },
            includeAudio: { type: 'boolean', default: true }
          }
        }
      }
    },
    translateWordHandler
  );

  fastify.get('/:word/tts', getTextToSpeechHandler);
};

export default translateRoutes;
