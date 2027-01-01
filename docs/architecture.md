# Architecture

PETISTA uses Next.js App Router applications for Owner and Provider, backed by one Supabase project. Authentication and role identity are shared rather than duplicated.

The existing Vite Design Playground remains intact at the repository root during migration. Next applications consume shared token and UI foundations from `packages/ui`. Browser code uses only the Supabase publishable key. Server session helpers use cookie-backed Supabase SSR clients.

Supabase Auth is the sole authentication system. A person may hold both `owner` and `provider` roles and can access both experiences through the same account.

The Owner Next.js application is the initial unified application. It provides the shared authenticated shell and Provider Studio route. The separate Provider source remains preserved while functionality is migrated. Provider Studio is shown only when the authenticated role set contains `provider`; basic registration metadata cannot grant that role.
