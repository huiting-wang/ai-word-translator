import type { FastifyPluginAsync } from 'fastify';
import { addFavoriteHandler, listFavoritesHandler, removeFavoriteHandler } from '../controllers/favoritesController.js';

const favoritesRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/:userId', listFavoritesHandler);
  fastify.post('/', addFavoriteHandler);
  fastify.delete('/:userId/:wordId', removeFavoriteHandler);
};

export default favoritesRoutes;
