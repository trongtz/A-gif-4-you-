-- T8: the public wish counter. Anyone, with or without an identity, may read
-- how many letters are approved and visible; nothing else is returned.
create function public.public_stats()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('approved_letters', count(*)::int)
  from private.letters
  where status = 'approved';
$$;

revoke all on function public.public_stats() from public;
grant execute on function public.public_stats() to anon, authenticated;
