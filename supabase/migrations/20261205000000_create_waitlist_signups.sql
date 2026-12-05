begin;

create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  whatsapp_number text not null unique,
  send_to text not null,
  send_city text not null,
  paid_by text not null,
  send_method text not null,
  role text not null,
  consent boolean not null,
  referral_code text not null unique,
  referred_by text
);

create index waitlist_signups_referred_by_idx on public.waitlist_signups (referred_by);
create index waitlist_signups_created_at_idx on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;
revoke all on public.waitlist_signups from public, anon, authenticated;
grant select, insert on public.waitlist_signups to service_role;

commit;
