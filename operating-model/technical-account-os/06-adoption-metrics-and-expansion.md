# Stage 6 — Adoption Metrics & Expansion Strategy

Deployments fail silently after launch when teams measure seat licenses instead of completed workflows, override rates, and durable unit economics.

## Account health scorecard

| Metric | Healthy signal | Early intervention trigger | Owner |
|---|---|---|---|
| Weekly active workflow users (not raw logins) | >=60% of target team | <30% for 2 consecutive weeks | Enablement + Architect |
| First-pass draft acceptance rate | >=70% with minor edits | <45% (check retrieval/prompt/SKU drift) | Applied AI Architect |
| Human override / rejection rate | Tracked with reason code | Sudden +15 pt spike or silent rubber-stamping | Ops Owner |
| Eval regression score (nightly/weekly) | 100% safety gates pass; >=baseline accuracy | Any safety failure or >5 pt drop | Deployment Eng |
| Cost per completed workflow | Within agreed budget band | >150% of modeled API/1k budget | Applied AI Architect |
| Unresolved P0/P1 data or blocker age | <14 days | >30 days with zero backlog movement | Customer Sponsor |

## 30 / 60 / 90-day expansion path

1. **Days 1–30 (Anchor & Measure):** Deploy one high-readiness Wave 1 workflow (often ChatGPT Enterprise knowledge/drafting OR a single structured API workflow) with baseline logging turned on. Prove reliability and trust.
2. **Days 31–60 (Deepen with Tools & Evals):** Add bounded deterministic tools / MCP read connectors, trace-based evals from real operator edits, and formal human-approval interruptions.
3. **Days 61–90 (Expand Platform Footprint):** Convert proven workflow patterns into reusable `SKILL.md` + `AGENTS.md` packs via Codex for adjacent business units, unlocking expansion across:
   - **ChatGPT Enterprise** (broad team adoption & custom internal knowledge access)
   - **OpenAI API / Agents SDK** (embedded customer-facing and back-office automation)
   - **Codex** (engineering velocity, automated eval authoring, integration maintenance)

## Feedback loop to Product & Engineering

Log recurring field friction (missing connector features, latency tails, schema edge cases, data-residency gaps) with exact anonymized reproducers so field learning sharpens product guidance and shared architecture blueprints.
