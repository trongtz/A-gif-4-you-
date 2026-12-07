-- T9: the owner sets the event window; anyone can read it; writes and gifts
-- follow it. AC-14.
begin;
create extension if not exists pgtap with schema extensions;
select plan(13);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', 'owner@test.local', false),
  ('00000000-0000-0000-0000-0000000000c3', null, true);
insert into private.owners (user_id) values ('00000000-0000-0000-0000-0000000000a1');
create function pg_temp.act_as(uid text, anonymous boolean) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', anonymous)::text, true);
$$;
update private.event_settings set opens_at = '2026-12-10 00:00:00+07', closes_at = '2026-12-26 23:59:59+07';

set local role anon;
select is(public.event_window(), jsonb_build_object('opens_at', '2026-12-10 00:00:00+07'::timestamptz, 'closes_at', '2026-12-26 23:59:59+07'::timestamptz), 'anyone can read the window');
reset role;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.set_event_window(now() - interval '1 day', now() + interval '1 day'), '{"ok": false, "code": "forbidden"}', 'a visitor cannot change the window');
reset role;
select is((select opens_at from private.event_settings), '2026-12-10 00:00:00+07'::timestamptz, 'and nothing changed');
set local role anon;
select throws_ok($$ select public.set_event_window(now(), now() + interval '1 day') $$, '42501', null, 'no session cannot call it');
reset role;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(public.set_event_window(now() + interval '1 day', now()), '{"ok": false, "code": "invalid_range"}', 'close must come after open');
select is(public.set_event_window(null, now()), '{"ok": false, "code": "invalid_range"}', 'both times are required');

-- Closed (future window): writing and gifts are refused.
select is(public.set_event_window(now() + interval '1 day', now() + interval '2 days'), '{"ok": true}', 'the owner sets a future window');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.submit_letter('Một lá thư khi khu rừng đang đóng.') ->> 'code', 'closed', 'writing is refused outside the window');
select is(public.open_gift('66666666-0000-0000-0000-000000000001') ->> 'status', 'closed', 'gifts are refused outside the window');

-- Open again.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(public.set_event_window(now() - interval '1 hour', now() + interval '1 day'), '{"ok": true}', 'the owner opens the window');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.submit_letter('Một lá thư khi khu rừng đã mở cửa.') ->> 'status', 'pending', 'writing works inside the window');
reset role;

select is((select count(*) from private.moderation_log where action = 'set_event_window' and actor_id = '00000000-0000-0000-0000-0000000000a1'), 2::bigint, 'each change is logged; refused ones are not');
select ok((select detail ? 'previous' and detail ? 'opens_at' from private.moderation_log where action = 'set_event_window' order by id desc limit 1), 'the log keeps the new and previous window');

select * from finish();
rollback;
