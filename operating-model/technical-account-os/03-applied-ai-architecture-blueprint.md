# Stage 3 — Applied AI Architecture Blueprint (9-Layer Standard)

Anchored to verified 2026 official documentation across ChatGPT Enterprise, OpenAI Responses API, Agents SDK, Structured Outputs, Codex CLI, MCP, and Enterprise Data Governance.

## Nine mandatory architecture layers

| Layer | Responsibility | Design rule & 2026 OpenAI primitive |
|---|---|---|
| 1. Models | Reasoning, extraction, drafting, coding | Pick the cheapest tier that clears the eval bar (e.g., fast tier for classification, mid-tier for structured extraction/coding, flagship for hard synthesis). Compare against a deterministic baseline first. |
| 2. Applications | User-facing surface & workflow UX | Embed inside the customer's existing work surface (ChatGPT Enterprise, IDE/Codex, ERP portal, web app); never mint a disconnected demo island. |
| 3. Data | Authoritative sources & freshness | Keep ERP/CRM as single system of record. Attach source URI + observation timestamp to every retrieved record. Treat stale data as a blocker. |
| 4. Integration | Tools, APIs & MCP connectors | Strict tool allowlists, `max_tool_calls` bounds, validated JSON inputs, timeouts, and read-only default credentials. Re-verify third-party MCP data boundaries separately. |
| 5. Security | Trust boundaries & injection defense | Map every source to `governance/trust-tiers.md` (`T0–T3`). Wrap untrusted input (`T3`) as data, never instruction. Keep tool execution deterministic and out of raw LLM control. |
| 6. Privacy | Residency, retention & minimization | Evaluate Zero Data Retention (ZDR) and EU data residency (`eu.api.openai.com`, `store: false` where appropriate). Note: external MCP servers sit outside OpenAI's residency/ZDR boundary. |
| 7. Governance | Human approval & compliance | Use Agents SDK `needsApproval` / serializable `RunState` interruptions (or payload-bound signed receipts) for high-value, legal, structural, or outbound side effects. |
| 8. Evals | Offline + trace-based grading | Maintain a held-out failure-derived eval set comparing `deterministic` baseline vs `agentic` workflow across schema validity, routing accuracy, blocker recall, safety, latency, and cost. |
| 9. Deployment | Runtime, observability & rollback | Emit OpenTelemetry-compatible traces/spans (`traceId`, `spanId`, token usage, cost, gate outcomes), cap spend per workflow, and preserve a clean manual/deterministic fallback. |

## Hybrid routing decision tree

```text
Incoming task
  ├─ Structured, fixed schema, unambiguous rules?  ──> Deterministic fast-path ($0, <5 ms)
  ├─ Unstructured, multilingual, or multimodal?    ──> OpenAI Structured Outputs (`text.format.json_schema`, strict: true)
  │                                                    └─ Bounded deterministic tool executor (`maxSteps`, `maxToolCalls`)
  └─ High-value, regulated, or external side effect? ──> Mandatory `ApprovalInterruption` + named human sign-off
```

## Official documentation references (checked 2026-12-27)

- Responses API & Structured Outputs: <https://platform.openai.com/docs/guides/structured-outputs>
- Agents SDK Human-in-the-Loop (`needsApproval` / `RunState`): <https://openai.github.io/openai-agents-js/guides/human-in-the-loop/>
- Agents SDK Tracing: <https://openai.github.io/openai-agents-js/guides/tracing/>
- API Pricing & tiers: <https://developers.openai.com/api/docs/pricing>
- Data Residency & ZDR: <https://platform.openai.com/docs/guides/your-data>
- Open `AGENTS.md` convention: <https://agents.md/>
