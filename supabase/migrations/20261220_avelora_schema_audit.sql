-- ============================================================================
-- AVELORA FLORIST & GIFT STUDIO - SAFE SCHEMA MIGRATION
-- Aman dijalankan di Supabase SQL Editor tanpa merusak tabel yang sudah ada:
-- public.orders, public.products, public.chat_threads, public.chat_messages
-- ============================================================================

-- 1. PROFIL & ROLE AKUN (Dibutuhkan untuk sinkronisasi akun pelanggan & staf)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  phone text,
  role text not null default 'customer', -- 'customer' | 'admin' | 'kasir' | 'florist'
  default_address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_email on public.profiles (email);
create index if not exists idx_profiles_role on public.profiles (role);

-- 2. LOG STOK / INVENTARIS (Opsional - saat ini masih memakai localStorage/Prisma lokal)
create table if not exists public.inventory_logs (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  product_name text not null,
  change_type text not null, -- 'in' | 'out' | 'adjustment'
  qty_delta int not null,
  note text,
  actor_email text,
  created_at timestamptz not null default now()
);

create index if not exists idx_inventory_logs_product on public.inventory_logs (product_id, created_at desc);

-- 3. PEMBAYARAN & PENGIRIMAN (Opsional - pelengkap detail order)
create table if not exists public.order_payments (
  id uuid primary key default gen_random_uuid(),
  order_code text not null,
  method text not null, -- 'qris' | 'transfer' | 'cod'
  amount int not null,
  status text not null default 'pending', -- 'pending' | 'paid' | 'failed'
  proof_url text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_order_payments_code on public.order_payments (order_code);

-- 4. KOMPLAIN / RETUR PELANGGAN (Opsional - untuk fitur retur)
create table if not exists public.order_returns (
  id uuid primary key default gen_random_uuid(),
  order_code text not null,
  customer_email text not null,
  reason text not null,
  status text not null default 'pending', -- 'pending' | 'approved' | 'rejected'
  resolution_note text,
  created_at timestamptz not null default now()
);

create index if not exists idx_order_returns_code on public.order_returns (order_code);

-- 5. INDEX TAMBAHAN UNTUK CHAT (Aman jika tabel chat_threads & chat_messages sudah ada)
create index if not exists idx_chat_threads_customer_id on public.chat_threads (customer_id);
create index if not exists idx_chat_threads_status on public.chat_threads (status);
create index if not exists idx_chat_messages_thread_id on public.chat_messages (thread_id, created_at asc);

-- 6. RLS POLICIES DASAR (Aktifkan RLS agar aman untuk client anon/authenticated)
alter table public.profiles enable row level security;
alter table public.inventory_logs enable row level security;
alter table public.order_payments enable row level security;
alter table public.order_returns enable row level security;

-- Policy demo/akses aman lintas browser (anon/authenticated)
do $$
declare
  tbl text;
begin
  foreach tbl in array array['profiles', 'inventory_logs', 'order_payments', 'order_returns', 'chat_threads', 'chat_messages']
  loop
    execute format('alter table if exists public.%I enable row level security;', tbl);
    if not exists (
      select 1 from pg_policies where tablename = tbl and policyname = 'Allow public access ' || tbl
    ) then
      execute format('create policy %I on public.%I for all using (true) with check (true);', 'Allow public access ' || tbl, tbl);
    end if;
  end loop;
end $$;
