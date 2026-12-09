-- =====================================================================
--  Ahli Al-Sifah Team — Supabase schema
--  Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
--  Safe to run again: it only creates what is missing.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- admins ----------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users on delete cascade,
  email      text,
  name       text,
  is_owner   boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid() and is_owner)
$$;

-- ---------- members (players + management) ----------
create table if not exists public.members (
  id                   uuid primary key default gen_random_uuid(),
  ref                  text unique not null,               -- code the member uses to check their application
  created_at           timestamptz not null default now(),
  kind                 text not null check (kind in ('player','staff')),
  membership           text not null check (membership in ('existing','new','transfer')),
  previous_team        text,
  name                 text not null check (char_length(name) between 2 and 80),
  position             text,
  role                 text,
  phone                text check (char_length(phone) <= 20),
  id_number            text check (char_length(id_number) <= 20),
  photo_path           text,
  id_doc_path          text,
  resignation_doc_path text,
  signed_name          text,
  signed_at            timestamptz,
  terms_version        int,
  lang                 text,
  status               text not null default 'pending' check (status in ('pending','approved')),
  decided_by           uuid references auth.users on delete set null,
  decided_by_name      text,
  decided_at           timestamptz,
  constraint transfer_needs_doc check (membership <> 'transfer' or resignation_doc_path is not null)
);

-- ---------- contract versions (published by the owner) ----------
create table if not exists public.contracts (
  id              bigserial primary key,
  kind            text not null check (kind in ('player','staff')),
  version         int  not null,
  pledge          jsonb,             -- {"en": "...", "ar": "..."}
  terms           jsonb not null,    -- {"en": [{"t":"heading","b":"text"}], "ar": [...]}
  created_at      timestamptz not null default now(),
  created_by_name text,
  unique (kind, version)
);

-- ---------- activity log ----------
create table if not exists public.activity (
  id          bigserial primary key,
  at          timestamptz not null default now(),
  type        text not null,
  target      uuid,
  target_name text,
  by_user     uuid default auth.uid(),
  by_name     text
);

-- (older setups named this column "by")
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'activity' and column_name = 'by') then
    alter table public.activity rename column "by" to by_user;
  end if;
end $$;

-- ---------- invite links (registration only works with a valid, unexpired link) ----------
create table if not exists public.invites (
  code            text primary key,
  created_at      timestamptz not null default now(),
  expires_at      timestamptz not null,
  max_uses        int check (max_uses is null or max_uses > 0),
  uses            int not null default 0,
  note            text,
  revoked         boolean not null default false,
  created_by      uuid default auth.uid(),
  created_by_name text
);
alter table public.members add column if not exists invite_code text;

create or replace function public.invite_valid(p_code text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.invites
                 where code = upper(p_code) and not revoked and expires_at > now()
                   and (max_uses is null or uses < max_uses))
$$;

create or replace function public.check_invite(p_code text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('valid', public.invite_valid(p_code),
                           'expires_at', (select expires_at from public.invites where code = upper(p_code)))
$$;
grant execute on function public.check_invite(text) to anon, authenticated;

create or replace function public.count_invite_use() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.invites set uses = uses + 1 where code = new.invite_code;
  return new;
end $$;
drop trigger if exists members_count_invite on public.members;
create trigger members_count_invite after insert on public.members
  for each row execute function public.count_invite_use();

-- ---------- one registration per person (same phone or same ID/passport number is refused) ----------
create or replace function public.norm_phone(p text) returns text language sql immutable as $$
  select nullif(right(regexp_replace(coalesce(p, ''), '[^0-9]', '', 'g'), 8), '')
$$;
create or replace function public.norm_id(p text) returns text language sql immutable as $$
  select nullif(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), '')
$$;
create unique index if not exists members_phone_unique on public.members (public.norm_phone(phone));
create unique index if not exists members_id_number_unique on public.members (public.norm_id(id_number));

create or replace function public.check_duplicate(p_phone text, p_id text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'phone', public.norm_phone(p_phone) is not null and exists (select 1 from public.members where public.norm_phone(phone) = public.norm_phone(p_phone)),
    'id',    public.norm_id(p_id)       is not null and exists (select 1 from public.members where public.norm_id(id_number) = public.norm_id(p_id)))
$$;
grant execute on function public.check_duplicate(text, text) to anon, authenticated;

