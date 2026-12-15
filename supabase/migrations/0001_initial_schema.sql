-- MINT initial schema. Apply through Supabase SQL editor or migration tooling.
create extension if not exists pgcrypto;

create table if not exists tokens (
  id uuid primary key default gen_random_uuid(),
  chain text not null default 'solana' check (chain = 'solana'),
  address text not null unique,
  symbol text,
  name text,
  first_seen_at timestamptz not null default now(),
  source text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists token_market_snapshots (
  id bigserial primary key,
  token_id uuid not null references tokens(id) on delete cascade,
  observed_at timestamptz not null default now(),
  price_usd numeric,
  liquidity_usd numeric,
  volume_5m_usd numeric,
  volume_1h_usd numeric,
  market_cap_usd numeric,
  holder_count integer,
  raw_data jsonb not null default '{}'::jsonb
);
create index if not exists idx_market_snapshots_token_time on token_market_snapshots(token_id, observed_at desc);

create table if not exists wallets (
  address text primary key,
  first_seen_at timestamptz,
  labels text[] not null default '{}',
  risk_notes jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists token_holders (
  token_id uuid not null references tokens(id) on delete cascade,
  wallet_address text not null,
  observed_at timestamptz not null default now(),
  balance numeric,
  share_pct numeric,
  primary key (token_id, wallet_address, observed_at)
);
create index if not exists idx_token_holders_snapshot on token_holders(token_id, observed_at desc);

create table if not exists risk_assessments (
  id bigserial primary key,
  token_id uuid not null references tokens(id) on delete cascade,
  assessed_at timestamptz not null default now(),
  score numeric check (score between 0 and 100),
  qualification_threshold numeric not null default 65,
  hard_disqualified boolean not null default false,
  disqualification_reasons text[] not null default '{}',
  signals jsonb not null default '[]'::jsonb,
  model_version text not null default 'baseline-0.1'
);
create index if not exists idx_risk_assessments_token_time on risk_assessments(token_id, assessed_at desc);

create table if not exists paper_trades (
  id uuid primary key default gen_random_uuid(),
  token_id uuid not null references tokens(id),
  side text not null check (side in ('buy', 'sell')),
  status text not null default 'simulated' check (status in ('simulated', 'open', 'closed', 'rejected')),
  quantity numeric not null check (quantity > 0),
  requested_price_usd numeric,
  executed_price_usd numeric,
  fees_usd numeric not null default 0,
  slippage_bps numeric,
  realized_pnl_usd numeric,
  reason text,
  created_at timestamptz not null default now(),
  closed_at timestamptz,
  metadata jsonb not null default '{}'::jsonb
);
create index if not exists idx_paper_trades_created on paper_trades(created_at desc);

create table if not exists scanner_events (
  id bigserial primary key,
  event_type text not null,
  severity text not null default 'info',
  message text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists idx_scanner_events_created on scanner_events(created_at desc);

-- No live-order table or wallet-secret storage is included in this paper-only baseline.
