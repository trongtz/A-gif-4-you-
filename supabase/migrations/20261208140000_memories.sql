-- T15: Memories. my_memories(tab) returns only the caller's own items.
-- can_read now also covers letters the caller saved or hearted, so a kept
-- letter stays readable after it leaves Community (never once hidden).

create or replace function private.can_read(p_letter uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from private.letters l where l.id = p_letter and l.status = 'approved')
     and (
       exists (select 1 from private.deliveries d where d.letter_id = p_letter and d.recipient_id = auth.uid())
       or exists (select 1 from private.saves s where s.letter_id = p_letter and s.user_id = auth.uid())
       or exists (select 1 from private.hearts h where h.letter_id = p_letter and h.user_id = auth.uid())
       or p_letter in (select private.community_ids())
     );
$$;
revoke all on function private.can_read(uuid) from public, anon, authenticated;

create function public.my_memories(p_tab text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_items jsonb;
begin
  if v_uid is null then raise exception 'not signed in' using errcode = '42501'; end if;

  if p_tab = 'sent' then
    select jsonb_agg(jsonb_build_object('id', l.id, 'body', l.body, 'at', l.created_at, 'status', l.status, 'recipient_count', l.recipient_count) order by l.created_at desc)
      into v_items
      from (select * from private.letters where author_id = v_uid order by created_at desc limit 100) l;
  elsif p_tab = 'received' then
    select jsonb_agg(jsonb_build_object('id', l.id, 'body', l.body, 'at', x.created_at) order by x.created_at desc)
      into v_items
      from (select * from private.deliveries where recipient_id = v_uid order by created_at desc limit 100) x
      join private.letters l on l.id = x.letter_id and l.status = 'approved';
  elsif p_tab = 'saved' then
    select jsonb_agg(jsonb_build_object('id', l.id, 'body', l.body, 'at', x.created_at) order by x.created_at desc)
      into v_items
      from (select * from private.saves where user_id = v_uid order by created_at desc limit 100) x
      join private.letters l on l.id = x.letter_id and l.status = 'approved';
  elsif p_tab = 'liked' then
    select jsonb_agg(jsonb_build_object('id', l.id, 'body', l.body, 'at', x.created_at) order by x.created_at desc)
      into v_items
      from (select * from private.hearts where user_id = v_uid order by created_at desc limit 100) x
      join private.letters l on l.id = x.letter_id and l.status = 'approved';
  else
    return jsonb_build_object('ok', false, 'code', 'invalid_tab');
  end if;
  return jsonb_build_object('ok', true, 'items', coalesce(v_items, '[]'::jsonb));
end;
$$;

revoke all on function public.my_memories(text) from public, anon;
grant execute on function public.my_memories(text) to authenticated;