-- ---------- management roles (admins add / remove; the sign-up form shows active ones) ----------
create table if not exists public.roles (
  key        text primary key,
  name_ar    text not null,
  name_en    text,
  sort       int  not null default 100,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.roles enable row level security;
drop policy if exists "everyone reads roles" on public.roles;
drop policy if exists "admins manage roles" on public.roles;
create policy "everyone reads roles" on public.roles for select to anon, authenticated using (true);
create policy "admins manage roles"  on public.roles for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.roles to anon, authenticated;
grant insert, update on public.roles to authenticated;
insert into public.roles (key, name_ar, name_en, sort) values
  ('TeamManager','مدير الفريق','Team Manager',1), ('TechnicalDirector','المدير الفني','Technical Director',2),
  ('Coach','مدرب','Coach',3), ('AssistantCoach','مساعد مدرب','Assistant Coach',4),
  ('GoalkeeperCoach','مدرب حراس','Goalkeeper Coach',5), ('Administrator','إداري','Administrator',6),
  ('Treasurer','أمين الصندوق','Treasurer',7), ('Media','مسؤول الإعلام','Media Officer',8)
on conflict (key) do nothing;

-- ---------- table permissions (row level security below still decides which rows) ----------
grant usage on schema public to anon, authenticated;
grant insert on public.members to anon, authenticated;
grant select, update, delete on public.members to authenticated;
grant select on public.contracts to anon, authenticated;
grant insert on public.contracts to authenticated;
grant select, insert on public.activity to authenticated;
grant select, insert, delete on public.admins to authenticated;
grant usage, select on sequence public.contracts_id_seq, public.activity_id_seq to authenticated;
grant select, insert, update on public.invites to authenticated;

-- ---------- row level security ----------
alter table public.admins    enable row level security;
alter table public.members   enable row level security;
alter table public.contracts enable row level security;
alter table public.activity  enable row level security;
alter table public.invites   enable row level security;

drop policy if exists "admins manage invites" on public.invites;
create policy "admins manage invites" on public.invites for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins see admins"   on public.admins;
drop policy if exists "owner adds admins"   on public.admins;
drop policy if exists "owner removes admins" on public.admins;
create policy "admins see admins"    on public.admins for select to authenticated using (public.is_admin());
create policy "owner adds admins"    on public.admins for insert to authenticated with check (public.is_owner());
create policy "owner removes admins" on public.admins for delete to authenticated using (public.is_owner() and not is_owner);

drop policy if exists "anyone can apply" on public.members;
drop policy if exists "admins read members" on public.members;
drop policy if exists "admins update members" on public.members;
drop policy if exists "admins delete members" on public.members;
create policy "anyone can apply" on public.members for insert to anon, authenticated
  with check (status = 'pending' and decided_by is null and decided_at is null and public.invite_valid(invite_code));
create policy "admins read members"   on public.members for select to authenticated using (public.is_admin());
create policy "admins update members" on public.members for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete members" on public.members for delete to authenticated using (public.is_admin());

drop policy if exists "everyone reads contracts" on public.contracts;
drop policy if exists "owner publishes contracts" on public.contracts;
create policy "everyone reads contracts"  on public.contracts for select to anon, authenticated using (true);
create policy "owner publishes contracts" on public.contracts for insert to authenticated with check (public.is_owner());

drop policy if exists "admins read activity" on public.activity;
drop policy if exists "admins write activity" on public.activity;
create policy "admins read activity"  on public.activity for select to authenticated using (public.is_admin());
create policy "admins write activity" on public.activity for insert to authenticated with check (public.is_admin() and by_user = auth.uid());

-- ---------- squad list (approved members only, no private fields; admins only) ----------
create or replace view public.public_squad as
  select id, kind, name, position, role, photo_path, decided_at
  from public.members where status = 'approved' and public.is_admin();
revoke select on public.public_squad from anon;
grant select on public.public_squad to authenticated;

-- ---------- functions the website calls ----------
-- A member checks their own application with the code they were given.
create or replace function public.get_application(p_ref text) returns json
language sql stable security definer set search_path = public as $$
  select row_to_json(x) from (
    select id, ref, created_at, kind, membership, previous_team, name, position, role, phone, id_number,
           photo_path, signed_name, signed_at, terms_version, lang, status, decided_by_name, decided_at
    from public.members where ref = upper(trim(p_ref))
  ) x
$$;
grant execute on function public.get_application(text) to anon, authenticated;

-- Who am I (for the admin desk)
create or replace function public.whoami() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'admin', exists (select 1 from public.admins where user_id = auth.uid()),
    'owner', exists (select 1 from public.admins where user_id = auth.uid() and is_owner),
    'name',  (select name from public.admins where user_id = auth.uid()),
    'pending', case when public.is_admin() then (select count(*) from public.members where status = 'pending') else null end)
$$;
grant execute on function public.whoami() to anon, authenticated;

-- The owner makes someone an admin by email (they must have created an admin account first).
create or replace function public.add_admin(p_email text, p_name text) returns boolean
language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  if not public.is_owner() then raise exception 'Only the owner can add admins'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then return false; end if;
  insert into public.admins (user_id, email, name) values (uid, lower(trim(p_email)), nullif(trim(p_name), ''))
  on conflict (user_id) do update set name = coalesce(excluded.name, public.admins.name);
  return true;
end $$;
grant execute on function public.add_admin(text, text) to authenticated;

