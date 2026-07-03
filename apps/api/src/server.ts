import { createApp } from './app.js';

const app = await createApp();

try {
  await app.listen({
    port: app.config.API_PORT,
    host: app.config.API_HOST
  });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
