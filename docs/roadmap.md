# MINT Roadmap

## Phase 0 — Foundation
- [x] Establish repository layout and service boundaries
- [x] Add initial dashboard shell and health endpoint
- [x] Add initial PostgreSQL schema
- [ ] Configure Supabase project and apply migration
- [ ] Configure Vercel project and verify build
- [ ] Configure Railway worker

## Phase 1 — Data ingestion
- [ ] Select Helius endpoints and plan based on measured rate needs
- [ ] Implement provider adapter and normalized launch discovery
- [ ] Add deduplication, checkpoints, retries, and rate-limit handling
- [ ] Persist token metadata and market snapshots

## Phase 2 — Risk intelligence
- [ ] Developer wallet history and authority checks
- [ ] Liquidity depth, lock/withdrawal signals, and exit simulation
- [ ] Holder concentration and distribution changes
- [ ] Volume quality and wallet coordination heuristics
- [ ] Social momentum with source attribution and manipulation flags
- [ ] Explainable scoring and hard disqualifiers

## Phase 3 — Paper trading
- [ ] Quote-aware entry and exit simulation
- [ ] Model slippage, price impact, fees, failed fills, and liquidity constraints
- [ ] Portfolio limits and duplicate-entry prevention
- [ ] Backtest and forward paper-trading metrics

## Phase 4 — Operational hardening
- [ ] Alerts and scanner health monitoring
- [ ] Authentication and role-aware dashboard access
- [ ] Data retention and cost controls
- [ ] Security review and deployment runbooks

Live trading is explicitly out of scope until a separate security and authorization design is approved.
