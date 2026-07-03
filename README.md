# AI Word Translator Monorepo

A full-stack monorepo for an AI-powered English-to-Chinese word translator with pronunciation (TTS), translation history, and favorites.

## Project Structure

```
ai-word-translator/
├── apps/
│   ├── web/                    # Next.js 14 frontend
│   └── api/                    # Node.js (Express) backend
├── packages/
│   ├── db/                     # Supabase schema, migrations, and types
│   └── shared/                 # Shared types and utilities
├── docker-compose.yml
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## Prerequisites

- Node.js 20+
- pnpm 9+
- Docker (for local PostgreSQL/Supabase-compatible DB)

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

3. Start local database:

   ```bash
   docker compose up -d
   ```

4. Run development servers:

   ```bash
   pnpm dev
   ```

## Available Scripts

- `pnpm dev` - run all apps in development mode through Turborepo
- `pnpm build` - build all workspaces
- `pnpm lint` - run lints across workspaces
- `pnpm type-check` - run TypeScript checks across workspaces

## Database Schema

The DB package contains:

- `packages/db/schema.sql`: complete schema
- `packages/db/migrations/001_init.sql`: initial migration
- `packages/db/types.ts`: TypeScript table types

Tables:

- `users`
- `words`
- `translation_history`
- `favorites`

## Next Steps

- Integrate OpenAI translation and explanation generation in `apps/api`
- Integrate TTS provider in `apps/api`
- Connect web UI to API and Supabase auth/session flows
