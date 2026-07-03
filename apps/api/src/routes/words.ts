import type { FastifyPluginAsync } from 'fastify';
import { getWordHandler, listWordsHandler } from '../controllers/wordsController.js';

const wordsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', listWordsHandler);
  fastify.get('/:english', getWordHandler);
};

export default wordsRoutes;
