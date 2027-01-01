# PETISTA Owner

## Supabase authentication redirect URLs

Registration sends users to `/auth/callback` on the current application
origin. Add the exact local and production callback URLs to the Supabase
Auth redirect allowlist:

- Local development: `http://localhost:3000/auth/callback`
- Production: `https://<production-host>/auth/callback` (replace
  `<production-host>` with the deployed Owner app's actual hostname)

Set the Supabase Auth Site URL to the production application origin and
allowlist the local and production URLs explicitly. Do not use a wildcard
in place of the production hostname.

Password recovery also returns to `/reset-password`; allowlist these
corresponding URLs when enabling that flow:

- Local development: `http://localhost:3000/reset-password`
- Production: `https://<production-host>/reset-password`
