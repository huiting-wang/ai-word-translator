import fastifyEnv from '@fastify/env';
import fp from 'fastify-plugin';
import type { FastifyPluginAsync } from 'fastify';
import type { AppConfig } from '../types/fastify.js';

const schema = {
  type: 'object',
  required: ['API_PORT', 'API_HOST', 'JWT_SECRET'],
  properties: {
    API_PORT: { type: 'number', default: 3001 },
    API_HOST: { type: 'string', default: '0.0.0.0' },
    OPENAI_API_KEY: { type: 'string' },
    TTS_API_KEY: { type: 'string' },
    JWT_SECRET: { type: 'string', default: 'replace_with_a_secure_secret' },
    NEXT_PUBLIC_SUPABASE_URL: { type: 'string' },
    NEXT_PUBLIC_SUPABASE_ANON_KEY: { type: 'string' },
    SUPABASE_SERVICE_KEY: { type: 'string' }
  }
} as const;

const envPlugin: FastifyPluginAsync = async (fastify) => {
  await fastify.register(fastifyEnv, {
    confKey: 'config',
    schema
  });
};

export default fp(envPlugin, { name: 'app-env' });
