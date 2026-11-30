# Claude Certified Developer — Professional (CCDV-P)

![Claude developer professional Quick Recall Mind Map](assets/claude_developer_professional_quick_recall_mind_map.png)
<img width="1024" height="806" alt="Claude developer professional Quick Recall Mind Map" src="../assets/claude_developer_professional_quick_recall_mind_map.png" />

[Open the answer PDF](docs/claude_developer_professional_answers.pdf)


![Claude Certified Developer Foundation reference one-pager](../assets/claude_developer_detailed_one_pager.png)
<img width="1024" height="1536" alt="Claude Certified Developer Foundation reference one-pager" src="../assets/claude_developer_detailed_one_pager.png" />


<!-- REVISION-PRIORITIES:START -->
## Revision priorities

The eight Developer Professional score-report domains, weakest first, with the practice questions that cover each. Work from the top; revisit the rest lightly.

| Objective | Key recall | Practice question IDs |
|---|---|---|
| Evaluation Engineering and Quality Assurance (29%) | Held-out set never used for tuning; rubric-based judge calibrated to human labels; repeat runs and compare to variance; per-slice metrics; grade tool trajectories; field-level extraction metrics; few-shot examples stay out of the eval set; gate releases on a golden set. | 66-68, 101, 109, 131-137, 149, 166-169 |
| Production Integration, Reliability, and Knowledge Grounding (33%) | Backoff with jitter + retry-after + concurrency cap; idempotency keys for side effects; tested fallback path; custom_id to join batch results; answer only from retrieved passages with a not-found path; version/date metadata and citations; stateless history; typed MCP errors. | 64, 80-89, 91-92, 97, 103, 105-107, 113, 118-123, 148, 155-162 |
| Advanced Agent Architecture and Orchestration (70%) | Code-owned loop with caps and deadline; compact structured subagent results; handle partial failure; depth, step and spend limits against delegation loops; escalate on explicit request or policy gap; single agent when work is sequential. | 61-63, 76-79, 95-96, 98-100, 114-117, 151-154 |
| Observability and Production Monitoring (71%) | Trace ID across every model and tool call; latency percentiles, tokens, cache ratio, tool error rate and stop_reason mix by prompt version; alert on max_tokens spikes; stratified online quality sampling; redact PII in logs. | 112, 124-127, 163-164 |
| Runtime Guardrails and Production Security (71%) | Retrieved content is untrusted data; least-privilege tools; code-enforced approval for destructive or outbound actions; validate model-generated paths and arguments; read-only database roles; rate limits and spend caps; deny rules and hooks over CLAUDE.md. | 69-70, 72, 108, 140-143, 150, 171-174 |
| Advanced Debugging and Incident Response (83%) | Mitigate first by rolling back a versioned prompt, then replay; change one factor at a time (prompt vs model); read the trace for arguments and errors; pin model versions; a truncated tool_use is incomplete. | 63, 102, 110, 128-130, 165 |
| Agent Fleet Operations for Software Delivery (83%) | Headless/print mode with structured output, allowed tools and turn limits; one worktree or branch per session; branch protection, CI and human review; scoped credentials; shared hooks and CI rules; per-run records to a central store. | 71, 73-75, 90, 93, 111, 144-147, 175-177 |
| Cost and Latency Optimization at Scale (100%) | Batches for non-urgent bulk work; cheapest tier that passes the golden set; stable cached prefix first; stream for time to first token; count tokens before large requests. | 102, 104-105, 138-139, 170 |

<!-- REVISION-PRIORITIES:END -->

<!-- EXAM-GUIDE-COVERAGE:START -->
## Exam-guide coverage audit (CCDV-P v1.0)

The guide's eight domains and their sub-skills were checked against the bank. Most were covered; zero- and one-question skills were filled with questions 148–177.

