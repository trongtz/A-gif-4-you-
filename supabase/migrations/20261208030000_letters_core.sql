-- Core of the letters launch (spec docs/specs/261208-real-letters-launch.md).
--
-- Every table lives in the `private` schema, which the Data API does not
-- expose. Visitors reach data only through `security definer` functions in
-- `public`, each of which derives the caller from auth.uid() and returns public
-- columns only. RLS is enabled everywhere as a second wall, with no policies:
-- nothing but those functions (running as the table owner) can read or write.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- The event window. Exactly one row (id is always true). The defaults are the
-- production season, 10/12-26/12/2026 in Asia/Ho_Chi_Minh; the owner changes
-- the row from the admin page, and the local seed opens it wide for development.
create table private.event_settings (
  id boolean primary key default true check (id),
  opens_at timestamptz not null default '2026-12-10 00:00:00+07',
  closes_at timestamptz not null default '2026-12-26 23:59:59+07',
  check (closes_at > opens_at)
);
insert into private.event_settings default values;

-- People who may moderate. Rows are added by hand, never by the app.
create table private.owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table private.letters (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 10 and 500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'hidden')),
  recipient_count integer not null default 0 check (recipient_count between 0 and 100),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  approved_at timestamptz
);
create index letters_deliverable_idx on private.letters (recipient_count) where status = 'approved';
create index letters_author_idx on private.letters (author_id, created_at desc);
create index letters_pending_idx on private.letters (created_at) where status = 'pending';

-- One row per letter received as a gift. A visitor receives a letter at most
-- once; a retried request (same request_key) maps to the same row.
create table private.deliveries (
  id bigint generated always as identity primary key,
  letter_id uuid not null references private.letters (id) on delete cascade,
  recipient_id uuid not null references auth.users (id) on delete cascade,
  request_key uuid not null,
  created_at timestamptz not null default now(),
  unique (letter_id, recipient_id),
  unique (recipient_id, request_key)
);
create index deliveries_recipient_time_idx on private.deliveries (recipient_id, created_at desc);

-- Append-only audit of every owner decision.
create table private.moderation_log (
  id bigint generated always as identity primary key,
  actor_id uuid not null references auth.users (id),
  action text not null,
  target_type text not null,
  target_id uuid,
  detail jsonb,
  created_at timestamptz not null default now()
);

create function private.forbid_change() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception 'moderation_log is append-only';
end;
$$;
create trigger moderation_log_append_only
  before update or delete on private.moderation_log
  for each row execute function private.forbid_change();

alter table private.event_settings enable row level security;
alter table private.owners enable row level security;
alter table private.letters enable row level security;
alter table private.deliveries enable row level security;
alter table private.moderation_log enable row level security;

revoke all on all tables in schema private from public, anon, authenticated;
revoke all on all sequences in schema private from public, anon, authenticated;
revoke all on all functions in schema private from public, anon, authenticated;

-- Tables and functions added by later migrations start locked as well.
alter default privileges in schema private revoke all on tables from public, anon, authenticated;
alter default privileges in schema private revoke all on sequences from public, anon, authenticated;
alter default privileges in schema private revoke all on functions from public, anon, authenticated;
