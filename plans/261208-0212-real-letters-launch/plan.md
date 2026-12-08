# Plan: Real letters for strangers (V1)

Source spec: docs/specs/261208-real-letters-launch.md

## Technical decisions (checked against live docs, 2026-12-08)

- **Supabase packages.** `@supabase/supabase-js` and `@supabase/ssr` are the current pair; the old auth-helpers packages are deprecated.
- **Session refresh lives in `src/proxy.ts`.** Next.js 16 renamed `middleware.ts` to `proxy.ts` (see `node_modules/next/dist/docs/app/api-reference/file-conventions/proxy.md`). Supabase's Next.js guide refreshes the session there, because Server Components cannot write cookies.
- **API keys.** Supabase's new keys are `sb_publishable_…` for the browser and `sb_secret_…` for the server. The legacy `anon` and `service_role` keys are deprecated in late 2026 / early 2027. The secret key is used only by test tooling and never by app code paths that a visitor can trigger.
- **Anonymous sign-in.** Anonymous visitors run under the `authenticated` role, so every policy and RPC must check `is_anonymous` where it matters. The hosted Auth service limits anonymous sign-ins per IP, by default 30 per hour. Vietnamese mobile carriers put many users behind one IP (CGNAT), so T18 raises this limit.
- **Database is reachable only through RPCs.** Visitors get no table grants at all, and RLS stays on as a second wall. Every action is a `security definer` function with `search_path = ''` that derives the caller from `auth.uid()` and returns only public DTO columns. One audited entry point per action is the simplest way to guarantee AC-12 (no identifier ever leaks).
- **Visitor identity is created lazily.** A server action calls `ensureVisitor()`, which reads the user and calls `signInAnonymously()` if there is none. The proxy only refreshes sessions and never creates one, so crawlers don't mint users.
- **Owner auth.** The owner signs in with email and password: a non-anonymous Supabase user created by hand. Ownership is a row in `private.owners`, never a client-editable field.
- **Testing, with no new test framework:**
  - Database logic is tested with pgTAP through `supabase test db` (`supabase/tests/*.sql`).
  - Wire contracts, concurrency and leak probes use Node's built-in `node:test`. Node 22.19 strips TypeScript natively. These tests call the real local stack with `supabase-js`.
  - Live UAT uses Playwright from the scratchpad (`uat/`), as before, and is not added to `package.json`.
- **New dependencies:** `@supabase/supabase-js` and `@supabase/ssr` at runtime, and the `supabase` CLI as a dev dependency. Nothing else.

## Assumptions (correct now or I proceed with these)

1. **Docker.** The local Supabase stack needs Docker Desktop running. It is installed but the daemon is off. **The owner starts Docker Desktop before T0.**
2. **Builds before deploy.** Everything through T17 is built and verified against the local stack. No cloud account is touched until T18.
3. **Hidden P1 UI.** In P1, MessageModal hides the heart, save and reply buttons, and the Community and Memories panels show "sắp ra mắt". P2 turns them on. This is how the spec's "social UI hidden until P2" is met.
4. **Admin event window.** The owner edits the event window in the admin page (T9). This satisfies "change the window without a code change".
5. **Deferred to V2:** captcha (Cloudflare Turnstile) on anonymous sign-in, which Supabase recommends against R2. It is not in the spec, so it is parked rather than built.

## Phase 0: Setup

### T0. Local Supabase stack, dependencies, test runner
- acceptance:
  - `npm run db:start` brings up the local stack and `npm run db:reset` applies migrations from scratch.
  - `npm test` runs `node --test tests/` and exits 0 with one smoke test that reaches the local API.
  - `supabase/config.jsonc` (CLI v3 writes JSONC, not TOML) enables anonymous sign-ins and raises the local anonymous sign-in limit, so the 150-identity concurrency test can run.
  - `.env.example` lists `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY` (tests only). `.env.local` stays gitignored.
- covers: (enabler)
- files: `package.json`, `package-lock.json`, `supabase/config.jsonc`, `supabase/.gitignore`, `.env.example`, `tests/smoke.test.ts`
- depends: —

## Phase 1: Foundational (blocks all slices)

