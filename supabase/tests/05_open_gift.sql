-- T6: open_gift delivers a random eligible letter, at most once per visitor,
-- to at most 100 visitors, idempotently. AC-7, AC-9, AC-10, AC-11, AC-14.
begin;
create extension if not exists pgtap with schema extensions;
select plan(17);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000a0a0', 'author-a@test.local'),
  ('00000000-0000-0000-0000-00000000b0b0', 'author-b@test.local'),
  ('00000000-0000-0000-0000-00000000c0c0', 'reader-c@test.local'),
  ('00000000-0000-0000-0000-00000000d0d0', 'reader-d@test.local'),
  ('00000000-0000-0000-0000-00000000e0e0', 'reader-e@test.local');
update private.event_settings set opens_at = now() - interval '1 day', closes_at = now() + interval '1 day';
-- Only this test's letters are deliverable while it runs.
update private.letters set status = 'hidden' where status = 'approved';

insert into private.letters (id, author_id, body, status, approved_at) values
  ('11111111-0000-0000-0000-000000000001', '00000000-0000-0000-0000-00000000a0a0', 'Thư của A đã được duyệt.', 'approved', now()),
  ('11111111-0000-0000-0000-000000000002', '00000000-0000-0000-0000-00000000a0a0', 'Thư của A còn chờ duyệt.', 'pending', null),
  ('11111111-0000-0000-0000-000000000003', '00000000-0000-0000-0000-00000000b0b0', 'Thư của B đã được duyệt.', 'approved', now());

create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;

set local role authenticated;

-- A never receives their own or a pending letter: only B's is eligible.
select pg_temp.act_as('00000000-0000-0000-0000-00000000a0a0');
select is(public.open_gift('22222222-0000-0000-0000-000000000001') -> 'letter' ->> 'id', '11111111-0000-0000-0000-000000000003', 'A receives B''s approved letter, never their own or a pending one');
select is((select array_agg(k order by k) from jsonb_object_keys(public.open_gift('22222222-0000-0000-0000-000000000001') -> 'letter') k),
  array['approved_at', 'body', 'id'], 'the letter carries only id, body and approved_at');
select is(public.open_gift('22222222-0000-0000-0000-000000000001') ->> 'status', 'delivered', 'retrying the same request key returns delivered again');
select is(public.open_gift('22222222-0000-0000-0000-000000000002'), '{"status": "empty"}'::jsonb, 'with nothing new left, A gets the empty result');

-- C can receive both approved letters, once each, then runs out.
select pg_temp.act_as('00000000-0000-0000-0000-00000000c0c0');
create temporary table got (letter_id text) on commit drop;
insert into got select public.open_gift('22222222-0000-0000-0000-0000000000c1') -> 'letter' ->> 'id';
insert into got select public.open_gift('22222222-0000-0000-0000-0000000000c2') -> 'letter' ->> 'id';
select is((select array_agg(letter_id order by letter_id) from got),
  array['11111111-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000003'], 'C receives each approved letter exactly once');
select is(public.open_gift('22222222-0000-0000-0000-0000000000c3'), '{"status": "empty"}'::jsonb, 'then C gets the empty result');

reset role;
select is((select count(*)::int from private.deliveries where recipient_id = '00000000-0000-0000-0000-00000000a0a0'), 1, 'A''s retries and empty opens recorded exactly one delivery');
select is((select count(*)::int from private.deliveries where recipient_id = '00000000-0000-0000-0000-00000000c0c0'), 2, 'C has exactly two deliveries');
select is((select recipient_count from private.letters where id = '11111111-0000-0000-0000-000000000003'), 2, 'B''s letter counts two recipients');

-- The cap: a letter with 100 recipients is never delivered again.
update private.letters set recipient_count = 100 where id = '11111111-0000-0000-0000-000000000001';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000d0d0');
select is(public.open_gift('22222222-0000-0000-0000-0000000000d1') -> 'letter' ->> 'id', '11111111-0000-0000-0000-000000000003', 'a letter at 100 recipients is skipped');
select is(public.open_gift('22222222-0000-0000-0000-0000000000d2'), '{"status": "empty"}'::jsonb, 'and is never delivered to a 101st visitor');

-- A hidden letter is no longer delivered, nor returned on replay.
reset role;
update private.letters set status = 'hidden' where id = '11111111-0000-0000-0000-000000000003';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000a0a0');
select is(public.open_gift('22222222-0000-0000-0000-000000000001'), '{"status": "empty"}'::jsonb, 'replaying a key whose letter is now hidden reveals nothing');

-- Flood guard: 30 deliveries in the last minute → the 31st is refused.
reset role;
update private.letters set status = 'approved' where id = '11111111-0000-0000-0000-000000000003';
insert into private.letters (author_id, body, status, approved_at)
select '00000000-0000-0000-0000-00000000a0a0', 'Thư số ' || g || ' cho bài kiểm tra.', 'approved', now() from generate_series(1, 31) g;
insert into private.deliveries (letter_id, recipient_id, request_key)
select id, '00000000-0000-0000-0000-00000000e0e0', gen_random_uuid() from private.letters
where author_id = '00000000-0000-0000-0000-00000000a0a0' and body like 'Thư số %' limit 30;
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000e0e0');
select is(public.open_gift('22222222-0000-0000-0000-0000000000e1'), '{"status": "rate_limited"}'::jsonb, 'the 31st open within a minute is refused');
reset role;
update private.deliveries set created_at = now() - interval '61 seconds' where recipient_id = '00000000-0000-0000-0000-00000000e0e0';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000e0e0');
select is(public.open_gift('22222222-0000-0000-0000-0000000000e2') ->> 'status', 'delivered', 'a minute later opening works again (no daily cap)');

-- Outside the window nothing is delivered.
reset role;
update private.event_settings set opens_at = now() - interval '2 days', closes_at = now() - interval '1 day';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000d0d0');
select is(public.open_gift('22222222-0000-0000-0000-0000000000d3'), '{"status": "closed"}'::jsonb, 'outside the event window gifts are closed');

reset role;
select is((select count(*)::int from private.deliveries where recipient_id = '00000000-0000-0000-0000-00000000d0d0'), 1, 'D''s closed and empty opens recorded nothing extra');

set local role anon;
select throws_ok($$select public.open_gift(gen_random_uuid())$$, '42501', null, 'without a session the function cannot be called');

select * from finish();
rollback;
