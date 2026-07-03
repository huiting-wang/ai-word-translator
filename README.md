# AI Word Translator

A pnpm + Turborepo monorepo for an AI-powered English to Chinese word translator with a Next.js frontend, Fastify backend, shared TypeScript contracts, and Supabase-ready database assets.

## Project structure

```text
ai-word-translator/
├── apps/
│   ├── api/        # Fastify API server
│   └── web/        # Next.js frontend
├── packages/
│   ├── db/         # SQL schema, migration, and DB types
│   └── shared/     # Shared TypeScript types and helpers
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── tsconfig.json
```

## Features included in the scaffold

- Next.js App Router frontend with Tailwind CSS
- Fastify API with CORS, Helmet, JWT, env loading, request logging, and centralized error handling
- Translation, words, history, and favorites route modules
- OpenAI-ready translate controller with a local fallback response when no API key is configured
- In-memory history and favorites flow for local development before wiring Supabase
- SQL schema and migration files for `users`, `words`, `translation_history`, and `favorites`
- Shared TypeScript contracts for frontend/backend integration

## Getting started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Populate the values for Supabase, OpenAI, TTS, and `JWT_SECRET`.

### 3. Start the local database

```bash
docker compose up -d
```

This starts a PostgreSQL container seeded from `packages/db/migrations` for local schema development.

### 4. Start the apps

```bash
pnpm dev
```

- Frontend: http://localhost:3000
- API health check: http://localhost:3001/health

## Useful commands

```bash
pnpm dev
pnpm build
pnpm lint
pnpm type-check
```

## API overview

### `POST /api/translate`
Translates an English word and optionally records history for a user.

Request body:

```json
{
  "word": "hello",
  "userId": "user-uuid",
  "includeAudio": true
}
```

### `GET /api/words`
Returns the in-memory word catalog built during translation requests.

### `GET /api/history/:userId`
Returns translation history for a user.

### `GET /api/favorites/:userId`
Returns favorite words for a user.

## Database assets

- `packages/db/schema.sql`: canonical schema
- `packages/db/migrations/0001_initial_schema.sql`: bootstrap migration
- `packages/db/types.ts`: hand-authored TypeScript representation of the schema

## Next steps

- Replace the in-memory API stores with a Supabase client package
- Add authenticated user flows backed by JWT issuance/verification
- Implement a real TTS provider adapter behind the existing route surface
- Add automated tests once the preferred test runner is chosen
