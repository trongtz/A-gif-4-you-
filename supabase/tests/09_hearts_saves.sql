-- T12: hearts and saves. Idempotent set (double-click safe), readers only,
-- the count always equals the rows. AC-16, AC-17.
begin;
create extension if not exists pgtap with schema extensions;
select plan(20);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', null, true),
  ('00000000-0000-0000-0000-0000000000b2', null, true),
  ('00000000-0000-0000-0000-0000000000c3', null, true);
update private.letters set status = 'hidden' where status = 'approved';
insert into private.letters (id, author_id, body, status, approved_at) values
  ('88888888-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', 'Thư B đã nhận làm quà.', 'approved', now()),
  ('88888888-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a1', 'Thư không ai được đọc.', 'approved', now());
insert into private.deliveries (letter_id, recipient_id, request_key) values
  ('88888888-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2', gen_random_uuid());

create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;
create function pg_temp.count_of(letter uuid) returns int language sql as $$ select heart_count from private.letters where id = letter $$;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', true), '{"ok": false, "code": "not_readable"}', 'another visitor cannot heart B''s gift while it has no heart and is not in Community');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(public.letter_state('88888888-0000-0000-0000-000000000001'), '{"hearts": 0, "hearted": false, "saved": false}', 'a recipient reads the letter''s state');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', true), '{"hearts": 1, "hearted": true}', 'heart');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', true), '{"hearts": 1, "hearted": true}', 'a second heart (double-click) changes nothing');
select is(public.set_save('88888888-0000-0000-0000-000000000001', true), '{"saved": true}', 'save');
select is(public.set_save('88888888-0000-0000-0000-000000000001', true), '{"saved": true}', 'saving twice changes nothing');
select is(public.letter_state('88888888-0000-0000-0000-000000000001'), '{"hearts": 1, "hearted": true, "saved": true}', 'state reflects heart and save');

-- Not readable: refused, nothing stored.
select is(public.set_heart('88888888-0000-0000-0000-000000000002', true), '{"ok": false, "code": "not_readable"}', 'cannot heart a letter you cannot read');
select is(public.set_save('88888888-0000-0000-0000-000000000002', true), '{"ok": false, "code": "not_readable"}', 'cannot save a letter you cannot read');
select is(public.letter_state('88888888-0000-0000-0000-000000000002'), '{"ok": false, "code": "not_readable"}', 'cannot read its state');
reset role;

-- Now in Community (1 heart): C may read and heart it.
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', true), '{"hearts": 2, "hearted": true}', '…until it is in Community, then anyone may');
reset role;
select is(pg_temp.count_of('88888888-0000-0000-0000-000000000001'), (select count(*)::int from private.hearts where letter_id = '88888888-0000-0000-0000-000000000001'), 'the count equals the rows');

-- Un-heart is always allowed for your own heart, even once the letter is no longer readable.
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', false), '{"hearts": 1, "hearted": false}', 'un-heart');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', false), '{"hearts": 1, "hearted": false}', 'un-hearting twice changes nothing');
select is(public.set_save('88888888-0000-0000-0000-000000000001', false), '{"saved": false}', 'un-save');
reset role;
update private.letters set status = 'hidden' where id = '88888888-0000-0000-0000-000000000001';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', true), '{"ok": false, "code": "not_readable"}', 'a hidden letter cannot be hearted');
select is(public.set_heart('88888888-0000-0000-0000-000000000001', false) ->> 'hearted', 'false', 'but your heart can still be removed');
reset role;
select is(pg_temp.count_of('88888888-0000-0000-0000-000000000001'), 0, 'and the count follows');

set local role anon;
select throws_ok($$ select public.set_heart('88888888-0000-0000-0000-000000000001', true) $$, '42501', null, 'no session cannot heart');
reset role;
select ok(not exists (select 1 from jsonb_object_keys(public.letter_state('88888888-0000-0000-0000-000000000001')) k where k like '%id%'), 'no ids in the state');

select * from finish();
rollback;
