# MINT Architecture

## Services

1. **Next.js dashboard (Vercel):** read-oriented UI and thin API routes. It must not run the continuous scanner.
2. **Scanner worker (Railway):** persistent process responsible for discovery, enrichment, risk analysis, and database writes.
3. **Supabase PostgreSQL:** durable system of record for tokens, market snapshots, holder observations, assessments, paper trades, and operational events.
4. **Solana provider adapter:** isolates vendor-specific RPC/indexing APIs so Helius can be replaced without rewriting scoring or persistence logic.

## Data flow

Provider events/polls → normalized token candidates → enrichment → hard-risk checks → weighted assessment → persistence → dashboard/alerts → paper-trade simulator.

Unknown evidence remains unknown. A missing field must never be interpreted as a safe result. Hard disqualifiers override the weighted score.

## Baseline score hypothesis

Developer 25%, liquidity 25%, holders 20%, volume authenticity 20%, social momentum 10%; provisional threshold 65/100. These values are experimental. Version every scoring change and evaluate with historical backtests plus forward paper trading.

## Reliability

- Idempotently upsert tokens by chain/address.
- Persist provider cursor/checkpoint state before advancing.
- Retry transient provider and database failures with bounded exponential backoff.
- Respect provider rate limits and record scan lag.
- Keep raw provider payloads where licensing and retention terms permit.
- Track data freshness separately from signal quality.

## Security and execution

- Paper trading only in this release.
- Never store wallet seed phrases or private keys in the database, repository, or model context.
- No signing or live transaction submission in the scanner.
- Keep future execution in a separately deployed service with independent authorization, limits, audit logs, and kill switch.
- Store credentials only in host-managed secret settings.
