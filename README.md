# PETISTA

Shared pet-care ecosystem for owners and providers.

## Repository

- `apps/owner`: Next.js App Router owner application
- `apps/provider`: Next.js App Router provider application
- `packages/ui`: shared tokens and UI foundations
- `packages/authentication`: shared auth and role helpers
- `packages/database`: Supabase browser/server clients
- `packages/types`: shared domain types
- `packages/validation`: shared validation
- `supabase/migrations`: version-controlled PostgreSQL schema
- Design playground: existing Vite React application at the repository root

## Setup

1. Install Node 22 and pnpm.
2. Run `pnpm install`.
3. Copy `.env.example` to `.env.local` and provide the public Supabase URL and publishable key.
4. Apply `supabase/migrations/202612300001_identity.sql` to the target Supabase project.
5. Run `pnpm --filter @petista/owner dev`.
6. Run `pnpm --filter @petista/provider dev`.
7. Run `npm run dev` from the repository root for the Design Playground.

The owner app runs on `http://localhost:3000`; provider on `http://localhost:3001`.

Never commit secrets or expose `SUPABASE_SECRET_KEY` to browser code.
