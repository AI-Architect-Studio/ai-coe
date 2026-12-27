# Technical Account Operating System (TAOS)

A reusable, evidence-backed operating system for an Applied AI Architect owning a portfolio of enterprise customers — from discovery through production deployment, measured adoption, and expansion.

Reconciled on top of the existing `AI-Architect-Studio/ai-coe` six-loop operating model, `frankxai/ai-architect-academy` CoE templates, `frankxai/starlight-intelligence-academy` mission/department packets, and `AI-Architect-Studio/agentic-architecture-field-guide`. See [ASSET-RECONCILIATION-MAP.md](ASSET-RECONCILIATION-MAP.md) for what is reused, upgraded, or retired.

## Seven-stage lifecycle

| Stage | Document | Primary artifact / gate |
|---|---|---|
| 1. Discovery & qualification | [01-discovery-and-qualification.md](01-discovery-and-qualification.md) | System-of-record truth, API plan gate, data-quality check |
| 2. Use-case prioritization | [02-use-case-prioritization.md](02-use-case-prioritization.md) | Scored portfolio, deterministic-vs-agentic fit, kill criteria |
| 3. Architecture blueprint | [03-applied-ai-architecture-blueprint.md](03-applied-ai-architecture-blueprint.md) | 9-layer reference architecture anchored to 2026 official docs |
| 4. Deployment readiness gate | [04-deployment-readiness-gate.md](04-deployment-readiness-gate.md) | Fail-closed Go/No-Go checklist before customer traffic |
| 5. Stakeholder ownership & RACI | [05-stakeholder-ownership-raci.md](05-stakeholder-ownership-raci.md) | Account Director vs Applied AI Architect vs Delivery vs CISO |
| 6. Adoption metrics & expansion | [06-adoption-metrics-and-expansion.md](06-adoption-metrics-and-expansion.md) | Activation, eval pass rate, override rate, 30/60/90 expansion |
| 7. Machine-readable TAP | [schemas/technical-account-plan.schema.json](schemas/technical-account-plan.schema.json) | Validated JSON plan enforced by `scripts/validate-taos.mjs` |

## Run validation and tests

```sh
node operating-model/technical-account-os/scripts/validate-taos.mjs
node --test operating-model/technical-account-os/tests/taos.test.mjs
```

The validator fails closed: any Technical Account Plan claiming `status: "production"` while holding an `OPEN` blocking gate, missing an evaluation baseline, or missing a rollback owner exits non-zero.

## Industry playbooks (Amsterdam / EMEA Enterprise)

| Vertical | Playbook | Key Reference Patterns |
|---|---|---|
| High-tech & semiconductors | [01-high-tech-semiconductors.md](industry-playbooks/01-high-tech-semiconductors.md) | ASML, NXP, Cisco — IP/export-control isolation, deterministic EDA/CAD boundaries, bounded coding agents |
| Telecommunications | [02-telecommunications.md](industry-playbooks/02-telecommunications.md) | Deutsche Telekom, SK Telecom — BSS/OSS separation, telco-tuned RAG, NOC/CX latency & cost gates |
| Financial services & digital natives | [03-financial-services-digital-natives.md](industry-playbooks/03-financial-services-digital-natives.md) | BBVA, Morgan Stanley, Klarna, BNP Paribas, Deutsche Bank, bunq (AWS Bedrock) — DORA/EU AI Act, MRM, deterministic ledgers |

## Relationship to the existing `ai-coe` six-loop model

- `01-intake.md` → feeds Stage 1 (Discovery & qualification) and Stage 2 (Use-case prioritization)
- `02-design.md` → feeds Stage 3 (9-layer architecture blueprint)
- `03-build.md` → governed by Stage 5 (Specialist handoffs & RACI)
- `04-review.md` & `05-deploy.md` → enforced by Stage 4 (Deployment readiness gate)
- `06-monitor.md` → operationalized in Stage 6 (Adoption metrics & expansion)
- `governance/trust-tiers.md` (T0–T3) → binding input to every tool boundary in Stages 3 and 4
