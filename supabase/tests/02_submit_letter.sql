-- T3: submit_letter validates on the server, limits 5 per local day, and
-- respects the event window. AC-2, AC-3, AC-14 (write side).
begin;
create extension if not exists pgtap with schema extensions;
select plan(12);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@test.local'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@test.local');
update private.event_settings set opens_at = now() - interval '1 day', closes_at = now() + interval '1 day';

create function pg_temp.act_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', true)::text, true);
$$;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1');

select is(public.submit_letter('   ngắn quá  '), '{"ok": false, "code": "too_short"}'::jsonb, 'under 10 characters after trimming is refused');
select is(public.submit_letter(repeat('x', 501)), '{"ok": false, "code": "too_long"}'::jsonb, 'over 500 characters is refused');
select is(public.submit_letter('  Chúc bạn một mùa đông ấm áp.  '), '{"ok": true, "status": "pending"}'::jsonb, 'a valid letter is accepted as pending');
select is(public.submit_letter(repeat('y', 500)), '{"ok": true, "status": "pending"}'::jsonb, 'exactly 500 characters is accepted');

reset role;
select ok(exists(select 1 from private.letters where author_id = '00000000-0000-0000-0000-0000000000a1' and body = 'Chúc bạn một mùa đông ấm áp.' and status = 'pending'),
  'the stored body is trimmed and pending');
select is((select count(*)::int from private.letters where author_id = '00000000-0000-0000-0000-0000000000a1'), 2, 'refused letters stored nothing');

-- Two more (4 total), then mark one rejected: rejected letters still count.
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1');
select public.submit_letter('Lá thư thứ ba trong ngày.');
select public.submit_letter('Lá thư thứ tư trong ngày.');
reset role;
update private.letters set status = 'rejected' where body = 'Lá thư thứ tư trong ngày.';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1');
select is(public.submit_letter('Lá thư thứ năm trong ngày.'), '{"ok": true, "status": "pending"}'::jsonb, 'the 5th letter of the day is accepted');
select is(public.submit_letter('Lá thư thứ sáu trong ngày.'), '{"ok": false, "code": "daily_limit"}'::jsonb, 'the 6th letter of the day is refused (rejected ones count)');

-- Another visitor has their own allowance.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b1');
select is(public.submit_letter('Lời nhắn của người thứ hai.'), '{"ok": true, "status": "pending"}'::jsonb, 'another visitor is not affected by A''s limit');

-- Outside the window nothing is accepted.
reset role;
update private.event_settings set opens_at = now() - interval '2 days', closes_at = now() - interval '1 day';
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b1');
select is(public.submit_letter('Gửi sau khi mùa đã khép lại.'), '{"ok": false, "code": "closed"}'::jsonb, 'outside the event window writing is refused');

reset role;
select is((select count(*)::int from private.letters where author_id in ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-0000000000b1')), 6, 'exactly the accepted letters were stored');

-- The anonymous Data API role (no session) cannot call it at all.
set local role anon;
select throws_ok($$select public.submit_letter('Không có phiên đăng nhập.')$$, '42501', null, 'without a session the function cannot be called');

select * from finish();
rollback;
