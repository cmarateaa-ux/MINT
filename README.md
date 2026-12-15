# MINT — Memecoin Intelligence & Network Trading

MINT is a Solana token intelligence platform. The initial release continuously discovers tokens, evaluates risk using explainable signals, and supports paper trading only.

## Architecture

- **Web:** Next.js App Router, TypeScript, responsive dashboard; deployed on Vercel.
- **Scanner:** Persistent Node.js worker; designed for Railway deployment.
- **Database:** PostgreSQL managed by Supabase.
- **Chain data:** Provider adapter boundary for Solana RPC/indexing (Helius planned).
- **Execution:** Paper trading only. No private keys, signing, or live order submission in this release.

## Repository layout

- `apps/web` — dashboard and API routes
- `apps/scanner` — continuous discovery and analysis worker
- `packages/shared` — shared types and scoring primitives
- `supabase/migrations` — database schema
- `docs` — architecture and operating notes

## Local development

Requirements: Node.js 20.11+ and npm 10+.

1. Copy `.env.example` to `.env.local` and fill in the values you have.
2. Install dependencies: `npm install`
3. Start the dashboard: `npm run dev:web`
4. Start the scanner: `npm run dev:scanner`

The dashboard can run without external credentials. The scanner stays in safe dry-run mode until a data provider is configured.

## Safety boundaries

- Paper trading is the only supported execution mode.
- Never commit API keys, database credentials, seed phrases, or private keys.
- Risk scores are research signals, not guarantees or investment advice.
- Hard risk exclusions override aggregate scores.
- Scanner and execution concerns remain separate. Live execution requires a separately reviewed design and explicit authorization.

## Initial scoring hypothesis

The initial weights are experimental and must be calibrated against historical and forward paper-trading results:

| Signal group | Weight |
|---|---:|
| Developer wallet history | 25% |
| Liquidity quality | 25% |
| Holder distribution | 20% |
| Volume authenticity | 20% |
| Social momentum | 10% |

A provisional qualification threshold of 65/100 is a starting hypothesis, not a validated predictor. Missing data must be represented as unknown, not silently treated as safe.

## Deployment

- Deploy `apps/web` as the Vercel project root.
- Run `apps/scanner` as a persistent Railway worker.
- Apply SQL migrations to the Supabase PostgreSQL database.
- Configure secrets in each hosting provider's environment settings, never in Git.

See [docs/architecture.md](docs/architecture.md) and [docs/roadmap.md](docs/roadmap.md).
