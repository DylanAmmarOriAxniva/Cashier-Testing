-- Profiles (linked to auth.users)
create table if not exists profiles (
  id uuid references auth.users primary key,
  full_name text,
  role text default 'kasir',
  avatar_url text,
  created_at timestamp default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon text,
  created_at timestamp default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null,
  stock integer default 0,
  category_id uuid references categories(id),
  image_url text,
  barcode text,
  is_active boolean default true,
  created_at timestamp default now()
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  invoice_number text unique not null,
  cashier_id uuid references profiles(id),
  subtotal numeric not null,
  discount numeric default 0,
  tax numeric default 0,
  total numeric not null,
  payment_method text,
  amount_paid numeric,
  change_amount numeric,
  status text default 'completed',
  created_at timestamp default now()
);

create table if not exists transaction_items (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid references transactions(id),
  product_id uuid references products(id),
  product_name text,
  quantity integer,
  unit_price numeric,
  subtotal numeric
);
