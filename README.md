# Tranquillo Green

Cannabis accounting, compliance, and operations platform.

## Quick Start

```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your keys (see below)
npm run dev
```

## Environment Variables

Create `.env.local` in the project root:

```
# Clerk — https://dashboard.clerk.com
# Read the real values from the Clerk dashboard. Do not commit them.
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here

# Clerk routes
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Convex — from the Convex dashboard or `npx convex dev`
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud

# Clerk -> Convex auth bridge
CLERK_CONVEX_JWT_TEMPLATE=convex
CLERK_JWT_ISSUER_DOMAIN=https://your-instance.clerk.accounts.dev
```

---

Cannabis accounting, compliance, and operations platform under Tranquillo Labs.

Current repo status:
- Strong demo-backed workflow shell for cannabis accounting / close
- Strategic execution roadmap now organized around defensible decisions, guided certainty, imports, visible trust, transparent automation, and CPA leverage
- Exact schema plan and route map documented in `docs/`
- Static dashboard shell and module pages scaffolded
- Partial Convex-backed accounting persistence is in place

## MVP Focus
California-first accounting/compliance wedge:
- chart of accounts
- transactions
- 280E allocation
- cash reconciliation
- inventory-to-books reconciliation
- filing calendar
- QuickBooks export

## Tech Stack
- Next.js 14
- React 18
- Tailwind CSS
- Convex schema skeleton
- Clerk-ready dependency included for later auth wiring

## Getting Started
```bash
npm install
npm run dev
npm run build
```

## Clerk -> Convex setup
Before persisted accounting reads/writes will work, create a Clerk JWT template named `convex`.

Clerk dashboard steps:
1. Go to JWT Templates
2. Create template named `convex`
3. Audience / application ID: `convex`
4. Copy the Issuer value from that template into the environment

Then ensure `.env.local` includes:
- `CLERK_CONVEX_JWT_TEMPLATE=convex`
- `CLERK_JWT_ISSUER_DOMAIN` set to that issuer (never commit the value)

## Seed Convex demo org (optional)
If NEXT_PUBLIC_CONVEX_URL is set, you can seed the demo company used by the accounting workspace:

```bash
# From the running app
curl -X POST http://localhost:3000/api/accounting/seed -H "Content-Type: application/json" -d "{}"
```

The response includes a summary of seeded records (accounts, periods, transactions, reconciliations, import jobs).

## Key Docs
- `docs/2026-04-04-green-phased-execution-roadmap.md`
- `docs/2026-04-06-green-phase-2-checklist.md`
- `docs/2026-04-04-github-backlog.md`
- `docs/2026-04-04-green-schema-and-route-map.md`
- `docs/2026-04-04-green-phase-1-implementation-plan.md`