-- ---------- file storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('photos',    'photos',    true,  5242880,  array['image/jpeg','image/png','image/webp']),
  ('documents', 'documents', false, 10485760, array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do nothing;

drop policy if exists "anyone uploads member files" on storage.objects;
drop policy if exists "admins read documents" on storage.objects;
drop policy if exists "admins delete member files" on storage.objects;
create policy "anyone uploads member files" on storage.objects for insert to anon, authenticated
  with check (bucket_id in ('photos','documents'));
create policy "admins read documents" on storage.objects for select to authenticated
  using (bucket_id = 'documents' and public.is_admin());
create policy "admins delete member files" on storage.objects for delete to authenticated
  using (bucket_id in ('photos','documents') and public.is_admin());

-- =====================================================================
--  AFTER you create your own admin account on the website (Admin → Create admin account),
--  run this ONE line with your username to become the owner:
--
--  insert into public.admins (user_id, email, name, is_owner)
--  select id, email, 'Saleh Aljabri', true from auth.users where email = 'YOUR_USERNAME@users.ahli-alsifah.app'
--  on conflict (user_id) do update set is_owner = true;
-- =====================================================================

-- ---------- admins can permanently delete invite links ----------
grant delete on public.invites to authenticated;

-- ===== Security hardening, step 1 (safe with the current website) =====
-- 1. remove dangerous default table rights (TRUNCATE ignores row security)
revoke truncate, trigger, references on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke truncate, trigger, references on tables from anon, authenticated;

-- 2. internal functions are not callable by visitors
revoke all on function public.count_invite_use() from public, anon, authenticated;
revoke all on function public.add_admin(text, text) from public, anon;
grant execute on function public.add_admin(text, text) to authenticated;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
revoke all on function public.is_owner() from public, anon;
grant execute on function public.is_owner() to authenticated;

-- 3. duplicate check only answers someone holding a valid invite link
create or replace function public.check_duplicate(p_phone text, p_id text, p_invite text) returns json
language sql stable security definer set search_path = public as $$
  select case when public.invite_valid(p_invite) then json_build_object(
    'phone', public.norm_phone(p_phone) is not null and exists (select 1 from public.members where public.norm_phone(phone) = public.norm_phone(p_phone)),
    'id',    public.norm_id(p_id)       is not null and exists (select 1 from public.members where public.norm_id(id_number) = public.norm_id(p_id)))
  else null end
$$;
revoke all on function public.check_duplicate(text, text, text) from public;
grant execute on function public.check_duplicate(text, text, text) to anon, authenticated;

-- 4. application lookup by code: phone and ID are masked, photo link not returned
create or replace function public.get_application(p_ref text) returns json
language sql stable security definer set search_path = public as $$
  select row_to_json(x) from (
    select id, ref, created_at, kind, membership, previous_team, name, position, role,
           case when phone is null then null else repeat('•', greatest(char_length(phone) - 3, 0)) || right(phone, 3) end as phone,
           case when id_number is null then null else repeat('•', greatest(char_length(id_number) - 3, 0)) || right(id_number, 3) end as id_number,
           null::text as photo_path, signed_name, signed_at, terms_version, lang, status, decided_by_name, decided_at
    from public.members where ref = upper(trim(p_ref)) and char_length(trim(p_ref)) = 12
  ) x
$$;

-- 5. applications must be well-formed and can only point to their own files
drop policy if exists "anyone can apply" on public.members;
create policy "anyone can apply" on public.members for insert to anon, authenticated
  with check (status = 'pending' and decided_by is null and decided_at is null and decided_by_name is null
    and public.invite_valid(invite_code)
    and ref ~ '^AAS-[A-Z2-9]{8}$'
    and (photo_path is null or photo_path = id::text || '.jpg')
    and (id_doc_path is null or id_doc_path ~ ('^' || id::text || '/id\.(jpg|png|webp|pdf)$'))
    and (resignation_doc_path is null or resignation_doc_path ~ ('^' || id::text || '/resignation\.(jpg|png|webp|pdf)$')));

-- 6. uploads only with the site's own file names; admins can read photos (for private photos)
drop policy if exists "anyone uploads member files" on storage.objects;
create policy "anyone uploads member files" on storage.objects for insert to anon, authenticated
  with check ((bucket_id = 'photos' and name ~ '^[0-9a-f-]{36}(-[0-9a-z]+)?\.jpg$')
           or (bucket_id = 'documents' and name ~ '^[0-9a-f-]{36}/(id|resignation)\.(jpg|png|webp|pdf)$'));
drop policy if exists "admins read documents" on storage.objects;
drop policy if exists "admins read member files" on storage.objects;
create policy "admins read member files" on storage.objects for select to authenticated
  using (bucket_id in ('photos', 'documents') and public.is_admin());

-- ===== Security hardening, step 2 (after the new website is live) =====
-- member photos become private (admins see them through short-lived signed links)
update storage.buckets set public = false, file_size_limit = 2097152 where id = 'photos';
-- old duplicate check without invite is removed
drop function if exists public.check_duplicate(text, text);

-- ===== applicants see only their request status (no contract details) =====
create or replace function public.get_application(p_ref text) returns json
language sql stable security definer set search_path = public as $$
  select row_to_json(x) from (
    select ref, name, kind, position, role, status, created_at, decided_at, decided_by_name
    from public.members where ref = upper(trim(p_ref)) and char_length(trim(p_ref)) = 12
  ) x
$$;
