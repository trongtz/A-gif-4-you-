-- T3: a visitor submits a letter. It starts pending; only the owner can publish it.
-- Contract: { ok:true, status:'pending' } | { ok:false, code: too_short|too_long|daily_limit|closed }

create function private.event_is_open() returns boolean
language sql stable security definer set search_path = '' as $$
  select now() between opens_at and closes_at from private.event_settings;
$$;

create function public.submit_letter(p_body text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_body text := btrim(coalesce(p_body, ''));
  v_today_count integer;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if not private.event_is_open() then
    return jsonb_build_object('ok', false, 'code', 'closed');
  end if;
  if char_length(v_body) < 10 then
    return jsonb_build_object('ok', false, 'code', 'too_short');
  end if;
  if char_length(v_body) > 500 then
    return jsonb_build_object('ok', false, 'code', 'too_long');
  end if;

  -- Serialize one visitor's submissions so two parallel requests can't both
  -- slip under the daily limit.
  perform pg_advisory_xact_lock(hashtextextended('submit_letter:' || v_uid::text, 0));
  select count(*) into v_today_count
  from private.letters
  where author_id = v_uid
    and (created_at at time zone 'Asia/Ho_Chi_Minh')::date = (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  if v_today_count >= 5 then
    return jsonb_build_object('ok', false, 'code', 'daily_limit');
  end if;

  insert into private.letters (author_id, body) values (v_uid, v_body);
  return jsonb_build_object('ok', true, 'status', 'pending');
end;
$$;

revoke all on function public.submit_letter(text) from public, anon;
grant execute on function public.submit_letter(text) to authenticated;