### T1. P1 schema: letters, deliveries, moderation log, event window, owners
- acceptance: migration `supabase/migrations/<ts>_letters_core.sql` creates the following, in a `private` schema that the Data API does not expose (decided at build: a third wall on top of RLS and no grants).
  - **`letters`:**
    - `body` must be 10–500 characters after trimming.
    - `status` is one of `pending`, `approved`, `rejected`, `hidden`.
    - `recipient_count` is between 0 and 100.
  - **`deliveries`:** unique on (letter, recipient) and on (recipient, request_key).
  - **`moderation_log`:** a trigger rejects UPDATE and DELETE.
  - **`event_settings`:** a single row holding `opens_at` and `closes_at` as `timestamptz`, seeded 2026-12-10 00:00 to 2026-12-26 23:59 Asia/Ho_Chi_Minh.
  - **`private.owners`.**
  - **Access:** RLS is enabled on every table, and `anon` and `authenticated` have no table grants.
  - **pgTAP:** a direct `select` or `insert` on each table as an authenticated visitor fails; a 9-character body fails the check; an `update` on `moderation_log` fails.
- covers: AC-6, AC-12 (structural), N1
- files: `supabase/migrations/*_letters_core.sql`, `supabase/tests/01_schema.sql`
- depends: T0

### T2. Server plumbing: Supabase clients, proxy, `ensureVisitor`
- acceptance:
  - `src/lib/supabase/server.ts` builds the server client from awaited `cookies()`.
  - `src/proxy.ts` refreshes the session and matches everything except static assets.
  - `src/lib/visitor.ts` exports `ensureVisitor()`, which returns the current user id or signs in anonymously. Its node test shows a fresh cookie jar gets an anonymous user and a second call with that jar returns the same id.
  - `import "server-only"` guards the server modules.
  - The build output contains no `sb_secret_` string (N5 check script `scripts/check-bundle.mjs`).
- covers: AC-1, N5
- files: `src/lib/supabase/server.ts`, `src/proxy.ts`, `src/lib/visitor.ts`, `src/lib/visitorCore.ts`, `scripts/check-bundle.mjs`, `tests/visitor.test.ts`, `package.json`, `tsconfig.json`
- depends: T0

## Phase 2: P1, write, moderate, receive

### T3. Write a letter (RPC + action + form)
- acceptance:
  - RPC `submit_letter(p_body text)` returns `{ ok: true, status: 'pending' }`. It refuses with these codes:
    - `too_short` / `too_long`, checked on the trimmed length;
    - ~~`daily_limit` on the 6th letter of the day~~ removed 2026-12-08 (migration `20261208160000_unlimited_letters.sql`): no daily limit; `too_fast` on the 31st letter within a rolling minute (`20261208170000_letter_burst_guard.sql`);
    - `closed` outside the event window.
  - Server action `submitLetter` calls `ensureVisitor()` and then the RPC.
  - `WriteWishForm` uses `useActionState`: it shows the server's Vietnamese error and, on success, the "đang chờ duyệt" confirmation.
  - pgTAP covers every refusal code. A node contract test checks the real RPC payload against the Contracts table.
- covers: AC-2, AC-3, AC-14 (write side)
- files: `supabase/migrations/*_submit_letter.sql`, `supabase/tests/02_submit_letter.sql`, `supabase/seed.sql`, `src/app/actions/letters.ts`, `src/components/pages/WriteWishForm.tsx`, `tests/contracts-write.test.ts`, `tests/helpers.ts`
- depends: T1, T2

### T4. Owner sign-in and admin gate  `risk: auth`
- acceptance:
  - `/admin` shows a sign-in form (email and password) to anyone who is not the owner. `is_owner()` returns true only for a user present in `private.owners`.
  - An anonymous visitor, and a signed-in non-owner, who request any admin RPC get `forbidden` and change nothing (pgTAP).
  - A local owner account is created by `supabase/seed.sql` for development only.
  - **Needs owner sign-off before build** (auth).
- covers: AC-4 (access), AC-5
- files: `supabase/migrations/*_owner.sql`, `supabase/seed.sql`, `supabase/tests/03_owner.sql`, `src/app/admin/page.tsx`, `src/app/admin/actions.ts`, `src/components/admin/OwnerSignIn.tsx`
- depends: T1, T2

### T5. Moderation queue: approve, reject, hide, audit
- acceptance:
  - Admin RPCs:
    - `list_pending_letters()` returns pending letters oldest first, without author ids;
    - `decide_letter(id, 'approve'|'reject')` handles pending letters;
    - `hide_letter(id)` handles approved letters.
  - Each decision writes exactly one `moderation_log` row with action, target, time and owner. An invalid transition (e.g. approving a rejected letter) returns `invalid_transition` and writes nothing.
  - On the admin page, pending letters can be approved or rejected with one click each, and approved letters can be listed and hidden.
