-- Contact tickets: the form in the site's contact section. Apply once.
-- Depends only on public.is_admin() from 20261130020000_portfolio_cms.sql.
--
-- Visitors have no access to the table. Their only way in is public.submit_ticket(), which
-- validates, rate-limits and returns the ticket id. Only admins read, close or delete.

create table public.contact_tickets (
  number     bigint generated always as identity (start with 1001) primary key,
  -- Shown to the visitor and in the dashboard. Random, so it does not reveal how many arrive.
  ticket     text not null unique
             default 'T-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  name       text not null,
  email      text not null,
  topic      text not null,
  message    text not null,
  lang       text not null,
  status     text not null default 'new',
  created_at timestamptz not null default now(),
  -- Salted hash of the sender's network address, only for rate limits. Null if it is unknown.
  sender_hash text,
  constraint contact_tickets_name check (
    char_length(name) between 2 and 80 and name !~ '[[:cntrl:]]' and name !~ '^\s|\s$'),
  -- Lower case, no characters that mean something inside a mailto: link. Mirrored in src/lib/tickets.js.
  constraint contact_tickets_email check (
    char_length(email) <= 254
    and email ~ '^[a-z0-9_+''-]+(\.[a-z0-9_+''-]+)*@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$'),
  constraint contact_tickets_topic check (topic in ('app', 'job', 'other')),
  -- Tabs and new lines are the only control characters allowed.
  constraint contact_tickets_message check (
    char_length(message) between 10 and 2000
    and message !~ '[\u0001-\u0008\u000B-\u001F\u007F]'
    and message !~ '^\s|\s$'),
  constraint contact_tickets_lang check (lang in ('ar', 'en')),
  constraint contact_tickets_status check (status in ('new', 'read', 'closed'))
);
create index contact_tickets_recent on public.contact_tickets (created_at desc);
create index contact_tickets_email on public.contact_tickets (email, created_at desc);
create index contact_tickets_sender on public.contact_tickets (sender_hash, created_at desc);

-- A random secret, one row, so that stored hashes cannot be matched against a list of addresses.
create schema if not exists private;
create table private.contact_salt (
  one  boolean primary key default true check (one),
  salt text not null default gen_random_uuid()::text || gen_random_uuid()::text
);
insert into private.contact_salt default values;
alter table private.contact_salt enable row level security;
revoke all on private.contact_salt from public, anon, authenticated;

alter table public.contact_tickets enable row level security;

-- Supabase's default privileges give the API roles everything: start from nothing.
revoke all on public.contact_tickets from public, anon, authenticated;
revoke all on sequence public.contact_tickets_number_seq from public, anon, authenticated;
grant select, update (status), delete on public.contact_tickets to authenticated;
grant all on public.contact_tickets to service_role;

-- No insert policy: rows come only from submit_ticket().
create policy contact_tickets_admin_read on public.contact_tickets
  for select to authenticated using ((select public.is_admin()));
create policy contact_tickets_admin_update on public.contact_tickets
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy contact_tickets_admin_delete on public.contact_tickets
  for delete to authenticated using ((select public.is_admin()));

-- Errors: 22023 with the field name as the message (HTTP 400); PT429 'rate_limited' (HTTP 429).
-- p_website is a honeypot: the form hides it, so a value means a script filled it in.
create function public.submit_ticket(
  p_name    text,
  p_email   text,
  p_topic   text,
  p_message text,
  p_lang    text default 'ar',
  p_website text default ''
) returns text
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  -- Limits. Per sender first; the global ones bound what a flood from many senders can store.
  per_email_hour constant integer := 3;
  per_ip_hour    constant integer := 5;
  per_ip_day     constant integer := 15;
  all_hour       constant integer := 60;
  all_day        constant integer := 300;
  v_address inet;
  v_sender  text;
  v_name    text;
  v_email   text;
  v_message text;
  v_ticket  text;
begin
  if coalesce(p_website, '') <> '' then
    raise exception 'rejected' using errcode = '22023';
  end if;
  -- Refuse huge input before doing any work on it.
  if octet_length(p_name) > 1000 then raise exception 'name' using errcode = '22023'; end if;
  if octet_length(p_email) > 1000 then raise exception 'email' using errcode = '22023'; end if;
  if octet_length(p_message) > 12000 then raise exception 'message' using errcode = '22023'; end if;

  v_name := regexp_replace(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'), '^ | $', '', 'g');
  v_email := lower(regexp_replace(coalesce(p_email, ''), '^\s+|\s+$', '', 'g'));
  v_message := regexp_replace(
    regexp_replace(coalesce(p_message, ''), '\r\n?', E'\n', 'g'), '^\s+|\s+$', '', 'g');

  if char_length(v_name) not between 2 and 80 or v_name ~ '[[:cntrl:]]' then
    raise exception 'name' using errcode = '22023';
  end if;
  if char_length(v_email) > 254
     or v_email !~ '^[a-z0-9_+''-]+(\.[a-z0-9_+''-]+)*@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$' then
    raise exception 'email' using errcode = '22023';
  end if;
  if p_topic is null or p_topic not in ('app', 'job', 'other') then
    raise exception 'topic' using errcode = '22023';
  end if;
  if char_length(v_message) not between 10 and 2000
     or v_message ~ '[\u0001-\u0008\u000B-\u001F\u007F]' then
    raise exception 'message' using errcode = '22023';
  end if;

  -- cf-connecting-ip is set by the network edge in front of the API. x-forwarded-for can be
  -- written by the caller, so it is not used. One IPv6 /64 counts as one sender.
  begin
    v_address := (nullif(current_setting('request.headers', true), '')::json ->> 'cf-connecting-ip')::inet;
  exception when others then
    v_address := null;
  end;
  if family(v_address) = 6 then
    v_address := network(set_masklen(v_address, 64));
  end if;
  if v_address is not null then
    select encode(sha256(convert_to(s.salt || host(v_address), 'UTF8')), 'hex') into v_sender
      from private.contact_salt s;
  end if;

  -- One submission at a time until commit, so parallel calls cannot all pass the same count.
  -- (Read committed, the API default: each query below sees what earlier holders committed.)
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('public.submit_ticket', 0));

  -- The address limit counts this sender only, so nobody can block someone else's address.
  if (select count(*) from public.contact_tickets t
       where t.email = v_email and t.sender_hash is not distinct from v_sender
         and t.created_at > now() - interval '1 hour') >= per_email_hour
     or (v_sender is not null and (
       (select count(*) from public.contact_tickets t
         where t.sender_hash = v_sender and t.created_at > now() - interval '1 hour') >= per_ip_hour
       or (select count(*) from public.contact_tickets t
            where t.sender_hash = v_sender and t.created_at > now() - interval '1 day') >= per_ip_day))
     or (select count(*) from public.contact_tickets t
          where t.created_at > now() - interval '1 hour') >= all_hour
     or (select count(*) from public.contact_tickets t
          where t.created_at > now() - interval '1 day') >= all_day then
    raise sqlstate 'PT429' using message = 'rate_limited';
  end if;

  insert into public.contact_tickets as t (name, email, topic, message, lang, sender_hash)
  values (v_name, v_email, p_topic, v_message, case when p_lang = 'en' then 'en' else 'ar' end, v_sender)
  returning t.ticket into v_ticket;
  return v_ticket;
end $$;
revoke all on function public.submit_ticket(text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_ticket(text, text, text, text, text, text) to anon, authenticated;
