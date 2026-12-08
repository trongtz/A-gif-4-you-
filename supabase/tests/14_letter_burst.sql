-- Anti-script guard: at most 30 letters per visitor in any rolling minute.
-- A person typing by hand never reaches it; a flood script does. A2, AC-3.
begin;
create extension if not exists pgtap with schema extensions;
select plan(5);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000c1', 'c@test.local'),
  ('00000000-0000-0000-0000-0000000000d1', 'd@test.local');
update private.event_settings set opens_at = now() - interval '1 day', closes_at = now() + interval '1 day';

-- 29 letters within the last minute, plus 40 older ones that no longer count.
insert into private.letters (author_id, body, created_at)
select '00000000-0000-0000-0000-0000000000c1', 'Lá thư cũ số ' || g, now() - interval '2 minutes' from generate_series(1, 40) g;
insert into private.letters (author_id, body, created_at)
select '00000000-0000-0000-0000-0000000000c1', 'Lá thư mới số ' || g, now() - interval '10 seconds' from generate_series(1, 29) g;

create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c1');
select is(public.submit_letter('Lá thư thứ 30 trong một phút.'), '{"ok": true, "status": "pending"}'::jsonb, 'the 30th letter in a minute is accepted (older letters do not count)');
select is(public.submit_letter('Lá thư thứ 31 trong một phút.'), '{"ok": false, "code": "too_fast"}'::jsonb, 'the 31st letter in a minute is refused as too_fast');

-- Another visitor is not affected.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000d1');
select is(public.submit_letter('Người khác vẫn gửi được bình thường.'), '{"ok": true, "status": "pending"}'::jsonb, 'another visitor is not affected');

reset role;
select is((select count(*)::int from private.letters where author_id = '00000000-0000-0000-0000-0000000000c1'), 70, 'the refused letter stored nothing');

-- Once the minute has passed, the same visitor can write again.
update private.letters set created_at = now() - interval '61 seconds' where author_id = '00000000-0000-0000-0000-0000000000c1';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c1');
select is(public.submit_letter('Một phút sau lại gửi được rồi.'), '{"ok": true, "status": "pending"}'::jsonb, 'after a minute the visitor can write again');

select * from finish();
rollback;
