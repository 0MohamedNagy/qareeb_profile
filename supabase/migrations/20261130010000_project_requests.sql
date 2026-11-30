-- Qareeb: project requests (tickets) for the software company site.
-- Comes after 20261130000000_provider_registrations.sql and reuses its private schema,
-- private.new_ticket_number() and private.touch_ticket_status(). The older objects are not changed.
-- Browsers have no database access at all. The only writer is the "project-request" Edge Function,
-- which calls public.submit_project_request() with the service key.

begin;

-- The team changes this in Table Editor.
create type public.project_request_status as enum ('new', 'in_review', 'contacted', 'accepted', 'declined');

create table public.project_requests (
  id                bigint generated always as identity primary key,
  ticket_number     text not null,
  status            public.project_request_status not null default 'new',
  team_note         text,
  name              text not null,
  phone             text not null,
  email             text not null,
  type              text not null,
  business          text,
  details           text not null,
  consent           boolean not null,
  consented_at      timestamptz not null default now(),
  created_at        timestamptz not null default now(),
  status_updated_at timestamptz not null default now(),
  -- Mail bookkeeping: "claimed" = a send was allowed by the caps, "sent" = the provider accepted it.
  team_email_claimed_at    timestamptz,
  team_email_sent_at       timestamptz,
  confirmation_claimed_at  timestamptz,
  confirmation_sent_at     timestamptz,
  mail_error               text,
  constraint project_requests_number_key unique (ticket_number),
  constraint ticket_number_format check (ticket_number ~ '^QRB-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$'),
  constraint name_length     check (char_length(name) between 2 and 80),
  -- Egyptian mobile as 01XXXXXXXXX, otherwise "+" and 8 to 15 digits (never +20).
  constraint phone_format    check (phone ~ '^(01[0125][0-9]{8}|\+[1-9][0-9]{7,14})$' and phone !~ '^\+20'),
  constraint email_format    check (char_length(email) <= 254 and email ~
    '^[A-Za-z0-9_%+''-]+(\.[A-Za-z0-9_%+''-]+)*@([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$'),
  constraint type_valid      check (type in ('mobile','web','dashboard','saas','system','idea','other')),
  constraint business_length check (char_length(business) between 1 and 80),
  constraint details_length  check (char_length(details) between 10 and 1500),
  constraint consent_given   check (consent)
);
create index project_requests_created on public.project_requests (created_at);
create index project_requests_phone on public.project_requests (phone, created_at);

alter table public.project_requests enable row level security;
-- No policies on purpose.
revoke all on public.project_requests from public, anon, authenticated;
revoke all on sequence public.project_requests_id_seq from public, anon, authenticated;

-- ip_hash is an HMAC made by the Edge Function with a secret that is not stored in the database.
create table private.project_request_attempts (
  ip_hash      text not null,
  attempted_at timestamptz not null default now()
);
create index project_request_attempts_ip on private.project_request_attempts (ip_hash, attempted_at);
create index project_request_attempts_time on private.project_request_attempts (attempted_at);
alter table private.project_request_attempts enable row level security;
revoke all on private.project_request_attempts from public, anon, authenticated;

create trigger project_requests_status before update on public.project_requests
  for each row execute function private.touch_ticket_status();

create function public.submit_project_request(
  p_name     text    default null,
  p_phone    text    default null,
  p_email    text    default null,
  p_type     text    default null,
  p_business text    default null,
  p_details  text    default null,
  p_consent  boolean default false,
  p_website  text    default null,  -- honeypot: people never fill it
  p_ip_hash  text    default null   -- null when the platform gave no trustworthy address
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  -- Same characters that JavaScript's String.prototype.trim() removes.
  ws constant text := U&' \0009\000A\000B\000C\000D\00A0\1680\2000\2001\2002\2003\2004\2005\2006\2007\2008\2009\200A\2028\2029\202F\205F\3000\FEFF';
  ip_limit            constant int := 10;  -- attempts per address per hour
  team_mail_limit     constant int := 30;  -- team notifications per hour, all visitors
  confirm_mail_limit  constant int := 30;  -- applicant confirmations per hour, all visitors
  confirm_per_address constant int := 3;   -- confirmations to one address per day
  v_name     text := btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]]+', ' ', 'g'), ws);
  v_phone    text := coalesce(p_phone, '');
  v_email    text := btrim(coalesce(p_email, ''), ws);
  v_business text := nullif(btrim(regexp_replace(coalesce(p_business, ''), '[[:cntrl:]]+', ' ', 'g'), ws), '');
  -- Line breaks and tabs stay; every other control character is removed.
  v_details  text := btrim(regexp_replace(
    regexp_replace(coalesce(p_details, ''), E'\r\n?', E'\n', 'g'),
    E'(?![\n\t])[[:cntrl:]]', '', 'g'), ws);
  v_team     boolean;
  v_confirm  boolean;
  v_row      public.project_requests;
