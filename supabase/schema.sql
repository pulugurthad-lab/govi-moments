-- Run in the Supabase SQL editor.
create table categories (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, sort int default 0);
create table templates (id uuid primary key default gen_random_uuid(), category_id uuid references categories(id), title text not null, style text, language text default 'en', image_url text, is_premium boolean default false, active boolean default true, created_at timestamptz default now());
create table festivals (id uuid primary key default gen_random_uuid(), name text not null, country text, region text, event_date date not null, kind text, description text, source text);
create table shared_cards (id text primary key, template_id uuid references templates(id), image_url text not null, message text, created_at timestamptz default now());
create table profiles (id uuid primary key references auth.users on delete cascade, country text, language text default 'en', is_admin boolean default false);
create table reminders (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete cascade, label text, kind text, remind_on date);
create table subscriptions (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete cascade, provider text check (provider in ('razorpay','stripe')), provider_sub_id text, status text, current_period_end timestamptz);
alter table categories enable row level security; alter table templates enable row level security; alter table festivals enable row level security;
alter table shared_cards enable row level security; alter table profiles enable row level security; alter table reminders enable row level security; alter table subscriptions enable row level security;
create policy "public read categories" on categories for select using (true);
create policy "public read templates" on templates for select using (active);
create policy "public read festivals" on festivals for select using (true);
create policy "public read shared" on shared_cards for select using (true);
create policy "own profile" on profiles for all using (auth.uid() = id);
create policy "own reminders" on reminders for all using (auth.uid() = user_id);
create policy "own subscription read" on subscriptions for select using (auth.uid() = user_id);
-- Writes to subscriptions/templates/festivals happen via server routes with the service role key.
-- Phase 4: public bucket for shared card images (uploads happen server-side with the service role key)
insert into storage.buckets (id, name, public) values ('cards', 'cards', true) on conflict do nothing;
alter table shared_cards add constraint shared_id_fmt check (id ~ '^[a-z0-9]{12}$');
create unique index if not exists festivals_uq on festivals (name, event_date, coalesce(country, ''));
