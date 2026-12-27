# Industry Playbook 01 — High-Tech & Semiconductors (Amsterdam / Benelux / EMEA)

**Classification:** Public — reusable enterprise TAOS reference playbook.  
**Prepared:** `2026-12-27` · **Linked framework:** [TAOS README](../README.md) · **Target role:** OpenAI Applied AI Architect, Large Enterprise (Amsterdam)

---

## 1. Public Enterprise Reference Signals

All claims below reflect public vendor/company announcements (canonical domains only; verify latest deployment figures during live discovery).

| Organization | Public Signal & Reference Domain | Relevant Pattern |
|---|---|---|
| ASML | Cloud/AI collaboration across industrial operations and engineering productivity ([asml.com](https://www.asml.com), [cloud.google.com](https://cloud.google.com)) | Strict IP protection, sovereign/regional isolation, engineering workflow augmentation without risking lithography physics models |
| NXP Semiconductors | Embedded AI and internal developer productivity initiatives ([nxp.com](https://www.nxp.com)) | Assisted coding/verification workflows coupled to hardware simulation and safety standards |
| Cisco | Enterprise coding-agent adoption using OpenAI Codex in engineering workflows ([newsroom.cisco.com](https://newsroom.cisco.com), [openai.com](https://openai.com)) | Bounded repository tasks, automated CI gates, human PR review before production merge |

## 2. TAOS 6-Stage Execution Playbook

| TAOS Stage | High-Tech / Semiconductor Motion | Hard Gate / Failure Mode Prevented |
|---|---|---|
| **1. Discovery & qualification** | Map export-control boundaries (EAR/EU dual-use), clean-room R&D vs corporate IT networks, PLM/ALM/ERP systems of record, and zero-data-retention / zero-training contractual requirements before proposing a pilot | Blocks accidental ingestion of proprietary mask/process IP into ungoverned SaaS endpoints |
| **2. Use-case prioritization** | Rank by engineering friction × low IP blast radius: (1) internal doc/runbook synthesis & onboarding, (2) unit-test/lint/CI triage & coding assistants, (3) field-service fault lookup against approved service manuals | Defers closed-loop EDA/process-control parameter generation until deterministic validators exist |
| **3. Architecture blueprint** | Regional/VPC-peered inference gateway; allowlisted read-only MCP/tool adapters for PLM/ticket/docs systems; deterministic EDA, physics, CAD, and BOM calculators outside LLM weights; citation-required RAG | Prevents hallucinated tolerances, torque values, or part substitutions in manufacturing/field ops |
| **4. Deployment readiness gate** | Golden evaluation set authored by principal engineers (incl. adversarial IP-leak and prompt-injection tests); export-control/CISO sign-off; rollback owner and latency/token budget per seat | No unreviewed agent commits to release branches, BOMs, or customer field advisories |
| **5. Stakeholder ownership & RACI** | Account Director: executive sponsorship & commercial expansion; Applied AI Architect: reference architecture, eval harness & technical blockers; CISO/Export Compliance: data boundary sign-off; VP Eng: adoption owner | Prevents shadow AI pilots bypassing IP and safety review |
| **6. Adoption metrics & expansion** | **Measured KPIs (`[OPEN]` per account):** weekly active engineers, PR cycle-time delta, CI failure triage time, human override/rejection rate, defect escape rate, cost per resolved ticket. **30/60/90:** Day 30 read-only docs/CI pilot → Day 60 bounded coding PR drafts → Day 90 field-service triage with approved manuals | Expansion unlocks only when override rate trends down and eval regression stays green |

## 3. Common Objection Handling

- **"LLMs cannot touch proprietary wafer/process data."** Correct — start on synthetic specs, public standards, and non-export-controlled corporate/engineering workflows inside zero-training enterprise endpoints with clean-room separation.
- **"How do we prevent subtle engineering regressions?"** Keep simulation, tolerance math, and design-rule checks deterministic; require automated test suites + named human review on every generated artifact.
