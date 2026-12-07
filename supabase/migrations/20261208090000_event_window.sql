-- T9: the event window. Anyone may read it (the site shows a closed state
-- from it); only the owner may change it, and every change is logged.

create function public.event_window()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('opens_at', opens_at, 'closes_at', closes_at) from private.event_settings;
$$;

create function public.set_event_window(p_opens_at timestamptz, p_closes_at timestamptz)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_previous jsonb;
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  if p_opens_at is null or p_closes_at is null or p_closes_at <= p_opens_at then
    return jsonb_build_object('ok', false, 'code', 'invalid_range');
  end if;

  select jsonb_build_object('opens_at', opens_at, 'closes_at', closes_at) into v_previous from private.event_settings where id for update;
  -- The WHERE is required: PostgREST requests run with pg_safeupdate, which refuses an UPDATE without one.
  update private.event_settings set opens_at = p_opens_at, closes_at = p_closes_at where id;
  insert into private.moderation_log (actor_id, action, target_type, target_id, detail)
  values (auth.uid(), 'set_event_window', 'event', null,
          jsonb_build_object('opens_at', p_opens_at, 'closes_at', p_closes_at, 'previous', v_previous));
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.event_window() from public;
grant execute on function public.event_window() to anon, authenticated;
revoke all on function public.set_event_window(timestamptz, timestamptz) from public, anon;
grant execute on function public.set_event_window(timestamptz, timestamptz) to authenticated;
