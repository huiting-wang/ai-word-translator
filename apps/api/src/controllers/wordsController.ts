import type { FastifyReply, FastifyRequest } from 'fastify';
import { getWord, listWords } from './store.js';

export async function listWordsHandler(_request: FastifyRequest, reply: FastifyReply) {
  return reply.send({ items: listWords() });
}

export async function getWordHandler(
  request: FastifyRequest<{ Params: { english: string } }>,
  reply: FastifyReply
) {
  const word = getWord(request.params.english.toLowerCase());

  if (!word) {
    return reply.code(404).send({ message: 'Word not found.' });
  }

  return reply.send(word);
}
