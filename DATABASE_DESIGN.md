# The Wish Tree — Database Design

> **Đã được thay thế (08/12/2026):** lược đồ thực tế nằm trong `supabase/migrations/` theo `docs/specs/261208-real-letters-launch.md`: `private.letters`, `deliveries`, `hearts`, `saves`, `replies`, `reports`, `moderation_log`, `event_settings`, `owners`. Không có category, nickname, `display_name_mode` hay `featured_messages`.

> Thiết kế logic PostgreSQL/Supabase để review; chưa phải migration chạy được. Mọi thời gian dùng `timestamptz` (UTC lưu trữ); event có IANA timezone hiển thị.

## 1. Nguyên tắc

- UUID PK, FK rõ ràng, timestamps do DB sinh, unique constraints cho thao tác idempotent.
- `auth.users` là nguồn định danh. `profiles` là thông tin hiển thị, không quyết định quyền.
- Mỗi event cô lập nội dung; message luôn thuộc một event.
- Public content phải qua moderation. Dùng enum/check constraint và transition hợp lệ.
- RLS bật cho mọi bảng client có thể chạm đến. Tách dữ liệu riêng tư/admin khỏi view public.
- Tránh lưu counter làm nguồn sự thật; nếu denormalize, đồng bộ bằng transaction/trigger và có cách rebuild.

## 2. ERD

```mermaid
erDiagram
  AUTH_USERS ||--o| PROFILES : has
  EVENTS ||--o{ MESSAGES : contains
  AUTH_USERS ||--o{ MESSAGES : authors
  MESSAGES ||--o{ LIKES : receives
  AUTH_USERS ||--o{ LIKES : creates
  MESSAGES ||--o{ COMMENTS : has
  AUTH_USERS ||--o{ COMMENTS : writes
  MESSAGES ||--o{ SAVED_MESSAGES : saved
  AUTH_USERS ||--o{ SAVED_MESSAGES : saves
  EVENTS ||--o{ GIFT_OPENS : tracks
  AUTH_USERS ||--o{ GIFT_OPENS : receives
  MESSAGES ||--o{ GIFT_OPENS : gifted
  MESSAGES ||--o{ REPORTS : reported
  COMMENTS ||--o{ REPORTS : reported
  AUTH_USERS ||--o{ REPORTS : submits
  AUTH_USERS ||--o{ MODERATION_ACTIONS : performs
  EVENTS ||--o{ FEATURED_MESSAGES : features
  MESSAGES ||--o{ FEATURED_MESSAGES : featured
  AUTH_USERS ||--o{ USER_ROLES : assigned
```

## 3. Tables

### `events`

Season/event configuration, admin-managed.

| Column | Type | Rule |
|---|---|---|
| `id` | uuid | PK |
| `slug` | text | UNIQUE, e.g. `christmas-2026` |
| `name` | text | required |
| `status` | event_status | `draft`, `scheduled`, `active`, `archived` |
| `starts_at`, `ends_at` | timestamptz | `starts_at < ends_at` |
| `timezone` | text | IANA timezone, e.g. `Asia/Ho_Chi_Minh` |
| `settings` | jsonb | validated config: quotas, feature flags; no secrets |
| `created_at`, `updated_at` | timestamptz | DB managed |

`plan.md` suggests active period 10–26 December 2026; final exact boundary is a product decision. Prevent overlapping active event windows unless multi-event policy is defined.

### `profiles`

| Column | Type | Rule |
|---|---|---|
| `id` | uuid | PK, FK `auth.users(id)` ON DELETE CASCADE |
| `nickname` | text | nullable, trimmed, bounded length |
| `avatar_url` | text | nullable; allowlisted storage origin if enabled |
| `created_at`, `updated_at` | timestamptz | DB managed |

Anonymous visibility preference belongs to each message (`display_name_mode`), rather than mutable global profile state.

### `messages`

