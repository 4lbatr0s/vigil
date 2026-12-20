# STATUS — Vigil

Linear project: Vigil (Mountain42)
Last updated: 2026-12-20

## Now
- No issues yet.

## Next
- No issues yet.

## Blocked
- None.

## Decisions
- 2026-12-13: work is tracked in Linear; per-issue detail lives in the issue's Handoff notes.

## How to run
- `pnpm install`
- `pnpm --filter @vigil/server dev` (API on http://127.0.0.1:3001)
- `pnpm --filter @vigil/web dev` (UI on http://localhost:5173)
- `pnpm typecheck && pnpm test` (the gate)
- `sudo shire-deploy vigil` (deploy on the server)

## Test audit (D21, 2026-12-20)
Run on Shire Ops with the pipeline recipe's commands (`pipeline/recipes/vigil.sh`), main at 98d708a (v1.3.1).
- Typecheck: clean. `check:bundle`, the server build and `scripts/smoke-dist.mjs` (bundled server answers /api/health): pass.
- Vitest: packages/shared 46, apps/web 470, apps/server 677. 1193 tests.
- Flaky: `apps/server/src/tool-order.test.ts` > "a run continued after a restart sends the restart answer in an order the endpoint accepts, with the reasoning kept". It failed 1 of 4 local runs today (AssertionError: expected false to be true) and in the pipeline on 2026-11-28 (9a8da0c); it passes on rerun.
- History: 15 pipeline runs, 12 passed. The 2026-11-28 failures were this test and a `graph.test.ts` timeout, since fixed.
- Gaps: fix or quarantine the flaky tool-order test before it gates factory jobs; coverage not measured.
