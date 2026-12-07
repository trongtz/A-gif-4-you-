-- T13: replies. Readers may reply (1–300 chars, 10 per rolling hour); a reply
-- is pending until the owner approves it; its author may delete it. Lists
-- flag the caller's own replies with `mine` and never return a person's id.

create function public.add_reply(p_letter uuid, p_body text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_body text := btrim(coalesce(p_body, ''));
begin
  if v_uid is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if not private.can_read(p_letter) then return jsonb_build_object('ok', false, 'code', 'not_readable'); end if;
  if char_length(v_body) < 1 then return jsonb_build_object('ok', false, 'code', 'too_short'); end if;
  if char_length(v_body) > 300 then return jsonb_build_object('ok', false, 'code', 'too_long'); end if;

  perform pg_advisory_xact_lock(hashtext('add_reply:' || v_uid::text));
  if (select count(*) from private.replies where author_id = v_uid and created_at > now() - interval '1 hour') >= 10 then
    return jsonb_build_object('ok', false, 'code', 'rate_limited');
  end if;
  insert into private.replies (letter_id, author_id, body) values (p_letter, v_uid, v_body);
  return jsonb_build_object('ok', true, 'status', 'pending');
end;
$$;

create function public.list_replies(p_letter uuid)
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
  return jsonb_build_object('ok', true, 'replies', coalesce((
    select jsonb_agg(jsonb_build_object('id', r.id, 'body', r.body, 'created_at', r.created_at,
                                        'mine', r.author_id is not distinct from v_uid, 'pending', r.status = 'pending')
                     order by r.created_at, r.id)
    from private.replies r
    where r.letter_id = p_letter
      and (r.status = 'approved' or (r.status = 'pending' and v_uid is not null and r.author_id = v_uid))
  ), '[]'::jsonb));
end;
$$;

create function public.delete_my_reply(p_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  delete from private.replies where id = p_id and author_id = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'code', 'not_found'); end if;
  return jsonb_build_object('ok', true);
end;
$$;

create function public.list_pending_replies()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  return jsonb_build_object('ok', true, 'replies', coalesce((
    select jsonb_agg(jsonb_build_object('id', r.id, 'body', r.body, 'created_at', r.created_at, 'letter_body', r.letter_body) order by r.created_at, r.id)
    from (select r.id, r.body, r.created_at, l.body as letter_body
          from private.replies r join private.letters l on l.id = r.letter_id
          where r.status = 'pending' order by r.created_at, r.id limit 200) r
  ), '[]'::jsonb));
end;
$$;

create function public.decide_reply(p_id uuid, p_decision text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  if p_decision not in ('approve', 'reject') then return jsonb_build_object('ok', false, 'code', 'invalid_decision'); end if;
  select status into v_status from private.replies where id = p_id for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'not_found'); end if;
  if v_status <> 'pending' then return jsonb_build_object('ok', false, 'code', 'invalid_transition'); end if;
  update private.replies set status = case p_decision when 'approve' then 'approved' else 'rejected' end, decided_at = now() where id = p_id;
  insert into private.moderation_log (actor_id, action, target_type, target_id) values (auth.uid(), p_decision, 'reply', p_id);
  return jsonb_build_object('ok', true, 'status', case p_decision when 'approve' then 'approved' else 'rejected' end);
end;
$$;

create function public.hide_reply(p_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  select status into v_status from private.replies where id = p_id for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'not_found'); end if;
  if v_status <> 'approved' then return jsonb_build_object('ok', false, 'code', 'invalid_transition'); end if;
  update private.replies set status = 'hidden', decided_at = now() where id = p_id;
  insert into private.moderation_log (actor_id, action, target_type, target_id) values (auth.uid(), 'hide', 'reply', p_id);
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.add_reply(uuid, text) from public, anon;
revoke all on function public.delete_my_reply(uuid) from public, anon;
revoke all on function public.list_replies(uuid) from public;
revoke all on function public.list_pending_replies() from public, anon;
revoke all on function public.decide_reply(uuid, text) from public, anon;
revoke all on function public.hide_reply(uuid) from public, anon;
grant execute on function public.add_reply(uuid, text) to authenticated;
grant execute on function public.delete_my_reply(uuid) to authenticated;
grant execute on function public.list_replies(uuid) to anon, authenticated;
grant execute on function public.list_pending_replies() to authenticated;
grant execute on function public.decide_reply(uuid, text) to authenticated;
grant execute on function public.hide_reply(uuid) to authenticated;
