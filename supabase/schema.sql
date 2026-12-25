-- DAYMARK: satu tabel untuk semua catatan, dipisahkan per koleksi.
-- Jalankan di Supabase > SQL Editor.

create table if not exists public.records (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  collection text        not null check (collection in (
               'tasks','events','transactions','courses','goals','habits',
               'programs','letters','notes','contacts','clients','projects','payments','rentals')),
  id         text        not null,
  data       jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, collection, id)
);

alter table public.records enable row level security;

revoke all on public.records from anon;
grant select, insert, update, delete on public.records to authenticated;

create policy "records_select_own" on public.records for select using (auth.uid() = user_id);
create policy "records_insert_own" on public.records for insert with check (auth.uid() = user_id);
create policy "records_update_own" on public.records for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "records_delete_own" on public.records for delete using (auth.uid() = user_id);
