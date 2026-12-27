# Stage 1 — Discovery & Qualification

An Applied AI Architect earns executive credibility by surfacing real data, API-plan, and workflow constraints **before** recommending models.

## Mandatory pre-architecture checklist

| Area | Questions to verify with primary evidence | Red flag (blocks POV start) |
|---|---|---|
| Business outcome | Which specific operational metric moves (hours, cycle time, error rate, conversion)? What is the baseline today? | "We want an AI agent" with no named workflow owner or measurable baseline |
| System of record | Where do authoritative prices, inventory, contracts, tickets, or customer records live? | Scraping a marketing page or copying CSVs into prompts as a substitute for ERP |
| API & license gate | Does the customer's current vendor plan actually expose programmatic APIs (e.g., JSON-2, REST, OAuth, webhooks)? | Assuming enterprise API access exists on a Standard/entry tier without checking |
| Master data quality | Do live records carry stable keys (`SKU` / `default_code` / external IDs), source docs, and freshness timestamps? | Missing primary keys or undated availability snapshots |
| Trust & data classification | What is the highest data class in scope (public, internal, regulated PII/IP/financial)? Which region must hold data? | No CISO/privacy contact named before sending payloads to an external model |
| Human accountability | Which named role approves side effects (pricing, refunds, legal claims, outbound sends, code merges)? | Unattended execution requested for irreversible customer or money actions |

## Provenance tagging rule

Record every discovery number using one of three tags:

- **`[MEASURED]`**: verified directly from a command, HTTP probe, log export, or vendor contract (include date + method).
- **`[MODELED]`**: derived from explicit assumptions (include sensitivity range low/base/high + exact baseline inputs required to replace it).
- **`[OPEN]`**: unverified unknown with a named owner and target resolution date.

## Exit artifact

A populated `discovery` block inside the account's `technical-account-plan.json` naming the executive sponsor, accountable operator, system of record, verified API gate, data-quality blockers, and 2-week baseline logging plan.
