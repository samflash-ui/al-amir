-- ============================================================
-- الأمير تك: مخطط قاعدة البيانات (Supabase / PostgreSQL)
-- شغّله مرة واحدة من: SQL Editor ثم New query ثم Run
-- ============================================================

-- 1) الجداول -------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('game','device','accessory','laptop')),
  title text not null,
  platform text not null default 'PC',
  price numeric(10,2) not null check (price >= 0),
  old_price numeric(10,2) check (old_price is null or old_price >= 0),
  genre text not null default '',
  description text not null default '',
  specs text not null default '',
  hue int not null default 210,
  img text not null default '',
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null default '',
  badge text not null default '',
  link text not null default '',
  hue int not null default 210,
  sort int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  price_text text not null default '',
  sort int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.settings (
  key text primary key,
  value text not null default ''
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null default auth.uid(),
  customer_name text not null default '',
  phone text not null default '',
  items jsonb not null,
  total numeric(10,2) not null check (total >= 0),
  status text not null default 'new' check (status in ('new','confirmed','done','cancelled')),
  created_at timestamptz not null default now()
);

create table public.service_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (char_length(phone) between 6 and 20),
  device text not null default '' check (char_length(device) <= 120),
  issue text not null check (char_length(issue) between 3 and 1000),
  status text not null default 'new' check (status in ('new','confirmed','done','cancelled')),
  created_at timestamptz not null default now()
);

-- 2) دوال مساعدة ---------------------------------------------
-- إنشاء ملف تعريف تلقائياً عند تسجيل أي مستخدم جديد
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone');
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

-- هل المستخدم الحالي مدير؟
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 3) الصلاحيات (أقل صلاحية ممكنة) ------------------------------
revoke all on public.profiles, public.products, public.offers, public.services,
  public.settings, public.orders, public.service_requests from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.products, public.offers, public.services, public.settings to anon, authenticated;
grant insert, update, delete on public.products, public.offers, public.services, public.settings to authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, phone) on public.profiles to authenticated;   -- لا يستطيع المستخدم تغيير دوره
grant select, insert, update on public.orders to authenticated;
grant insert on public.service_requests to anon, authenticated;
grant select, update on public.service_requests to authenticated;

-- 4) سياسات الحماية (RLS) --------------------------------------
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.offers enable row level security;
alter table public.services enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;
alter table public.service_requests enable row level security;

create policy "profiles: read own or admin" on public.profiles for select
  using (id = auth.uid() or public.is_admin());
create policy "profiles: update own" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

create policy "products: public read" on public.products for select using (active or public.is_admin());
create policy "products: admin write" on public.products for all using (public.is_admin()) with check (public.is_admin());

create policy "offers: public read" on public.offers for select using (active or public.is_admin());
create policy "offers: admin write" on public.offers for all using (public.is_admin()) with check (public.is_admin());

create policy "services: public read" on public.services for select using (active or public.is_admin());
create policy "services: admin write" on public.services for all using (public.is_admin()) with check (public.is_admin());

create policy "settings: public read" on public.settings for select using (true);
create policy "settings: admin write" on public.settings for all using (public.is_admin()) with check (public.is_admin());

create policy "orders: insert own" on public.orders for insert to authenticated with check (user_id = auth.uid());
create policy "orders: read own or admin" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "orders: admin update" on public.orders for update using (public.is_admin()) with check (public.is_admin());

create policy "requests: insert" on public.service_requests for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
create policy "requests: read own or admin" on public.service_requests for select
  using (user_id = auth.uid() or public.is_admin());
create policy "requests: admin update" on public.service_requests for update
  using (public.is_admin()) with check (public.is_admin());

-- 5) تخزين الصور ----------------------------------------------
insert into storage.buckets (id, name, public) values ('products', 'products', true)
  on conflict (id) do nothing;

create policy "images: public read" on storage.objects for select using (bucket_id = 'products');
create policy "images: admin upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'products' and public.is_admin());
create policy "images: admin update" on storage.objects for update to authenticated
  using (bucket_id = 'products' and public.is_admin());
create policy "images: admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'products' and public.is_admin());
