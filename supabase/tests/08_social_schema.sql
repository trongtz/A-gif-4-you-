-- T11: P2 tables are locked to visitors; can_read decides who may interact
-- with a letter (a recipient, or anyone while it is in the Community top 50).
begin;
create extension if not exists pgtap with schema extensions;
select plan(16);

select has_table('private', 'hearts', 'hearts exists');
select has_table('private', 'saves', 'saves exists');
select has_table('private', 'replies', 'replies exists');
select has_table('private', 'reports', 'reports exists');
select col_type_is('private', 'letters', 'heart_count', 'integer', 'letters keep a heart count');

select ok(not has_table_privilege('authenticated', 'private.hearts', 'select,insert,update,delete')
      and not has_table_privilege('anon', 'private.hearts', 'select,insert,update,delete')
      and not has_table_privilege('authenticated', 'private.saves', 'select,insert,update,delete')
      and not has_table_privilege('authenticated', 'private.replies', 'select,insert,update,delete')
      and not has_table_privilege('anon', 'private.replies', 'select')
      and not has_table_privilege('authenticated', 'private.reports', 'select,insert,update,delete'),
  'visitors have no privilege on any P2 table');
select ok((select bool_and(relrowsecurity) from pg_class where oid in ('private.hearts'::regclass, 'private.saves'::regclass, 'private.replies'::regclass, 'private.reports'::regclass)), 'RLS is on for every P2 table');

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', null, true),
  ('00000000-0000-0000-0000-0000000000b2', null, true),
  ('00000000-0000-0000-0000-0000000000c3', null, true);
update private.letters set status = 'hidden' where status = 'approved';
insert into private.letters (id, author_id, body, status, approved_at, heart_count) values
  ('77777777-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', 'Thư đã giao cho B.', 'approved', now(), 0),
  ('77777777-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a1', 'Thư nằm trong cộng đồng.', 'approved', now(), 3),
  ('77777777-0000-0000-0000-000000000003', '00000000-0000-0000-0000-0000000000a1', 'Thư không ai nhận, không tim.', 'approved', now(), 0),
  ('77777777-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a1', 'Thư đã giao nhưng bị ẩn.', 'hidden', now(), 5);
insert into private.deliveries (letter_id, recipient_id, request_key) values
  ('77777777-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2', gen_random_uuid()),
  ('77777777-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000b2', gen_random_uuid());

create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;

select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(private.can_read('77777777-0000-0000-0000-000000000001'), true, 'a recipient can read a delivered letter');
select is(private.can_read('77777777-0000-0000-0000-000000000002'), true, 'anyone can read a Community letter');
select is(private.can_read('77777777-0000-0000-0000-000000000003'), false, 'an undelivered letter outside Community is not readable');
select is(private.can_read('77777777-0000-0000-0000-000000000004'), false, 'a hidden letter is not readable, even by its recipient');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(private.can_read('77777777-0000-0000-0000-000000000001'), false, 'another visitor cannot read B''s gift');
select set_config('request.jwt.claims', '', true);
select is(private.can_read('77777777-0000-0000-0000-000000000002'), true, 'no session can read a Community letter');
select is(private.can_read('77777777-0000-0000-0000-000000000001'), false, 'no session cannot read a gift');

select ok(not has_function_privilege('authenticated', 'private.can_read(uuid)', 'execute'), 'visitors cannot call can_read directly');
select throws_ok($$ insert into private.replies (letter_id, author_id, body) values ('77777777-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2', repeat('x', 301)) $$, '23514', null, 'a reply is at most 300 characters');

select * from finish();
rollback;
