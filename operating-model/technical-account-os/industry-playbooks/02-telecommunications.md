# Industry Playbook 02 — Telecommunications (Benelux / DACH / EMEA)

**Classification:** Public — reusable enterprise TAOS reference playbook.  
**Prepared:** `2026-12-27` · **Linked framework:** [TAOS README](../README.md) · **Target role:** OpenAI Applied AI Architect, Large Enterprise (Amsterdam)

---

## 1. Public Enterprise Reference Signals

All claims below summarize public vendor/operator announcements; verify exact contract scope, baselines, and dates with live sources during account discovery.

| Organization | Public Signal & Reference Domain | Relevant Pattern |
|---|---|---|
| Deutsche Telekom | Enterprise AI initiatives spanning OpenAI tooling and Google Cloud network/agentic operations (ODE / MINDR) ([telekom.com](https://www.telekom.com), [openai.com](https://openai.com), [cloud.google.com](https://cloud.google.com)) | Separation between conversational employee/CX assistants and tightly gated autonomous network-healing pipelines |
| SK Telecom | Telco-tuned LLM and AWS Bedrock customer-support deployment ([aws.amazon.com](https://aws.amazon.com)) | Reported ~34% higher response quality, ~68% fewer low-quality responses, and ~89% post-call summary parity (`[MODELED]`/`[OPEN]` external benchmark caveats: vendor-reported single-operator deployment; always re-measure on each target operator's own call corpus) |

## 2. TAOS 6-Stage Execution Playbook

| TAOS Stage | Telecommunications Motion | Hard Gate / Failure Mode Prevented |
|---|---|---|
| **1. Discovery & qualification** | Inventory BSS (billing, CRM, tariff rules) vs OSS (inventory, alarms, topology), GDPR/telecom-secrecy residency constraints, peak concurrency envelopes, and contact-center AHT/FCR baselines | Prevents proposing chat UIs disconnected from real-time provisioning/outage state |
| **2. Use-case prioritization** | Sequence by volume × deterministic verifiability: (1) post-call summarization & wrap-up drafts, (2) agent-assist RAG over tariff/hardware docs, (3) NOC alarm correlation & root-cause drafting | Blocks autonomous tariff repricing, outage credit issuance, or live BGP/RAN config pushes in Phase 1 |
| **3. Architecture blueprint** | Streaming extraction + telco-domain RAG with document freshness stamps; deterministic billing, SLA, and provisioning rule engines own all numeric/entitlement outputs; bounded tool calls with step/latency caps | Eliminates stale tariff quotes, hallucinated SLA credits, and runaway multi-turn token spend |
| **4. Deployment readiness gate** | Shadow-mode run on historical anonymized transcripts (dual-scored against QA rubric); multilingual/regional accuracy check (NL/DE/EN); PII redaction pre-prompt; circuit breaker falling back to standard IVR/agent flow | Protects CSAT, regulator compliance, and SLA uptime under regional outages |
| **5. Stakeholder ownership & RACI** | Account Director: multi-BU commercial roadmap; Applied AI Architect: eval rubric, latency/cost envelope, BSS/OSS guardrails; DPO/CISO: GDPR & lawful-intercept separation; VP Care / VP Network: operational KPI owner | Ensures CX and Network Ops share one trust/governance contract |
| **6. Adoption metrics & expansion** | **Measured KPIs (`[OPEN]` per account):** handle-time delta, post-call wrap-up edit rate, citation accuracy, escalation precision, cost per 1,000 interactions, p95 latency. **30/60/90:** Day 30 wrap-up drafts → Day 60 live agent-assist → Day 90 NOC triage & curated self-service intents | Prevents scaling low-accuracy intents before grounding and latency pass SLA gates |

## 3. Architecture Guardrails for Telecom Scale

- **Cost & latency discipline:** Route high-volume classification/summarization to small fast models; reserve reasoning models for complex NOC/multi-ticket escalation. Track cached-input hit rates and p95 latency continuously.
- **Deterministic commercial authority:** Credit refunds, contract renewals, and roaming waivers execute through ERP/BSS APIs behind human approval interrupts, never inside model text.
