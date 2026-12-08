-- Anti-script guard (owner decision 2026-12-08): letters stay unlimited per
-- day, but one visitor may send at most 30 in any rolling minute.
create or replace function public.submit_letter(p_body text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_body text := btrim(coalesce(p_body, ''));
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

  -- Serialize one visitor's submissions so parallel requests can't all slip under the guard.
  perform pg_advisory_xact_lock(hashtextextended('submit_letter:' || v_uid::text, 0));
  if (select count(*) from private.letters
      where author_id = v_uid and created_at > now() - interval '1 minute') >= 30 then
    return jsonb_build_object('ok', false, 'code', 'too_fast');
  end if;

  insert into private.letters (author_id, body) values (v_uid, v_body);
  return jsonb_build_object('ok', true, 'status', 'pending');
end;
$$;

revoke all on function public.submit_letter(text) from public, anon;
grant execute on function public.submit_letter(text) to authenticated;
