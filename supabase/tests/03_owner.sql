-- T4: only a listed, non-anonymous user is the owner. AC-5.
begin;
create extension if not exists pgtap with schema extensions;
select plan(8);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', 'owner@test.local', false),
  ('00000000-0000-0000-0000-0000000000b2', 'someone@test.local', false),
  ('00000000-0000-0000-0000-0000000000c3', null, true);
insert into private.owners (user_id) values ('00000000-0000-0000-0000-0000000000a1');

create function pg_temp.act_as(uid text, anonymous boolean) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', anonymous)::text, true);
$$;

set local role anon;
select is(public.is_owner(), false, 'no session is not the owner');
reset role;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3', true);
select is(public.is_owner(), false, 'an anonymous visitor is not the owner');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2', false);
select is(public.is_owner(), false, 'a signed-in user who is not listed is not the owner');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(public.is_owner(), true, 'the listed owner is the owner');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', true);
select is(public.is_owner(), false, 'an anonymous token never counts, even with the owner''s id');
select throws_ok($$ select * from private.owners $$, '42501', null, 'visitors cannot read the owners list');
reset role;

select is((select prosecdef from pg_proc where oid = 'public.is_owner()'::regprocedure), true, 'is_owner runs as definer');
select ok((select 'search_path=""' = any(proconfig) from pg_proc where oid = 'public.is_owner()'::regprocedure), 'is_owner pins an empty search_path');

select * from finish();
rollback;
