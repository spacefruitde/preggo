-- Preggo: Haushalte (ein Paar = ein Haushalt), gemeinsamer App-Stand, Bauchfotos.
-- Zugriff nur für Mitglieder des eigenen Haushalts (Row Level Security).

create table public.households (
  id uuid primary key default gen_random_uuid(),
  invite_code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  created_at timestamptz not null default now()
);

create table public.household_members (
  household_id uuid not null references public.households (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (household_id, user_id),
  unique (user_id) -- jede Person gehört zu genau einem Haushalt
);

create table public.household_state (
  household_id uuid primary key references public.households (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  rev bigint not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create table public.photos (
  household_id uuid not null references public.households (id) on delete cascade,
  id text not null,
  d date not null,
  t bigint not null default 0,
  created_by uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (household_id, id)
);

-- Haushalt der angemeldeten Person (security definer, damit die Policies nicht rekursiv werden)
create function public.my_household() returns uuid
language sql stable security definer set search_path = '' as $$
  select household_id from public.household_members where user_id = (select auth.uid())
$$;

alter table public.households enable row level security;
alter table public.household_members enable row level security;
alter table public.household_state enable row level security;
alter table public.photos enable row level security;

create policy "eigener Haushalt" on public.households for select to authenticated
  using (id = (select public.my_household()));
create policy "Mitglieder sehen" on public.household_members for select to authenticated
  using (household_id = (select public.my_household()));
create policy "Stand lesen" on public.household_state for select to authenticated
  using (household_id = (select public.my_household()));
-- Schreiben des Stands nur über push_state (Versionsprüfung)
create policy "Fotos lesen" on public.photos for select to authenticated
  using (household_id = (select public.my_household()));
create policy "Fotos anlegen" on public.photos for insert to authenticated
  with check (household_id = (select public.my_household()));
create policy "Fotos ändern" on public.photos for update to authenticated
  using (household_id = (select public.my_household()))
  with check (household_id = (select public.my_household()));
create policy "Fotos löschen" on public.photos for delete to authenticated
  using (household_id = (select public.my_household()));

-- Neuer Haushalt für die angemeldete Person (oder der bestehende)
create function public.create_household() returns uuid
language plpgsql security definer set search_path = '' as $$
declare h uuid;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select household_id into h from public.household_members where user_id = auth.uid();
  if h is not null then return h; end if;
  insert into public.households default values returning id into h;
  insert into public.household_members (household_id, user_id) values (h, auth.uid());
  insert into public.household_state (household_id) values (h);
  return h;
end $$;

-- Mit Einladungscode einem Haushalt beitreten. Ein bisheriger eigener Haushalt ohne weitere Mitglieder wird nicht gelöscht,
-- die App führt dessen Daten vorher lokal mit dem neuen Haushalt zusammen.
create function public.join_household(p_code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare h uuid;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select id into h from public.households where invite_code = upper(trim(p_code));
  if h is null then raise exception 'invalid invite code'; end if;
  if (select count(*) from public.household_members where household_id = h) >= 2 then
    raise exception 'household full';
  end if;
  delete from public.household_members where user_id = auth.uid();
  insert into public.household_members (household_id, user_id) values (h, auth.uid());
  return h;
end $$;

-- Stand speichern mit Versionsprüfung. Passt die Version nicht, kommt der aktuelle Stand zurück und die App führt zusammen.
create function public.push_state(p_data jsonb, p_base bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare h uuid; r bigint; cur public.household_state;
begin
  h := public.my_household();
  if h is null then raise exception 'no household'; end if;
  update public.household_state
     set data = p_data, rev = rev + 1, updated_at = now(), updated_by = auth.uid()
   where household_id = h and rev = p_base
  returning rev into r;
  if r is not null then return jsonb_build_object('ok', true, 'rev', r); end if;
  select * into cur from public.household_state where household_id = h;
  return jsonb_build_object('ok', false, 'rev', cur.rev, 'data', cur.data);
end $$;

revoke execute on function public.my_household(), public.create_household(), public.join_household(text), public.push_state(jsonb, bigint) from public, anon;
grant execute on function public.my_household(), public.create_household(), public.join_household(text), public.push_state(jsonb, bigint) to authenticated;

-- Realtime für Änderungen der anderen Person
alter publication supabase_realtime add table public.household_state, public.photos;

-- Privater Speicher für Bauchfotos: <household_id>/<foto-id>.jpg
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 10485760, array['image/jpeg']);

create policy "Fotos lesen" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select public.my_household())::text);
create policy "Fotos hochladen" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select public.my_household())::text);
create policy "Fotos ersetzen" on storage.objects for update to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select public.my_household())::text)
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select public.my_household())::text);
create policy "Fotos löschen" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select public.my_household())::text);