| Column | Type | Rule |
|---|---|---|
| `id` | uuid | PK |
| `event_id` | uuid | FK `events` |
| `user_id` | uuid | FK `auth.users`; private ownership field |
| `content` | text | trimmed length 10–500 |
| `category` | message_category | wish/love/gratitude/motivation/confession/random |
| `ornament_style` | text/enum | allowlisted visual variant |
| `display_name_mode` | display_mode | `anonymous` / `nickname` |
| `status` | message_status | `pending`, `published`, `rejected`, `hidden`, `removed` |
| `submitted_at` | timestamptz | default now |
| `moderated_at` | timestamptz | nullable |
| `updated_at` | timestamptz | DB managed |

Do not expose `user_id` publicly. Use a public view/RPC that returns only published content and optionally safe nickname. Keep `published` immutable through user-facing routes.

### `likes`

`id uuid PK`, `message_id uuid FK`, `user_id uuid FK`, `created_at timestamptz`; `UNIQUE(message_id,user_id)`. Only published messages may be liked; validate in transaction/trigger/action policy.

### `comments`

`id uuid PK`, `message_id uuid FK`, `user_id uuid FK`, `content text` (1–300 trimmed), `status comment_status` (`pending`,`published`,`hidden`,`removed`), `created_at`, `updated_at`, `moderated_at`. Public queries expose published comments only.

### `saved_messages`

`user_id uuid FK`, `message_id uuid FK`, `created_at`; composite PK `(user_id,message_id)`. Owner-only read/write. Saved item can point to content later hidden; retrieval must apply visibility policy.

### `gift_opens`

`id uuid PK`, `event_id uuid FK`, `user_id uuid FK`, `message_id uuid FK`, `opened_at timestamptz`, `request_key uuid` (client-generated idempotency key scoped to caller). Constraints: `UNIQUE(user_id,event_id,message_id)` to prevent repeats; `UNIQUE(user_id,event_id,request_key)` to prevent duplicate request. Verify target message belongs to event, is published, and author differs from opener.

### `reports`

`id uuid PK`, `reporter_id uuid FK`, `message_id uuid nullable FK`, `comment_id uuid nullable FK`, `reason report_reason`, `details text nullable`, `status report_status` (`open`,`reviewing`,`actioned`,`dismissed`), `created_at`, `resolved_at`. Exactly one of `message_id` or `comment_id` set. Reporter and target must differ where applicable. Never public; restrict duplicate reports/rate by server policy. Avoid storing unnecessary personal data.

### `moderation_actions`

Append-only audit: `id uuid PK`, `actor_id uuid FK`, target type/id, action (`approve`,`reject`,`hide`,`restore`,`resolve_report`), `reason text`, `before_status`, `after_status`, `created_at`. Only trusted admin workflow may insert; no UPDATE/DELETE for ordinary admin UI. Consider retention policy.

### `user_roles` (private schema)

`user_id uuid PK/FK`, `role app_role` (`moderator`,`admin`), `granted_by uuid`, `granted_at timestamptz`, optional `revoked_at`. Not writable by client. Alternative: trusted app_metadata claim; choose one source of truth before migration. Never use user-editable `profiles.role`.

### `featured_messages`

Supports Wish of the Day and scheduled placements: `id uuid PK`, `event_id`, `message_id`, `slot` (e.g. `wish_of_day`), `starts_at`, `ends_at`, `created_by`, `created_at`; enforce non-overlap per event/slot and published target at assignment. If product decides against this feature, retain as phase-later rather than fake it in UI.

### Rate-limit ledger (implementation option)

Use PostgreSQL function with a private bucket table or trusted rate-limit service. If DB-backed: `rate_limit_buckets(scope_hash, action, window_start, count, expires_at)`; no raw IP by default. Atomic increment and cleanup required. Exact implementation depends on deployment/abuse model.

## 4. ERD relationships and deletion

