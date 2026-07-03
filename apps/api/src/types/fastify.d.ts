import 'fastify';
import type { FastifyReply, FastifyRequest } from 'fastify';

export interface AppConfig {
  API_PORT: number;
  API_HOST: string;
  OPENAI_API_KEY?: string;
  TTS_API_KEY?: string;
  JWT_SECRET: string;
  NEXT_PUBLIC_SUPABASE_URL?: string;
  NEXT_PUBLIC_SUPABASE_ANON_KEY?: string;
  SUPABASE_SERVICE_KEY?: string;
}

declare module 'fastify' {
  interface FastifyInstance {
    config: AppConfig;
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}
