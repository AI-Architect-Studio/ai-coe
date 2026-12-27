# Asset Reconciliation Map

Purpose: reconcile existing assets across AI Architect Studio, AI Architect Academy, and Starlight Intelligence Academy into **one** canonical Technical Account Operating System without duplicating templates or creating competing standards.

## Inventory & disposition

| Source asset | Repository / surface | Disposition | Rationale |
|---|---|---|---|
| Six-loop operating model (`01-intake` .. `06-monitor`) | `AI-Architect-Studio/ai-coe` (`operating-model/`) | **Reused as canonical** | Strong role-to-gate backbone (`gate.frame` -> `gate.verify`). TAOS layers enterprise account ownership, quantification, and expansion around it. |
| Trust tiers (`T0–T3`) & MCP trust levels | `AI-Architect-Studio/ai-coe` (`governance/trust-tiers.md`) | **Reused as canonical** | Single provenance-first scale governing tool permissions and untrusted input isolation. |
| Vendored `ai-architect` templates (`SYSTEM.md`, `WORKFLOW.md`, `SOP.md`) | `AI-Architect-Studio/ai-coe` (`vendor/ai-architect/`) | **Reused as canonical** | Sync-checked against upstream; keeps build/workflow handoffs consistent. |
| Legacy CoE PRD & proposal templates (`002-template-prd.md`, `006-template-ai-business-solution-proposal.md`) | `frankxai/ai-architect-academy` (`AI CoE Templates/006-templates/`) | **Upgraded (methodology)** | Earlier 2025 templates intentionally omitted quantitative ROI and live technical verification. TAOS adds mandatory `[MEASURED]` / `[MODELED]` / `[OPEN]` provenance tags and kill criteria. |
| Discovery & target-architecture prompts (`customer-discovery-session-prompt.md`, `customer-target-architecture-prompt.md`, `bill-of-materials-generation-prompt.md`) | `frankxai/ai-architect-academy` (`AI CoE Templates/006-templates/01-prompts/`) | **Reused as supporting inputs** | Prompt scaffolds feed Stage 1 discovery and Stage 3 architecture sessions; never replace primary-source API/plan verification. |
| Mission Packets, Department Builder & Evaluation Lab | `frankxai/starlight-intelligence-academy` (`/academy`, `/academy/departments`, `/academy/evaluation`) | **Reused as enablement labs** | Interactive browser-local labs teach customer champions how to bound workflows and test stale decisions before production rollouts. |
| Reference architectures, ADR template & security boundaries | `AI-Architect-Studio/agentic-architecture-field-guide` (`docs/`) | **Reused as reference shelf** | Complements Stage 3 blueprint; TAOS links directly instead of copying prose. |
| Acceptance-first kernel & approved-action experiment | `Starlight-Intelligence/starlight-kernel` (`examples/openai-applied-workflow/`) | **Linked reference implementation** | Supplies runnable Structured Outputs, bounded tools, Ed25519 approval interruptions, OTel traces, and baseline-vs-agentic eval harness. |
| Qualitative-only ROI slides & unverified "30-point" gate copy | Older drafts across archived branches | **Deprecated / excluded** | Cannot satisfy enterprise CFO/CISO scrutiny or maker-checker verification. |

## Non-duplication rule

1. Edit recurring Skill loop rules in `operating-model/01-intake.md` .. `06-monitor.md`.
2. Edit provenance/trust rules only in `governance/trust-tiers.md`.
3. Edit enterprise account ownership, TAP schema, readiness gates, and expansion motions only in `operating-model/technical-account-os/`.
4. Keep customer-specific data strictly outside public repositories.