| Domain | New practice question IDs | Skills added |
|---|---|---|
| Official samples | 148 (D2), 149 (D5), 150 (D7) | Stop-condition-aware fallbacks, judge position bias, exfiltration controls |
| 1 Agent architecture (17%) | 151–154 | Context-isolated delegation, cache-safe mid-conversation change, tool search, workflow-versus-agentic evolution |
| 2 Integration and grounding (20%) | 155–162 | Circuit breaker, backpressure, token-throughput limits, remote MCP auth, model migration testing, gateway, hybrid search, retrieval-stage diagnosis |
| 3 Observability (12%) | 163–164 | Cache diagnostics, drift after model updates |
| 4 Debugging and incidents (10%) | 165 | Incident to regression eval and postmortem |
| 5 Evaluation (12%) | 166–169 | Retrieval and groundedness metrics, judge drift, online A/B, metrics by task type |
| 6 Cost and latency (8%) | 170 | Cost forecasting |
| 7 Guardrails and security (11%) | 171–174 | Sandboxing, false-positive/negative tuning, red-team design, workload identity |
| 8 Fleet operations (10%) | 175–177 | AI code review in shadow mode, organisation-wide configuration, unattended responders |

Ids 65 and 94 are unused (removed as repeats of Foundations questions), and the generic distractors in questions 1–60 were replaced earlier. References to those ids were also removed from the Revision priorities table.

<!-- EXAM-GUIDE-COVERAGE:END -->

## Consolidated Mind Map

```text
CLAUDE DEVELOPER PROFESSIONAL
  ├─ Question domains
  │   ├─ software engineering and application design
  │   ├─ claude api mechanics and integration
  │   ├─ agents and workflow implementation
  │   ├─ security, safety and evaluation
  │   ├─ prompt, context and output handling
  │   ├─ claude code engineering workflows
  ├─ Score-report priorities (added)
  │     safeguards · escalation · tool_choice · sequencing · enforce vs advise · project context · refinement · nullable schemas
  └─ Decision loop
      ├─ Trigger: identify the scenario constraint
      ├─ Answer: recall the source-backed technical choice
      ├─ Reason: connect choice to behavior or requirement
      └─ Trap: reject a distractor that conflicts with the requirement
```

## Four-keyword recall cards

