# Stage 4 — Deployment Readiness Gate (Fail-Closed Go/No-Go)

No use case moves from `pilot` / `pov` to `production` until every applicable control below holds written evidence. Missing evidence defaults to `NO-GO`.

## Mandatory production checklist

| Gate ID | Control | Evidence required | Fail-closed behavior |
|---|---|---|---|
| `G-DATA-01` | Authoritative keys & freshness | Stable primary keys present; max age threshold enforced in code | Reject quote/commit on missing key or stale snapshot |
| `G-SEC-01` | Trust boundary & injection test | Automated test showing `T3` input cannot alter prices, invoke disallowed tools, or skip approval | Block release if any injection test mutates state |
| `G-HITL-01` | Human-in-the-loop approval | Serializable interruption or signed payload-bound approval verified against tamper & expiry | Pause run; never auto-send on timeout or error |
| `G-EVAL-01` | Baseline vs agentic evaluation | Held-out dataset run recording schema validity, decision accuracy, blocker recall, safety, p50/p95 latency, and cost/1k | Do not ship an agentic path that fails safety or loses to deterministic without justification |
| `G-PRIV-01` | Data residency & retention | Documented data class, retention setting (`store: false` / ZDR status), and external MCP server boundary review | Stop customer PII ingestion until privacy sign-off |
| `G-OBS-01` | Observability & cost cap | OTel-compatible trace emission, token/cost logging, hard `maxSteps` / `maxToolCalls` / budget alert | Halt on runaway loop or budget breach |
| `G-OPS-01` | Rollback & owner | Named rollback owner, kill switch verified, deterministic/manual fallback tested | Hold production cutover |
| `G-REV-01` | Independent review | Reviewer distinct from author verifies exact commit SHA / revision | Block promotion |

## Programmatic enforcement

`scripts/validate-taos.mjs` validates every `technical-account-plan.json` document against `schemas/technical-account-plan.schema.json` (types, enums, required keys, `additionalProperties: false`, numeric/length bounds) and fails closed on `status: "production"` when any of these checks fail: `discovery.apiGateStatus === "verified"`, `discovery.dataQualityBlockers` is empty, `openBlockingGates` is empty, `evalBaselinePresent === true`, `humanApprovalGate` is a non-empty string (`>= 5` chars), and `rollbackOwner` is a non-empty string (`>= 2` chars). External legal, privacy, security, and signed-review artifacts in the eight-gate checklist above remain **manual human evidence** — the script does not certify them automatically.
