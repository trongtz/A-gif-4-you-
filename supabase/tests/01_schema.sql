-- T1: the core tables exist, are locked away from visitors, and enforce their own rules.
begin;
create extension if not exists pgtap with schema extensions;
select plan(14);

select has_table('private', 'letters', 'letters table exists');
select has_table('private', 'deliveries', 'deliveries table exists');
select has_table('private', 'moderation_log', 'moderation log exists');
select has_table('private', 'event_settings', 'event settings exist');
select has_table('private', 'owners', 'owners table exists');

-- RLS is on everywhere (second wall behind "no grants").
select is(
  (select count(*)::int from pg_tables where schemaname = 'private' and not rowsecurity),
  0, 'every private table has row level security enabled');

-- Production event window: 10/12 00:00 to 26/12 23:59:59, Asia/Ho_Chi_Minh.
-- The local seed opens the live row wide, so check what a fresh row gets.
select is((select count(*)::int from private.event_settings), 1, 'exactly one event settings row');
delete from private.event_settings;
insert into private.event_settings default values;
select is((select opens_at from private.event_settings), '2026-12-10 00:00:00+07'::timestamptz, 'event opens 10/12 local by default');
select is((select closes_at from private.event_settings), '2026-12-26 23:59:59+07'::timestamptz, 'event closes 26/12 local by default');

-- Integrity rules hold even for a privileged writer.
insert into auth.users (id, email) values ('00000000-0000-0000-0000-00000000000a', 'a@test.local');
select throws_ok(
  $$insert into private.letters (author_id, body) values ('00000000-0000-0000-0000-00000000000a', '  123456789  ')$$,
  '23514', null, 'a letter under 10 characters (after trimming) is rejected');
insert into private.moderation_log (actor_id, action, target_type) values ('00000000-0000-0000-0000-00000000000a', 'approve', 'letter');
select throws_ok($$update private.moderation_log set action = 'reject'$$, 'P0001', null, 'moderation log rows cannot be edited');
select throws_ok($$delete from private.moderation_log$$, 'P0001', null, 'moderation log rows cannot be deleted');

-- A visitor (anonymous, authenticated role) cannot touch the tables directly.
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","is_anonymous":true}', true);
select throws_ok($$select * from private.letters$$, '42501', null, 'a visitor cannot read letters directly');
select throws_ok(
  $$insert into private.letters (author_id, body) values ('00000000-0000-0000-0000-00000000000a', 'a valid letter body')$$,
  '42501', null, 'a visitor cannot insert letters directly');

select * from finish();
rollback;