| Question trigger (max 4) | Answer recall (max 4) | Reason — why it works | Trap — what to reject |
|---|---|---|---|
| ★ while-True · hang · crash · half-processed | bounded · try/finally · finalise · escalate | Bound the loop (iteration cap + deadline), wrap tool execution in try/finally, and call one finalise() that always records resolved or escalated; add a watchdog for dead processes. | Trap: prompt says 'stop after 10 steps', or swallow exceptions and continue. |
| ★ stop_reason · max_tokens · refusal · parse | tool_use · end_turn · incomplete · retry | tool_use: execute and continue; end_turn: done; max_tokens: incomplete, never execute a cut-off tool_use; refusal: surface or escalate. Always answer each tool_use_id with a tool_result (is_error + structured detail on failure). | Trap: json.loads the partial input, or search the text for 'done'. |
| ★ wants · person · multiple-matches · policy-gap | escalate · identifier · explicit · triggers | Implement escalation on explicit request (immediate), policy gaps and repeated failures. Ambiguous lookup: ask for an identifier, never results[0]. Do not trigger on sentiment or self-reported confidence. | Trap: one more lookup first, or a sentiment threshold. |
| ★ never · read-.env · formatter · every-edit | permissions · deny · PostToolUse · exit-2 | CLAUDE.md is advisory. Enforce with settings deny rules and hooks: PreToolUse blocks with exit code 2 and a stderr reason, PostToolUse runs formatter/tests after every edit. | Trap: repeat the rule in CLAUDE.md or exit 0 with a warning. |
| ★ shared · every-session · one-off · bloated | CLAUDE.md · @import · rules-paths · @file | Project CLAUDE.md (committed) for team conventions with @ imports; path-scoped .claude/rules for file-type specifics; @ file reference for this task only. | Trap: user-level file, pasted text, or a 1,100-line file. |
| ★ edge-cases · fail · prose · related-failures | examples · tests-first · group · rerun-all | Add input/output example pairs, drive iteration with tests, fix a shared root cause once and re-run the whole eval set for regressions. | Trap: special-case patches per failure or switching models blindly. |
| ★ prose · instead · of · tool_use | tool_choice · type · tool · name | tool_choice={"type":"tool","name":...} forces a named tool; "any" forces some tool; "auto" can answer in text. Forced tool choice is not allowed with extended thinking (auto/none only). | Trap: retry until a tool_use appears, or regex the prose. |
| ★ lookup · before · refund · guard | executor · guard · state · reject | Enforce prerequisite tool order in the executor: reject issue_refund unless a verified lookup result is in session state. | Trap: tool order in the list or a comment in the description. |
| ★ valid-JSON · wrong · total · required-field | nullable · validate · retry · other/unclear | Schemas give shape, not meaning: add semantic validation (sum checks) and retry with the exact error. Nullable/optional fields stop fabrication; enums get 'other' + detail and 'unclear'. | Trap: accept valid JSON, or add a plausibility regex. |
| ★ forgets · history · forged-roles · resume | stateless · server-side · changed-files · persist | Resend history every call, authoritative on the server (roles and tool_result built server-side). On resume, name changed files; persist structured findings and inject them. | Trap: browser-held history or trusting model memory. |
| ★ explore · descriptions · MCP · handoff | Grep · contrast · ${ENV_VAR} · package | Grep then Read incrementally; fix tool confusion with purpose/format/examples/contrast in descriptions; shared MCP in committed .mcp.json with ${ENV_VAR}; typed errors; handoff carries ID, root cause, actions, amounts, authorisation, next step. | Trap: read every file, add a classifier router, hard-code the token. |
| ◆ cache · cost-spike · prompt-edit · prefix | hit-ratio · reads-vs-writes · append · unchanged | Watch cache hit ratio and read/write tokens; add mid-conversation instructions as later messages so the cached prefix stays intact. | Trap: editing the system prompt in place or blaming traffic. |
| ◆ breaker · backlog · 429 · queue | circuit · backpressure · cap · degrade | Stop calling failing dependencies, bound queues, shed by priority, cap concurrency at the limit, and degrade gracefully. | Trap: longer timeouts, unlimited queues or tight retry loops. |
| ◆ remote-MCP · gateway · versions · migration | OAuth · scopes · golden-set · progressive | Remote MCP uses Streamable HTTP with OAuth and scopes; gateways centralise identity, quotas and routing; migrate with both-model regression and staged rollout. | Trap: shared static tokens or switching all traffic at once. |
| ◆ exact-codes · wrong-answer · retrieval · stage | BM25 · rerank · stage-check · groundedness | Hybrid keyword plus embedding search with reranking; diagnose indexed, ranked, in-prompt, then generation; score retrieval and groundedness separately. | Trap: tuning only the generation prompt. |
| ◆ judge · upgrade · scores-jump · live | pin · recalibrate · rebaseline · randomise | Pin the judge version, recalibrate on human labels, rebaseline; for live quality randomise users and compare predefined metrics. | Trap: reading higher judge scores as improvement. |
| ◆ sandbox · red-team · key · shadow-review | isolate · scenarios · federation · calibrate | Isolate code and web access, red-team from the threat model, use workload identity not static keys, and shadow AI review before gating merges. | Trap: prompt-only defences or day-one merge gating. |
| ◆ judge · barely-correlates · 96%-vs-78% · variance | held-out · rubric · slices · repeat | Keep a held-out set that is never tuned on; give the judge a specific rubric calibrated to human labels; grade tool trajectories and per-field extraction; compare repeated runs against variance and track per-slice results. | Trap: score on the tuning set, ship on one lucky run, or trust an aggregate. |
| ◆ 429 · duplicate-orders · not-found · conflict | backoff · idempotency · abstain · version | Backoff with jitter and a concurrency cap; idempotency keys for side effects; answer only from retrieved passages with a not-found path; carry version and date metadata; tested fallback; custom_id for batch joins. | Trap: retry instantly, prompt the model not to repeat, or retrieve more. |
| ◆ subagent · timeout · loop · single-agent | partial · compact · caps · sequential | Keep valid subagent results and retry narrowly; return compact structured results; enforce depth, step and spend limits in code; prefer one agent for sequential, shared-context work. | Trap: restart everything, pass full transcripts, or rely on a prompt to stop loops. |
| ◆ trace · max_tokens-spike · silent · drift | trace-ID · percentiles · stop_reason · sampling | Propagate one trace ID through model and tool calls; watch latency percentiles, tokens, cache ratio, tool errors and stop_reason by prompt version; sample live traffic for grading. | Trap: average latency only, or evaluate only before launch. |
| ◆ hidden-text · file-path · SQL · abuse | untrusted · least-privilege · validate · caps | Retrieved content is data; restrict tools; validate model-generated arguments in code; use read-only roles; enforce approval for destructive actions; rate-limit and cap spend outside the model. | Trap: a prompt line as the only control. |
| ◆ regression · rollback · repeated-call · two-changes | mitigate · replay · trace · isolate | Roll back the versioned prompt first; replay captured inputs across prompt and model combinations; read the trace for arguments and returned errors. | Trap: investigate before mitigating, or change several things at once. |
| ◆ CI · twenty-agents · lint · cost-tracking | headless · branch-protection · hooks · run-records | Non-interactive mode with structured output, limited tools and turn caps; one worktree per session; protected branches with CI and review; shared hooks; per-run records centrally. | Trap: shared admin credentials, direct pushes, manual terminal review. |
| ◆ nightly · 500k · first-token · cache | batches · cheaper-tier · streaming · prefix | Message Batches for non-urgent bulk work with the cheapest tier that passes the golden set; stream for time to first token; keep a stable prefix for caching. | Trap: largest model in real time, or thinking everywhere. |
| change · API · control · engineering | Revoke · rotate · remove · active | Revoke and rotate it, remove it from active history where possible, and move secrets to managed configuration. This is preferred because it addresses the stated requirement with explicit controls and predictable behavior. | Trap: Rely on a prompt-only instruction and leave enforcement or validation to the model |
| change · provider · engineering · lead | Verify · provider-specific · identifiers · feature | Verify provider-specific model identifiers, feature support, limits, authentication and operational behavior. This is preferred because it addresses the stated requirement with explicit controls and predictable behavior. | Trap: Rely on a prompt-only instruction and leave enforcement or validation to the model |
| change · tool_use · blocks · engineering | Validate · permitted · correlate · preserve | Validate and execute each permitted call, correlate each result and preserve the protocol sequence. This is preferred because it addresses the stated requirement with explicit controls and predictable behavior. | Trap: Skip instrumentation and accept the result if the response appears plausible |
| test · senior · engineer · reviewing | Isolate · cause · output · bad | Isolate whether the cause is model output, bad tool data, incorrect parameters, truncation or orchestration. This is preferred because it addresses the stated requirement with explicit controls and predictable behavior. | Trap: Rely on a prompt-only instruction and leave enforcement or validation to the model |
| test · behavior · senior · engineer | explicit · constraints · evaluation · set | Use examples, explicit constraints and an evaluation set that covers representative edge cases. This is preferred because it addresses the stated requirement with explicit controls and predictable behavior. | Trap: Rely on a prompt-only instruction and leave enforcement or validation to the model |
| test · vague · senior · engineer | Ask · targeted · questions · reproduce | Ask targeted questions, reproduce, inspect traces and isolate the smallest failing layer. This is preferred because it addresses the stated requirement with explicit controls and predictable behavior. | Trap: Retry or repeat the operation without classifying the failure or checking side effects |

