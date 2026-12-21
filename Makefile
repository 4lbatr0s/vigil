# One-command checks for the repo (Hosta onboarding: `make check` green on a clean repo).
# Same commands as the Shire Ops pipeline recipe (shire-ops/pipeline/recipes/vigil.sh).
# Needs Node 24 and pnpm 11.15.0 (the packageManager pin; `corepack enable` provides it).
# No secrets and no model keys: tests use temp directories and fake models; the smoke test
# starts the built server on 127.0.0.1 against a temp data directory.

SHELL := /bin/bash
.SHELLFLAGS := -euo pipefail -c

# Fewer vitest workers keep the time-limited tests stable on a slow or shared CPU.
export VITEST_MAX_FORKS ?= 3
export VITEST_MAX_THREADS ?= 3

.PHONY: check install typecheck test bundle smoke audit
# One step at a time, in this order, also under `make -j`; every step runs on the installed tree.
.NOTPARALLEL:

check: install typecheck test bundle smoke
typecheck test bundle smoke: install

install:
	pnpm install --frozen-lockfile

typecheck:
	pnpm typecheck

test:
	pnpm test

# Web build plus the bundle size budget.
bundle:
	pnpm check:bundle

# Build the server bundle and check /api/health on a throwaway data directory.
smoke:
	pnpm --filter @vigil/server build
	node scripts/smoke-dist.mjs

audit:
	pnpm audit --prod --audit-level=high
