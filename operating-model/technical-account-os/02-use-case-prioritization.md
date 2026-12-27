# Stage 2 — Use-Case Prioritization

Do not build a backlog of twenty demos. Maintain a focused portfolio of 3–5 use cases ranked by measurable value, readiness, and containment risk.

## Scoring rubric (0–5 per axis, weighted to 100)

| Axis | Weight | 1 (Weak) | 5 (Strong) |
|---|---:|---|---|
| Business value | 30% | Marginal convenience, unmeasured | High-frequency bottleneck with clear unit-cost or revenue baseline |
| Data & API readiness | 25% | Missing keys, locked API plan, stale data | Stable IDs, live read API, dated freshness metadata |
| Fit vs deterministic baseline | 20% | Fixed rules/regex already hit >=98% at $0 | Unstructured text, multilingual, multimodal, or multi-constraint synthesis |
| Safety & reversibility | 15% | Irreversible money/legal/safety writes | Read-only, draft-only, or clean human-approval interruption boundary |
| Time-to-POV (4–6 weeks) | 10% | Multi-quarter ERP migration required first | Bounded slice verifiable inside one quarter |

Formula: `score = 6*value + 5*readiness + 4*fit + 3*safety + 2*speed`.

## Portfolio bands

- **Wave 1 (Now, 0–6 weeks):** score `>= 75`, zero unresolved P0 data blockers, clear owner.
- **Wave 2 (Fix blocker first, 6–12 weeks):** high value (`value >= 4`) but blocked on data/API readiness (e.g., SKU backfill or plan upgrade). Execute the prerequisite data work instead of building throwaway UI.
- **Park / Reject:** score `< 55`, or deterministic code already solves the task more cheaply and reliably.

## Anti-patterns to decline

- Building a conversational wrapper over a broken database or missing SKU catalog.
- Running a 50/50 A/B test on low-traffic surfaces where sample size cannot distinguish noise from signal.
- Replacing a deterministic tax, pricing, or structural calculation with LLM arithmetic.

## Kill criteria (mandatory per use case)

Every Wave 1 use case must define a dated stop condition (example: *"If 60 days after kickoff no authoritative IDs are backfilled and zero drafts reach accepted status, halt frontend investment and resolve master data first."*).