## How to use this map

1. Read the trigger and identify the requirement or failure mode in the scenario.
2. Recall the answer keywords before looking at the explanation.
3. State why the answer works using the reason column.
4. Eliminate the trap because it conflicts with the scenario or source explanation.

## Source coverage

- Question bank: `questionBank_claude_developer_professional.js`
- Questions in source bank: **175**
- Consolidated recall cards: **31**
- Recall cards are representative study aids derived from the supplied question bank, not an official exam blueprint.

---

This professional practice guide extends the simulator's **Claude Certified Developer – Foundations** guide. The image above intentionally reuses the foundation reference graphic; the professional assessment is a separate, deeper 175-question practice bank.

## Practice exam format
- **175 professional-level practice MCQs** in the simulator bank.
- Questions emphasize API integration, production software engineering, agent-loop implementation, Claude Code workflows, context/output handling, security and evaluation, plus observability, incident response, cost and latency, and agent fleet operations.
- This is a preparation resource, not an official Anthropic exam or a claim about live exam item count, scoring, price or blueprint. The eight domain names below come from a candidate score report; weights and the official blueprint were not independently verified.

## Domain coverage
1. Claude API mechanics and integration — stateless Messages API, streaming, multimodal input, batching, truncation, provider integration and request lifecycle.
2. Software engineering and application design — retries, idempotency, validation, concurrency, secrets, auditability, contracts and deployment.
3. Agents and workflow implementation — stop reasons, tool protocol, approval, state, bounded loops, subagents and recovery.
4. Claude Code engineering workflows — project guidance, headless CI, Plan mode, Skills, path-specific rules, review and safe execution.
5. Prompt, context and output handling — structured output, untrusted content, context pruning, evidence, caching and unknown values.
6. Security, safety and evaluation — injection defense, server-side authorization, data minimization, least privilege, regression evals and trace diagnosis.

