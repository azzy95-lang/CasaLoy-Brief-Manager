-- =========================================================
-- Casa Loy · Brief Manager — esquema de Supabase
-- Ejecuta este script completo en: Supabase → SQL Editor → New query
-- =========================================================

-- 1) Perfiles (uno por persona que inicia sesión)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  dept text not null,
  role text not null default 'user' check (role in ('user','admin')),
  active boolean not null default true,
  created_at timestamptz default now()
);

alter table profiles enable row level security;

create policy "profiles: cualquier autenticado puede leer"
  on profiles for select
  to authenticated
  using (true);

create policy "profiles: cada quien crea su propio perfil"
  on profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "profiles: cada quien edita su propio perfil"
  on profiles for update
  to authenticated
  using (auth.uid() = id);

create policy "profiles: un admin puede editar cualquier perfil"
  on profiles for update
  to authenticated
  using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 2) Solicitudes de diseño (briefs)
create table if not exists briefs (
  id uuid primary key default gen_random_uuid(),
  folio_label text not null,
  created_at timestamptz not null default now(),
  status text not null default 'Nuevo',
  prioridad text not null default 'Media',
  titulo text not null,
  departamento text not null,
  solicitante_id uuid references profiles(id),
  solicitante_nombre text,
  pais text,
  data jsonb not null default '{}'::jsonb
);

alter table briefs enable row level security;

create policy "briefs: cualquier autenticado puede leer"
  on briefs for select
  to authenticated
  using (true);

create policy "briefs: cualquier autenticado puede crear las suyas"
  on briefs for insert
  to authenticated
  with check (auth.uid() = solicitante_id);

create policy "briefs: solo un admin puede actualizar"
  on briefs for update
  to authenticated
  using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

create policy "briefs: solo un admin puede borrar"
  on briefs for delete
  to authenticated
  using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 3) Bucket de almacenamiento para logos, fotos, bocetos y PDFs adjuntos
insert into storage.buckets (id, name, public)
values ('brief-files', 'brief-files', true)
on conflict (id) do nothing;

create policy "brief-files: cualquier autenticado puede subir"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'brief-files');

create policy "brief-files: cualquiera puede ver (bucket público)"
  on storage.objects for select
  using (bucket_id = 'brief-files');

create policy "brief-files: solo un admin puede borrar archivos"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'brief-files'
    and exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 4) Realtime: para que el panel se actualice solo entre usuarios conectados
alter publication supabase_realtime add table briefs;
