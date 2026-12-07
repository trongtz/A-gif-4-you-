-- T13: replies — readers only, 1–300 chars, 10 per rolling hour, pending
-- until the owner approves, deletable by their author, anonymous. AC-18.
begin;
create extension if not exists pgtap with schema extensions;
select plan(26);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', 'owner@test.local', false),
  ('00000000-0000-0000-0000-0000000000b2', null, true),
  ('00000000-0000-0000-0000-0000000000c3', null, true),
  ('00000000-0000-0000-0000-0000000000d4', null, true);
insert into private.owners (user_id) values ('00000000-0000-0000-0000-0000000000a1');
update private.letters set status = 'hidden' where status = 'approved';
update private.replies set status = 'hidden' where status = 'pending';
insert into private.letters (id, author_id, body, status, approved_at) values
  ('99999999-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000d4', 'Thư để hồi âm.', 'approved', now()),
  ('99999999-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000d4', 'Thư B không đọc được.', 'approved', now());
insert into private.deliveries (letter_id, recipient_id, request_key) values
  ('99999999-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2', gen_random_uuid()),
  ('99999999-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000c3', gen_random_uuid());

create function pg_temp.act_as(uid text, anonymous boolean default true) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', anonymous)::text, true);
$$;

-- Test-only lookup that runs as the database owner, so it works while acting as a visitor.
create function pg_temp.reply_id(b text) returns uuid language sql security definer as $$ select id from private.replies where body = b $$;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(public.add_reply('99999999-0000-0000-0000-000000000001', 'Cảm ơn bạn rất nhiều!'), '{"ok": true, "status": "pending"}', 'a recipient replies; it is pending');
select is(public.add_reply('99999999-0000-0000-0000-000000000001', '   '), '{"ok": false, "code": "too_short"}', 'an empty reply is refused');
select is(public.add_reply('99999999-0000-0000-0000-000000000001', repeat('a', 301)), '{"ok": false, "code": "too_long"}', 'over 300 characters is refused');
select is(public.add_reply('99999999-0000-0000-0000-000000000002', 'Không được phép.'), '{"ok": false, "code": "not_readable"}', 'cannot reply to a letter you cannot read');

-- The author sees their own pending reply, flagged as theirs; others see nothing yet.
select is(jsonb_array_length(public.list_replies('99999999-0000-0000-0000-000000000001') -> 'replies'), 1, 'the author sees their pending reply');
select is(public.list_replies('99999999-0000-0000-0000-000000000001') -> 'replies' -> 0 ->> 'pending', 'true', 'marked pending');
select is(public.list_replies('99999999-0000-0000-0000-000000000001') -> 'replies' -> 0 ->> 'mine', 'true', 'and marked as theirs');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.list_replies('99999999-0000-0000-0000-000000000001'), '{"ok": true, "replies": []}', 'another reader sees no pending reply');
select is(public.list_replies('99999999-0000-0000-0000-000000000002'), '{"ok": false, "code": "not_readable"}', 'no list for an unreadable letter');

-- Owner queue.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.list_pending_replies(), '{"ok": false, "code": "forbidden"}', 'a visitor cannot read the reply queue');
select is(public.decide_reply(gen_random_uuid(), 'approve'), '{"ok": false, "code": "forbidden"}', 'a visitor cannot approve a reply');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(jsonb_array_length(public.list_pending_replies() -> 'replies'), 1, 'the owner sees the pending reply');
select is((select array_agg(k order by k) from jsonb_object_keys(public.list_pending_replies() -> 'replies' -> 0) k), array['body', 'created_at', 'id', 'letter_body'], 'with its letter, without any person''s id');
select is(public.decide_reply((public.list_pending_replies() -> 'replies' -> 0 ->> 'id')::uuid, 'approve'), '{"ok": true, "status": "approved"}', 'the owner approves it');
select is(public.decide_reply(pg_temp.reply_id('Cảm ơn bạn rất nhiều!'), 'reject'), '{"ok": false, "code": "invalid_transition"}', 'an approved reply cannot be rejected');

select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.list_replies('99999999-0000-0000-0000-000000000001') -> 'replies' -> 0 ->> 'body', 'Cảm ơn bạn rất nhiều!', 'approved replies are shown to every reader');
select is((select array_agg(k order by k) from jsonb_object_keys(public.list_replies('99999999-0000-0000-0000-000000000001') -> 'replies' -> 0) k), array['body', 'created_at', 'id', 'mine', 'pending'], 'reply items carry no person''s id');
select is(public.list_replies('99999999-0000-0000-0000-000000000001') -> 'replies' -> 0 ->> 'mine', 'false', 'and are not C''s');

-- Delete: only your own.
select is(public.delete_my_reply(pg_temp.reply_id('Cảm ơn bạn rất nhiều!')), '{"ok": false, "code": "not_found"}', 'C cannot delete B''s reply');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(public.delete_my_reply(pg_temp.reply_id('Cảm ơn bạn rất nhiều!')), '{"ok": true}', 'B deletes their own reply');
select is(public.list_replies('99999999-0000-0000-0000-000000000001'), '{"ok": true, "replies": []}', 'and it is gone');

-- 10 per rolling hour.
select is((select count(*) from (select public.add_reply('99999999-0000-0000-0000-000000000001', 'Hồi âm số ' || g) r from generate_series(1, 10) g) x where r ->> 'status' = 'pending'), 10::bigint, 'ten replies in an hour are accepted');
select is(public.add_reply('99999999-0000-0000-0000-000000000001', 'Hồi âm thứ mười một.'), '{"ok": false, "code": "rate_limited"}', 'the eleventh is refused');
reset role;

set local role anon;
select throws_ok($$ select public.add_reply('99999999-0000-0000-0000-000000000001', 'x') $$, '42501', null, 'no session cannot reply');
reset role;
select is((select count(*) from private.moderation_log where target_type = 'reply' and action = 'approve' and actor_id = '00000000-0000-0000-0000-0000000000a1'), 1::bigint, 'the approval is logged once');
select is((select status from private.replies where body = 'Hồi âm số 1'), 'pending', 'new replies wait for the owner');

select * from finish();
rollback;
