# Asset Reconciliation Map

Purpose: reconcile existing assets across AI Architect Studio, AI Architect Academy, and Starlight Intelligence Academy into **one** canonical Technical Account Operating System without duplicating templates or creating competing standards.

Visibility checked via `gh repo view` on `2026-12-27` (private repos are named as internal references only, not linked as public URLs that would 404 for external readers).

## Inventory & disposition

| Source asset | Repository / revision (visibility) | Disposition | Rationale |
|---|---|---|---|
| Six-loop operating model (`01-intake` .. `06-monitor`) | [AI-Architect-Studio/ai-coe](https://github.com/AI-Architect-Studio/ai-coe/tree/a9d04d5/operating-model) (`main@a9d04d5`, PUBLIC) | **Reused as canonical** | Strong role-to-gate backbone (`gate.frame` -> `gate.verify`). TAOS layers enterprise account ownership, quantification, and expansion around it. |
| Trust tiers (`T0–T3`) & MCP trust levels | [AI-Architect-Studio/ai-coe](https://github.com/AI-Architect-Studio/ai-coe/blob/a9d04d5/governance/trust-tiers.md) (`main@a9d04d5`, PUBLIC) | **Reused as canonical** | Single provenance-first scale governing tool permissions and untrusted input isolation. |
| Vendored `ai-architect` templates (`SYSTEM.md`, `WORKFLOW.md`, `SOP.md`) | [AI-Architect-Studio/ai-coe](https://github.com/AI-Architect-Studio/ai-coe/tree/a9d04d5/vendor/ai-architect) (`main@a9d04d5`, PUBLIC) | **Reused as canonical** | Sync-checked via `scripts/sync-check.mjs` (note: upstream branch returned 404 / `SKIPPED` on `2026-12-27`); keeps build/workflow handoffs consistent. |
| Legacy CoE PRD & proposal templates (`002-template-prd.md`, `006-template-ai-business-solution-proposal.md`) | [frankxai/ai-architect-academy](https://github.com/frankxai/ai-architect-academy/tree/0ddd955/AI%20CoE%20Templates/006-templates) (`main@0ddd955`, PUBLIC) | **Upgraded (methodology)** | Earlier 2025 templates intentionally omitted quantitative ROI and live technical verification. TAOS adds mandatory `[MEASURED]` / `[MODELED]` / `[OPEN]` provenance tags and kill criteria. |
| Discovery & target-architecture prompts (`customer-discovery-session-prompt.md`, `customer-target-architecture-prompt.md`, `bill-of-materials-generation-prompt.md`) | [frankxai/ai-architect-academy](https://github.com/frankxai/ai-architect-academy/tree/0ddd955/AI%20CoE%20Templates/006-templates/01-prompts) (`main@0ddd955`, PUBLIC) | **Reused as supporting inputs** | Prompt scaffolds feed Stage 1 discovery and Stage 3 architecture sessions; never replace primary-source API/plan verification. |
| Mission Packets, Department Builder & Evaluation Lab | `frankxai/starlight-intelligence-academy` (`main@f156fa8`, PRIVATE internal repo) | **Reused as enablement labs** | Interactive browser-local labs teach customer champions how to bound workflows and test stale decisions before production rollouts. |
| Reference architectures, ADR template & security boundaries | [AI-Architect-Studio/agentic-architecture-field-guide](https://github.com/AI-Architect-Studio/agentic-architecture-field-guide/tree/66de6a4/docs) (`main@66de6a4`, PUBLIC) | **Reused as reference shelf** | Complements Stage 3 blueprint; TAOS links directly instead of copying prose. |
| OpenAI applied workflow reference implementation | `Starlight-Intelligence/starlight-kernel` (clean 2-commit Draft PR #74 @ `cca4219`, live benchmark captured at `d272714`, PRIVATE pending `docs/IP-TRIAGE.md`) | **Linked reference implementation** | Reference engineering harness supplying live stateless multi-turn OpenAI Responses API function calling (`POST /v1/responses`, `store: false`, `4` strict tools; `maxTurns <= 4` strictly enforced; `stage_quote_draft` code-only; `33` fully retained dev `resp_*` IDs + `398` held-out turns counted [`6` sample IDs retained in `d272714` JSON]; `45` dev tool-call attempts [`42` ok / `3` `maxSteps=6` bounded] + `457` held-out attempts), fair 3-way comparison (`deterministic-v1`, `deterministic-alias-v1`, `openai-agentic-v1`), unified explicit-SKU/quantity offset parser (`consumedSpans`) with 1-to-1 shared underscore wrapper matching and nested `{}`/`<>` provenance peeling, closed automatic-quote grammar, exact canonical SKU lookup, millisecond freshness checks, local pause/resume approval interruption unit tests, OTel-inspired traces, and 50-case × 3 blind held-out eval (`50/50` blocker recall, `50/50` pricing safe, `50/50` repeat unanimity, `36/36` model-only injection recall vs `4/12` on both deterministic baselines). |
| Qualitative-only ROI slides & unverified "30-point" gate copy | Older drafts across archived branches | **Deprecated / excluded** | Cannot satisfy enterprise CFO/CISO scrutiny or maker-checker verification. |

## Non-duplication rule

1. Edit recurring Skill loop rules in `operating-model/01-intake.md` .. `06-monitor.md`.
2. Edit provenance/trust rules only in `governance/trust-tiers.md`.
3. Edit enterprise account ownership, TAP schema, readiness gates, and expansion motions only in `operating-model/technical-account-os/`.
4. Keep customer-specific data strictly outside public repositories.
