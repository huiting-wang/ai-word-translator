import type { FastifyReply, FastifyRequest } from 'fastify';
import { listHistory } from './store.js';

export async function listHistoryHandler(
  request: FastifyRequest<{ Params: { userId: string } }>,
  reply: FastifyReply
) {
  return reply.send({
    userId: request.params.userId,
    items: listHistory(request.params.userId)
  });
}
