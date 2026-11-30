-- Portfolio CMS: admins, site content, projects and the public "media" bucket.
-- Self-contained: does not depend on the earlier Qareeb migrations. Apply once.
--
-- Signups may be enabled on the project, so the "authenticated" role proves nothing.
-- Every write, and every read of a draft, requires a row in public.admins.

-- Admins. Rows are added only from the SQL editor (see docs/team/13-cms.md).
create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- No policies and no grants on purpose: the API roles cannot read or write this table.
revoke all on public.admins from public, anon, authenticated;

-- SECURITY DEFINER so that policies can look at public.admins. It only answers about the caller.
create function public.is_admin() returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
$$;
revoke all on function public.is_admin() from public, anon, authenticated;
grant execute on function public.is_admin() to authenticated;

create function public.cms_touch_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end $$;
revoke all on function public.cms_touch_updated_at() from public, anon, authenticated;

-- One row per section of src/content/portfolio.js. Everything here is public.
create table public.site_content (
  key        text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  constraint site_content_key_format check (key ~ '^[A-Za-z][A-Za-z0-9_]{0,63}$' and key <> 'projects'),
  constraint site_content_data_type check (jsonb_typeof(data) in ('object', 'array')),
  constraint site_content_data_size check (octet_length(data::text) <= 200000)
);
create trigger site_content_touch before insert or update on public.site_content
  for each row execute function public.cms_touch_updated_at();

create table public.projects (
  id         uuid primary key default gen_random_uuid(),
  position   integer not null default 0,
  published  boolean not null default false,
  data       jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_data_type check (jsonb_typeof(data) = 'object'),
  constraint projects_data_size check (octet_length(data::text) <= 200000)
);
create index projects_order on public.projects (position, created_at);
create trigger projects_touch before update on public.projects
  for each row execute function public.cms_touch_updated_at();

-- Grants. Supabase's default privileges give the API roles everything (including TRUNCATE,
-- which ignores row level security), so start from nothing.
revoke all on public.site_content, public.projects from public, anon, authenticated;
grant select on public.site_content, public.projects to anon, authenticated;
grant insert (key, data), update (key, data), delete on public.site_content to authenticated;
grant insert (id, position, published, data), update (position, published, data), delete
  on public.projects to authenticated;
grant all on public.admins, public.site_content, public.projects to service_role;

alter table public.site_content enable row level security;
alter table public.projects enable row level security;

create policy site_content_read on public.site_content
  for select to anon, authenticated using (true);
create policy site_content_admin_insert on public.site_content
  for insert to authenticated with check ((select public.is_admin()));
create policy site_content_admin_update on public.site_content
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy site_content_admin_delete on public.site_content
  for delete to authenticated using ((select public.is_admin()));

create policy projects_read_published on public.projects
  for select to anon, authenticated using (published);
create policy projects_admin_read on public.projects
  for select to authenticated using ((select public.is_admin()));
create policy projects_admin_insert on public.projects
  for insert to authenticated with check ((select public.is_admin()));
create policy projects_admin_update on public.projects
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy projects_admin_delete on public.projects
  for delete to authenticated using ((select public.is_admin()));

-- Rewrites every position in one transaction. The list must name each project exactly once.
-- SECURITY INVOKER: row level security still applies.
create function public.reorder_projects(ids uuid[]) returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  changed integer;
  total integer;
begin
  if not public.is_admin() then
    raise exception 'not an admin' using errcode = '42501';
  end if;
  select count(*) into total from public.projects;
  if coalesce(cardinality(ids), 0) <> total
     or (select count(distinct i) from unnest(ids) as i) <> total then
    raise exception 'the list must name every project exactly once' using errcode = '22023';
  end if;
  update public.projects p
     set position = (o.n - 1)::integer
    from unnest(ids) with ordinality as o(id, n)
   where p.id = o.id;
  get diagnostics changed = row_count;
  if changed <> total then
    raise exception 'the list must name every project exactly once' using errcode = '22023';
  end if;
end $$;
revoke all on function public.reorder_projects(uuid[]) from public, anon, authenticated;
grant execute on function public.reorder_projects(uuid[]) to authenticated;

-- Media: public download by URL, admin-only changes, 5 MB, raster images only.
-- SVG is left out on purpose: it can carry script that runs when the file URL is opened.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- No anon SELECT policy: public URLs work without one, and visitors cannot list the bucket.
create policy media_admin_read on storage.objects
  for select to authenticated using (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_insert on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_update on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()))
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_delete on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));
