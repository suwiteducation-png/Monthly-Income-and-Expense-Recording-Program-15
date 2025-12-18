-- ตัวอย่างโครงสร้างตารางสำหรับ Supabase / PostgreSQL
-- สามารถปรับรายละเอียด field ตาม requirement จริงของโครงงานได้

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  full_name text not null,
  phone text not null,
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  public_order_id text unique not null, -- เช่น ORD1734000000
  customer_username text not null references public.customers(username),
  service_type text not null,
  weight_category text not null,
  detergent text not null,
  pickup_time timestamptz,
  address text,
  notes text,
  status text not null default 'pending',
  created_at timestamptz default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_public_id text not null references public.orders(public_order_id),
  amount numeric(10,2) not null,
  paid_at timestamptz,
  slip_file_path text, -- เก็บ path ใน Supabase Storage
  meta jsonb,
  created_at timestamptz default now()
);
