-- LOCAL DATABASE ONLY. Fresh database: setup_supabase_roles.sql, cms_stubs.sql,
-- migrations/20261130020000_portfolio_cms.sql, migrations/20261130030000_contact_tickets.sql, then
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/contact_tickets.test.sql
-- Everything is rolled back.
\set QUIET on
\o /dev/null
begin;

create function pg_temp.check(ok boolean, label text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'FAILED: %', label; end if;
  raise notice 'ok - %', label;
end $$;
create function pg_temp.fails(command text, state text, msg text default null) returns boolean language plpgsql as $$
begin
  execute command;
  return false;
exception when others then return sqlstate = state and (msg is null or sqlerrm = msg);
end $$;
create function pg_temp.rows(command text) returns bigint language plpgsql as $$
declare n bigint;
begin
  execute command;
  get diagnostics n = row_count;
  return n;
end $$;
create function pg_temp.login(sub text) returns void language sql as $$
  select set_config('request.jwt.claims',
    case when sub is null then '' else json_build_object('sub', sub, 'role', 'authenticated')::text end, true)
$$;
create function pg_temp.from_ip(ip text) returns void language sql as $$
  select set_config('request.headers',
    case when ip is null then '' else json_build_object('cf-connecting-ip', ip, 'x-forwarded-for', '9.9.9.9')::text end, true)
$$;
create function pg_temp.send(email text default 'a@example.com', name text default 'Visitor', topic text default 'app',
  message text default 'A long enough message.', lang text default 'ar', website text default '') returns text language sql as $$
  select format('select public.submit_ticket(%L, %L, %L, %L, %L, %L)', name, email, topic, message, lang, website)
$$;

insert into auth.users values
  ('00000000-0000-0000-0000-00000000000a', 'admin@example.com'),
  ('00000000-0000-0000-0000-00000000000b', 'someone@example.com');
insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');

select pg_temp.check(relrowsecurity, 'RLS enabled') from pg_class where oid = 'public.contact_tickets'::regclass;
select pg_temp.check(prosecdef and proconfig = array['search_path=""'], 'submit_ticket: definer, empty search_path')
  from pg_proc where oid = 'public.submit_ticket(text,text,text,text,text,text)'::regprocedure;
select pg_temp.check(not has_table_privilege('anon', 'public.contact_tickets', 'select,insert,update,delete,truncate,references,trigger'), 'anon: no table privilege');
select pg_temp.check(not has_sequence_privilege('anon', 'public.contact_tickets_number_seq', 'usage,select,update')
  and not has_sequence_privilege('authenticated', 'public.contact_tickets_number_seq', 'usage,select,update'), 'no sequence privilege');
select pg_temp.check(not has_table_privilege('authenticated', 'public.contact_tickets', 'insert,update,truncate'), 'authenticated: no insert, full update or truncate');

set local role anon;
select pg_temp.check(public.submit_ticket(E'  Mona   Ali ', ' Mona@Example.COM ', 'job', E'  First line\r\nsecond line  ', 'en') ~ '^T-[0-9A-F]{10}$', 'anon submits and gets only a random ticket id');
select pg_temp.check(pg_temp.fails('select * from private.contact_salt', '42501'), 'anon cannot read the salt');
select pg_temp.check(pg_temp.fails('select * from public.contact_tickets', '42501'), 'anon cannot read');
select pg_temp.check(pg_temp.fails($q$insert into public.contact_tickets (name,email,topic,message,lang) values ('ab','a@b.co','app','0123456789','ar')$q$, '42501'), 'anon cannot insert');
select pg_temp.check(pg_temp.fails($q$update public.contact_tickets set status = 'read'$q$, '42501'), 'anon cannot update');
select pg_temp.check(pg_temp.fails('delete from public.contact_tickets', '42501'), 'anon cannot delete');
select pg_temp.check(pg_temp.fails(pg_temp.send(website => 'x'), '22023', 'rejected'), 'honeypot refused');
select pg_temp.check(pg_temp.fails(pg_temp.send(name => ' a '), '22023', 'name'), 'short name');
select pg_temp.check(pg_temp.fails(pg_temp.send(name => repeat('a', 81)), '22023', 'name'), 'long name');
select pg_temp.check(pg_temp.fails(pg_temp.send(name => null), '22023', 'name'), 'null name');
select pg_temp.check(pg_temp.fails(pg_temp.send(name => E'ab\u0007c'), '22023', 'name'), 'control character in name');
select pg_temp.check(pg_temp.fails(pg_temp.send(email => e), '22023', 'email'), 'bad email: ' || coalesce(e, 'null'))
  from unnest(array[null, '', 'a', 'a@b', 'a b@c.com', 'a@b.com?bcc=x@y.com', 'a&b@c.com', '.a@c.com', 'a@-c.com', 'a@c.1', repeat('a', 250) || '@c.com']) e;
select pg_temp.check(pg_temp.fails(pg_temp.send(topic => 'x'), '22023', 'topic') and pg_temp.fails(pg_temp.send(topic => null), '22023', 'topic'), 'bad topic');
select pg_temp.check(pg_temp.fails(pg_temp.send(message => '   short    '), '22023', 'message'), 'short message');
select pg_temp.check(pg_temp.fails(pg_temp.send(message => repeat('a', 2001)), '22023', 'message'), 'long message');
select pg_temp.check(pg_temp.fails(pg_temp.send(message => E'escape \u001b[31m here'), '22023', 'message'), 'control character in message');
select pg_temp.check(public.submit_ticket('منى', 'limit@example.com', 'other', repeat('م', 2000)) is not null, '2000 Arabic characters accepted');
reset role;

select pg_temp.check(name = 'Mona Ali' and email = 'mona@example.com' and message = E'First line\nsecond line'
  and lang = 'en' and status = 'new' and topic = 'job' and sender_hash is null, 'input is normalised') from public.contact_tickets where number = 1001;
select pg_temp.check(pg_temp.fails($q$update public.contact_tickets set status = 'x'$q$, '23514'), 'status constraint');

-- Per address from one sender: three an hour.
delete from public.contact_tickets;
set local role anon;
select pg_temp.from_ip('203.0.113.1');
select pg_temp.rows(pg_temp.send('limit@example.com'));
select pg_temp.rows(pg_temp.send('LIMIT@example.com'));
select pg_temp.rows(pg_temp.send(' Limit@Example.com'));
select pg_temp.check(pg_temp.fails(pg_temp.send('limit@example.com'), 'PT429', 'rate_limited'), 'fourth from one address in an hour refused');
select pg_temp.from_ip('203.0.113.2');
select pg_temp.check(public.submit_ticket('Owner', 'limit@example.com', 'app', 'A long enough message.') is not null, 'another sender cannot block an address');
-- Per sender: five an hour, whatever the addresses.
select pg_temp.from_ip('203.0.113.3');
select pg_temp.rows(pg_temp.send(format('s%s@example.com', i))) from generate_series(1, 5) i;
select pg_temp.check(pg_temp.fails(pg_temp.send('s6@example.com'), 'PT429'), 'sixth from one sender in an hour refused');
select pg_temp.from_ip('203.0.113.4');
select pg_temp.check(public.submit_ticket('Other', 'other@example.com', 'app', 'A long enough message.') is not null, 'another sender still works');
reset role;
select pg_temp.check(count(*) = 0, 'no raw address stored') from public.contact_tickets where sender_hash !~ '^[0-9a-f]{64}$';
update public.contact_tickets set created_at = now() - interval '61 minutes';
set local role anon;
select pg_temp.from_ip('203.0.113.3');
select pg_temp.check(public.submit_ticket('Again', 's1@example.com', 'app', 'A long enough message.') is not null, 'allowed again after an hour');
-- Per sender: fifteen a day.
reset role;
update public.contact_tickets set created_at = now() - interval '2 hours';
insert into public.contact_tickets (name, email, topic, message, lang, created_at, sender_hash)
  select 'ab', format('p%s@example.com', i), 'app', '0123456789', 'ar', now() - interval '3 hours', t.sender_hash
  from public.contact_tickets t, generate_series(1, 9) i where t.email = 's5@example.com';
set local role anon;
select pg_temp.check(pg_temp.fails(pg_temp.send('s7@example.com'), 'PT429'), 'sixteenth from one sender in a day refused');
-- One IPv6 /64 is one sender; a malformed header is ignored.
select pg_temp.from_ip('2001:db8:1:2::1');
select pg_temp.rows(pg_temp.send(format('v%s@example.com', i))) from generate_series(1, 5) i;
select pg_temp.from_ip('2001:db8:1:2:ffff::9');
select pg_temp.check(pg_temp.fails(pg_temp.send('v6@example.com'), 'PT429'), 'same IPv6 /64');
select pg_temp.from_ip('not an address');
select pg_temp.check(public.submit_ticket('Odd', 'odd@example.com', 'app', 'A long enough message.') is not null, 'malformed address header');
-- Global: sixty an hour.
reset role;
delete from public.contact_tickets;
set local role anon;
select pg_temp.from_ip('198.51.100.' || i), pg_temp.rows(pg_temp.send(format('h%s@example.com', i))) from generate_series(1, 60) i;
select pg_temp.from_ip('198.51.100.200');
select pg_temp.check(pg_temp.fails(pg_temp.send('h61@example.com'), 'PT429'), 'global hourly cap');
reset role;
-- Global: three hundred a day.
update public.contact_tickets set created_at = now() - interval '2 hours';
insert into public.contact_tickets (name, email, topic, message, lang, created_at)
  select 'ab', format('d%s@example.com', i), 'app', '0123456789', 'ar', now() - interval '3 hours' from generate_series(1, 240) i;
set local role anon;
select pg_temp.check(pg_temp.fails(pg_temp.send('d999@example.com'), 'PT429'), 'global daily cap');
reset role;

-- Signed in, not an admin.
set local role authenticated;
select pg_temp.login('00000000-0000-0000-0000-00000000000b');
select pg_temp.check((select count(*) from public.contact_tickets) = 0, 'non-admin sees nothing');
select pg_temp.check(pg_temp.rows($q$update public.contact_tickets set status = 'read'$q$) = 0, 'non-admin updates nothing');
select pg_temp.check(pg_temp.rows('delete from public.contact_tickets') = 0, 'non-admin deletes nothing');
select pg_temp.check(pg_temp.fails($q$insert into public.contact_tickets (name,email,topic,message,lang) values ('ab','a@b.co','app','0123456789','ar')$q$, '42501'), 'non-admin cannot insert');

select pg_temp.login('00000000-0000-0000-0000-00000000000a');
select pg_temp.check((select count(*) from public.contact_tickets) = 300, 'admin reads all');
select pg_temp.check(pg_temp.rows($q$update public.contact_tickets set status = 'closed' where email = 'h1@example.com'$q$) = 1, 'admin sets status');
select pg_temp.check(pg_temp.fails($q$update public.contact_tickets set message = 'changed message'$q$, '42501'), 'admin cannot rewrite a message');
select pg_temp.check(pg_temp.fails($q$insert into public.contact_tickets (name,email,topic,message,lang) values ('ab','a@b.co','app','0123456789','ar')$q$, '42501'), 'admin cannot insert directly');
select pg_temp.check(pg_temp.fails('select * from private.contact_salt', '42501'), 'admin cannot read the salt');
select pg_temp.check(pg_temp.rows($q$delete from public.contact_tickets where email = 'h1@example.com'$q$) = 1, 'admin deletes');
reset role;
\o
\echo all contact ticket checks passed
rollback;
