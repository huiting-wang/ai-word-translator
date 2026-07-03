import Fastify, { type FastifyError } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import envPlugin from './plugins/env.js';
import authPlugin from './plugins/auth.js';
import favoritesRoutes from './routes/favorites.js';
import historyRoutes from './routes/history.js';
import translateRoutes from './routes/translate.js';
import wordsRoutes from './routes/words.js';

export async function createApp() {
  const app = Fastify({
    logger: true
  });

  await app.register(envPlugin);
  await app.register(cors, {
    origin: true,
    credentials: true
  });
  await app.register(helmet);
  await app.register(authPlugin);

  app.get('/health', async () => ({ status: 'ok' }));

  await app.register(async (api) => {
    await api.register(translateRoutes, { prefix: '/translate' });
    await api.register(wordsRoutes, { prefix: '/words' });
    await api.register(historyRoutes, { prefix: '/history' });
    await api.register(favoritesRoutes, { prefix: '/favorites' });
  }, { prefix: '/api' });

  app.setErrorHandler((error, _request, reply) => {
    app.log.error(error);

    if (reply.sent) {
      return;
    }

    const fastifyError = error as FastifyError;
    const statusCode =
      fastifyError.statusCode && fastifyError.statusCode >= 400 ? fastifyError.statusCode : 500;

    reply.code(statusCode).send({
      message: error instanceof Error ? error.message : 'Internal Server Error'
    });
  });

  return app;
}
