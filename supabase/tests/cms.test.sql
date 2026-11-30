-- LOCAL DATABASE ONLY. Fresh database: setup_supabase_roles.sql, cms_stubs.sql,
-- migrations/20261130020000_portfolio_cms.sql, then
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/cms.test.sql
-- Everything is rolled back.
\set QUIET on
\o /dev/null
begin;

create function pg_temp.check(ok boolean, label text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'FAILED: %', label; end if;
  raise notice 'ok - %', label;
end $$;
-- true when the command is refused for lack of privilege (grant or row level security).
create function pg_temp.denied(command text) returns boolean language plpgsql as $$
begin
  execute command;
  return false;
exception when insufficient_privilege then return true;
end $$;
create function pg_temp.rows(command text) returns bigint language plpgsql as $$
declare n bigint;
begin
  execute command;
  get diagnostics n = row_count;
  return n;
end $$;
create function pg_temp.fails(command text, state text) returns boolean language plpgsql as $$
begin
  execute command;
  return false;
exception when others then return sqlstate = state;
end $$;
create function pg_temp.login(sub text) returns void language sql as $$
  select set_config('request.jwt.claims',
    case when sub is null then '' else json_build_object('sub', sub, 'role', 'authenticated')::text end, true)
$$;

insert into auth.users values
  ('00000000-0000-0000-0000-00000000000a', 'admin@example.com'),
  ('00000000-0000-0000-0000-00000000000b', 'someone@example.com');
select pg_temp.check((select count(*) from public.admins) = 0
  and (select count(*) from public.site_content) = 0
  and (select count(*) from public.projects) = 0, 'the migration seeds no rows');
insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');
insert into public.site_content (key, data) values ('profile', '{"github":"x"}');
insert into public.projects (id, position, published, data) values
  ('10000000-0000-0000-0000-000000000001', 0, true,  '{"n":"public"}'),
  ('10000000-0000-0000-0000-000000000002', 1, false, '{"n":"draft"}');
insert into storage.buckets (id, name) values ('other', 'other');
insert into storage.objects (bucket_id, name) values ('media', 'a.png');

select pg_temp.check(bool_and(relrowsecurity), 'RLS enabled on all three tables')
  from pg_class where oid in ('public.admins'::regclass, 'public.site_content'::regclass, 'public.projects'::regclass);
select pg_temp.check(public and file_size_limit = 5242880
  and not ('image/svg+xml' = any (allowed_mime_types)) and cardinality(allowed_mime_types) = 5,
  'media bucket: public, 5 MB, raster types only') from storage.buckets where id = 'media';
select pg_temp.check(prosecdef and proconfig = array['search_path=""'], 'is_admin: definer, empty search_path')
  from pg_proc where oid = 'public.is_admin()'::regprocedure;

-- Same assertions for: anon, a signed-in non-admin, and "authenticated" without a subject.
create function pg_temp.outsider(r text, sub text) returns void language plpgsql as $$
declare c text; n bigint;
begin
  perform pg_temp.login(sub);
  execute format('set local role %I', r);

  perform pg_temp.check((select count(*) from public.site_content) = 1, r || ' reads site content');
  perform pg_temp.check((select array_agg(data->>'n') from public.projects) = array['public'],
    r || ' reads published projects only');
  perform pg_temp.check((select count(*) from public.projects where not published) = 0, r || ' cannot read drafts');

  foreach c in array array[
    'select * from public.admins',
    'insert into public.admins (user_id) values (''00000000-0000-0000-0000-00000000000b'')',
    'update public.admins set user_id = ''00000000-0000-0000-0000-00000000000b''',
    'delete from public.admins',
    'truncate public.admins',
    'insert into public.site_content (key, data) values (''hero'', ''{}'')',
    'insert into public.site_content (key, data) values (''profile'', ''{}'') on conflict (key) do update set data = excluded.data',
    'insert into public.projects (data) values (''{}'')',
    'insert into public.projects (published, data) values (true, ''{}'')',
    'truncate public.site_content',
    'truncate public.projects',
    'select public.reorder_projects(array[''10000000-0000-0000-0000-000000000001'']::uuid[])',
    'insert into storage.objects (bucket_id, name) values (''media'', ''evil.png'')'
  ] loop
    perform pg_temp.check(pg_temp.denied(c), r || ' denied: ' || c);
  end loop;

  -- UPDATE/DELETE are either refused outright or match no row.
  foreach c in array array[
    'update public.site_content set data = ''{}''',
    'delete from public.site_content',
    'update public.projects set published = true',
    'update public.projects set data = ''{}''',
    'delete from public.projects',
    'update storage.objects set name = ''b.png''',
    'delete from storage.objects'
  ] loop
    begin
      n := pg_temp.rows(c);
    exception when insufficient_privilege then n := 0;
    end;
    perform pg_temp.check(n = 0, r || ' changes nothing: ' || c);
  end loop;
  perform pg_temp.check((select count(*) from storage.objects) = 0, r || ' cannot list media');
  reset role;
end $$;

select pg_temp.outsider('anon', null);
set local role anon;
select pg_temp.check(pg_temp.denied('select public.is_admin()'), 'anon cannot call is_admin');
reset role;
select pg_temp.outsider('authenticated', '00000000-0000-0000-0000-00000000000b');
select pg_temp.outsider('authenticated', null);

select pg_temp.login('00000000-0000-0000-0000-00000000000b');
set local role authenticated;
select pg_temp.check(not public.is_admin(), 'non-admin: is_admin is false');
reset role;

select pg_temp.check((select count(*) from public.projects) = 2
  and (select data->>'github' from public.site_content) = 'x'
  and (select count(*) from storage.objects where name = 'a.png') = 1
  and (select count(*) from public.admins) = 1, 'data unchanged after outsider attempts');

-- Admin
select pg_temp.login('00000000-0000-0000-0000-00000000000a');
set local role authenticated;
select pg_temp.check(public.is_admin(), 'admin: is_admin is true');
select pg_temp.check((select count(*) from public.projects) = 2, 'admin reads drafts');
select pg_temp.check(pg_temp.denied('select * from public.admins'), 'admin cannot read admins through the API role');
select pg_temp.check(pg_temp.denied(
  'insert into public.admins (user_id) values (''00000000-0000-0000-0000-00000000000b'')'),
  'admin cannot add admins through the API role');
-- The shape PostgREST uses for an upsert.
insert into public.site_content (key, data) values ('profile', '{"github":"y"}'), ('stats', '[]')
  on conflict (key) do update set key = excluded.key, data = excluded.data;
select pg_temp.check((select count(*) from public.site_content) = 2
  and (select data->>'github' from public.site_content where key = 'profile') = 'y', 'admin upserts content');
select pg_temp.check(pg_temp.rows('delete from public.site_content where key = ''stats''') = 1, 'admin deletes content');
insert into public.projects (id, position) values ('10000000-0000-0000-0000-000000000003', 2);
select pg_temp.check(not published and data = '{}', 'new project is a draft') from public.projects where position = 2;
select pg_temp.check(pg_temp.rows(
  'update public.projects set published = true, data = ''{"n":"x"}'' where position = 2') = 1, 'admin updates a project');
select public.reorder_projects(array['10000000-0000-0000-0000-000000000003',
  '10000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002']::uuid[]);
select pg_temp.check((select string_agg(right(id::text, 1), '' order by position) from public.projects) = '312',
  'admin reorders');
select pg_temp.check(pg_temp.fails(format('select public.reorder_projects(%L::uuid[])', bad), '22023'),
  'reorder refused: ' || bad)
from (values ('{}'), ('{10000000-0000-0000-0000-000000000001}'),
  ('{10000000-0000-0000-0000-000000000001,10000000-0000-0000-0000-000000000001,10000000-0000-0000-0000-000000000002}'),
  ('{10000000-0000-0000-0000-000000000001,10000000-0000-0000-0000-000000000002,10000000-0000-0000-0000-000000000009}')) v(bad);
select pg_temp.check((select string_agg(right(id::text, 1), '' order by position) from public.projects) = '312',
  'refused reorder changes nothing');
select pg_temp.check(pg_temp.rows('delete from public.projects where position = 0') = 1, 'admin deletes a project');
select pg_temp.check(pg_temp.fails(c, s), 'constraint: ' || c) from (values
  ('insert into public.site_content (key, data) values (''bad key'', ''{}'')', '23514'),
  ('insert into public.site_content (key, data) values (''projects'', ''[]'')', '23514'),
  ('insert into public.site_content (key, data) values (''hero'', ''"text"'')', '23514'),
  ('insert into public.site_content (key, data) values (''hero'', jsonb_build_array(repeat(''a'', 200001)))', '23514'),
  ('insert into public.projects (data) values (''[]'')', '23514')) v(c, s);
insert into storage.objects (bucket_id, name) values ('media', 'new.png');
select pg_temp.check(pg_temp.rows('update storage.objects set name = ''renamed.png'' where name = ''new.png''') = 1
  and pg_temp.rows('delete from storage.objects where name = ''renamed.png''') = 1, 'admin manages media');
select pg_temp.check(pg_temp.denied('insert into storage.objects (bucket_id, name) values (''other'', ''x.png'')'),
  'media policies do not open other buckets');
select pg_temp.check(pg_temp.denied('update storage.objects set bucket_id = ''other'' where name = ''a.png'''),
  'admin policy cannot move a file to another bucket');
reset role;

-- Removing the admin row removes the rights at once; deleting the user removes the row.
delete from auth.users where id = '00000000-0000-0000-0000-00000000000a';
select pg_temp.check((select count(*) from public.admins) = 0, 'deleting the user removes the admin row');
set local role authenticated;
select pg_temp.check(not public.is_admin() and pg_temp.denied('insert into public.projects (data) values (''{}'')'),
  'former admin is denied');
reset role;

rollback;
\echo 'cms.test.sql passed'
