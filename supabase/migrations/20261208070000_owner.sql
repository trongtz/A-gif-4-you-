-- T4: the owner (single moderator). Owners are listed by hand in
-- private.owners (SQL editor / seed), never through the app.
-- An anonymous session never counts, even if its id were listed.
create function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((auth.jwt() ->> 'is_anonymous')::boolean, true) = false
     and exists (select 1 from private.owners o where o.user_id = auth.uid());
$$;

revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon, authenticated;
