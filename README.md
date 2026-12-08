# The Wish Tree

Anonymous Christmas letters, moderated by the owner and delivered to strangers as random gifts.
Next.js on Vercel, Supabase (Postgres, Auth with anonymous sign-ins) behind `security definer` functions.

## Local development

```sh
npm ci
npx supabase start          # local stack; applies migrations and supabase/seed.sql
cp .env.example .env.local  # fill in from `npx supabase status`
npm run dev
```

The local seed opens the event window all year and creates a local-only owner
(`owner@wish-tree.local` / `local-owner-password`). It never runs in the cloud.

## Checks

| Command | What it checks |
|---|---|
| `npm run lint`, `npm run typecheck` | code |
| `npx supabase test db` | pgTAP: rules, limits, permissions in the database |
| `npm test` | contracts and leak probes against the local stack |
| `npm run build && npm run check:bundle` | build; no secret material in the browser bundle |

CI (`.github/workflows/ci.yml`) runs all of these on every push and pull request.

## Environments

| | Supabase project | Vercel |
|---|---|---|
| Staging | `wish-tree-staging` (`wdnttpcmwofbsvjmiwae`) | Preview deployments |
| Production | `wish-tree-prod` (`wdmpyaxbfxamugynwfbn`) | Production |

Vercel needs only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
The secret key is never set on Vercel and never imported by app code.
Database passwords live in the git-ignored `.env.cloud` on the owner's machine.

## Runbook

**Database changes** (staging first, then production):

```sh
npx supabase link --project-ref <ref>   # needs that project's database password
npx supabase db push --remote --dry-run # review the list
npx supabase db push --remote
```

Never run `supabase/seed.sql` against a cloud project.

**Auth settings** are pushed from a minimal config that declares only
`enable_anonymous_sign_ins`, `minimum_password_length` (12) and
`rate_limit.anonymous_users` (5000, for mobile carriers sharing one IP).
Do not push `supabase/config.jsonc` to the cloud: it is tuned for local work and
would turn off email confirmation and MFA.

**Owner account:** create the user in the dashboard (Authentication → Add user,
strong password), then add it to `private.owners`:

```sql
insert into private.owners (user_id) select id from auth.users where email = '<owner email>';
```

**Event window:** the owner changes it at `/admin` (Asia/Ho_Chi_Minh time).
