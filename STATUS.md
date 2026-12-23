# STATUS — Vigil

Linear project: Vigil (Mountain42)
Last updated: 2026-12-21

Detailed task status lives in `docs/spec/progress.md`, `docs/todo-agent.md` and `docs/todo-owner.md`; this file is the short summary.

## Now
- No Linear issues yet. First open agent items (`docs/todo-agent.md`): 52 wikilinks show the note title in the editor; 53 short notes leave a gap before "Linked from".

## Next
- Agent items that wait on the owner's eval run or keys: 26 DeepSeek tool-loop check, 30 grow the evals, 31 verifier for strict writes, 51 Anthropic context editing measured.
- Owner step: fix the flaky `vault.test.ts` ordering test (see the test audit). Agents may not do it: it edits an existing test file, which the no-touch rules freeze.

## Blocked
- Owner steps (`docs/todo-owner.md`): deploy on Shire Ops and give the server a model (Ollama on the host is not reachable from the container, or a hosted connection), real-phone, Anki and MCP client checks, running the evals.

## Decisions
- 2026-12-13: work is tracked in Linear. Since 2026-12-23 the detail of a job lives in its job folder in the `workspace` repo; Linear holds the state and a link.
- Decisions with reasons are ADRs in `docs/adr/`; the accepted audit finding is in `pnpm-workspace.yaml` (`auditConfig`).

## How to run
- `make check` (frozen install, typecheck, vitest in shared, web and server, web build with the bundle budget, server bundle smoke test)
- `make audit` (pnpm audit --prod --audit-level=high)
- `pnpm --filter @vigil/server dev` (API on http://127.0.0.1:3001) and `pnpm --filter @vigil/web dev` (UI on http://localhost:5173)
- `ssh shire 'sudo -n /usr/local/sbin/shire-deploy vigil <tag>'` (deploy on the server; first deploy: `docs/todo-owner.md`)

## Test audit (D21, 2026-12-21, main at 98d708a)
Run in a throwaway sandbox (Node 24.24, pnpm 11.15.0, frozen lockfile, no secrets; the install had registry access, the checks ran with no network except 127.0.0.1), with the same commands as the pipeline recipe and 2 vitest workers.
- `make check`: green, about 104 s (install already done). Typecheck clean (tsc in server and shared, svelte-check 0 errors, 0 warnings). There is no separate linter. Web build first load 113.4 KB gzip of the 180 KB budget. The bundled server answered `/api/health` in the smoke test.
- Vitest, 3 runs (about 65 to 105 s each):
  - `packages/shared`: 46 tests in 4 files, green 3 of 3
  - `apps/web`: 470 tests in 65 files (jsdom), green 3 of 3
  - `apps/server`: 677 tests in 77 files, green 2 of 3; run 3 failed 1 test (below)
  - No skipped tests.
- Flaky: `apps/server/src/vault.test.ts` "lists notes sorted by updatedAt desc" failed once in 3 full runs (0 of 15 when run alone). Cause: `updatedAt` is the file mtime, and the test waits only 5 ms between two writes; under CPU load both files can get the same mtime (the filesystem clock is coarse), the sort ties and the order falls back to the directory order. Fix in the test: set distinct mtimes with `utimes` instead of sleeping.
- Coverage (v8, server only, measured in the sandbox, the provider is not a dependency here): 93% lines, 87% branches.
- Critical modules: API access and login `access.ts` 97%, `auth.ts` 96%, `session.ts` 95%, `cf-access.ts` 96%, `mcp-clients.ts` 93%; stored keys `secrets.ts` 100%; agent permissions `permissions.ts` 100%, `untrusted.ts` 100%, `taint.ts` 92%; note writes and deletes `vault.ts` 97%, `lock.ts` 100%, `rename.ts` 97%; model client `llm.ts` 100%, `llm-retry.ts` 98%; webhook `notify.ts` 100%.
- Network: tests need no outside network; the smoke test and some server tests listen on 127.0.0.1. LLM calls use fake models.
- Audit: `make audit` passes (production dependencies: 1 high, accepted and ignored in `auditConfig`, plus 1 moderate and 3 low). With dev dependencies the tree has 3 critical and 5 high, all in test tooling under `apps/server` (happy-dom via vitest, tinypool via vitest 3), not in what ships.
- Gaps: `watcher.ts` (file watcher, 0%) and `index.ts` (start-up) have no tests; `safe-fetch.ts` is 75% because the real DNS and HTTP path is replaced in tests by design (its address checks are tested); `housekeeping.ts` 47% (pruning is tested, the daily timer is not); the eval runner `evals/run.ts` is a script and not run.
