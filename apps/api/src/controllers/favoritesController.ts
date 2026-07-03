import type { FastifyReply, FastifyRequest } from 'fastify';
import { addFavorite, listFavorites, removeFavorite } from './store.js';

export async function listFavoritesHandler(
  request: FastifyRequest<{ Params: { userId: string } }>,
  reply: FastifyReply
) {
  return reply.send({
    userId: request.params.userId,
    items: listFavorites(request.params.userId)
  });
}

export async function addFavoriteHandler(
  request: FastifyRequest<{ Body: { userId: string; wordId: string } }>,
  reply: FastifyReply
) {
  const favorite = addFavorite(request.body.userId, request.body.wordId);
  return reply.code(201).send(favorite);
}

export async function removeFavoriteHandler(
  request: FastifyRequest<{ Params: { userId: string; wordId: string } }>,
  reply: FastifyReply
) {
  removeFavorite(request.params.userId, request.params.wordId);
  return reply.code(204).send();
}
