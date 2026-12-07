-- T14: the public Community list (A4). Readable with no identity; reading
-- creates no delivery. Ordering and the 50 limit live in community_ids().
create function public.community_top()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('ok', true, 'letters', coalesce(jsonb_agg(
           jsonb_build_object('id', l.id, 'body', l.body, 'hearts', l.heart_count, 'approved_at', l.approved_at)
           order by l.heart_count desc, l.approved_at desc, l.id), '[]'::jsonb))
  from private.letters l
  where l.id in (select private.community_ids());
$$;

revoke all on function public.community_top() from public;
grant execute on function public.community_top() to anon, authenticated;
