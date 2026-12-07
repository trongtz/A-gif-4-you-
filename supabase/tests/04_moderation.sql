-- T5: the owner approves, rejects and hides; every decision is logged once;
-- nobody else can do any of it. AC-4, AC-5, AC-6, AC-15.
begin;
create extension if not exists pgtap with schema extensions;
select plan(27);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', 'owner@test.local', false),
  ('00000000-0000-0000-0000-0000000000b2', null, true),
  ('00000000-0000-0000-0000-0000000000c3', null, true);
insert into private.owners (user_id) values ('00000000-0000-0000-0000-0000000000a1');
update private.event_settings set opens_at = now() - interval '1 day', closes_at = now() + interval '1 day';
update private.letters set status = 'hidden' where status in ('pending', 'approved');
insert into private.letters (id, author_id, body, created_at) values
  ('44444444-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2', 'Thư chờ duyệt cũ nhất.', now() - interval '2 hours'),
  ('44444444-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000b2', 'Thư chờ duyệt thứ hai.', now() - interval '1 hour'),
  ('44444444-0000-0000-0000-000000000003', '00000000-0000-0000-0000-0000000000b2', 'Thư chờ duyệt thứ ba.', now());

create function pg_temp.act_as(uid text, anonymous boolean) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', anonymous)::text, true);
$$;
create function pg_temp.log_count() returns bigint language sql as $$ select count(*) from private.moderation_log where target_id::text like '44444444-%' $$;

-- Visitors are refused everything and change nothing.
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.list_pending_letters(), '{"ok": false, "code": "forbidden"}', 'a visitor cannot read the queue');
select is(public.list_approved_letters(), '{"ok": false, "code": "forbidden"}', 'a visitor cannot list approved letters');
select is(public.decide_letter('44444444-0000-0000-0000-000000000001', 'approve'), '{"ok": false, "code": "forbidden"}', 'a visitor cannot approve');
select is(public.hide_letter('44444444-0000-0000-0000-000000000001'), '{"ok": false, "code": "forbidden"}', 'a visitor cannot hide');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2', true);
select is(public.decide_letter('44444444-0000-0000-0000-000000000001', 'approve') ->> 'code', 'forbidden', 'an author cannot approve their own letter');
reset role;
select is((select status from private.letters where id = '44444444-0000-0000-0000-000000000001'), 'pending', 'refused requests changed nothing');
select is(pg_temp.log_count(), 0::bigint, 'and logged nothing');

set local role anon;
select throws_ok($$ select public.list_pending_letters() $$, '42501', null, 'no session cannot even call the queue');
select throws_ok($$ select public.decide_letter('44444444-0000-0000-0000-000000000001', 'approve') $$, '42501', null, 'no session cannot even call decide');
reset role;

-- The owner.
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(public.list_pending_letters() -> 'letters' -> 0 ->> 'id', '44444444-0000-0000-0000-000000000001', 'the queue is oldest first');
select is(jsonb_array_length(public.list_pending_letters() -> 'letters'), 3, 'with every pending letter');
select is((select array_agg(k order by k) from jsonb_object_keys(public.list_pending_letters() -> 'letters' -> 0) k), array['body', 'created_at', 'id'], 'each item is {id, body, created_at}: no author');

select is(public.decide_letter('44444444-0000-0000-0000-000000000001', 'approve'), '{"ok": true, "status": "approved"}', 'approve');
select is(public.decide_letter('44444444-0000-0000-0000-000000000002', 'reject'), '{"ok": true, "status": "rejected"}', 'reject');
select is(public.decide_letter('44444444-0000-0000-0000-000000000002', 'approve'), '{"ok": false, "code": "invalid_transition"}', 'a rejected letter cannot be approved');
select is(public.decide_letter('44444444-0000-0000-0000-000000000001', 'reject'), '{"ok": false, "code": "invalid_transition"}', 'an approved letter cannot be rejected');
select is(public.decide_letter('44444444-0000-0000-0000-000000000003', 'publish'), '{"ok": false, "code": "invalid_decision"}', 'an unknown decision is refused');
select is(public.decide_letter('44444444-0000-0000-0000-0000000000ff', 'approve'), '{"ok": false, "code": "not_found"}', 'an unknown letter is not found');
select is(jsonb_array_length(public.list_pending_letters() -> 'letters'), 1, 'decided letters leave the queue');
select is(public.list_approved_letters() -> 'letters' -> 0 ->> 'id', '44444444-0000-0000-0000-000000000001', 'the approved letter is listed for hiding');
select is((select array_agg(k order by k) from jsonb_object_keys(public.list_approved_letters() -> 'letters' -> 0) k), array['approved_at', 'body', 'id', 'recipient_count'], 'approved items carry no author');

-- Hide: no longer delivered.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.open_gift('55555555-0000-0000-0000-000000000001') -> 'letter' ->> 'id', '44444444-0000-0000-0000-000000000001', 'an approved letter is a gift');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(public.hide_letter('44444444-0000-0000-0000-000000000001'), '{"ok": true}', 'hide');
select is(public.hide_letter('44444444-0000-0000-0000-000000000003'), '{"ok": false, "code": "invalid_transition"}', 'only an approved letter can be hidden');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.open_gift('55555555-0000-0000-0000-000000000001'), '{"status": "empty"}', 'a hidden letter is not returned, even on a replayed request');
reset role;

-- Audit: exactly one row per decision, with action, target, time and owner.
select results_eq(
  $$ select action, target_id::text, actor_id::text, created_at is not null from private.moderation_log where target_id::text like '44444444-%' order by id $$,
  $$ values ('approve', '44444444-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', true),
            ('reject',  '44444444-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a1', true),
            ('hide',    '44444444-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', true) $$,
  'three decisions, three audit rows; refused requests wrote none');
select throws_ok($$ delete from private.moderation_log $$, 'P0001', 'moderation_log is append-only', 'the audit log cannot be deleted, even by the database owner');

select * from finish();
rollback;
