-- Jalankan di Supabase -> SQL Editor. Aman dijalankan ulang.
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  message text not null check (char_length(btrim(message)) between 1 and 300),
  created_at timestamptz not null default now()
);
create index if not exists wishes_created_at_idx on public.wishes (created_at desc);

alter table public.wishes enable row level security;

drop policy if exists "wishes_select_all" on public.wishes;
create policy "wishes_select_all" on public.wishes for select to anon, authenticated using (true);

drop policy if exists "wishes_insert_all" on public.wishes;
create policy "wishes_insert_all" on public.wishes for insert to anon, authenticated with check (true);

-- Sengaja tanpa policy update/delete: pengunjung tidak bisa mengubah atau menghapus ucapan.
-- Untuk menghapus ucapan yang tidak pantas, buka Table Editor di dashboard Supabase.
