# Industry Playbook 03 — Financial Services & Digital Natives (Amsterdam / EMEA)

**Classification:** Public — reusable enterprise TAOS reference playbook.  
**Prepared:** `2026-12-27` · **Linked framework:** [TAOS README](../README.md) · **Target role:** OpenAI Applied AI Architect, Large Enterprise (Amsterdam)

---

## 1. Public Enterprise Reference Signals

All claims reflect public announcements (canonical vendor domains only; confirm current seat counts and production scope in live discovery).

| Organization | Public Signal & Reference Domain | Relevant Pattern |
|---|---|---|
| BBVA | Scaled ChatGPT Enterprise and internal custom GPT adoption (incl. credit-risk and productivity workflows) ([bbva.com](https://www.bbva.com), [openai.com](https://openai.com)) | Phased governance + champion network driving broad safe adoption across regulated banking units |
| Morgan Stanley | Evaluation-driven wealth-advisory retrieval and meeting-assistant workflows ([morganstanley.com](https://www.morganstanley.com), [openai.com](https://openai.com)) | Strict advisor-in-the-loop review, golden-set evaluation, and citation traceability before firm-wide rollout |
| Klarna | Large-scale customer-service AI assistant and internal operational automation ([klarna.com](https://www.klarna.com), [openai.com](https://openai.com)) | High-volume triage paired with human handoff paths and explicit scope boundaries on disputes/exceptions |
| BNP Paribas / Deutsche Bank | Enterprise AI and financial-research agent initiatives on cloud platforms ([group.bnpparibas](https://group.bnpparibas), [db.com](https://www.db.com), [cloud.google.com](https://cloud.google.com)) | Document-grounded synthesis inside bank-controlled security perimeters |
| bunq | **Finn** consumer assistant built with **Claude on AWS Bedrock** ([bunq.com](https://www.bunq.com), [aws.amazon.com](https://aws.amazon.com)) | Explicitly credited to AWS Bedrock (not a direct Anthropic case study); EU digital-bank pattern grounding chat responses over structured account APIs with strict read/write boundaries |

## 2. TAOS 6-Stage Execution Playbook

| TAOS Stage | Financial Services / Fintech Motion | Hard Gate / Failure Mode Prevented |
|---|---|---|
| **1. Discovery & qualification** | Map EU regulatory scope early: **DORA** (ICT operational resilience & third-party risk), **EU AI Act** (high-risk classification for creditworthiness/scoring), **GDPR**, and **MiFID II / AML / KYC** recordkeeping | Stops pilots that stall at Model Risk Management (MRM) months after technical build |
| **2. Use-case prioritization** | Start with decision-support and synthesis: (1) advisor/analyst research & cited briefings, (2) internal compliance/policy Q&A, (3) structured document intake & anomaly triage. Hold autonomous credit, trading, or payment execution out of scope | Avoids premature high-risk EU AI Act exposure before MRM and explainability controls exist |
| **3. Architecture blueprint** | Deterministic ledger, pricing, interest, fee, and eligibility engines remain system of record; LLM performs structured extraction and cited prose only; immutable audit logs of prompt, retrieved sources, tool outputs, and approver identity; Ed25519/signed approval interrupts for regulated side effects | Eliminates ungrounded financial advice, fabricated rates, and non-auditable automated decisions |
| **4. Deployment readiness gate** | Independent MRM validation against blind held-out golden sets; adversarial prompt-injection, fairness, and PII-leak tests; vendor concentration & exit/fallback plan (DORA); explicit kill switch and rollback owner | Satisfies CISO, Compliance, Legal, and Regulator expectations prior to customer traffic |
| **5. Stakeholder ownership & RACI** | Account Director: C-suite & procurement alignment; Applied AI Architect: reference architecture, eval harness & MRM evidence pack; Model Risk / Compliance / DPO: mandatory Go/No-Go approver; BU Head: adoption owner | Prevents engineering-only launches violating regulated-industry approval lines |
| **6. Adoption metrics & expansion** | **Measured KPIs (`[OPEN]` per account):** advisor/analyst adoption, citation accuracy, MRM defect count, escalation/override rate, resolution time, cost per case, zero unauthorized side effects. **30/60/90:** Day 30 internal policy/research sandbox → Day 60 advisor-in-the-loop pilot → Day 90 MRM-approved multi-BU rollout | Expansion tied directly to audit-clean eval scores and declining override rates |

## 3. Amsterdam / Benelux Differentiation

- **Bilingual/multilingual & cross-border reality:** Design evaluation harnesses for Dutch/English/German/French disclosures and jurisdictional product boundaries from Day 1.
- **Honest competitive posture:** Reference AWS Bedrock/Google Cloud bank patterns neutrally where customers run multi-cloud stacks; focus OpenAI positioning on eval rigor, Structured Outputs reliability, bounded tool execution, and clear DORA/EU AI Act evidence packages.
