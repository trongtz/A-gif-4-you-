-- T15: my_memories returns only the caller's own items, per tab. AC-20.
begin;
create extension if not exists pgtap with schema extensions;
select plan(15);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', null, true),
  ('00000000-0000-0000-0000-0000000000b2', null, true);
update private.letters set status = 'hidden' where status = 'approved';
insert into private.letters (id, author_id, body, status, approved_at, recipient_count, heart_count) values
  ('dddddddd-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', 'A gửi, đang chờ duyệt.', 'pending', null, 0, 0),
  ('dddddddd-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a1', 'A gửi, đã được đăng.', 'approved', now(), 7, 0),
  ('dddddddd-0000-0000-0000-000000000003', '00000000-0000-0000-0000-0000000000a1', 'A gửi, không được duyệt.', 'rejected', null, 0, 0),
  ('dddddddd-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000b2', 'B gửi, A đã nhận.', 'approved', now(), 1, 1),
  ('dddddddd-0000-0000-0000-000000000005', '00000000-0000-0000-0000-0000000000b2', 'B gửi, A nhận rồi bị ẩn.', 'hidden', now(), 1, 0);
insert into private.deliveries (letter_id, recipient_id, request_key) values
  ('dddddddd-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a1', gen_random_uuid()),
  ('dddddddd-0000-0000-0000-000000000005', '00000000-0000-0000-0000-0000000000a1', gen_random_uuid());
insert into private.hearts (letter_id, user_id) values ('dddddddd-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a1');
insert into private.saves (letter_id, user_id) values ('dddddddd-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a1');

create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;
create function pg_temp.ids(tab text) returns text[] language sql as $$
  select coalesce(array_agg(i ->> 'id' order by i ->> 'id'), '{}') from jsonb_array_elements(public.my_memories(tab) -> 'items') i
$$;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1');
select is(pg_temp.ids('sent'), array['dddddddd-0000-0000-0000-000000000001', 'dddddddd-0000-0000-0000-000000000002', 'dddddddd-0000-0000-0000-000000000003'], 'sent: all of A''s letters');
select is((select jsonb_object_agg(i ->> 'id', i ->> 'status') from jsonb_array_elements(public.my_memories('sent') -> 'items') i),
          '{"dddddddd-0000-0000-0000-000000000001": "pending", "dddddddd-0000-0000-0000-000000000002": "approved", "dddddddd-0000-0000-0000-000000000003": "rejected"}', 'each with its status');
select is((select i ->> 'recipient_count' from jsonb_array_elements(public.my_memories('sent') -> 'items') i where i ->> 'id' = 'dddddddd-0000-0000-0000-000000000002'), '7', 'and how many people received it');
select is((select array_agg(k order by k) from jsonb_object_keys(public.my_memories('sent') -> 'items' -> 0) k), array['at', 'body', 'id', 'recipient_count', 'status'], 'sent items carry no person''s id');
select is(pg_temp.ids('received'), array['dddddddd-0000-0000-0000-000000000004'], 'received: gifts, without the hidden one');
select is((select array_agg(k order by k) from jsonb_object_keys(public.my_memories('received') -> 'items' -> 0) k), array['at', 'body', 'id'], 'received items are {id, body, at}');
select is(pg_temp.ids('saved'), array['dddddddd-0000-0000-0000-000000000004'], 'saved');
select is(pg_temp.ids('liked'), array['dddddddd-0000-0000-0000-000000000004'], 'liked');
select is(public.my_memories('everything'), '{"ok": false, "code": "invalid_tab"}', 'an unknown tab is refused');

-- B sees none of A's items.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(pg_temp.ids('received'), '{}'::text[], 'B received nothing');
select is(pg_temp.ids('saved') || pg_temp.ids('liked'), '{}'::text[], 'B has no saves or hearts');
select ok(not (public.my_memories('sent')::text ~ 'A gửi'), 'B''s sent tab has none of A''s letters');

-- A saved letter stays readable even outside Community (can_read is checked as the database owner, with A's claims).
reset role;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1');
select is(private.can_read('dddddddd-0000-0000-0000-000000000004'), true, 'A can read what A received');
reset role;
delete from private.deliveries where letter_id = 'dddddddd-0000-0000-0000-000000000004';
update private.letters set heart_count = 0 where id = 'dddddddd-0000-0000-0000-000000000004';
delete from private.hearts where letter_id = 'dddddddd-0000-0000-0000-000000000004';
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1');
select is(private.can_read('dddddddd-0000-0000-0000-000000000004'), true, 'a saved letter stays readable after it leaves Community');

set local role anon;
select throws_ok($$ select public.my_memories('sent') $$, '42501', null, 'no session has no memories');
reset role;

select * from finish();
rollback;
