create table if not exists public.class_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.class_private (
  id integer primary key check (id = 1),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.class_public (
  id integer primary key check (id = 1),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.class_admins enable row level security;
alter table public.class_private enable row level security;
alter table public.class_public enable row level security;

create or replace function public.is_class_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.class_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_class_admin() from public;
grant execute on function public.is_class_admin() to anon, authenticated;

revoke all on public.class_admins, public.class_private, public.class_public from anon, authenticated;
grant select on public.class_public to anon, authenticated;
grant select, insert, update, delete on public.class_private, public.class_public to authenticated;

drop policy if exists "Admins manage private class data" on public.class_private;
create policy "Admins manage private class data"
  on public.class_private
  for all
  to authenticated
  using ((select public.is_class_admin()))
  with check ((select public.is_class_admin()));

drop policy if exists "Public can read public class data" on public.class_public;
create policy "Public can read public class data"
  on public.class_public
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage public class data" on public.class_public;
create policy "Admins manage public class data"
  on public.class_public
  for all
  to authenticated
  using ((select public.is_class_admin()))
  with check ((select public.is_class_admin()));
