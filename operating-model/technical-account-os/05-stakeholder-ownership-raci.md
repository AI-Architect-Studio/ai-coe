# Stage 5 — Stakeholder Ownership & RACI

Clear ownership prevents the classic Applied AI Architect failure mode: becoming a bottlenecked delivery contractor instead of the technical owner of the account portfolio.

## Role matrix

- **R** = Responsible (executes work) · **A** = Accountable (single final decision owner) · **C** = Consulted · **I** = Informed

| Lifecycle activity | Account Director | Applied AI Architect | Deployment / Implementation | Security / CISO | Customer Sponsor |
|---|:---:|:---:|:---:|:---:|:---:|
| Commercial strategy, pricing & renewal | A/R | C | I | I | C |
| Technical account plan (TAP) & architecture | C | A/R | C | C | I |
| Discovery & use-case prioritization | C | A/R | C | C | R |
| POV prototyping & technical evaluations | I | A/R | R | C | C |
| Production build, ERP/MCP integration | I | C (accountable for outcome) | A/R | C | I |
| Data privacy, ZDR, residency & DORA/AI Act review | I | C | C | A/R | C |
| Change management & builder enablement | I | C | R | I | A |
| Production Go/No-Go sign-off | I | R | C | R | A |
| Adoption health & expansion trigger | C | A/R | I | I | C |

## Specialist handoff contract

Every handoff from the Applied AI Architect to Deployment Engineering, Security, Enablement, or a Partner includes:
1. Exact problem statement and success metric (with `[MEASURED]` vs `[MODELED]` baseline).
2. Target 9-layer architecture diagram + non-goals.
3. Passing POV/eval receipt and known open blockers.
4. Acceptance criteria, rollback owner, and date of next architecture review.