begin
  -- Serialise calls so parallel requests cannot slip past a limit or the duplicate check.
  perform pg_advisory_xact_lock(hashtext('qareeb.submit_project_request'));
  delete from private.project_request_attempts where attempted_at < now() - interval '1 day';

  -- There is deliberately no limit that stops everyone from sending a request.
  if p_ip_hash is not null then
    if (select count(*) from private.project_request_attempts a
          where a.ip_hash = p_ip_hash and a.attempted_at > now() - interval '1 hour') >= ip_limit then
      return jsonb_build_object('status', 'rate_limited');
    end if;
    insert into private.project_request_attempts (ip_hash) values (p_ip_hash);
  end if;

  if coalesce(p_website, '') <> '' then
    return jsonb_build_object('status', 'rejected');
  end if;

  v_phone := translate(v_phone, '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789');
  v_phone := translate(v_phone, ws || U&'-\2010\2011\2012\2013\2014\2212\061C\200E\200F\202A\202B\202C\202D\202E\2066\2067\2068\2069', '');
  v_phone := regexp_replace(v_phone, '^(\+20|0020|20)', '0');

  if char_length(v_name) not between 2 and 80 then
    return jsonb_build_object('status', 'invalid', 'field', 'name');
  elsif v_phone !~ '^(01[0125][0-9]{8}|\+[1-9][0-9]{7,14})$' or v_phone ~ '^\+20' then
    return jsonb_build_object('status', 'invalid', 'field', 'phone');
  elsif char_length(v_email) > 254 or char_length(split_part(v_email, '@', 1)) > 64 or v_email !~
    '^[A-Za-z0-9_%+''-]+(\.[A-Za-z0-9_%+''-]+)*@([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$' then
    return jsonb_build_object('status', 'invalid', 'field', 'email');
  elsif p_type is null or p_type not in ('mobile','web','dashboard','saas','system','idea','other') then
    return jsonb_build_object('status', 'invalid', 'field', 'type');
  elsif char_length(v_business) > 80 then
    return jsonb_build_object('status', 'invalid', 'field', 'business');
  elsif char_length(v_details) not between 10 and 1500 then
    return jsonb_build_object('status', 'invalid', 'field', 'details');
  elsif p_consent is not true then
    return jsonb_build_object('status', 'invalid', 'field', 'consent');
  end if;

  -- Same phone and same description within a day. Another project from the same client is accepted.
  if exists (select 1 from public.project_requests t
               where t.phone = v_phone and t.created_at > now() - interval '1 day' and t.details = v_details) then
    -- The existing reference number is never disclosed here.
    return jsonb_build_object('status', 'duplicate');
  end if;

  v_team := (select count(*) from public.project_requests t
              where t.team_email_claimed_at > now() - interval '1 hour') < team_mail_limit;
  v_confirm := (select count(*) from public.project_requests t
              where t.confirmation_claimed_at > now() - interval '1 hour') < confirm_mail_limit
    and (select count(*) from public.project_requests t
              where t.confirmation_claimed_at > now() - interval '1 day'
                and lower(t.email) = lower(v_email)) < confirm_per_address;

  -- A repeated random number is practically impossible; retry anyway.
  for attempt in 1..5 loop
    insert into public.project_requests
      (ticket_number, name, phone, email, type, business, details, consent,
       team_email_claimed_at, confirmation_claimed_at)
    values
      (private.new_ticket_number(), v_name, v_phone, v_email, p_type, v_business, v_details, true,
       case when v_team then now() end, case when v_confirm then now() end)
    on conflict (ticket_number) do nothing
    returning * into v_row;
    exit when v_row.id is not null;
  end loop;
  if v_row.id is null then
    raise exception 'could not allocate a ticket number';
  end if;

  return jsonb_build_object(
    'status', 'ok',
    'ticket_number', v_row.ticket_number,
    'submitted_at', v_row.created_at,
    'name', v_row.name,
    'phone', v_row.phone,
    'email', v_row.email,
    'type', v_row.type,
    'business', v_row.business,
    'details', v_row.details,
    'send_team', v_team,
    'send_confirmation', v_confirm);
end;
$$;

create function public.record_project_request_mail(
  p_ticket_number     text,
  p_team_sent         boolean,
  p_confirmation_sent boolean,
  p_error             text default null
) returns void
language sql
security definer
set search_path = ''
as $$
  update public.project_requests set
    team_email_sent_at   = case when p_team_sent then now() else team_email_sent_at end,
    confirmation_sent_at = case when p_confirmation_sent then now() else confirmation_sent_at end,
    mail_error           = left(p_error, 300)
  where ticket_number = p_ticket_number;
$$;

revoke all on function public.submit_project_request(text,text,text,text,text,text,boolean,text,text)
  from public, anon, authenticated;
revoke all on function public.record_project_request_mail(text,boolean,boolean,text)
  from public, anon, authenticated;
grant execute on function public.submit_project_request(text,text,text,text,text,text,boolean,text,text) to service_role;
grant execute on function public.record_project_request_mail(text,boolean,boolean,text) to service_role;

commit;