- covers: AC-4, AC-6, AC-15
- files: `supabase/migrations/*_moderation.sql`, `supabase/tests/04_moderation.sql`, `src/app/admin/page.tsx`, `src/app/admin/actions.ts`, `src/components/admin/ModerationQueue.tsx`
- depends: T4

### T6. Gift RPC: random, capped at 100, idempotent, flood-guarded
- acceptance:
  - RPC `open_gift(p_request_key uuid)` selects a random letter that is approved, not authored by the caller, not already delivered to the caller, and has `recipient_count < 100`. It locks the row, inserts the delivery and increments the count in one transaction, retrying if the locked row became ineligible.
  - Return values:
    - `{ status:'delivered', letter:{ id, body, approved_at } }` on success;
    - `{ status:'empty' }` when nothing is eligible, with no delivery written;
    - `{ status:'rate_limited' }` on the 31st open in 60 s;
    - `{ status:'closed' }` outside the event window.
  - The same request key returns the same letter with no second delivery.
  - pgTAP covers each branch.
  - `tests/gift-concurrency.test.ts` creates 150 identities and one eligible letter, then fires 150 parallel opens. Exactly 100 come back delivered and 50 empty, and `recipient_count = 100`.
- covers: AC-7, AC-8, AC-9, AC-10, AC-11, AC-14 (gift side)
- files: `supabase/migrations/*_open_gift.sql`, `supabase/tests/05_open_gift.sql`, `tests/gift-concurrency.test.ts`, `tests/contracts-gift.test.ts`, `tests/helpers.ts`, `package.json`
- depends: T1

### T7. Gift panel on real data
- acceptance:
  - `GiftExperience` calls server action `openGift`, which wraps `ensureVisitor()` and the RPC with a fresh request key per click.
  - The animation starts at click, and the letter is revealed only when the server answers.
  - Empty, closed, rate-limited and error each show their own Vietnamese state.
  - The demo notice is gone.
  - `MessageModal` shows the letter signed "Ẩn danh", with the social row hidden in P1.
  - A one-time note tells the visitor that the gifts they received live in this browser only (R5).
- covers: AC-7, AC-9, AC-12 (UI)
- files: `src/app/actions/gifts.ts`, `src/components/pages/GiftExperience.tsx`, `src/components/christmas/MessageModal.tsx`
- depends: T2, T6

### T8. Decorative ornaments and a real counter
- acceptance:
  - Ornaments are no longer buttons: they are not focusable, opening them is impossible, and they keep their swing.
  - RPC `public_stats()` returns `{ approved_letters }`, counting only approved, non-hidden letters. The home page renders it in the header counter and the hero line on the server.
  - The demo array no longer feeds the tree.
- covers: AC-13
- files: `src/components/christmas/TreeOrnament.tsx`, `src/components/christmas/ChristmasTree.tsx`, `src/components/pages/SingleScreenExperience.tsx`, `src/components/pages/HeroActions.tsx`, `src/app/page.tsx`, `supabase/migrations/*_public_stats.sql`
- depends: T2

### T9. Event window: owner control and closed state
- acceptance:
  - In the admin page the owner can edit the open and close times, entered as Asia/Ho_Chi_Minh local time. The RPC `set_event_window` (owner only) writes `event_settings` and logs the change.
  - Visitors outside the window see a Vietnamese closed banner, and the write and gift buttons explain that sending and opening are paused.
  - pgTAP: a non-owner gets `forbidden`.
- covers: AC-14
- files: `supabase/migrations/*_event_window.sql`, `supabase/tests/06_event_window.sql`, `src/app/admin/page.tsx`, `src/app/admin/actions.ts`, `src/components/admin/EventWindowForm.tsx`, `src/components/pages/HeroActions.tsx`
- depends: T5

### T10. P1 leak and authorization probe
- acceptance: `tests/leak-p1.test.ts` runs every P1 RPC and server-action response as three callers (visitor A, visitor B, no session).
  - No field named or shaped like a user id appears in any response.
  - No pending, rejected or hidden body appears.
  - B cannot see A's letters.
  - Every admin RPC refuses A, B and no-session.
- covers: AC-5, AC-12, N1
- files: `tests/leak-p1.test.ts`
- depends: T3, T5, T6, T7

