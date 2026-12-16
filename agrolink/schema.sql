-- Run in a dedicated AgroLink Supabase project, not the Frida database.
create table public.agrolink_listings (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 type text not null check(type in ('sell','buy')),
 title text not null check(length(trim(title)) between 3 and 100),
 product text not null check(length(trim(product)) between 1 and 50),
 category text not null check(category in ('ხილი','ბოსტნეული','კაკალი და თხილი','მარცვლეული','თაფლი','მწვანილი')),
 region text not null check(length(region) between 1 and 60),
 quantity numeric(12,2) not null check(quantity > 0 and quantity <= 10000000),
 price numeric(12,2) not null check(price > 0 and price <= 1000000),
 unit text not null check(unit in ('კგ','ტონა','ცალი','ლიტრი')),
 business text not null check(length(trim(business)) between 1 and 80),
 description text not null check(length(trim(description)) between 1 and 1000),
 contact text not null default '' check(length(contact)<=120),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.agrolink_listings enable row level security;
revoke all on public.agrolink_listings from anon, authenticated;
grant select on public.agrolink_listings to anon, authenticated;
grant insert, update on public.agrolink_listings to authenticated;
create policy "Active listings public" on public.agrolink_listings for select to anon, authenticated using (active or owner_id=(select auth.uid()));
create policy "Owners can post" on public.agrolink_listings for insert to authenticated with check (owner_id=(select auth.uid()));
create policy "Owners can update" on public.agrolink_listings for update to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
create index agrolink_listings_owner on public.agrolink_listings(owner_id);
create index agrolink_listings_product on public.agrolink_listings(product,type) where active;
create table public.agrolink_reports (
 id uuid primary key default gen_random_uuid(),
 listing_id uuid not null references public.agrolink_listings(id) on delete cascade,
 reporter_id uuid not null references auth.users(id) on delete cascade,
 reason text not null check(length(trim(reason)) between 1 and 500),
 created_at timestamptz not null default now(),
 unique(listing_id,reporter_id)
);
alter table public.agrolink_reports enable row level security;
revoke all on public.agrolink_reports from anon,authenticated;
grant insert on public.agrolink_reports to authenticated;
create policy "Users report as themselves" on public.agrolink_reports for insert to authenticated with check (reporter_id=(select auth.uid()) and exists(select 1 from public.agrolink_listings where id=listing_id and active and owner_id<>(select auth.uid())));
