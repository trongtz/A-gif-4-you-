-- T14: Community = top 50 approved letters with ≥1 heart, by hearts then most
-- recently approved; public; reading there delivers nothing. AC-19.
begin;
create extension if not exists pgtap with schema extensions;
select plan(10);

insert into auth.users (id, email, is_anonymous) values ('00000000-0000-0000-0000-0000000000a1', null, true), ('00000000-0000-0000-0000-0000000000b2', null, true);
update private.letters set status = 'hidden' where status = 'approved';
insert into private.letters (id, author_id, body, status, approved_at, heart_count) values
  ('cccccccc-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', 'Ba tim, duyệt cũ.', 'approved', now() - interval '3 days', 3),
  ('cccccccc-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a1', 'Ba tim, duyệt mới.', 'approved', now() - interval '1 day', 3),
  ('cccccccc-0000-0000-0000-000000000003', '00000000-0000-0000-0000-0000000000a1', 'Năm trái tim.', 'approved', now() - interval '5 days', 5),
  ('cccccccc-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a1', 'Không tim.', 'approved', now(), 0),
  ('cccccccc-0000-0000-0000-000000000005', '00000000-0000-0000-0000-0000000000a1', 'Bị ẩn, chín tim.', 'hidden', now(), 9),
  ('cccccccc-0000-0000-0000-000000000006', '00000000-0000-0000-0000-0000000000a1', 'Đang chờ, bảy tim.', 'pending', null, 7);
insert into private.letters (author_id, body, status, approved_at, heart_count)
  select '00000000-0000-0000-0000-0000000000a1', 'Thư một tim số ' || g, 'approved', now() - interval '10 days' - g * interval '1 minute', 1 from generate_series(1, 60) g;

set local role anon;
select is(public.community_top() ->> 'ok', 'true', 'no session can read Community');
select is(jsonb_array_length(public.community_top() -> 'letters'), 50, 'at most 50 letters');
select is(public.community_top() -> 'letters' -> 0 ->> 'id', 'cccccccc-0000-0000-0000-000000000003', 'most hearts first');
select is(public.community_top() -> 'letters' -> 1 ->> 'id', 'cccccccc-0000-0000-0000-000000000002', 'ties go to the most recently approved');
select is(public.community_top() -> 'letters' -> 2 ->> 'id', 'cccccccc-0000-0000-0000-000000000001', '…then the older one');
select is((select array_agg(k order by k) from jsonb_object_keys(public.community_top() -> 'letters' -> 0) k), array['approved_at', 'body', 'hearts', 'id'], 'items are {id, body, hearts, approved_at}: no author');
select ok(not (public.community_top()::text ~ '(Không tim|Bị ẩn|Đang chờ)'), 'no unhearted, hidden or pending letter appears');
reset role;

-- Reading from Community creates no delivery and does not touch the 100 cap.
create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(public.letter_state('cccccccc-0000-0000-0000-000000000003') ->> 'hearts', '5', 'a Community reader can open a letter');
select is(public.list_replies('cccccccc-0000-0000-0000-000000000003') ->> 'ok', 'true', 'and read its replies');
reset role;
select is((select count(*) from private.deliveries where letter_id::text like 'cccccccc-%') || '/' || (select recipient_count from private.letters where id = 'cccccccc-0000-0000-0000-000000000003'), '0/0', 'no delivery, recipient count unchanged');

select * from finish();
rollback;