**P1 checkpoint → strangers can write, the owner approves, others receive real letters as gifts, capped at 100. This is shippable on its own** (after T18's deploy steps).

## Phase 3: P2, hearts, replies, saves, Community, Memories, reports

### T11. P2 schema and reader rights
- acceptance:
  - Migration adds `hearts` and `saves` (primary key on letter and user), `replies` (body 1–300 characters, status `pending`/`approved`/`rejected`/`hidden`), and `reports` (target type and id, reporter, created, resolved).
  - `can_read(letter)` is true when the letter was delivered to the caller, or when it is currently in the Community top 50.
  - pgTAP: no table grants for visitors, and `can_read` is false for an undelivered letter outside the top 50.
- covers: AC-16..AC-21 (structural), N1
- files: `supabase/migrations/*_social.sql`, `supabase/tests/07_social_schema.sql`
- depends: T10

### T12. Hearts and saves
- acceptance:
  - RPCs `toggle_heart(letter)` and `toggle_save(letter)` require `can_read`. They return `{ hearted, hearts }` and `{ saved }`.
  - Double-firing either one never creates two rows (unique key).
  - MessageModal shows working heart and save buttons, and the count matches the database after a reload.
- covers: AC-16, AC-17
- files: `supabase/migrations/*_hearts_saves.sql`, `supabase/tests/08_hearts_saves.sql`, `src/app/actions/social.ts`, `src/components/christmas/MessageModal.tsx`
- depends: T11

### T13. Replies with moderation
- acceptance:
  - `add_reply(letter, body)` requires `can_read` and enforces 1–300 characters and 10 per rolling hour. It creates a pending reply.
  - `delete_my_reply(id)` lets the author delete their own reply.
  - `list_replies(letter)` returns approved replies only, signed "Ẩn danh", with no ids of people.
  - The admin queue adds pending replies with approve and reject, each logged.
  - MessageModal shows replies and a reply box.
- covers: AC-18
- files: `supabase/migrations/*_replies.sql`, `supabase/tests/09_replies.sql`, `src/app/actions/social.ts`, `src/app/admin/actions.ts`, `src/components/admin/ModerationQueue.tsx`, `src/components/christmas/MessageModal.tsx`
- depends: T11, T5

### T14. Community: top 50 by hearts
- acceptance:
  - `community_top()` returns at most 50 approved, non-hidden letters with ≥1 heart, ordered by hearts descending and then most recently approved. It works with no session.
  - Opening a letter from Community writes no delivery and leaves `recipient_count` unchanged.
  - `CommunityContent` drops the category filters and sort selector and pages through the list, 3 per page as now.
  - `WishCard` shows the real heart count.
- covers: AC-19
- files: `supabase/migrations/*_community.sql`, `supabase/tests/10_community.sql`, `src/app/actions/community.ts`, `src/components/pages/CommunityContent.tsx`, `src/components/wishes/WishCard.tsx`
- depends: T12

### T15. Memories: received, saved, sent, liked
- acceptance:
  - `my_memories(tab)` returns only the caller's data:
    - **sent:** each letter carries `status` (pending, approved or rejected) and `recipient_count`;
    - **received, saved and liked:** letters the caller may read.
  - The four tabs render real data with Vietnamese status labels ("Chờ duyệt", "Đã đăng", "Không được duyệt").
  - Visitor B sees none of A's items (pgTAP and the leak probe).
- covers: AC-20
- files: `supabase/migrations/*_memories.sql`, `supabase/tests/11_memories.sql`, `src/app/actions/memories.ts`, `src/components/pages/MemoriesContent.tsx`
- depends: T12

### T16. Reports and admin counts
- acceptance:
  - `report(target_type, target_id)` requires the target to be readable and allows 5 per day. The reporter is never returned to anyone.
  - The admin reports queue shows the reported content with "Ẩn" (hide) and "Bỏ qua" (dismiss); both are logged.
  - `admin_counts()` returns pending letters, pending replies, open reports, approved letters and total deliveries, all shown on the admin page.
  - A report button sits in MessageModal.
- covers: AC-21, AC-22
- files: `supabase/migrations/*_reports.sql`, `supabase/tests/12_reports.sql`, `src/app/actions/social.ts`, `src/app/admin/actions.ts`, `src/components/admin/ReportsQueue.tsx`, `src/components/admin/AdminCounts.tsx`, `src/components/christmas/MessageModal.tsx`
- depends: T13

**P2 checkpoint → the full social loop and the owner's complete toolset.**

## Phase 4: Polish and launch

### T17. Clean-up and non-functional checks
- acceptance:
  - `src/data/demo/messages.ts` is no longer imported by app code. The type moves to `src/lib/letters/types.ts`, and the fixtures are deleted.
  - All "dữ liệu minh họa" notices are gone.
  - The P2 leak probe (`tests/leak-p2.test.ts`) passes.
  - N2: `open_gift` p95 is ≤ 1 s with 1,000 letters and 10,000 deliveries seeded locally.
  - N3: the existing perf measurement still shows 60 fps of compositor frames on mobile at 4× CPU.
  - N4: UAT at 360 px, keyboard-only and with reduced motion.
  - The old docs get a "superseded by docs/specs/261208-real-letters-launch.md" note where they disagree.
- covers: N2, N3, N4, AC-12
- files: `src/data/demo/messages.ts`, `src/lib/letters/types.ts`, components that imported it, `tests/leak-p2.test.ts`, `tests/perf-gift.test.ts`, `PROJECT_REQUIREMENTS.md`, `SYSTEM_ARCHITECTURE.md`, `DATABASE_DESIGN.md`
- depends: T14, T15, T16

### T18. Cloud setup and deploy  `risk: secrets, deploy, irreversible`
- acceptance: done with the owner at the keyboard; every step needs explicit OK.
  - Create Supabase staging and production projects.
  - Enable anonymous sign-ins and raise the per-IP anonymous limit (CGNAT).
  - Apply migrations to staging first.
  - Create the owner's account (dashboard, strong password, minimum length ≥ 12) and its `private.owners` row. Do not run `supabase/seed.sql` there: its owner is local-only.
  - Note from T4: sign-ups stay enabled because anonymous identities need them, so anyone can also create an email account. Such an account has no more rights than a visitor; only `private.owners` grants moderation.
  - Create the Vercel project with the environment variables (the secret key is never exposed to the browser), and deploy a preview against staging.
  - Run live UAT on the preview: write → approve → gift → heart → reply → Community → Memories → report.
  - Then migrate production and promote.
- covers: R1, Verification (live rung)
- files: `README.md` (runbook section), `.env.example`
- depends: T17 (or T10 for a P1-only launch)

## Contracts

Every visitor-facing boundary is a server action wrapping one RPC. The table below pins the RPC payloads, which the server action returns unchanged. Every error is `{ ok:false, code }` with a Vietnamese message chosen in the UI by `code`.

| RPC / action | Request | Success response | Error codes |
|---|---|---|---|
| `submit_letter` / `submitLetter` | `{ body: string }` | `{ ok:true, status:'pending' }` | `too_short`, `too_long`, `too_fast`, `closed` |
| `open_gift` / `openGift` | `{ request_key: uuid }` | `{ status:'delivered', letter:{ id: uuid, body: string, approved_at: string(ISO) } }` or `{ status:'empty' }` | `{ status:'rate_limited' }`, `{ status:'closed' }` |
| `public_stats` | — | `{ approved_letters: int }` | — |
| `list_pending_letters` (owner) | — | `{ ok:true, letters:[{ id, body, created_at }] }` (oldest first, ≤ 200) | `forbidden` |
| `list_approved_letters` (owner, added in T5 for hiding) | — | `{ ok:true, letters:[{ id, body, approved_at, recipient_count }] }` (newest first, ≤ 200) | `forbidden` |
| `decide_letter` (owner) | `{ id: uuid, decision:'approve'\|'reject' }` | `{ ok:true, status }` | `forbidden`, `not_found`, `invalid_transition`, `invalid_decision` |
| `hide_letter` (owner) | `{ id: uuid }` | `{ ok:true }` | `forbidden`, `not_found`, `invalid_transition` |
| `event_window` (anyone, added in T9 for the closed state) | — | `{ opens_at, closes_at }` (ISO) | — |
| `set_event_window` (owner) | `{ opens_at, closes_at }` (ISO, with offset) | `{ ok:true }` | `forbidden`, `invalid_range` |
| `set_heart` (T12: replaces toggle_heart; idempotent) | `{ letter, on: bool }` | `{ hearts: int, hearted: bool }` | `not_readable` (removing your own heart is always allowed) |
| `set_save` (T12: replaces toggle_save; idempotent) | `{ letter, on: bool }` | `{ saved: bool }` | `not_readable` (same) |
| `letter_state` (T12, anyone who can read) | `{ letter }` | `{ hearts: int, hearted: bool, saved: bool }` | `not_readable` |
| `add_reply` | `{ letter_id, body }` | `{ ok:true, status:'pending' }` | `not_readable`, `too_short`, `too_long`, `rate_limited` |
| `delete_my_reply` | `{ id }` | `{ ok:true }` | `not_found` |
| `list_replies` | `{ letter }` | `{ ok:true, replies:[{ id, body, created_at, mine: bool, pending: bool }] }` (approved, plus the caller's own pending) | `not_readable` |
| `list_pending_replies` / `decide_reply` / `hide_reply` (owner, T13) | — / `{ id, decision }` / `{ id }` | `{ ok:true, replies:[{ id, body, created_at, letter_body }] }` / `{ ok:true, status }` / `{ ok:true }` | `forbidden`, `not_found`, `invalid_transition`, `invalid_decision` |
| `community_top` | — | `{ ok:true, letters:[{ id, body, hearts, approved_at }] }` (≤ 50) | — |
| `my_memories` | `{ tab:'received'\|'saved'\|'sent'\|'liked' }` | `{ ok:true, items:[{ id, body, at, status?, recipient_count? }] }` (sent also lists `hidden`, shown as "Đã gỡ"; ≤ 100) | `invalid_tab` |
| `report` | `{ target_type:'letter'\|'reply', target_id }` | `{ ok:true }` (repeating a report is harmless) | `not_readable`, `daily_limit`, `invalid_target` |
| `list_open_reports` / `resolve_report` (owner, T16) | — / `{ target_type, target_id, action:'hide'\|'dismiss' }` | `{ ok:true, reports:[{ target_type, target_id, body, count, first_reported_at }] }` / `{ ok:true }` | `forbidden`, `not_found`, `invalid_decision` |
| owner queues and counts | — | lists without any user id; `admin_counts` → `{ pending_letters, pending_replies, open_reports, approved_letters, deliveries }` | `forbidden` |

Invariant on every row: no `author_id`, `user_id`, `recipient_id`, `reporter_id` or email is ever returned to a visitor. The leak probes (T10, T17) assert exactly that.

## Verification

- **Every task:** `npm run typecheck`, `npm run lint`, `npm run build`, `npm test` (node:test against the local stack) and `npm run db:test` (pgTAP).
- **Wire boundary (contract required):** node contract tests diff real RPC payloads against the Contracts table.
- **Probes:**
  - concurrency for AC-8 (150 parallel);
  - idempotency for AC-10;
  - leak probes with two identities and no session (T10, T17);
  - N2 timing;
  - N5 bundle scan;
  - N3 perf re-run.
- **Live rung (required, since UI is touched):**
  - Playwright UAT against `next start` and the local stack, for each slice;
  - then the same flow on the Vercel preview with staging Supabase (T18).

## Status

Approved by owner for `/agl-build auto` on 2026-12-08 ("2 go"). Risk tasks T4 and T18 still need their own sign-off.
T4 (auth) signed off by owner on 2026-12-08 (menu choice "1": approve T4 and continue T4 → T5 → T9 → T10 → P2, stop at T18).
T18 signed off by owner on 2026-12-08 ("bạn làm đi", then "đồng ý, làm 6 bước đi" for production). Staging UAT on the Vercel preview: 20/20. Production smoke check: 10/10. Live at https://wish-tree-nu.vercel.app.

| Task | Phase | Status |
|---|---|---|
| T0 Local stack, deps, test runner | Setup | ✅ |
| T1 P1 schema | Foundational | ✅ |
| T2 Server plumbing, proxy, ensureVisitor | Foundational | ✅ |
| T3 Write a letter | P1 | ✅ |
| T4 Owner sign-in `risk: auth` | P1 | ✅ |
| T5 Moderation queue | P1 | ✅ |
| T6 Gift RPC | P1 | ✅ |
| T7 Gift panel on real data | P1 | ✅ |
| T8 Decorative ornaments, real counter | P1 | ✅ |
| T9 Event window | P1 | ✅ |
| T10 P1 leak probe | P1 | ✅ |
| T11 P2 schema, reader rights | P2 | ✅ |
| T12 Hearts and saves | P2 | ✅ |
| T13 Replies with moderation | P2 | ✅ |
| T14 Community top 50 | P2 | ✅ |
| T15 Memories | P2 | ✅ |
| T16 Reports, admin counts | P2 | ✅ |
| T17 Clean-up, NFR checks | Polish | ✅ |
| T18 Cloud setup, deploy `risk: secrets/deploy/irreversible` | Launch | ✅ |
