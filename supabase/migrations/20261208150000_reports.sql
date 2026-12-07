-- T16: reports and the owner's counts. A reader may report a letter or reply
-- they can read, 5 per day (Asia/Ho_Chi_Minh); repeating a report is
-- harmless. The owner sees reports grouped by target, never the reporters,
-- and hides or dismisses them; both are logged.

create function private.target_readable(p_type text, p_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case p_type
    when 'letter' then private.can_read(p_id)
    when 'reply' then exists (select 1 from private.replies r where r.id = p_id and r.status = 'approved' and private.can_read(r.letter_id))
    else false
  end;
$$;
revoke all on function private.target_readable(text, uuid) from public, anon, authenticated;

create function public.report(p_target_type text, p_target_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if p_target_type not in ('letter', 'reply') then return jsonb_build_object('ok', false, 'code', 'invalid_target'); end if;
  if not private.target_readable(p_target_type, p_target_id) then return jsonb_build_object('ok', false, 'code', 'not_readable'); end if;

  perform pg_advisory_xact_lock(hashtext('report:' || v_uid::text));
  if exists (select 1 from private.reports where reporter_id = v_uid and target_type = p_target_type and target_id = p_target_id) then
    return jsonb_build_object('ok', true);
  end if;
  if (select count(*) from private.reports
      where reporter_id = v_uid
        and (created_at at time zone 'Asia/Ho_Chi_Minh')::date = (now() at time zone 'Asia/Ho_Chi_Minh')::date) >= 5 then
    return jsonb_build_object('ok', false, 'code', 'daily_limit');
  end if;
  insert into private.reports (target_type, target_id, reporter_id) values (p_target_type, p_target_id, v_uid);
  return jsonb_build_object('ok', true);
end;
$$;

create function public.list_open_reports()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  return jsonb_build_object('ok', true, 'reports', coalesce((
    select jsonb_agg(jsonb_build_object('target_type', g.target_type, 'target_id', g.target_id, 'body', g.body,
                                        'count', g.n, 'first_reported_at', g.first_at) order by g.n desc, g.first_at)
    from (
      select r.target_type, r.target_id, count(*) as n, min(r.created_at) as first_at,
             coalesce((select l.body from private.letters l where r.target_type = 'letter' and l.id = r.target_id),
                      (select p.body from private.replies p where r.target_type = 'reply' and p.id = r.target_id)) as body
      from private.reports r
      where r.resolved_at is null
      group by r.target_type, r.target_id
      order by count(*) desc, min(r.created_at)
      limit 200
    ) g
  ), '[]'::jsonb));
end;
$$;

create function public.resolve_report(p_target_type text, p_target_id uuid, p_action text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  if p_action not in ('hide', 'dismiss') then return jsonb_build_object('ok', false, 'code', 'invalid_decision'); end if;

  update private.reports set resolved_at = now(), resolution = case p_action when 'hide' then 'hidden' else 'dismissed' end
  where target_type = p_target_type and target_id = p_target_id and resolved_at is null;
  if not found then return jsonb_build_object('ok', false, 'code', 'not_found'); end if;

  if p_action = 'hide' then
    if p_target_type = 'letter' then
      update private.letters set status = 'hidden', decided_at = now() where id = p_target_id and status = 'approved';
    else
      update private.replies set status = 'hidden', decided_at = now() where id = p_target_id and status = 'approved';
    end if;
  end if;
  insert into private.moderation_log (actor_id, action, target_type, target_id, detail)
  values (auth.uid(), case p_action when 'hide' then 'hide' else 'dismiss_report' end, p_target_type, p_target_id, jsonb_build_object('from', 'report'));
  return jsonb_build_object('ok', true);
end;
$$;

create function public.admin_counts()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  return jsonb_build_object('ok', true,
    'pending_letters', (select count(*) from private.letters where status = 'pending'),
    'pending_replies', (select count(*) from private.replies where status = 'pending'),
    'open_reports', (select count(*) from (select distinct target_type, target_id from private.reports where resolved_at is null) t),
    'approved_letters', (select count(*) from private.letters where status = 'approved'),
    'deliveries', (select count(*) from private.deliveries));
end;
$$;

revoke all on function public.report(text, uuid) from public, anon;
revoke all on function public.list_open_reports() from public, anon;
revoke all on function public.resolve_report(text, uuid, text) from public, anon;
revoke all on function public.admin_counts() from public, anon;
grant execute on function public.report(text, uuid) to authenticated;
grant execute on function public.list_open_reports() to authenticated;
grant execute on function public.resolve_report(text, uuid, text) to authenticated;
grant execute on function public.admin_counts() to authenticated;
