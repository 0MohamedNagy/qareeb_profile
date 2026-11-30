-- LOCAL DATABASE ONLY. Fresh database: setup_supabase_roles.sql, both migrations in order, then
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/project_requests.test.sql
\set QUIET on
begin;

create function pg_temp.req(
  phone text, details text default 'وصف تجريبي للمشروع', email text default 'a@example.com', ip text default null,
  name text default 'اسم تجريبي', type text default 'web', business text default null,
  consent boolean default true, website text default null
) returns jsonb language sql as $$
  select public.submit_project_request(name, phone, email, type, business, details, consent, website, ip)
$$;
create function pg_temp.check(ok boolean, label text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'FAILED: %', label; end if;
  raise notice 'ok - %', label;
end $$;
create function pg_temp.denied(command text) returns boolean language plpgsql as $$
begin
  execute command;
  return false;
exception when insufficient_privilege then return true;
end $$;

-- Permissions
do $$
declare r text; c text;
begin
  foreach r in array array['anon','authenticated'] loop
    foreach c in array array[
      'select * from public.project_requests',
      'insert into public.project_requests (name) values (''x'')',
      'update public.project_requests set status = ''accepted''',
      'delete from public.project_requests',
      'select nextval(''public.project_requests_id_seq'')',
      'select * from private.project_request_attempts',
      'select public.submit_project_request()',
      'select public.record_project_request_mail(''x'', true, true)'
    ] loop
      execute format('set local role %I', r);
      if not pg_temp.denied(c) then raise exception 'FAILED: % allowed: %', r, c; end if;
      reset role;
    end loop;
  end loop;
  raise notice 'ok - anon and authenticated denied on table, sequence and functions';
end $$;
select pg_temp.check(relrowsecurity, 'RLS enabled') from pg_class where oid = 'public.project_requests'::regclass;
select pg_temp.check(not exists (select from pg_policies where tablename = 'project_requests'), 'no policies');

set local role service_role;
create temp table first as select pg_temp.req('+20 ١٠٠-123-4567', E'  سطر أول\r\nسطر\x01 تاني  ',
  ' First@Example.com ', 'ip1', business => '  ') as r;
reset role;
select pg_temp.check(r->>'status' = 'ok' and r->>'phone' = '01001234567' and r->>'email' = 'First@Example.com'
  and r->>'details' = E'سطر أول\nسطر تاني' and r->>'business' is null and r->>'type' = 'web'
  and r->>'ticket_number' ~ '^QRB-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$'
  and (r->>'send_team')::boolean and (r->>'send_confirmation')::boolean, 'service_role creates a ticket') from first;
select pg_temp.check(status = 'new' and ticket_number = (select r->>'ticket_number' from first), 'default status new')
  from public.project_requests;

-- Duplicate: same phone and same details within 24 hours.
select pg_temp.check(pg_temp.req('01001234567', E'سطر أول\nسطر تاني') = '{"status":"duplicate"}', 'duplicate hides the reference');
select pg_temp.check(pg_temp.req('01001234567', 'مشروع تاني مختلف')->>'status' = 'ok', 'same phone, other project');
select pg_temp.check(pg_temp.req('01001234568', E'سطر أول\nسطر تاني')->>'status' = 'ok', 'same details, other phone');
update public.project_requests set created_at = now() - interval '25 hours';
select pg_temp.check(pg_temp.req('01001234567', E'سطر أول\nسطر تاني')->>'status' = 'ok', 'accepted again after 24 hours');

-- Phones
select pg_temp.check(pg_temp.req(p, 'وصف رقم ' || p)->>'phone' = stored, 'phone accepted: ' || p)
from (values ('0020 12 0012-3456','01200123456'), ('201501234567','01501234567'),
  (chr(8206) || '+966 50 123 4567','+966501234567'), ('+12345678','+12345678'),
  ('+123456789012345','+123456789012345')) v(p, stored);
select pg_temp.check(pg_temp.req(p)->>'field' = 'phone', 'phone refused: ' || coalesce(p, 'null'))
from (values (null), (''), ('0100123456'), ('01301234567'), ('+1234567'), ('+1234567890123456'),
  ('+20212345678'), ('00966501234567'), ('966501234567'), ('+0123456789'), ('++96650123456')) v(p);

select pg_temp.check(pg_temp.req('01100000000', p.details, p.email, null, p.name, p.type, p.business, p.consent)->>'field'
  = p.field, 'invalid ' || p.field || ' #' || p.n)
from (values
  (1,'وصف تجريبي للمشروع','a@example.com',' ','web',null,true,'name'),
  (2,'وصف تجريبي للمشروع','a@example.com',repeat('x',81),'web',null,true,'name'),
  (3,'وصف تجريبي للمشروع','','اسم','web',null,true,'email'),
  (4,'وصف تجريبي للمشروع',null,'اسم','web',null,true,'email'),
  (5,'وصف تجريبي للمشروع','a@b','اسم','web',null,true,'email'),
  (6,'وصف تجريبي للمشروع',E'a@example.com\r\nBcc: b@example.com','اسم','web',null,true,'email'),
  (7,'وصف تجريبي للمشروع','a..b@example.com','اسم','web',null,true,'email'),
  (8,'وصف تجريبي للمشروع',repeat('a',65)||'@example.com','اسم','web',null,true,'email'),
  (9,'وصف تجريبي للمشروع','a@example.com','اسم','food',null,true,'type'),
  (10,'وصف تجريبي للمشروع','a@example.com','اسم',null,null,true,'type'),
  (11,'وصف تجريبي للمشروع','a@example.com','اسم','web',repeat('x',81),true,'business'),
  (12,null,'a@example.com','اسم','web',null,true,'details'),
  (13,'  '||repeat('x',9)||'  ','a@example.com','اسم','web',null,true,'details'),
  (14,repeat(chr(1),20),'a@example.com','اسم','web',null,true,'details'),
  (15,repeat('x',1501),'a@example.com','اسم','web',null,true,'details'),
  (16,'وصف تجريبي للمشروع','a@example.com','اسم','web',null,false,'consent'),
  (17,'وصف تجريبي للمشروع','a@example.com','اسم','web',null,null,'consent')
) p(n,details,email,name,type,business,consent,field);

select pg_temp.check(count(*) = 7, 'every project type accepted')
from unnest(array['mobile','web','dashboard','saas','system','idea','other']) t
where pg_temp.req('01100000003', 'نوع المشروع ' || t, type => t)->>'status' = 'ok';
select pg_temp.check(pg_temp.req('01100000004', repeat('😀',1500), business => repeat('x',80))->>'status' = 'ok',
  'maximum lengths accepted');
select pg_temp.check(pg_temp.req('01100000005', repeat('x',10), name => E'اسم\r\nالموبايل: 0')->>'name'
  = 'اسم الموبايل: 0', 'control characters removed from name');
select pg_temp.check(pg_temp.req('01100000002', website => 'bot')->>'status' = 'rejected', 'honeypot');

-- Per-address limit: 10 per hour; other and unknown addresses unaffected.
select pg_temp.check(count(*) filter (where s = 'ok') = 10 and count(*) filter (where s = 'rate_limited') = 2,
  'per-address limit')
from (select pg_temp.req('0120000' || lpad(g::text, 4, '0'), email => 'u' || g || '@example.com', ip => 'ip2')->>'status' as s
        from generate_series(1, 12) g) x;
select pg_temp.check(pg_temp.req('01500000001', ip => 'ip3')->>'status' = 'ok', 'other address still accepted');
select pg_temp.check(pg_temp.req('01500000002')->>'status' = 'ok', 'unknown address still accepted');

-- No global block: mail is capped instead.
create temp table flood as
  select pg_temp.req('0101' || lpad(g::text, 7, '0'), email => 'f' || g || '@example.com', ip => 'flood' || g) as r
  from generate_series(1, 300) g;
select pg_temp.check(count(*) filter (where r->>'status' = 'ok') = 300, 'no global block') from flood;
select pg_temp.check(count(*) filter (where team_email_claimed_at > now() - interval '1 hour') = 30
  and count(confirmation_claimed_at) = 30, 'hourly mail caps') from public.project_requests;
select pg_temp.check(count(distinct ticket_number) = count(*), 'reference numbers unique') from public.project_requests;

-- Per-recipient confirmation cap (move earlier claims out of the hourly window first).
update public.project_requests set confirmation_claimed_at = confirmation_claimed_at - interval '2 days';
select pg_temp.check(array_agg((pg_temp.req('0155000000' || g, email => case when g % 2 = 0 then 'V@example.com' else 'v@example.com' end)
  ->>'send_confirmation')::boolean order by g) = array[true,true,true,false,false], '3 confirmations per address per day')
from generate_series(1, 5) g;

-- Team status and mail bookkeeping
create temp table one as select r->>'ticket_number' as n from first;
grant select on one to service_role;
update public.project_requests set status_updated_at = now() - interval '1 day' where ticket_number = (select n from one);
update public.project_requests set status = 'in_review' where ticket_number = (select n from one);
select pg_temp.check(status_updated_at = now(), 'status change timestamped')
  from public.project_requests where ticket_number = (select n from one);
set local role service_role;
select public.record_project_request_mail((select n from one), true, false, 'confirmation: mail HTTP 500');
reset role;
select pg_temp.check(team_email_sent_at is not null and confirmation_sent_at is null and mail_error like 'confirmation%',
  'mail result recorded') from public.project_requests where ticket_number = (select n from one);

-- Old attempts are purged
insert into private.project_request_attempts values ('old', now() - interval '2 days');
\o /dev/null
select pg_temp.req('01500000009');
\o
select pg_temp.check(not exists (select from private.project_request_attempts where ip_hash = 'old'), 'old hashes purged');

rollback;
