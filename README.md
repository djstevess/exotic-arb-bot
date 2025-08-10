# Exotic Arbitrage Bot (Solana) — Starter

A production‑minded starter repo for an exotic/triangular arbitrage bot on **Solana**.
This first cut runs in **paper mode** (no private key required). It boots cleanly and
lays the groundwork for pool loading, route evaluation, and safe execution.

## Prereqs
- Node.js 18+ and npm
- A fast Solana RPC URL (use your provider)
- Git & GitHub account

## Quick start
```bash
# 1) Install deps
npm i

# 2) Copy env
cp .env.example .env
# Edit .env and set RPC_URL to a fast endpoint

# 3) Run in dev (paper mode)
npm run dev

# 4) Run tests
npm test
```

You should see logs like:
```
{"level":30,"time":..., "msg":"Starting scanner (paper mode)…"}
```

## Project structure
```
src/
  index.ts            # CLI entry: boot the scanner (paper mode)
  config.ts           # thresholds and runtime config
  routing/
    evaluator.ts      # PnL/edge math utilities (unit-tested)
  execution/
    txBuilder.ts      # build/prices tx using getFeeForMessage
tests/
  evaluator.spec.ts   # sanity tests for edge math
```

## What’s next (in order)
1. Plug in Orca + Raydium pool loaders and quote functions.
2. Route enumeration for exotic/triangular cycles.
3. Slippage & priority fee estimation; dry-run simulation.
4. Atomic execution with min-out checks (private relay / MEV protection).
5. Optional flash-liquidity interface.

---

## GitHub: create a new repo & push
1. On GitHub, click **New repository** → name it `exotic-arb-bot` → keep it private or public.
2. On your computer (or Codespaces), unzip this starter and `cd` into it.
3. Initialize Git and push:
```bash
git init
git add .
git commit -m "chore: bootstrap exotic-arb-bot starter"
git branch -M main
git remote add origin https://github.com/<your-username>/exotic-arb-bot.git
git push -u origin main
```
4. In GitHub → **Settings → Secrets and variables → Actions** add your `RPC_URL` later if you set up CI.

## Safety / live trading
This starter is paper‑only. We’ll add a `KEYPAIR` flow and execution guardrails before any live tx.