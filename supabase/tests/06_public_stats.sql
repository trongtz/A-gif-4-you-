-- T8: public_stats counts approved, visible letters only, for anyone. AC-13.
begin;
create extension if not exists pgtap with schema extensions;
select plan(6);

insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000057a7', 'stats@test.local');
update private.letters set status = 'hidden' where status = 'approved';
insert into private.letters (author_id, body, status, approved_at) values
  ('00000000-0000-0000-0000-0000000057a7', 'Thư thống kê đã duyệt một.', 'approved', now()),
  ('00000000-0000-0000-0000-0000000057a7', 'Thư thống kê đã duyệt hai.', 'approved', now()),
  ('00000000-0000-0000-0000-0000000057a7', 'Thư thống kê đang chờ.', 'pending', null),
  ('00000000-0000-0000-0000-0000000057a7', 'Thư thống kê bị từ chối.', 'rejected', null),
  ('00000000-0000-0000-0000-0000000057a7', 'Thư thống kê bị ẩn đi.', 'hidden', now());

set local role anon;
select is(public.public_stats(), '{"approved_letters": 2}'::jsonb, 'anon sees only the count of approved letters, nothing else');
reset role;

set local role authenticated;
select is((public.public_stats() ->> 'approved_letters')::int, 2, 'a visitor sees the same count');
reset role;

update private.letters set status = 'hidden' where body = 'Thư thống kê đã duyệt hai.';
set local role anon;
select is((public.public_stats() ->> 'approved_letters')::int, 1, 'hiding a letter lowers the count');
reset role;

select is((select prosecdef from pg_proc where oid = 'public.public_stats()'::regprocedure), true, 'runs as definer');
select ok((select 'search_path=""' = any(proconfig) from pg_proc where oid = 'public.public_stats()'::regprocedure), 'pins an empty search_path');
select is((select provolatile from pg_proc where oid = 'public.public_stats()'::regprocedure), 's', 'is stable (read-only)');

select * from finish();
rollback;
