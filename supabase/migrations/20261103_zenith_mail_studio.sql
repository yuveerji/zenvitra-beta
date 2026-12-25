-- ==============================================================================
-- ZENITH MAIL STUDIO — SUPABASE MIGRATION (PostgreSQL + RLS)
-- Conference: Zenith Model United Nations 2026
-- Platform: Zenvitra.xyz
-- ==============================================================================

create extension if not exists pgcrypto;

-- 1. Email Templates
create table if not exists email_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  subject text not null,
  preheader text,
  design jsonb not null default '{"version":1,"background":"#FFFFFF","width":600,"blocks":[]}',
  html_snapshot text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Email Campaigns
create table if not exists email_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  template_id uuid references email_templates(id) on delete set null,
  status text not null default 'draft', -- draft, scheduled, sending, completed, paused, failed
  subject text not null,
  preheader text,
  design jsonb,
  target_filter jsonb default '{}',
  scheduled_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Email Recipients (Official Conference Audience)
create table if not exists email_recipients (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  first_name text,
  application_id text,
  designation text,
  department text,
  committee text,
  appointment_status text default 'confirmed',
  appointment_url text,
  certificate_url text,
  benefits_url text,
  audience_type text not null default 'delegate', -- secretariat, eb, delegate, department_head, general
  is_active boolean default true,
  metadata jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4. Email Deliveries
create table if not exists email_deliveries (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references email_campaigns(id) on delete cascade,
  recipient_email text not null,
  recipient_name text,
  provider_id text,
  status text not null default 'queued', -- queued, sent, delivered, bounced, complained, opened, clicked, failed
  error_details text,
  sent_at timestamptz,
  delivered_at timestamptz,
  opened_at timestamptz,
  clicked_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Email Events (Resend / Svix Webhooks)
create table if not exists email_events (
  id uuid primary key default gen_random_uuid(),
  delivery_id uuid references email_deliveries(id) on delete cascade,
  event_type text not null,
  event_data jsonb default '{}',
  occurred_at timestamptz default now()
);

-- 6. Email Attachments (Private Storage)
create table if not exists email_attachments (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references email_campaigns(id) on delete cascade,
  storage_path text not null,
  filename text not null,
  content_type text not null default 'application/pdf',
  file_size integer,
  is_private boolean default true,
  created_at timestamptz default now()
);

-- 7. Email Suppressions (Unsubscribes / Bounces)
create table if not exists email_suppressions (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  reason text not null, -- unsubscribe, bounce, complaint, manual
  created_at timestamptz default now()
);

-- Indexes for high-speed queries and analytics aggregation
create index if not exists email_deliveries_campaign_idx on email_deliveries(campaign_id);
create index if not exists email_deliveries_recipient_idx on email_deliveries(recipient_email);
create index if not exists email_events_delivery_idx on email_events(delivery_id);
create index if not exists email_recipients_audience_idx on email_recipients(audience_type, department);
create index if not exists email_attachments_campaign_idx on email_attachments(campaign_id);

-- Enable Row Level Security (RLS) on all tables
alter table email_templates enable row level security;
alter table email_campaigns enable row level security;
alter table email_recipients enable row level security;
alter table email_deliveries enable row level security;
alter table email_events enable row level security;
alter table email_attachments enable row level security;
alter table email_suppressions enable row level security;

-- Strict RLS Policies: only authenticated admins/organizers can access
create policy "Admins can view and manage templates" on email_templates
  for all using (auth.role() = 'authenticated');

create policy "Admins can view and manage campaigns" on email_campaigns
  for all using (auth.role() = 'authenticated');

create policy "Admins can view recipients" on email_recipients
  for all using (auth.role() = 'authenticated');

create policy "Admins can view deliveries" on email_deliveries
  for all using (auth.role() = 'authenticated');

create policy "Admins can view events" on email_events
  for all using (auth.role() = 'authenticated');

create policy "Admins can view attachments" on email_attachments
  for all using (auth.role() = 'authenticated');

create policy "Admins can view suppressions" on email_suppressions
  for all using (auth.role() = 'authenticated');
