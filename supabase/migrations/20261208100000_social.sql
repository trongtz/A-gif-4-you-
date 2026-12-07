-- T11: P2 tables (hearts, saves, replies, reports) and the reader rule.
-- Same posture as T1: private schema, RLS on, no grants; access only through
-- security-definer functions in public.

alter table private.letters add column heart_count integer not null default 0 check (heart_count >= 0);
create index letters_community_idx on private.letters (heart_count desc, approved_at desc)
  where status = 'approved' and heart_count > 0;

create table private.hearts (
  letter_id uuid not null references private.letters (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (letter_id, user_id)
);
create index hearts_user_idx on private.hearts (user_id, created_at desc);

create table private.saves (
  letter_id uuid not null references private.letters (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (letter_id, user_id)
);
create index saves_user_idx on private.saves (user_id, created_at desc);

create table private.replies (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references private.letters (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 300),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'hidden')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create index replies_letter_idx on private.replies (letter_id, created_at) where status = 'approved';
create index replies_pending_idx on private.replies (created_at) where status = 'pending';
create index replies_author_recent_idx on private.replies (author_id, created_at desc);

create table private.reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('letter', 'reply')),
  target_id uuid not null,
  reporter_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  resolution text check (resolution in ('hidden', 'dismissed')),
  unique (reporter_id, target_type, target_id)
);
create index reports_open_idx on private.reports (created_at) where resolved_at is null;
create index reports_reporter_recent_idx on private.reports (reporter_id, created_at desc);

alter table private.hearts enable row level security;
alter table private.saves enable row level security;
alter table private.replies enable row level security;
alter table private.reports enable row level security;
revoke all on private.hearts, private.saves, private.replies, private.reports from public, anon, authenticated;

-- The Community list (A4): top 50 approved letters with at least one heart.
create function private.community_ids()
returns setof uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from private.letters
  where status = 'approved' and heart_count > 0
  order by heart_count desc, approved_at desc, id
  limit 50;
$$;

-- A5: who may heart, save, reply to and report a letter.
create function private.can_read(p_letter uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from private.letters l where l.id = p_letter and l.status = 'approved')
     and (
       exists (select 1 from private.deliveries d where d.letter_id = p_letter and d.recipient_id = auth.uid())
       or p_letter in (select private.community_ids())
     );
$$;

revoke all on function private.community_ids() from public, anon, authenticated;
revoke all on function private.can_read(uuid) from public, anon, authenticated;