- `auth.users` 1:1 optional `profiles`; deleting an account cascades user-owned activity per retention policy.
- Event 1:N messages/gift opens; message 1:N likes/comments/saves/reports; user 1:N owned records.
- Prefer soft status transition (`removed`/`hidden`) for moderation evidence; hard deletion only under explicit retention/privacy policy.
- FK on activity target prevents orphan records. Decide whether account deletion anonymizes audit actor while preserving moderation trail.

## 5. Indexes

- `messages(event_id,status,submitted_at DESC,id)` — public tree/community cursors.
- Partial index on published: `(event_id,submitted_at DESC,id) WHERE status='published'`.
- `(event_id,category,submitted_at DESC,id) WHERE status='published'` — category filter.
- `(user_id,submitted_at DESC)` messages — My Wishes.
- `(message_id,created_at DESC)` comments; partial published index.
- Unique indexes from `likes`, `saved_messages`, `gift_opens` constraints.
- `gift_opens(user_id,event_id,opened_at DESC)` — received history.
- `reports(status,created_at)` — moderation queue.
- `moderation_actions(target_type,target_id,created_at DESC)` and `(actor_id,created_at DESC)`.
- Add indexes only for measured query paths; validate query plans as volume grows.

## 6. RLS policy matrix (intent)

| Table | Anonymous/authenticated SELECT | User writes | Admin writes |
|---|---|---|---|
| `events` | active/public event fields only | none | manage through protected action |
| `profiles` | safe public profile fields if needed | own profile only | limited support tooling |
| `messages` | published via view/RPC only | own insert pending via action; no status edits | moderation action only |
| `likes` | aggregate/public-safe or own state | own like/unlike, published target only | none |
| `comments` | published only | own insert pending/delete own per rules | moderate through audited action |
| `saved_messages` | own rows only | own insert/delete | none |
| `gift_opens` | own rows only | insert via RPC; no arbitrary message ids | none |
| `reports` | reporter minimal own status if required | insert own via action; no target owner read | review via audited action |
| `moderation_actions` | none | none | insert/read trusted admins; append-only |
| `user_roles` | none | none | trusted provisioning only |
| `featured_messages` | current public placement only | none | manage through audited action |

Important: `auth.role() = 'authenticated'` includes anonymous Supabase users. Do not mistake it for verified person identity. Public read must filter status/event and expose only safe columns. Avoid policies whose joins recurse or permit arbitrary cross-table updates. Verify RLS against anon, owner, other user, moderator, admin, and service contexts.

## 7. Core database operations

### Gift RPC contract

`open_random_gift(p_event_id uuid, p_request_key uuid)`:

1. Derive caller from `auth.uid()`; reject missing user, closed event, invalid key.
2. Enforce quota atomically in DB/server-side policy.
3. Return prior result for a repeated request key.
4. Select only published, same-event messages, excluding caller's authored messages and any already opened by caller; use concurrency-safe locking/selection strategy.
5. If none, return typed empty result without fake history.
6. Insert `gift_opens` and return only public DTO in same transaction.

### Moderation transaction

Check trusted role → lock target → verify allowed transition → update state and timestamps → insert immutable audit row → commit. Realtime/public views see only committed published state.

## 8. Data flow

- Submit: insert `pending` → moderator decision → published view/tree/community/realtime.
- Gift: RPC select + gift history insert → Memories.
- Like/save/comment: unique/idempotent mutation → counts/read model and Memories.
- Report: private report queue → action/decision audit; public content changes only through moderation transaction.

## 9. Decisions required before first migration

1. Final event open/close instants, timezone and whether multiple years coexist.
2. Anonymous-only versus later account recovery/upgrade; retention if anonymous user requests deletion.
3. Are all comments moderated before display? This design assumes yes for MVP.
4. Public nickname/author attribution rules.
5. Admin bootstrap and role source (`private.user_roles` recommended here).
6. Whether featured daily message is in initial launch.
7. Exact rate limit window/reset semantics, and whether quota is per calendar day in event timezone or rolling 24 hours.
