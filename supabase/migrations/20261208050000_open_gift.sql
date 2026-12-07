-- T6: open a gift. Picks a random approved letter the caller did not write and
-- has not received, with fewer than 100 recipients, and records the delivery in
-- the same transaction.
-- Contract: { status:'delivered', letter:{ id, body, approved_at } }
--         | { status:'empty' } | { status:'rate_limited' } | { status:'closed' }

create index deliveries_recent_idx on private.deliveries (recipient_id, created_at);

create function private.letter_dto(p_letter private.letters) returns jsonb
language sql immutable set search_path = '' as $$
  select jsonb_build_object('id', p_letter.id, 'body', p_letter.body, 'approved_at', p_letter.approved_at);
$$;

create function public.open_gift(p_request_key uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_letter private.letters;
  v_recent integer;
begin
  if v_uid is null then
    raise exception 'not signed in' using errcode = '42501';
  end if;
  if p_request_key is null then
    raise exception 'request key required' using errcode = '22023';
  end if;

  -- One visitor's opens run one at a time: a retried request then sees the
  -- delivery its first attempt made, and the flood guard can't be raced.
  perform pg_advisory_xact_lock(hashtextextended('open_gift:' || v_uid::text, 0));

  -- Idempotency: the same request key always answers with the same letter,
  -- unless that letter has since been hidden.
  select l.* into v_letter
  from private.deliveries d join private.letters l on l.id = d.letter_id
  where d.recipient_id = v_uid and d.request_key = p_request_key;
  if found then
    if v_letter.status = 'approved' then
      return jsonb_build_object('status', 'delivered', 'letter', private.letter_dto(v_letter));
    end if;
    return jsonb_build_object('status', 'empty');
  end if;

  if not private.event_is_open() then
    return jsonb_build_object('status', 'closed');
  end if;

  select count(*) into v_recent
  from private.deliveries
  where recipient_id = v_uid and created_at > now() - interval '60 seconds';
  if v_recent >= 30 then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  -- FOR UPDATE waits for any concurrent opener of the same letter, then
  -- re-checks the row: once it reaches 100 recipients it drops out and the
  -- next random candidate is taken instead.
  select l.* into v_letter
  from private.letters l
  where l.status = 'approved'
    and l.author_id <> v_uid
    and l.recipient_count < 100
    and not exists (select 1 from private.deliveries d where d.letter_id = l.id and d.recipient_id = v_uid)
  order by random()
  limit 1
  for update of l;
  if not found then
    return jsonb_build_object('status', 'empty');
  end if;

  insert into private.deliveries (letter_id, recipient_id, request_key) values (v_letter.id, v_uid, p_request_key);
  update private.letters set recipient_count = recipient_count + 1 where id = v_letter.id;
  return jsonb_build_object('status', 'delivered', 'letter', private.letter_dto(v_letter));
end;
$$;

revoke all on function public.open_gift(uuid) from public, anon;
grant execute on function public.open_gift(uuid) to authenticated;
