-- T12: hearts and saves. set_heart / set_save take the wanted state, so a
-- double-click or a retry is harmless. Adding needs can_read; removing your
-- own is always allowed. heart_count is changed under the letter's row lock.

create function public.letter_state(p_letter uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if not private.can_read(p_letter) then return jsonb_build_object('ok', false, 'code', 'not_readable'); end if;
  return jsonb_build_object(
    'hearts', (select heart_count from private.letters where id = p_letter),
    'hearted', v_uid is not null and exists (select 1 from private.hearts where letter_id = p_letter and user_id = v_uid),
    'saved', v_uid is not null and exists (select 1 from private.saves where letter_id = p_letter and user_id = v_uid));
end;
$$;

create function public.set_heart(p_letter uuid, p_on boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_count integer;
begin
  if v_uid is null then raise exception 'not signed in' using errcode = '42501'; end if;
  -- Serialise changes to this letter's count.
  select heart_count into v_count from private.letters where id = p_letter for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'not_readable'); end if;

  if p_on then
    if not private.can_read(p_letter) then return jsonb_build_object('ok', false, 'code', 'not_readable'); end if;
    insert into private.hearts (letter_id, user_id) values (p_letter, v_uid) on conflict do nothing;
    if found then
      update private.letters set heart_count = heart_count + 1 where id = p_letter returning heart_count into v_count;
    end if;
  else
    delete from private.hearts where letter_id = p_letter and user_id = v_uid;
    if found then
      update private.letters set heart_count = heart_count - 1 where id = p_letter returning heart_count into v_count;
    end if;
  end if;
  return jsonb_build_object('hearts', v_count, 'hearted', p_on);
end;
$$;

create function public.set_save(p_letter uuid, p_on boolean)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if p_on then
    if not private.can_read(p_letter) then return jsonb_build_object('ok', false, 'code', 'not_readable'); end if;
    insert into private.saves (letter_id, user_id) values (p_letter, v_uid) on conflict do nothing;
  else
    delete from private.saves where letter_id = p_letter and user_id = v_uid;
  end if;
  return jsonb_build_object('saved', p_on);
end;
$$;

revoke all on function public.letter_state(uuid) from public;
grant execute on function public.letter_state(uuid) to anon, authenticated;
revoke all on function public.set_heart(uuid, boolean) from public, anon;
grant execute on function public.set_heart(uuid, boolean) to authenticated;
revoke all on function public.set_save(uuid, boolean) from public, anon;
grant execute on function public.set_save(uuid, boolean) to authenticated;
