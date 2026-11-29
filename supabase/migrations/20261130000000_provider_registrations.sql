-- Qareeb: service-provider registrations.
-- The anon role has no table privileges. Its only capability is public.register_provider(),
-- which inserts one row. A function (not a direct insert) is used so that rejected attempts,
-- including duplicates, are still counted by the rate limit.

create table public.provider_registrations (
  id           bigint generated always as identity primary key,
  name         text not null,
  phone        text not null,
  category     text not null,
  area         text not null,
  details      text,
  consent      boolean not null,
  consented_at timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  constraint provider_registrations_phone_key unique (phone),
  constraint name_length    check (char_length(name) between 2 and 80),
  constraint phone_format   check (phone ~ '^01[0125][0-9]{8}$'),
  constraint category_valid check (category in
    ('health','food','maintenance','transport','marketplace','venues','agriculture','other')),
  constraint area_length    check (char_length(area) between 2 and 80),
  constraint details_length check (char_length(details) <= 300),
  constraint details_other  check (category <> 'other' or coalesce(char_length(details), 0) >= 2),
  constraint consent_given  check (consent)
);

alter table public.provider_registrations enable row level security;
-- No policies on purpose: nothing is readable or writable through the API directly.
revoke all on public.provider_registrations from public, anon, authenticated;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table private.registration_attempts (
  ip_hash      text not null,
  attempted_at timestamptz not null default now()
);
create index registration_attempts_time on private.registration_attempts (attempted_at, ip_hash);
alter table private.registration_attempts enable row level security;
revoke all on private.registration_attempts from public, anon, authenticated;

create function public.register_provider(
  p_name     text    default null,
  p_phone    text    default null,
  p_category text    default null,
  p_area     text    default null,
  p_details  text    default null,
  p_consent  boolean default false,
  p_website  text    default null   -- honeypot: people never fill it
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  -- Same characters that JavaScript's String.prototype.trim() removes.
  ws constant text := E'\t\n\u000B\f\r                  　﻿';
  ip_limit     constant int := 10;   -- attempts per IP per hour
  global_limit constant int := 200;  -- attempts from everyone per hour
  headers json;
  v_ip    text;
  v_hash  text;
  v_name  text := btrim(coalesce(p_name, ''), ws);
  v_phone text := coalesce(p_phone, '');
  v_area  text := btrim(coalesce(p_area, ''), ws);
  v_details text := nullif(btrim(coalesce(p_details, ''), ws), '');
  v_rows  int;
begin
  headers := nullif(current_setting('request.headers', true), '')::json;
  v_ip := coalesce(
    nullif(headers ->> 'cf-connecting-ip', ''),
    nullif(btrim(split_part(headers ->> 'x-forwarded-for', ',', 1)), ''),
    'unknown');
  v_hash := encode(sha256(convert_to(v_ip, 'UTF8')), 'hex');

  -- Serialise calls so parallel requests cannot slip past the limit.
  perform pg_advisory_xact_lock(hashtext('qareeb.register_provider'));
  delete from private.registration_attempts where attempted_at < now() - interval '1 day';

  if (select count(*) from private.registration_attempts a
        where a.attempted_at > now() - interval '1 hour' and a.ip_hash = v_hash) >= ip_limit
     or (select count(*) from private.registration_attempts a
        where a.attempted_at > now() - interval '1 hour') >= global_limit then
    return jsonb_build_object('status', 'rate_limited');
  end if;
  insert into private.registration_attempts (ip_hash) values (v_hash);

  if coalesce(p_website, '') <> '' then
    return jsonb_build_object('status', 'rejected');
  end if;

  v_phone := translate(v_phone, '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789');
  v_phone := translate(v_phone, ws || '-‐‑‒–—−', '');
  v_phone := regexp_replace(v_phone, '^(\+20|0020|20)', '0');

  if char_length(v_name) not between 2 and 80 then
    return jsonb_build_object('status', 'invalid', 'field', 'name');
  elsif v_phone !~ '^01[0125][0-9]{8}$' then
    return jsonb_build_object('status', 'invalid', 'field', 'phone');
  elsif p_category is null or p_category not in
    ('health','food','maintenance','transport','marketplace','venues','agriculture','other') then
    return jsonb_build_object('status', 'invalid', 'field', 'category');
  elsif char_length(v_area) not between 2 and 80 then
    return jsonb_build_object('status', 'invalid', 'field', 'area');
  elsif char_length(v_details) > 300
    or (p_category = 'other' and coalesce(char_length(v_details), 0) < 2) then
    return jsonb_build_object('status', 'invalid', 'field', 'details');
  elsif p_consent is not true then
    return jsonb_build_object('status', 'invalid', 'field', 'consent');
  end if;

  insert into public.provider_registrations (name, phone, category, area, details, consent)
  values (v_name, v_phone, p_category, v_area, v_details, true)
  on conflict (phone) do nothing;
  get diagnostics v_rows = row_count;

  return jsonb_build_object('status', case when v_rows = 1 then 'ok' else 'duplicate' end);
end;
$$;

revoke all on function public.register_provider(text,text,text,text,text,boolean,text) from public, anon, authenticated;
grant execute on function public.register_provider(text,text,text,text,text,boolean,text) to anon;
