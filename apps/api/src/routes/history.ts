import type { FastifyPluginAsync } from 'fastify';
import { listHistoryHandler } from '../controllers/historyController.js';

const historyRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/:userId', listHistoryHandler);
};

export default historyRoutes;