## Score-report domains (CCDV-P)
The Developer Professional score report groups results into eight domains. The Revision priorities table above maps each to practice questions.
1. Advanced Agent Architecture and Orchestration
2. Production Integration, Reliability, and Knowledge Grounding
3. Observability and Production Monitoring
4. Advanced Debugging and Incident Response
5. Evaluation Engineering and Quality Assurance
6. Cost and Latency Optimization at Scale
7. Runtime Guardrails and Production Security
8. Agent Fleet Operations for Software Delivery

The bank's six question categories (above) are a different grouping, so a domain's questions are spread across categories; use the ID lists, not the category filter, to drill a domain.

## Professional exam approach
- Treat model output as untrusted input until validated.
- Keep authorization, transaction rules and side-effect controls in application code.
- Classify failures before retrying; use bounded backoff for transient failures and idempotency for writes.
- Inspect stop reasons, tool-use correlation, truncation and usage metadata.
- Test realistic edge cases and operational failure paths, not only happy-path prompts.

## Original simulator questions
Questions 1–60 are the original simulator scenarios. The earlier 150-question set repeated them (60 distinct scenarios, 90 repeats), so the repeats were removed and ids renumbered. Ids are stable and may have gaps: 65 and 94 were later removed as verbatim repeats of Foundations questions (CCAR-F 267 and 53), and the generic distractors in questions 1–60 were replaced with scenario-specific ones.

## Revision questions
Questions 61–98 were added as targeted revision drills (see the Revision priorities table). They use the same schema as the rest of the bank.

## Additional scenario questions
Questions 99–113 are extra scenario questions on topics the earlier bank covered thinly: coordinator state ownership, external scratchpads, LLM-judge bias, deployment surface, circuit breakers, context management for long runs, model version pinning, MCP token passthrough and supply-chain risk, canary releases, PII-safe logging and citations. They are original practice questions, not live exam items.

## Blueprint-coverage questions
Questions 114–177 fill gaps against the eight score-report domains, in order: agent architecture (114–117), integration, reliability and grounding (118–123), observability (124–127), debugging and incident response (128–130), evaluation engineering (131–137), cost and latency (138–139), runtime guardrails and security (140–143) and agent fleet operations (144–147). Questions 148–177 were added after auditing the Developer Professional exam guide v1.0: its three official sample questions (148–150) and blueprint skills that had zero or one question (circuit breakers, backpressure, remote MCP authentication, gateways, hybrid search and retrieval-stage diagnosis, cache diagnostics, judge drift, online evaluation, cost forecasting, sandboxing, guardrail tuning, red-teaming, workload identity, AI code review in shadow mode and organisation-wide configuration). Evaluation and integration/grounding have the most questions because they scored lowest (29% and 33%). Domain names come from the score report; no official blueprint was available, so treat the mapping as a study aid. Original practice questions, not live exam items.

## Simulator



Select **Claude Certified Developer – Professional** from the portal. The bank uses the existing simulator question schema and is loaded by `exam.html` through `js/questionBank_claude_developer_professional.js`.

## Relationship to Foundations
Use `claude_developer_readme.md` for the foundation-level reference notes. This professional guide builds on the same core concepts and reuses the foundation PNG rather than duplicating image assets.
