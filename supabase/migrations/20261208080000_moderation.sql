-- T5: the owner's moderation queue. Every function checks is_owner() and
-- answers {ok:false, code:'forbidden'} to anyone else; every decision writes
-- exactly one append-only audit row in the same transaction.

create function private.log_decision(p_action text, p_letter uuid, p_detail jsonb default null)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into private.moderation_log (actor_id, action, target_type, target_id, detail)
  values (auth.uid(), p_action, 'letter', p_letter, p_detail);
$$;

create function public.list_pending_letters()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  return jsonb_build_object('ok', true, 'letters', coalesce((
    select jsonb_agg(jsonb_build_object('id', l.id, 'body', l.body, 'created_at', l.created_at) order by l.created_at, l.id)
    from (select * from private.letters where status = 'pending' order by created_at, id limit 200) l
  ), '[]'::jsonb));
end;
$$;

create function public.list_approved_letters()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;
  return jsonb_build_object('ok', true, 'letters', coalesce((
    select jsonb_agg(jsonb_build_object('id', l.id, 'body', l.body, 'approved_at', l.approved_at, 'recipient_count', l.recipient_count) order by l.approved_at desc, l.id)
    from (select * from private.letters where status = 'approved' order by approved_at desc, id limit 200) l
  ), '[]'::jsonb));
end;
$$;

create function public.decide_letter(p_id uuid, p_decision text)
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

  select status into v_status from private.letters where id = p_id for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'not_found'); end if;
  if v_status <> 'pending' then return jsonb_build_object('ok', false, 'code', 'invalid_transition'); end if;

  if p_decision = 'approve' then
    update private.letters set status = 'approved', decided_at = now(), approved_at = now() where id = p_id;
  else
    update private.letters set status = 'rejected', decided_at = now() where id = p_id;
  end if;
  perform private.log_decision(p_decision, p_id);
  return jsonb_build_object('ok', true, 'status', case p_decision when 'approve' then 'approved' else 'rejected' end);
end;
$$;

create function public.hide_letter(p_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  if not public.is_owner() then return jsonb_build_object('ok', false, 'code', 'forbidden'); end if;

  select status into v_status from private.letters where id = p_id for update;
  if not found then return jsonb_build_object('ok', false, 'code', 'not_found'); end if;
  if v_status <> 'approved' then return jsonb_build_object('ok', false, 'code', 'invalid_transition'); end if;

  update private.letters set status = 'hidden', decided_at = now() where id = p_id;
  perform private.log_decision('hide', p_id);
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function private.log_decision(text, uuid, jsonb) from public, anon, authenticated;
revoke all on function public.list_pending_letters() from public, anon;
revoke all on function public.list_approved_letters() from public, anon;
revoke all on function public.decide_letter(uuid, text) from public, anon;
revoke all on function public.hide_letter(uuid) from public, anon;
grant execute on function public.list_pending_letters() to authenticated;
grant execute on function public.list_approved_letters() to authenticated;
grant execute on function public.decide_letter(uuid, text) to authenticated;
grant execute on function public.hide_letter(uuid) to authenticated;
