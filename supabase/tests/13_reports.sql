-- T16: reports (readers only, 5 per day, reporter never shown) and the
-- owner's report queue and counts. AC-21, AC-22.
begin;
create extension if not exists pgtap with schema extensions;
select plan(21);

insert into auth.users (id, email, is_anonymous) values
  ('00000000-0000-0000-0000-0000000000a1', 'owner@test.local', false),
  ('00000000-0000-0000-0000-0000000000b2', null, true),
  ('00000000-0000-0000-0000-0000000000c3', null, true),
  ('00000000-0000-0000-0000-0000000000d4', null, true);
insert into private.owners (user_id) values ('00000000-0000-0000-0000-0000000000a1');
update private.letters set status = 'hidden' where status in ('approved', 'pending');
update private.replies set status = 'hidden' where status in ('approved', 'pending');
update private.reports set resolved_at = now(), resolution = 'dismissed' where resolved_at is null;
insert into private.letters (id, author_id, body, status, approved_at) values
  ('eeeeeeee-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000d4', 'Thư bị báo cáo.', 'approved', now()),
  ('eeeeeeee-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000d4', 'Thư B không đọc được.', 'approved', now());
insert into private.deliveries (letter_id, recipient_id, request_key) values
  ('eeeeeeee-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b2', gen_random_uuid()),
  ('eeeeeeee-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000c3', gen_random_uuid());
insert into private.replies (id, letter_id, author_id, body, status) values
  ('eeeeeeee-1111-0000-0000-000000000001', 'eeeeeeee-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000c3', 'Hồi âm bị báo cáo.', 'approved');

create function pg_temp.act_as(uid text, anonymous boolean default true) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated', 'is_anonymous', anonymous)::text, true);
$$;

set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
select is(public.report('letter', 'eeeeeeee-0000-0000-0000-000000000001'), '{"ok": true}', 'a reader reports a letter');
select is(public.report('letter', 'eeeeeeee-0000-0000-0000-000000000001'), '{"ok": true}', 'reporting it again is harmless');
select is(public.report('reply', 'eeeeeeee-1111-0000-0000-000000000001'), '{"ok": true}', 'a reader reports a reply');
select is(public.report('letter', 'eeeeeeee-0000-0000-0000-000000000002'), '{"ok": false, "code": "not_readable"}', 'cannot report what you cannot read');
select is(public.report('note', 'eeeeeeee-0000-0000-0000-000000000001'), '{"ok": false, "code": "invalid_target"}', 'an unknown target type is refused');
select pg_temp.act_as('00000000-0000-0000-0000-0000000000c3');
select is(public.report('letter', 'eeeeeeee-0000-0000-0000-000000000001'), '{"ok": true}', 'a second reader reports the same letter');
select is(public.list_open_reports(), '{"ok": false, "code": "forbidden"}', 'a visitor cannot read the report queue');
select is(public.resolve_report('letter', 'eeeeeeee-0000-0000-0000-000000000001', 'hide'), '{"ok": false, "code": "forbidden"}', 'a visitor cannot resolve a report');
select is(public.admin_counts(), '{"ok": false, "code": "forbidden"}', 'a visitor cannot read the counts');

-- Owner.
select pg_temp.act_as('00000000-0000-0000-0000-0000000000a1', false);
select is(jsonb_array_length(public.list_open_reports() -> 'reports'), 2, 'reports are grouped by target: a letter and a reply');
select is((select r ->> 'count' from jsonb_array_elements(public.list_open_reports() -> 'reports') r where r ->> 'target_type' = 'letter'), '2', 'the letter was reported by two people');
select is((select array_agg(k order by k) from jsonb_object_keys(public.list_open_reports() -> 'reports' -> 0) k), array['body', 'count', 'first_reported_at', 'target_id', 'target_type'], 'the queue shows the content, never the reporters');
reset role; -- compare against the tables as the database owner; the owner's claims stay set
select is(public.admin_counts(), (select jsonb_build_object('ok', true,
    'pending_letters', (select count(*) from private.letters where status = 'pending'),
    'pending_replies', (select count(*) from private.replies where status = 'pending'),
    'open_reports', 2,
    'approved_letters', (select count(*) from private.letters where status = 'approved'),
    'deliveries', (select count(*) from private.deliveries))), 'counts match the data');
set local role authenticated;
select is(public.resolve_report('reply', 'eeeeeeee-1111-0000-0000-000000000001', 'dismiss'), '{"ok": true}', 'dismiss the reply report');
select is(public.resolve_report('letter', 'eeeeeeee-0000-0000-0000-000000000001', 'hide'), '{"ok": true}', 'hide the reported letter');
select is(public.resolve_report('letter', 'eeeeeeee-0000-0000-0000-000000000001', 'hide'), '{"ok": false, "code": "not_found"}', 'a resolved report is no longer open');
select is(public.list_open_reports(), '{"ok": true, "reports": []}', 'the queue is empty');
reset role;
select is((select status from private.letters where id = 'eeeeeeee-0000-0000-0000-000000000001'), 'hidden', 'the letter is hidden');
select is((select status from private.replies where id = 'eeeeeeee-1111-0000-0000-000000000001'), 'approved', 'the dismissed reply stays');
select is((select string_agg(action || ':' || target_type, ',' order by id) from private.moderation_log where actor_id = '00000000-0000-0000-0000-0000000000a1'), 'dismiss_report:reply,hide:letter', 'both decisions are logged');

-- 5 per day (B already filed 2 distinct reports).
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000b2');
reset role;
insert into private.letters (id, author_id, body, status, approved_at, heart_count)
  select ('eeeeeeee-2222-0000-0000-00000000000' || g)::uuid, '00000000-0000-0000-0000-0000000000d4', 'Thư cộng đồng số ' || g, 'approved', now(), 1 from generate_series(1, 4) g;
set local role authenticated;
select is((select array_agg(public.report('letter', ('eeeeeeee-2222-0000-0000-00000000000' || g)::uuid) ->> 'code' order by g) from generate_series(1, 4) g), array[null, null, null, 'daily_limit'], 'the sixth report of the day is refused');
reset role;

select * from finish();
rollback;
