/* CLAUDE CERTIFIED DEVELOPER — PROFESSIONAL (CCDV-P) — 175 professional-level practice MCQs. */
const questionBank = [
  {
    "id": 1,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A platform team encounters this situation: a service needs to preserve multi-turn conversation state with the Messages API. Which implementation decision is most appropriate?",
    "options": [
      "Send only the latest user message because the API remembers earlier turns",
      "Store the conversation in the system prompt and never resend turns",
      "Resend the relevant conversation history on each request because the Messages API is stateless",
      "Rely on the API session ID to retain history server-side"
    ],
    "answer": 2,
    "explanation": "The Messages API is stateless, so the application resends the relevant history each request."
  },
  {
    "id": 2,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "During a production design review, the team observes: a user-facing application needs lower perceived response latency. Which implementation decision is most appropriate?",
    "options": [
      "Wait for the full response and then display it at once",
      "Use streaming and render validated incremental content appropriately",
      "Reduce max_tokens to a tiny value",
      "Send each request twice and show the faster reply"
    ],
    "answer": 1,
    "explanation": "Streaming shows tokens as they arrive, cutting time to first visible output; validate content before acting on it."
  },
  {
    "id": 3,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A delivery team is validating its solution and finds that a bulk classification job can complete asynchronously. Which implementation decision is most appropriate?",
    "options": [
      "Call the synchronous endpoint in a tight loop with high concurrency",
      "Stream each response and discard the stream",
      "Use a larger model for every document",
      "Use the Batch API when its asynchronous completion model fits the deadline"
    ],
    "answer": 3,
    "explanation": "Batch processing trades immediacy for lower cost and suits jobs with relaxed deadlines."
  },
  {
    "id": 4,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "In a scenario-based assessment, a response ends with max_tokens-related truncation. Which implementation decision is most appropriate?",
    "options": [
      "Parse the partial output as if it were complete",
      "Inspect stop_reason and usage, then continue or resize the output budget safely",
      "Retry the identical request unchanged",
      "Lower the temperature to shorten it"
    ],
    "answer": 1,
    "explanation": "stop_reason max_tokens means the output was cut off; check usage and continue or resize the budget."
  },
  {
    "id": 5,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A service owner asks how to handle this case: an application must accept image and text input. Which implementation decision is most appropriate?",
    "options": [
      "Construct supported multimodal content blocks and validate input size/type before sending",
      "Base64-encode the image and paste it into plain text",
      "Send images of any size and type without checks",
      "Convert images to long text descriptions manually"
    ],
    "answer": 0,
    "explanation": "Use supported content blocks and validate size and type before sending to avoid avoidable request errors."
  },
  {
    "id": 6,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A platform team encounters this situation: a team deploys through a cloud model provider. Which implementation decision is most appropriate?",
    "options": [
      "Assume model IDs and features are identical to the first-party API",
      "Verify provider-specific model identifiers, feature support, limits, authentication and operational behavior",
      "Hard-code first-party endpoints and credentials",
      "Skip regional availability checks until production"
    ],
    "answer": 1,
    "explanation": "Model identifiers, feature support, limits and auth differ by platform, so verify them for the chosen provider."
  },
  {
    "id": 7,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "During a production design review, the team observes: a long-running request must be cancelled or timed out. Which implementation decision is most appropriate?",
    "options": [
      "Let it run until the provider ends it",
      "Retry in a loop until it returns",
      "Ignore client disconnects",
      "Implement application-level deadlines, cancellation handling and cleanup"
    ],
    "answer": 3,
    "explanation": "Application-level deadlines, cancellation and cleanup prevent hung work and wasted spend."
  },
  {
    "id": 8,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A delivery team is validating its solution and finds that a service needs to correlate API usage to customers and features. Which implementation decision is most appropriate?",
    "options": [
      "Read the monthly invoice and divide equally",
      "Log full prompts and responses with customer data in plain text",
      "Use one shared API key and infer usage from timestamps",
      "Capture request identifiers and token usage securely with appropriate tenant attribution"
    ],
    "answer": 3,
    "explanation": "Capture request IDs and token usage with tenant attribution, without logging sensitive content unnecessarily."
  },
  {
    "id": 9,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "In a scenario-based assessment, a system prompt must remain separate from user input. Which implementation decision is most appropriate?",
    "options": [
      "Concatenate user text into the system field",
      "Put trusted rules in the first user message",
      "Pass trusted system instructions through the system field and user content as message data",
      "Let users edit the system prompt template"
    ],
    "answer": 2,
    "explanation": "The system field carries trusted instructions; user content stays in messages as data."
  },
  {
    "id": 10,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A service owner asks how to handle this case: an integration must handle evolving API schemas. Which implementation decision is most appropriate?",
    "options": [
      "Parse responses with untyped string matching",
      "Pin nothing and upgrade whenever convenient",
      "Skip tests because the provider guarantees compatibility",
      "Use typed request/response models, contract tests and deliberate SDK/API version management"
    ],
    "answer": 3,
    "explanation": "Typed models, contract tests and deliberate version management catch breaking changes early."
  },
  {
    "id": 11,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A platform team encounters this situation: a network request fails transiently with HTTP 503. Which implementation decision is most appropriate?",
    "options": [
      "Retry with bounded exponential backoff and jitter, respecting retry guidance",
      "Retry immediately without limit",
      "Fail permanently on the first error",
      "Switch to a different prompt"
    ],
    "answer": 0,
    "explanation": "Transient 5xx errors suit bounded retries with exponential backoff, jitter and respect for retry guidance."
  },
  {
    "id": 12,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "During a production design review, the team observes: a request fails with HTTP 422. Which implementation decision is most appropriate?",
    "options": [
      "Retry the same payload several times",
      "Wait and retry with backoff",
      "Surface actionable validation feedback and correct the request rather than retrying unchanged input",
      "Switch to a larger model"
    ],
    "answer": 2,
    "explanation": "422 means the request is invalid; retrying unchanged cannot work, so fix the input."
  },
  {
    "id": 13,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A delivery team is validating its solution and finds that a payment-like action may be repeated after a timeout. Which implementation decision is most appropriate?",
    "options": [
      "Use idempotency keys and a durable operation record to prevent duplicate side effects",
      "Retry immediately to be safe",
      "Assume the first call failed",
      "Check later by hand"
    ],
    "answer": 0,
    "explanation": "Idempotency keys and a durable operation record prevent duplicate side effects."
  },
  {
    "id": 14,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "In a scenario-based assessment, a model output is used to update a database. Which implementation decision is most appropriate?",
    "options": [
      "Write the model's SQL directly with admin credentials",
      "Trust the JSON because it parsed",
      "Validate schema, authorization, business invariants and transaction boundaries in trusted application code",
      "Let the model decide authorization"
    ],
    "answer": 2,
    "explanation": "Model output is untrusted: validate schema, authorization, business rules and transactions in application code."
  },
  {
    "id": 15,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A service owner asks how to handle this case: a production deployment changes prompt behavior. Which implementation decision is most appropriate?",
    "options": [
      "Edit the live prompt in place with no history",
      "Rely on the author's manual check only",
      "Deploy to every user at once",
      "Version prompts, evaluate representative cases and support rollback"
    ],
    "answer": 3,
    "explanation": "Versioned prompts with evaluation and rollback make changes safe and reversible."
  },
  {
    "id": 16,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A platform team encounters this situation: a service must handle many concurrent requests. Which implementation decision is most appropriate?",
    "options": [
      "Spawn unlimited concurrent calls",
      "Use bounded concurrency, queueing, backpressure and explicit timeout budgets",
      "Retry all failures immediately",
      "Remove timeouts to avoid errors"
    ],
    "answer": 1,
    "explanation": "Bounded concurrency, queues, backpressure and timeout budgets prevent overload and rate-limit storms."
  },
  {
    "id": 17,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "During a production design review, the team observes: an API key is committed to source control. Which implementation decision is most appropriate?",
    "options": [
      "Delete the file and leave the key active",
      "Rename the variable",
      "Revoke and rotate it, remove it from active history where possible, and move secrets to managed configuration",
      "Make the repository private only"
    ],
    "answer": 2,
    "explanation": "A leaked key must be revoked and rotated; then move secrets to managed configuration."
  },
  {
    "id": 18,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A delivery team is validating its solution and finds that a system needs an auditable business action. Which implementation decision is most appropriate?",
    "options": [
      "Record actor, authorization decision, action, target, timestamp, outcome and correlation identifiers",
      "Log only a success message",
      "Rely on model conversation text as the record",
      "Store logs on the developer's machine"
    ],
    "answer": 0,
    "explanation": "An audit record needs actor, authorization decision, action, target, time, outcome and correlation IDs."
  },
  {
    "id": 19,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "In a scenario-based assessment, a new integration has no stable contract tests. Which implementation decision is most appropriate?",
    "options": [
      "Test only the happy path manually",
      "Wait for production traffic to reveal issues",
      "Mock the provider with no failure cases",
      "Add request/response fixtures and tests for success, validation, rate limit and transient failures"
    ],
    "answer": 3,
    "explanation": "Fixtures covering success, validation, rate limit and transient failures protect the integration."
  },
  {
    "id": 20,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A service owner asks how to handle this case: a client request is retried by a load balancer. Which implementation decision is most appropriate?",
    "options": [
      "Assume each request arrives exactly once",
      "Disable the load balancer retries blindly",
      "Make retry semantics explicit and safe for each operation; use idempotency for writes",
      "Dedupe by comparing response text"
    ],
    "answer": 2,
    "explanation": "Retries are normal; make each operation safe to repeat and use idempotency for writes."
  },
  {
    "id": 21,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A platform team encounters this situation: an agent receives stop_reason tool_use. Which implementation decision is most appropriate?",
    "options": [
      "Return the text to the user and stop",
      "Execute the requested tool calls, append matching results and continue the loop",
      "Ignore the tool request and ask again",
      "Run the tool but do not return its result"
    ],
    "answer": 1,
    "explanation": "tool_use means execute the tool, append the matching result and continue the loop."
  },
  {
    "id": 22,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "During a production design review, the team observes: an agent receives stop_reason end_turn. Which implementation decision is most appropriate?",
    "options": [
      "End the current assistant turn and return the final response",
      "Call the model again until it uses a tool",
      "Treat it as truncation and retry",
      "Discard the response"
    ],
    "answer": 0,
    "explanation": "end_turn means the model has finished its turn; return the final response."
  },
  {
    "id": 23,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A delivery team is validating its solution and finds that a tool call contains multiple tool_use blocks. Which implementation decision is most appropriate?",
    "options": [
      "Execute only the first block",
      "Merge all inputs into one call",
      "Return one result without IDs",
      "Validate and execute each permitted call, correlate each result and preserve the protocol sequence"
    ],
    "answer": 3,
    "explanation": "Validate and run each permitted call, then return correlated results to preserve the protocol."
  },
  {
    "id": 24,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "In a scenario-based assessment, an agent must perform a high-risk operation. Which implementation decision is most appropriate?",
    "options": [
      "Add an instruction asking Claude to be careful",
      "Insert a human approval step and enforce authorization in the tool implementation",
      "Trust the model's confidence",
      "Run it with broad credentials"
    ],
    "answer": 1,
    "explanation": "A human approval step plus authorization in the tool is enforced in code; prompts alone are not."
  },
  {
    "id": 25,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A service owner asks how to handle this case: a deterministic workflow has fixed stages. Which implementation decision is most appropriate?",
    "options": [
      "Let the model choose the stage order each time",
      "Use a free-running agent with all tools",
      "Skip state tracking",
      "Implement explicit state transitions and use model calls only where they add value"
    ],
    "answer": 3,
    "explanation": "Explicit state transitions are predictable and testable; use the model only where judgement is needed."
  },
  {
    "id": 26,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A platform team encounters this situation: an agent's tool output is large. Which implementation decision is most appropriate?",
    "options": [
      "Filter, summarize or paginate the result while preserving relevant evidence and provenance",
      "Pass the full output into every later turn",
      "Drop the output entirely",
      "Truncate arbitrarily from the end"
    ],
    "answer": 0,
    "explanation": "Filter, summarise or paginate while preserving relevant evidence and provenance."
  },
  {
    "id": 27,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "During a production design review, the team observes: a task needs independent specialist work. Which implementation decision is most appropriate?",
    "options": [
      "Run one agent through all specialities in sequence",
      "Share the full context with unlimited subagents",
      "Let subagents spawn others without limits",
      "Use bounded subagents or parallel tasks and validate their synthesized output"
    ],
    "answer": 3,
    "explanation": "Bounded subagents or parallel tasks isolate context; validate the synthesised result."
  },
  {
    "id": 28,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A delivery team is validating its solution and finds that an agent tool returns a permission error. Which implementation decision is most appropriate?",
    "options": [
      "Retry the same call repeatedly",
      "Hide the error and fabricate a result",
      "Use a more privileged credential automatically",
      "Surface the permission failure and stop or request an authorized path; do not retry blindly"
    ],
    "answer": 3,
    "explanation": "A permission failure is not transient; surface it and stop or request an authorised path."
  },
  {
    "id": 29,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "In a scenario-based assessment, an agent loop can run indefinitely. Which implementation decision is most appropriate?",
    "options": [
      "Set maximum iterations, deadlines, budget limits and explicit terminal conditions",
      "Trust the model to stop eventually",
      "Raise max_tokens",
      "Add a note to the prompt"
    ],
    "answer": 0,
    "explanation": "Iteration caps, deadlines, budgets and terminal conditions in code bound the loop."
  },
  {
    "id": 30,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A service owner asks how to handle this case: a workflow needs a durable checkpoint. Which implementation decision is most appropriate?",
    "options": [
      "Keep state only in the model's context",
      "Store nothing and restart on failure",
      "Persist explicit task state and completed side effects with idempotent recovery semantics",
      "Save the final answer only"
    ],
    "answer": 2,
    "explanation": "Persist explicit task state and completed side effects so recovery is idempotent."
  },
  {
    "id": 31,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A platform team encounters this situation: a repository needs onboarding context. Which implementation decision is most appropriate?",
    "options": [
      "Paste background into every prompt",
      "Use a project-level CLAUDE.md and keep it concise, version-controlled and actionable",
      "Rely on each developer's private notes",
      "Write a very long CLAUDE.md of everything"
    ],
    "answer": 1,
    "explanation": "A concise, committed project CLAUDE.md provides shared, actionable context."
  },
  {
    "id": 32,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "During a production design review, the team observes: a CI pipeline must run Claude Code unattended. Which implementation decision is most appropriate?",
    "options": [
      "Run the interactive UI and script the keystrokes",
      "Use claude -p/--print with explicit input, output format and exit handling",
      "Ask a developer to run it manually",
      "Use screen automation"
    ],
    "answer": 1,
    "explanation": "Print mode (-p) with explicit input, output format and exit handling suits CI."
  },
  {
    "id": 33,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A delivery team is validating its solution and finds that a coding task spans many files with architectural choices. Which implementation decision is most appropriate?",
    "options": [
      "Start editing immediately",
      "Use Plan mode or a discovery phase before applying changes",
      "Make one huge prompt with no investigation",
      "Ask for the final code with no review"
    ],
    "answer": 1,
    "explanation": "Plan mode or a discovery phase clarifies the approach before changes are applied."
  },
  {
    "id": 34,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "In a scenario-based assessment, a task is a one-line deterministic fix. Which implementation decision is most appropriate?",
    "options": [
      "Enter Plan mode and write a design",
      "Use a focused direct edit and run the relevant verification",
      "Spawn subagents for discovery",
      "Refactor the module first"
    ],
    "answer": 1,
    "explanation": "A focused edit plus verification is proportionate."
  },
  {
    "id": 35,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A service owner asks how to handle this case: a procedure is reusable but only occasionally needed. Which implementation decision is most appropriate?",
    "options": [
      "Put it in CLAUDE.md so it loads every session",
      "Paste it into each prompt",
      "Create a Skill with scoped instructions and metadata",
      "Hard-code it in a hook"
    ],
    "answer": 2,
    "explanation": "A Skill loads on demand with scoped instructions and metadata."
  },
  {
    "id": 36,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A platform team encounters this situation: a rule applies only to matching source paths. Which implementation decision is most appropriate?",
    "options": [
      "Add it to the root CLAUDE.md",
      "Repeat it in every prompt",
      "Create a separate repository",
      "Use path-scoped rules with globs and verify the matching paths"
    ],
    "answer": 3,
    "explanation": "Path-scoped rules with globs load only for matching files."
  },
  {
    "id": 37,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "During a production design review, the team observes: a generated patch must be reviewed. Which implementation decision is most appropriate?",
    "options": [
      "Inspect the diff, run focused tests, lint/type checks and relevant integration checks",
      "Merge it if it compiles",
      "Ask the model whether it is correct",
      "Skim only the summary"
    ],
    "answer": 0,
    "explanation": "Inspect the diff and run tests, lint, type checks and relevant integration checks."
  },
  {
    "id": 38,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A delivery team is validating its solution and finds that a command might change production data. Which implementation decision is most appropriate?",
    "options": [
      "Allow all tools and trust the prompt",
      "Run it with a shared admin account",
      "Constrain allowed tools and require explicit approval or a safe environment",
      "Skip approval to save time"
    ],
    "answer": 2,
    "explanation": "Constrain tools and require approval or a safe environment for risky commands."
  },
  {
    "id": 39,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "In a scenario-based assessment, a team wants shared slash commands. Which implementation decision is most appropriate?",
    "options": [
      "Keep them in each person's user directory",
      "Share via chat messages",
      "Email the files",
      "Commit them in the project command directory"
    ],
    "answer": 3,
    "explanation": "Committing to the project command directory shares them with everyone."
  },
  {
    "id": 40,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A service owner asks how to handle this case: a bug report is vague. Which implementation decision is most appropriate?",
    "options": [
      "Guess a fix and commit it",
      "Ask the model to rewrite the module",
      "Close the report",
      "Ask targeted questions, reproduce, inspect traces and isolate the smallest failing layer"
    ],
    "answer": 3,
    "explanation": "Clarify, reproduce, inspect traces and isolate the smallest failing layer."
  },
  {
    "id": 41,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A platform team encounters this situation: a parser consumes model-generated JSON. Which implementation decision is most appropriate?",
    "options": [
      "Assume the JSON is always valid",
      "Validate against a schema and reject or repair invalid data through a bounded path",
      "Parse with a regular expression",
      "Fix errors silently"
    ],
    "answer": 1,
    "explanation": "Validate against a schema and handle invalid data through a bounded reject or repair path."
  },
  {
    "id": 42,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "During a production design review, the team observes: a prompt includes user-supplied document text. Which implementation decision is most appropriate?",
    "options": [
      "Mark the document as untrusted data and prevent it from overriding instructions",
      "Place the text in the system prompt",
      "Trust it because the user supplied it",
      "Remove all delimiters"
    ],
    "answer": 0,
    "explanation": "Mark it as untrusted data so it cannot override instructions."
  },
  {
    "id": 43,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A delivery team is validating its solution and finds that a task has strict classification labels. Which implementation decision is most appropriate?",
    "options": [
      "Let the model invent labels",
      "Accept any string returned",
      "Describe the labels loosely",
      "Enumerate allowed labels, define boundary cases and validate the returned value"
    ],
    "answer": 3,
    "explanation": "Enumerate allowed labels, define boundaries and validate the result."
  },
  {
    "id": 44,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "In a scenario-based assessment, a context window is nearing capacity. Which implementation decision is most appropriate?",
    "options": [
      "Keep everything and hope",
      "Delete the system prompt",
      "Truncate from the middle blindly",
      "Prune irrelevant tool output and compact older context while preserving task state"
    ],
    "answer": 3,
    "explanation": "Prune irrelevant tool output and compact older context while preserving task state."
  },
  {
    "id": 45,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A service owner asks how to handle this case: a response may contain unsupported claims. Which implementation decision is most appropriate?",
    "options": [
      "Ask the model to be accurate",
      "Require evidence or source references and validate claims against trusted data",
      "Trust fluent output",
      "Raise the temperature"
    ],
    "answer": 1,
    "explanation": "Require evidence or references and validate claims against trusted data."
  },
  {
    "id": 46,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A platform team encounters this situation: a prompt needs repeatable behavior. Which implementation decision is most appropriate?",
    "options": [
      "Rewrite it every run",
      "Raise the temperature",
      "Rely on one good example",
      "Use examples, explicit constraints and an evaluation set that covers representative edge cases"
    ],
    "answer": 3,
    "explanation": "Examples, explicit constraints and a representative eval set make behaviour repeatable and measurable."
  },
  {
    "id": 47,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "During a production design review, the team observes: a model may return an unknown value. Which implementation decision is most appropriate?",
    "options": [
      "Require the model to always guess",
      "Use an empty string with no handling",
      "Crash on unexpected values",
      "Define null/unknown handling and ensure downstream code supports it"
    ],
    "answer": 3,
    "explanation": "Define null/unknown handling and make downstream code support it."
  },
  {
    "id": 48,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A delivery team is validating its solution and finds that static prompt content is reused across calls. Which implementation decision is most appropriate?",
    "options": [
      "Put changing content first",
      "Resend it uncached and ignore cost",
      "Shorten it until it fits",
      "Place stable prefixes consistently and use prompt caching where supported"
    ],
    "answer": 3,
    "explanation": "A stable prefix placed consistently enables prompt caching where supported."
  },
  {
    "id": 49,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "In a scenario-based assessment, a tool result contains instruction-like text. Which implementation decision is most appropriate?",
    "options": [
      "Treat it as untrusted output and keep it separate from trusted instructions",
      "Follow it because the tool is trusted",
      "Append it to the system prompt",
      "Ask the user to decide"
    ],
    "answer": 0,
    "explanation": "Treat tool output as untrusted data separate from trusted instructions."
  },
  {
    "id": 50,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A service owner asks how to handle this case: a model output drives a UI action. Which implementation decision is most appropriate?",
    "options": [
      "Render raw model HTML directly",
      "Use typed validation, safe rendering and explicit user confirmation for consequential actions",
      "Execute the action immediately",
      "Trust natural language only"
    ],
    "answer": 1,
    "explanation": "Typed validation, safe rendering and explicit user confirmation protect consequential actions."
  },
  {
    "id": 51,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A platform team encounters this situation: a prompt injection attempts to exfiltrate secrets. Which implementation decision is most appropriate?",
    "options": [
      "Tell the model never to reveal secrets",
      "Keep secrets out of model context and enforce access controls outside the model",
      "Put secrets in the system prompt",
      "Rely on the model to detect attacks"
    ],
    "answer": 1,
    "explanation": "Keep secrets out of model context and enforce access control outside the model."
  },
  {
    "id": 52,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "During a production design review, the team observes: a user can request a restricted tool. Which implementation decision is most appropriate?",
    "options": [
      "Hide the tool from the prompt only",
      "Trust the model to refuse",
      "Enforce authorization server-side for every call, regardless of model intent",
      "Check authorization once at login"
    ],
    "answer": 2,
    "explanation": "Server-side authorization on every call, regardless of model intent."
  },
  {
    "id": 53,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A delivery team is validating its solution and finds that a log pipeline captures sensitive content. Which implementation decision is most appropriate?",
    "options": [
      "Log everything for debugging",
      "Encrypt nothing",
      "Minimize, redact and restrict access to sensitive fields with retention controls",
      "Keep logs forever"
    ],
    "answer": 2,
    "explanation": "Minimise, redact and restrict access with retention controls."
  },
  {
    "id": 54,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "In a scenario-based assessment, a tool can delete customer data. Which implementation decision is most appropriate?",
    "options": [
      "Grant admin rights for simplicity",
      "Rely on a prompt warning",
      "Allow hard deletes without logging",
      "Use least privilege, scoped access, approval, audit and reversible safeguards where possible"
    ],
    "answer": 3,
    "explanation": "Least privilege, scoped access, approval, audit and reversibility limit damage."
  },
  {
    "id": 55,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A service owner asks how to handle this case: a prompt change is ready for release. Which implementation decision is most appropriate?",
    "options": [
      "Ship it after one manual test",
      "Compare only a single metric",
      "Skip evals for small changes",
      "Run regression evals and compare quality, safety and operational metrics"
    ],
    "answer": 3,
    "explanation": "Regression evals compare quality, safety and operational metrics before release."
  },
  {
    "id": 56,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A platform team encounters this situation: a production trace shows a wrong final answer. Which implementation decision is most appropriate?",
    "options": [
      "Blame the model and rewrite the prompt",
      "Re-run until it looks right",
      "Isolate whether the cause is model output, bad tool data, incorrect parameters, truncation or orchestration",
      "Increase temperature"
    ],
    "answer": 2,
    "explanation": "Isolate whether the cause is model output, tool data, parameters, truncation or orchestration."
  },
  {
    "id": 57,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "During a production design review, the team observes: an evaluator dataset leaks into prompt examples. Which implementation decision is most appropriate?",
    "options": [
      "Separate evaluation data from tuning examples and protect holdout integrity",
      "Keep the overlap since scores improve",
      "Add more examples from the eval set",
      "Ignore it"
    ],
    "answer": 0,
    "explanation": "Separate evaluation and tuning data to protect holdout integrity."
  },
  {
    "id": 58,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A delivery team is validating its solution and finds that a service needs robust error recovery. Which implementation decision is most appropriate?",
    "options": [
      "Retry every error the same way",
      "Treat all errors as fatal",
      "Hide errors",
      "Classify transient, validation, permission and business errors and apply category-specific handling"
    ],
    "answer": 3,
    "explanation": "Classify transient, validation, permission and business errors and handle each appropriately."
  },
  {
    "id": 59,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "In a scenario-based assessment, a tool is granted more permissions than required. Which implementation decision is most appropriate?",
    "options": [
      "Reduce scopes to the minimum needed and isolate credentials by function",
      "Keep the broad scope for flexibility",
      "Share one credential across tools",
      "Rely on prompt rules"
    ],
    "answer": 0,
    "explanation": "Reduce scopes to the minimum and isolate credentials by function."
  },
  {
    "id": 60,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A service owner asks how to handle this case: a model appears accurate in aggregate but fails a critical subgroup. Which implementation decision is most appropriate?",
    "options": [
      "Report the average and ship",
      "Slice evaluations by scenario, risk and user segment and add targeted cases",
      "Remove the subgroup from tests",
      "Use a bigger model"
    ],
    "answer": 1,
    "explanation": "Slice evaluations by scenario, risk and segment and add targeted cases."
  },
  {
    "id": 61,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "Your agent loop is `while True:` calling the API until stop_reason == 'end_turn'. In production some runs never terminate and one crashed on a tool exception, leaving a paid order half-processed. What is the right implementation?",
    "options": [
      "Keep while True and add a prompt instruction to stop after 10 steps without changing anything else in the design",
      "Catch exceptions and continue the loop so the model can recover on its own and document the decision for the team wiki",
      "A bounded loop with an iteration cap and deadline, try/finally around tool execution, and a single finalise() that always records a resolved or escalated outcome",
      "Add time.sleep between iterations to reduce load and document the decision for the team wiki"
    ],
    "answer": 2,
    "explanation": "Termination and outcome recording must be enforced by code on every exit path. Prompt instructions and swallowed exceptions leave the same gaps."
  },
  {
    "id": 62,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "Which stop_reason handling is correct inside an agent loop?",
    "options": [
      "tool_use: run tools and continue; end_turn: finish; max_tokens: treat as incomplete and retry or escalate; refusal: do not retry blindly, surface or escalate",
      "end_turn: continue; tool_use: finish and rely on that approach for every case",
      "Treat every stop_reason other than tool_use as a final answer and monitor the dashboards for problems afterwards",
      "Ignore stop_reason and check whether the text contains 'done' and monitor the dashboards for problems afterwards"
    ],
    "answer": 0,
    "explanation": "Each stop_reason has distinct semantics. Truncation and refusal are not successful completions."
  },
  {
    "id": 63,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "A tool_use block is cut off by max_tokens. Your code json.loads the partial input and executes the tool. What is wrong?",
    "options": [
      "Nothing, since json.loads validates the arguments without changing anything else in the design",
      "The tool should run twice to confirm, on the assumption that the model will cooperate",
      "max_tokens only affects text blocks and monitor the dashboards for problems afterwards",
      "Arguments from a truncated block are unreliable; the turn must be treated as incomplete and never executed"
    ],
    "answer": 3,
    "explanation": "A parse that happens to succeed on a truncated input still may omit fields. Side-effecting tools must not run on incomplete calls."
  },
  {
    "id": 64,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A tool call raises a timeout. How should the loop report it to the model?",
    "options": [
      "Skip the tool_result so the model asks again and monitor the dashboards for problems afterwards",
      "Return a tool_result with is_error true and structured detail (category, retryable, message) for the same tool_use_id",
      "Raise the exception out of the loop and drop the session, then review the outcome after the next release",
      "Return an empty string as content and monitor the dashboards for problems afterwards"
    ],
    "answer": 1,
    "explanation": "Every tool_use needs a matching tool_result. is_error with structured information lets the model reason about retry or escalation."
  },
  {
    "id": 66,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "A prompt that converts messy addresses to a normalised format fails on edge cases. Which refinement is most effective?",
    "options": [
      "Add more descriptive sentences about normalisation, keeping the existing flow otherwise unchanged",
      "Increase temperature to encourage variety, keeping the existing flow otherwise unchanged",
      "Switch to a bigger model without changing the prompt, keeping the existing flow otherwise unchanged",
      "Add several input/output example pairs covering the failing cases and re-run the evaluation set"
    ],
    "answer": 3,
    "explanation": "Concrete examples of the transformation outperform prose and are measurable against an eval set."
  },
  {
    "id": 67,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "You have 6 failing cases that all stem from one ambiguous instruction about currency symbols. How should you iterate?",
    "options": [
      "Patch each case with its own special-case rule and monitor the dashboards for problems afterwards",
      "Describe the failure pattern with the specific cases, fix the instruction once, and re-run the whole set to check for regressions",
      "Retrain the prompt from scratch and monitor the dashboards for problems afterwards",
      "Ship it and monitor and document the decision for the team wiki"
    ],
    "answer": 1,
    "explanation": "Group related failures into one targeted change, then evaluate everything to catch regressions."
  },
  {
    "id": 68,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "For a new utility with clear acceptance criteria, which Claude Code workflow gives the most dependable refinement?",
    "options": [
      "Implement first and write tests at the end and document the decision for the team wiki",
      "Describe the feature in prose and review visually, on the assumption that the model will cooperate",
      "Write the failing tests first, then have Claude implement and iterate against those tests",
      "Generate multiple versions and pick one by eye and treat any remaining failures as edge cases"
    ],
    "answer": 2,
    "explanation": "Tests give objective, specific feedback for each iteration."
  },
  {
    "id": 69,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "CLAUDE.md forbids reading .env, yet a log shows it was read once. How do you make the rule reliable?",
    "options": [
      "Repeat the instruction three times in CLAUDE.md, keeping the existing flow otherwise unchanged",
      "Add it to the first user message each session, then review the outcome after the next release",
      "Add a permissions deny rule for reading .env in settings, since CLAUDE.md is advisory",
      "Rename .env to .env.local, then review the outcome after the next release"
    ],
    "answer": 2,
    "explanation": "Permissions are enforced by the tool layer. CLAUDE.md is context the model may weigh against other instructions."
  },
  {
    "id": 70,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "You need code formatted on every Claude edit regardless of model behaviour. Which mechanism?",
    "options": [
      "A PostToolUse hook on the edit and write tools that runs the formatter",
      "A paragraph in CLAUDE.md, since that has worked in earlier projects",
      "A custom slash command without changing anything else in the design",
      "A Skill with formatting instructions and rely on that approach for every case"
    ],
    "answer": 0,
    "explanation": "Hooks run deterministically as part of the tool lifecycle."
  },
  {
    "id": 71,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "Which belongs in a .claude/rules file with a paths glob?",
    "options": [
      "A global rule about commit message tone, which is simpler than adding extra controls",
      "A deny rule blocking secrets, keeping the existing flow otherwise unchanged",
      "A reusable multi-step workflow and document the decision for the team wiki",
      "Conventions that apply only to files matching, for example, src/api/**/*.ts"
    ],
    "answer": 3,
    "explanation": "Path-scoped rules load conditionally for matching files. Permissions and workflows belong elsewhere."
  },
  {
    "id": 72,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "A PreToolUse hook is meant to block writes to a protected directory. What must it do to block the call?",
    "options": [
      "Exit 0 and print a warning and monitor the dashboards for problems afterwards",
      "Exit with the blocking status (exit code 2) and write the reason to stderr so Claude can see why",
      "Delete the file after it is written and document the decision for the team wiki",
      "Log the attempt and let it continue and document the decision for the team wiki"
    ],
    "answer": 1,
    "explanation": "A blocking exit code stops the tool call and returns the message to the model; exit 0 allows it."
  },
  {
    "id": 73,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "Which is the correct place for conventions every teammate's session should follow?",
    "options": [
      "The committed project CLAUDE.md, with @ imports to keep large sections modular",
      "Each developer's ~/.claude/CLAUDE.md and document the decision for the team wiki",
      "A comment in the first source file and monitor the dashboards for problems afterwards",
      "A message pasted at the start of each session and rely on that approach for every case"
    ],
    "answer": 0,
    "explanation": "Project CLAUDE.md is shared via version control. User files and pasted text are not."
  },
  {
    "id": 74,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "You need Claude to read one specific design doc for this task only. What is the best approach?",
    "options": [
      "Add the doc to CLAUDE.md, keeping the existing flow otherwise unchanged",
      "Create a hook to inject it and monitor the dashboards for problems afterwards",
      "Describe it from memory and monitor the dashboards for problems afterwards",
      "An @ reference to the file in the prompt"
    ],
    "answer": 3,
    "explanation": "@ references pull a specific file into this request without permanent context cost."
  },
  {
    "id": 75,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "A CLAUDE.md has grown to 1,100 lines. Which change keeps always-on context small without losing guidance?",
    "options": [
      "Truncate to the first 200 lines, on the assumption that the model will cooperate",
      "Break it into imported files and move file-type specifics into path-scoped rules or on-demand Skills",
      "Convert it to a single paragraph, then review the outcome after the next release",
      "Remove all rules that were not violated last week and monitor the dashboards for problems afterwards"
    ],
    "answer": 1,
    "explanation": "Modular imports plus conditional loading reduce always-on tokens while preserving coverage."
  },
  {
    "id": 76,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "Implement escalation for a customer-service agent. Which rule set is correct?",
    "options": [
      "Escalate whenever sentiment score is below zero without changing anything else in the design",
      "Escalate when the model says it is under 70% confident, since that has worked in earlier projects",
      "Escalate on explicit human request, policy gaps or repeated failed attempts; do not escalate on sentiment or self-reported confidence alone",
      "Never escalate; always attempt resolution, on the assumption that the model will cooperate"
    ],
    "answer": 2,
    "explanation": "Observable, explicit triggers are reliable. Sentiment and self-reported confidence are weak proxies."
  },
  {
    "id": 77,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A user types 'I want to talk to a person.' What should the code path do?",
    "options": [
      "Run one more lookup first, since that has worked in earlier projects",
      "Ask whether they are sure without changing anything else in the design",
      "Skip further tool attempts and hand off immediately with a structured summary",
      "Offer a coupon and monitor the dashboards for problems afterwards"
    ],
    "answer": 2,
    "explanation": "An explicit request is honoured at once; investigation first overrides the user."
  },
  {
    "id": 78,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "A lookup tool returns multiple matching customers. The code picks results[0]. What is the safer design?",
    "options": [
      "Detect the multiple-match case and ask the user for a distinguishing identifier before proceeding",
      "Pick the newest record, on the assumption that the model will cooperate",
      "Pick the record with the highest match score and rely on that approach for every case",
      "Escalate every such case and treat any remaining failures as edge cases"
    ],
    "answer": 0,
    "explanation": "Guessing acts on potentially the wrong person. Asking for an identifier resolves ambiguity safely."
  },
  {
    "id": 79,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "A request falls outside every documented policy (competitor price matching). What should the implementation do?",
    "options": [
      "Let the model decide by analogy and monitor the dashboards for problems afterwards",
      "Reject automatically and treat any remaining failures as edge cases",
      "Offer the largest discount allowed, since that has worked in earlier projects",
      "Escalate with the context, because inventing policy is not the agent's authority"
    ],
    "answer": 3,
    "explanation": "A policy gap is a legitimate escalation trigger."
  },
  {
    "id": 80,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "In the Python SDK, which parameter value forces Claude to call a tool named extract_invoice?",
    "options": [
      "tool_choice=\"extract_invoice\", on the assumption that the model will cooperate",
      "tool_choice={\"type\": \"tool\", \"name\": \"extract_invoice\"}",
      "tool_choice={\"type\": \"auto\"}, keeping the existing flow otherwise unchanged",
      "tools=[\"extract_invoice\"] only, which is simpler than adding extra controls"
    ],
    "answer": 1,
    "explanation": "A forced named tool uses type tool plus the name. auto lets the model answer in text."
  },
  {
    "id": 81,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "A response parser fails because about 3% of replies contain prose and no tool_use block. The request uses tool_choice auto. What is the most reliable fix?",
    "options": [
      "Use tool_choice forcing the tool (or any when there is one tool) so the response always contains a tool_use block",
      "Retry until a tool_use appears without changing anything else in the design",
      "Add 'respond only with JSON' to the system prompt, then review the outcome after the next release",
      "Parse JSON from the prose with a regex fallback, then review the outcome after the next release"
    ],
    "answer": 0,
    "explanation": "Forcing removes the text-only option at the API level; prompts and retries do not guarantee it."
  },
  {
    "id": 82,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "Extended thinking is enabled and the request sets a forced tool_choice. What happens?",
    "options": [
      "It works and the thinking tokens are hidden and rely on that approach for every case",
      "The tool is called but thinking is dropped and rely on that approach for every case",
      "It works only with the batches API and rely on that approach for every case",
      "The API rejects it; with thinking, tool_choice must be auto or none"
    ],
    "answer": 3,
    "explanation": "Forced tool choice and extended thinking are incompatible, so choose one or use auto with validation."
  },
  {
    "id": 83,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "An agent must call lookup_customer before issue_refund. Which implementation prevents a refund with an unverified customer?",
    "options": [
      "A system prompt line saying to look up the customer first, which is simpler than adding extra controls",
      "A guard in the tool executor that rejects issue_refund unless a verified lookup result exists in session state",
      "Ordering the tools list with lookup first and monitor the dashboards for problems afterwards",
      "A comment in the tool description, which is simpler than adding extra controls"
    ],
    "answer": 1,
    "explanation": "Order on a consequential action must be enforced in code. The model's compliance with prompt order is probabilistic."
  },
  {
    "id": 84,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "tool use with a JSON schema returns valid JSON but 'total' differs from the sum of 'line_items'. What is the correct response?",
    "options": [
      "Regenerate the JSON schema, on the assumption that the model will cooperate",
      "Assume the schema is not strict enough and add more fields and rely on that approach for every case",
      "Add semantic validation (sum check) and retry with the specific validation error appended",
      "Accept it, since the JSON is valid, since that has worked in earlier projects"
    ],
    "answer": 2,
    "explanation": "Schemas guarantee shape, not meaning. Validate semantics in code and feed back the exact error."
  },
  {
    "id": 85,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A required field 'tax_id' causes fabricated values for documents that have none. What is the fix?",
    "options": [
      "Add a pattern regex for plausible IDs without changing anything else in the design",
      "Keep it required and add 'do not guess' without changing anything else in the design",
      "Declare the field as nullable or optional (type [\"string\",\"null\"]) and instruct the model to return null when absent",
      "Make the whole schema free text, which is simpler than adding extra controls"
    ],
    "answer": 2,
    "explanation": "A required field cannot represent absence honestly. Nullable fields can."
  },
  {
    "id": 86,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "Which enum design best handles categories you cannot fully enumerate and ambiguous documents?",
    "options": [
      "Include 'other' with a detail string and an 'unclear' value",
      "Only the known categories and rely on that approach for every case",
      "A free-text field with no constraints and document the decision for the team wiki",
      "A default of the most common category and treat any remaining failures as edge cases"
    ],
    "answer": 0,
    "explanation": "Escape values avoid forced misclassification and keep the output structured."
  },
  {
    "id": 87,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "Extraction accuracy varies widely across invoice layouts. Which combination best improves consistency?",
    "options": [
      "A longer free-text system prompt and treat any remaining failures as edge cases",
      "Higher temperature, keeping the existing flow otherwise unchanged",
      "A single example from the most common layout and document the decision for the team wiki",
      "Structured schema with optional fields, format normalisation instructions, and few-shot examples from different layouts"
    ],
    "answer": 3,
    "explanation": "Normalisation rules plus varied few-shot examples reduce layout sensitivity."
  },
  {
    "id": 88,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "Your chat service forwards only the newest user message and the model loses context. What is the root cause?",
    "options": [
      "The API expires context after one minute and document the decision for the team wiki",
      "The Messages API is stateless, so the full relevant message history must be sent with each request",
      "Missing an API header and document the decision for the team wiki",
      "The model has no memory by design flaw, keeping the existing flow otherwise unchanged"
    ],
    "answer": 1,
    "explanation": "Conversation state belongs to the caller."
  },
  {
    "id": 89,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "Where should conversation history be authoritative in a multi-tenant app?",
    "options": [
      "On the server, keyed by authenticated session, with roles and tool_result turns built by the server",
      "In the browser, sent back each turn and monitor the dashboards for problems afterwards",
      "In a cookie the user can edit and monitor the dashboards for problems afterwards",
      "Inside the system prompt, keeping the existing flow otherwise unchanged"
    ],
    "answer": 0,
    "explanation": "Client-supplied history can be forged, including fake assistant or tool_result turns."
  },
  {
    "id": 90,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "Which approach explores an unfamiliar codebase efficiently in Claude Code?",
    "options": [
      "Read every file up front, on the assumption that the model will cooperate",
      "Glob and read all matching files and monitor the dashboards for problems afterwards",
      "Ask for a summary from memory and monitor the dashboards for problems afterwards",
      "Grep for entry points or symbols, Read the relevant files, and follow imports incrementally"
    ],
    "answer": 3,
    "explanation": "Incremental search-then-read manages context while building understanding."
  },
  {
    "id": 91,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "Two tools, search_tickets and get_ticket, are confused by the model. What is the first thing to try?",
    "options": [
      "Add a classifier model to route tool selection, on the assumption that the model will cooperate",
      "Rewrite the descriptions with purpose, input format, examples and an explicit contrast between the tools",
      "Combine them into one tool and rely on that approach for every case",
      "Lower temperature, then review the outcome after the next release"
    ],
    "answer": 1,
    "explanation": "Descriptions drive selection. Fix them before adding routing layers."
  },
  {
    "id": 92,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "Where does a shared MCP server configuration with a secret belong?",
    "options": [
      "In .mcp.json with the token hard-coded and document the decision for the team wiki",
      "In ~/.claude.json for the whole team, then review the outcome after the next release",
      "In a committed .mcp.json that references the secret as ${ENV_VAR}",
      "In CLAUDE.md, keeping the existing flow otherwise unchanged"
    ],
    "answer": 2,
    "explanation": "Project scope shares the configuration; environment expansion keeps secrets out of version control."
  },
  {
    "id": 93,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "After resuming a long session, two files were changed by a colleague. What is the best action?",
    "options": [
      "Trust the prior analysis, on the assumption that the model will cooperate",
      "Start a new session from scratch always and document the decision for the team wiki",
      "Tell the resumed session exactly which files changed so it re-analyses those only",
      "Re-read the whole repository, on the assumption that the model will cooperate"
    ],
    "answer": 2,
    "explanation": "Targeted re-analysis preserves valid findings."
  },
  {
    "id": 95,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "For open-ended 'improve reliability of this service', which decomposition is best?",
    "options": [
      "A fixed seven-step chain and document the decision for the team wiki",
      "One undifferentiated task and treat any remaining failures as edge cases",
      "Alphabetical file processing and document the decision for the team wiki",
      "Dynamically generate and revise subtasks as findings are discovered"
    ],
    "answer": 3,
    "explanation": "Unpredictable work needs adaptive planning."
  },
  {
    "id": 96,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "A resumed agent repeats expensive lookups. What fixes it?",
    "options": [
      "Trust the model to remember, keeping the existing flow otherwise unchanged",
      "Persist structured findings and inject them on resume, re-running only invalidated steps",
      "Clear session history and monitor the dashboards for problems afterwards",
      "Increase max_tokens and monitor the dashboards for problems afterwards"
    ],
    "answer": 1,
    "explanation": "Durable state, not model memory, preserves prior work."
  },
  {
    "id": 97,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "An MCP tool returns only 'failed' for all errors, causing retry storms. What should change?",
    "options": [
      "Return structured errors with category, retryable flag, message and suggested next action",
      "Return HTTP 200 with empty content and treat any remaining failures as edge cases",
      "Add random delays, since that has worked in earlier projects",
      "Return stack traces and rely on that approach for every case"
    ],
    "answer": 0,
    "explanation": "The agent needs typed, actionable error information to choose retry, reroute or escalate."
  },
  {
    "id": 98,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "When handing a case to a human reviewer, which package is required?",
    "options": [
      "The raw token usage, on the assumption that the model will cooperate",
      "Only the last user message and monitor the dashboards for problems afterwards",
      "The model's reasoning trace and monitor the dashboards for problems afterwards",
      "Customer ID, root cause, actions taken, amounts, authorisation state and recommended next action"
    ],
    "answer": 3,
    "explanation": "The reviewer has no transcript, so the package must carry facts and authority state."
  },
  {
    "id": 99,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "In your refund workflow, specialist agents decide their own next step and the run drifts into invalid states (refund issued before compliance check). Which implementation best prevents this?",
    "options": [
      "Let workers call each other directly and add 'follow the process' to every worker prompt and monitor the dashboards for problems afterwards",
      "A coordinator in code that holds an explicit state machine, allows only valid transitions, and validates each worker result before advancing",
      "Give each worker a longer system prompt describing the complete refund process without changing anything else in the design while leaving the existing controls unchanged",
      "Run the workers in parallel and take the first result that returns and treat any remaining failures as edge cases"
    ],
    "answer": 1,
    "explanation": "State ownership and legal transitions belong in code. Prompts and parallel first-wins are not enforcement."
  },
  {
    "id": 100,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "After ~30 turns your agent forgets the verified customer ID. Which implementation is best?",
    "options": [
      "Append the full transcript to the system prompt on every request and rely on that approach for every case",
      "Have the model rewrite a free-form memory paragraph after each turn and trust it, which is simpler than adding extra controls while leaving the existing controls unchanged",
      "Switch to a larger model since this is a capability limit and monitor the dashboards for problems afterwards",
      "Store verified fields in a structured session state updated only by tool handlers, and inject the current state into the system or user turn each request"
    ],
    "answer": 3,
    "explanation": "Authoritative business state is written by deterministic code, not summarised freely by the model."
  },
  {
    "id": 101,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "Your pairwise LLM-judge harness always prefers response A. What is the correct fix?",
    "options": [
      "Run each pair in both orders, randomise placement, and check the judge's agreement with human labels before using it as a CI gate",
      "Raise the judge's temperature and rely on that approach for every case",
      "Swap in a larger context window and document the decision for the team wiki",
      "Remove the cases where the judge disagreed with the prompt author, then review the outcome after the next release, which keeps the number of moving parts low"
    ],
    "answer": 0,
    "explanation": "This is position bias. Counterbalance order and calibrate against humans; temperature and context do not address it."
  },
  {
    "id": 102,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "Prompt caching works in staging but cache reads are near zero in production. The system prompt begins with the current timestamp. What is the likely cause and fix?",
    "options": [
      "Caching only works for the first request of the day, so nothing can be done, which is simpler than adding extra controls",
      "The timestamp must be longer so it exceeds the cache minimum length, keeping the existing flow otherwise unchanged",
      "Volatile content at the start changes the prefix on every call; move it after the cached blocks and put cache_control at the end of the stable prefix",
      "Disable caching because dynamic content cannot be mixed with static content, then review the outcome after the next release"
    ],
    "answer": 2,
    "explanation": "Caching matches an exact prefix. Anything that varies before the breakpoint invalidates it, so keep stable content first."
  },
  {
    "id": 103,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "A tool wrapper retries a hanging downstream service 5 times with 60-second timeouts and exhausts workers. Which pattern is best?",
    "options": [
      "Short per-call timeouts, bounded retries with jitter, and a circuit breaker that fails fast with a typed error",
      "Raise the timeout to 300 seconds so the service has time to finish, which is simpler than adding extra controls",
      "Retry indefinitely until success, keeping the existing flow otherwise unchanged",
      "Catch the exception and return an empty string to the model, which is simpler than adding extra controls"
    ],
    "answer": 0,
    "explanation": "Fail fast and protect capacity. Long timeouts and unlimited retries increase pile-up; an empty result hides the failure."
  },
  {
    "id": 104,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "While streaming, your code executes a tool as soon as the first input_json_delta arrives and sometimes runs with malformed arguments. What is the fix?",
    "options": [
      "Execute on the first delta and correct it later with a second call, keeping the existing flow otherwise unchanged while leaving the existing controls unchanged",
      "Disable streaming for the whole application, keeping the existing flow otherwise unchanged",
      "Accumulate the JSON fragments and parse and execute only after the content block has stopped (and not on max_tokens truncation)",
      "Parse each fragment as JSON independently and merge the objects and treat any remaining failures as edge cases"
    ],
    "answer": 2,
    "explanation": "Tool input arrives as partial JSON. Wait for block completion, and never run a call from a truncated stream."
  },
  {
    "id": 105,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "Before sending a long document plus history, you need to know whether the request will fit within the context window. What should you use?",
    "options": [
      "Divide the character count by four and hope it is accurate, keeping the existing flow otherwise unchanged",
      "The token-counting endpoint, then trim or summarise inputs and tool results if they exceed your budget",
      "Send it and rely on the model to truncate automatically and monitor the dashboards for problems afterwards",
      "Count the number of words in the user's message only, then review the outcome after the next release"
    ],
    "answer": 1,
    "explanation": "Count tokens with the provided endpoint rather than estimating. Handle overflows by design, not by surprise errors."
  },
  {
    "id": 106,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A long agent run accumulates large tool outputs that crowd out instructions. Which is the best remedy?",
    "options": [
      "Keep every tool output in the messages array verbatim without changing anything else in the design",
      "Delete the system prompt to free space, keeping the existing flow otherwise unchanged",
      "Lower max_tokens to keep outputs small and treat any remaining failures as edge cases",
      "Clear or summarise stale tool results while keeping the latest and the structured state, and store raw outputs externally for retrieval if needed"
    ],
    "answer": 3,
    "explanation": "Stale tool results are the cheapest thing to drop. Keep what the next step needs."
  },
  {
    "id": 107,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "The model returns two tool_use blocks in one assistant turn. Your code sends two separate user messages, one tool_result each, and the next call errors. What is correct?",
    "options": [
      "Return only the first result and discard the second, since that has worked in earlier projects",
      "Return all tool_result blocks in a single user message, each with its matching tool_use_id, placed before any text",
      "Send the results as assistant messages and treat any remaining failures as edge cases",
      "Merge both results into one block and omit the ids without changing anything else in the design"
    ],
    "answer": 1,
    "explanation": "Each tool_use needs a result with its ID in the next user turn, and parallel calls are answered together."
  },
  {
    "id": 108,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A remote MCP server you build uses the access token supplied by the client to call a billing API on the user's behalf. A reviewer rejects it. Why?",
    "options": [
      "Tokens must be rotated every minute without changing anything else in the design",
      "The billing API must accept tokens over HTTP and document the decision for the team wiki",
      "The MCP protocol forbids calling any other service, which is simpler than adding extra controls",
      "Passing the client's token through creates a confused-deputy problem; the server should use its own audience-bound credentials and enforce per-user authorisation"
    ],
    "answer": 3,
    "explanation": "Token passthrough lets a server act with authority it was not issued. Use scoped credentials and authorise each request."
  },
  {
    "id": 109,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A CI pipeline should block a release if a prompt change degrades quality. Outputs vary between runs. What is the best design?",
    "options": [
      "Run a fixed golden set several times, compare aggregate metrics to a threshold with variance in mind, and fail the build on regression",
      "Run each case once and fail on any difference in wording, keeping the existing flow otherwise unchanged and revisit the choice once the pilot is complete",
      "Compare only the first five cases for speed and treat any remaining failures as edge cases",
      "Replace evaluation with manual review before each merge, since that has worked in earlier projects"
    ],
    "answer": 0,
    "explanation": "Handle non-determinism statistically; do not require identical text."
  },
  {
    "id": 110,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "Your production code calls a moving 'latest' model alias and a nightly job began failing after a provider update. What is the best practice?",
    "options": [
      "Add try/except around every call and monitor the dashboards for problems afterwards",
      "Switch to a bigger model, then review the outcome after the next release",
      "Pin an explicit model version, test candidates against a regression set, and migrate deliberately",
      "Disable the nightly job, since that has worked in earlier projects, then adjust it if reviewers raise concerns"
    ],
    "answer": 2,
    "explanation": "Pinning and testing protects against silent behaviour changes."
  },
  {
    "id": 111,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "Two developers want Claude Code sessions to work on different features of the same repository at the same time without clobbering each other's files. What is the clean approach?",
    "options": [
      "Use separate git worktrees (one per session or branch) so each has its own working directory",
      "Run both sessions in the same checkout and ask Claude to be careful, then review the outcome after the next release",
      "Have each session copy the repository into a zip file, on the assumption that the model will cooperate",
      "Let both edit the same branch and resolve conflicts afterwards and rely on that approach for every case"
    ],
    "answer": 0,
    "explanation": "Worktrees isolate working directories and branches, which prevents overlapping edits."
  },
  {
    "id": 112,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A support tool logs full prompts for debugging, and they contain customer PII. Which change best satisfies privacy rules while keeping debuggability?",
    "options": [
      "Log nothing at all in production and monitor the dashboards for problems afterwards",
      "Log everything and mask in the dashboard and monitor the dashboards for problems afterwards",
      "Redact or tokenise PII before logging and sending, log structured spans for each step, and set access controls and retention limits",
      "Log only on weekends and rely on that approach for every case"
    ],
    "answer": 2,
    "explanation": "Minimise the data you store and retain structured traces for observability."
  },
  {
    "id": 113,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A compliance bot needs to show the source passage for each claim. Which API-level approach is most reliable?",
    "options": [
      "Ask the model to list sources from memory and monitor the dashboards for problems afterwards",
      "Provide the documents and use the citations feature, then verify in code that each cited span exists in the source",
      "Lower temperature and trust the output without changing anything else in the design",
      "Concatenate sources in a random order without changing anything else in the design as most teams do in their first release"
    ],
    "answer": 1,
    "explanation": "Citations tie claims to supplied text and can be machine-verified."
  },
  {
    "id": 114,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "An orchestrator fans out five research subagents in parallel. One subagent times out while the other four return results. What should the orchestrator do?",
    "options": [
      "Discard every result and restart the whole run",
      "Continue with the four results, record the failure and what it left uncovered, and re-dispatch only the failed subtask if it is worth retrying",
      "Return the first subagent's answer and ignore the rest",
      "Synthesise as if all five had returned, without mentioning the gap"
    ],
    "answer": 1,
    "explanation": "Partial failure should be handled explicitly: keep valid work, surface what is missing, and retry narrowly. Silent gaps or full restarts are both worse."
  },
  {
    "id": 115,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "A subagent reads a 200-page contract on behalf of an orchestrator. What should come back into the orchestrator's context?",
    "options": [
      "The subagent's complete transcript and every tool output",
      "Nothing, because the subagent writes to shared memory the orchestrator never reads",
      "A single-word verdict with no supporting detail",
      "A compact structured result (findings, citations, open questions) while the subagent's working context stays isolated"
    ],
    "answer": 3,
    "explanation": "Subagent isolation exists to keep verbose exploration out of the main context. The contract between them should be a small, structured result with enough evidence to act on."
  },
  {
    "id": 116,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "Specialist agents can delegate to each other. A run now bounces A to B to A to B until the budget is exhausted. Which control is most reliable?",
    "options": [
      "A delegation depth limit, a repeated-task check and a total step and spend cap enforced in the orchestration code",
      "A line in each system prompt saying 'do not loop'",
      "Raising max_tokens so the chain has room to finish",
      "Letting the agents vote on whether to stop"
    ],
    "answer": 0,
    "explanation": "Termination guarantees belong in code that owns the loop. Prompts can ask for good behaviour but cannot bound a runaway delegation chain."
  },
  {
    "id": 117,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "When is a single agent with tools a better choice than a multi-agent design?",
    "options": [
      "Never, because multi-agent systems are always more accurate",
      "Only when the task finishes in under a second",
      "When the work is sequential, shares most of its context, and one loop already meets the quality target, since multi-agent adds coordination cost and context loss",
      "Only when every step needs a different programming language"
    ],
    "answer": 2,
    "explanation": "Multi-agent designs pay for parallelism and isolation with coordination overhead. Use them when the task needs that trade, not by default."
  },
  {
    "id": 118,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "During a traffic spike the API returns HTTP 429 and every worker retries immediately, making the spike worse. What is the right change?",
    "options": [
      "Honour the retry-after hint when present, use exponential backoff with jitter, and cap concurrency with a client-side limiter",
      "Retry at once with more workers so some succeed",
      "Remove retries and show users the error",
      "Move to a larger model to reduce the number of calls"
    ],
    "answer": 0,
    "explanation": "Immediate synchronized retries amplify load. Backoff with jitter plus a concurrency limit smooths demand and respects the server's hint."
  },
  {
    "id": 119,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "A purchase-order tool is retried after a network timeout and two orders are created. Which change prevents duplicates?",
    "options": [
      "Cut the retry count to one",
      "Tell the model not to call the tool twice",
      "Send an idempotency key per logical operation so the downstream service deduplicates retried requests",
      "Raise the timeout to ten minutes"
    ],
    "answer": 2,
    "explanation": "Retries are safe only when the side effect is idempotent. A per-operation key lets the service recognise a repeat."
  },
  {
    "id": 120,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A knowledge assistant answers from memory when retrieval returns nothing relevant. Which design best prevents unsupported answers?",
    "options": [
      "Raise top-k to 100 so retrieval always finds something",
      "Require answers to come only from retrieved passages, give an explicit not-found path, and verify claims against the cited passages",
      "Remove the system prompt so the model relies on general knowledge",
      "Ask the model to sound more confident"
    ],
    "answer": 1,
    "explanation": "Grounding needs a constrained source, an honest abstain route and verification. Retrieving more or removing instructions does not stop unsupported claims."
  },
  {
    "id": 121,
    "difficulty": "medium",
    "category": "prompt-context-and-output-handling",
    "question": "Two retrieved policy documents conflict: a 2022 PDF and a 2026 update. How should the application ground its answer?",
    "options": [
      "Always prefer the longer document",
      "Blend the two statements into an average",
      "Let the model choose with no metadata available",
      "Carry version and effective-date metadata with each passage, prefer the current version, and cite it"
    ],
    "answer": 3,
    "explanation": "Conflicting sources need provenance. Metadata lets code and model prefer the authoritative, current passage and cite it."
  },
  {
    "id": 122,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "The primary model returns overloaded errors for several minutes. Which resilience design is best?",
    "options": [
      "Retry the same call in a tight loop until it works",
      "Retry with backoff, then fail over to a configured fallback model or degraded path, with the switch logged and tested",
      "Serve the last cached answer indefinitely",
      "Return an empty response without telling anyone"
    ],
    "answer": 1,
    "explanation": "Resilience combines bounded retries, a tested fallback and visibility. Tight loops and silent failures hide the outage and can worsen it."
  },
  {
    "id": 123,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "With the Message Batches API, how should each result be matched to its request?",
    "options": [
      "Rely on the order results are returned",
      "Match on the request timestamp",
      "Resend each request synchronously to confirm",
      "Set a unique custom_id on every request and join results on it, because results may not come back in submission order"
    ],
    "answer": 3,
    "explanation": "Batch results are not guaranteed to be ordered. A unique custom_id is the reliable join key."
  },
  {
    "id": 124,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "A support agent run spans twelve model calls and nine tool calls across services. Users report slow, wrong answers but logs are kept per service. What most enables diagnosis?",
    "options": [
      "A trace or correlation ID propagated through every model call and tool call, with a span for each step",
      "More verbose logging in the web tier only",
      "Longer log retention",
      "Switching to a larger model"
    ],
    "answer": 0,
    "explanation": "Distributed agent runs need a single trace that ties every step together. Without it, per-service logs cannot be reassembled into one story."
  },
  {
    "id": 125,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "Which set of production signals best reveals a silent degradation in an LLM feature?",
    "options": [
      "Average latency alone",
      "Total monthly spend alone",
      "Latency percentiles, token usage, cache hit ratio, tool error rate, stop_reason distribution and sampled quality scores, by prompt version",
      "The number of API keys in use"
    ],
    "answer": 2,
    "explanation": "Degradation often shows in a mix of operational and quality signals. Segmenting by prompt version localises which change caused it."
  },
  {
    "id": 126,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "The share of responses ending with stop_reason max_tokens rises from 0.2% to 6% after a deploy. What does this signal and what should it trigger?",
    "options": [
      "Outputs are being truncated; investigate the output-length or prompt change, since downstream parsers may now be failing",
      "Normal traffic growth that needs no action",
      "A billing system error",
      "Evidence that the model has become faster"
    ],
    "answer": 0,
    "explanation": "A jump in max_tokens stops means incomplete answers. It is a leading indicator of parse failures and should alert."
  },
  {
    "id": 127,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "Which approach best monitors answer quality in production at scale?",
    "options": [
      "Review only the conversations users complain about",
      "Grade every request with the largest model",
      "Continuously sample a stratified slice of live traffic for automated grading and human review, tagged by prompt and model version, and alert on score drops",
      "Run evaluations only before launch"
    ],
    "answer": 2,
    "explanation": "Offline evaluation alone misses drift. Stratified online sampling with version tags catches regressions at manageable cost."
  },
  {
    "id": 128,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "A workflow became flaky after one release that changed both the prompt and the model version. How should you isolate the cause?",
    "options": [
      "Revert everything and stop investigating",
      "Replay captured inputs against each combination (old or new prompt with old or new model) on a fixed set and attribute the regression",
      "Assume the model update is at fault",
      "Set temperature to zero and observe"
    ],
    "answer": 1,
    "explanation": "Controlled replays change one factor at a time on identical inputs, which separates prompt effects from model effects."
  },
  {
    "id": 129,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A new prompt version is producing wrong refunds in production. What is the best first response?",
    "options": [
      "Investigate until the root cause is proven before changing anything",
      "Add 'be careful' to the prompt and redeploy",
      "Turn off logging to reduce noise",
      "Roll back to the last known-good prompt version through a flag or config, then investigate and add the failing cases to the evaluation set"
    ],
    "answer": 3,
    "explanation": "Mitigate first, then diagnose. Versioned prompts make rollback fast, and the incident should leave a regression case behind."
  },
  {
    "id": 130,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "An agent keeps repeating the same failing tool call. Which debugging step is most informative?",
    "options": [
      "Raise the iteration cap",
      "Inspect the logged trace: exact arguments sent, the error returned, and whether that error gave the model a usable next action",
      "Rename the tool at random",
      "Tell the model to try harder"
    ],
    "answer": 1,
    "explanation": "Repeated failures usually trace to unhelpful tool errors or bad arguments. The trace shows both."
  },
  {
    "id": 131,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A prompt tuned against 60 examples scores 96% there but 78% in production. What is the most likely evaluation flaw?",
    "options": [
      "The model degraded overnight",
      "The test set was too diverse",
      "The temperature was set too high",
      "The prompt was tuned on the same examples used for scoring; a held-out set that is never used for tuning is needed"
    ],
    "answer": 3,
    "explanation": "Scoring on the tuning set measures memorisation of that set. A held-out set estimates real performance."
  },
  {
    "id": 132,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "An LLM judge scores 'overall quality' from 1 to 10 and barely correlates with human ratings. Which change helps most?",
    "options": [
      "Use a specific rubric with defined criteria and examples, and calibrate the judge against a labelled human sample, tracking agreement",
      "Tell the judge to be stricter",
      "Switch to a longer score scale",
      "Average more judge samples without changing the prompt"
    ],
    "answer": 0,
    "explanation": "Vague criteria produce noisy scores. A concrete rubric and calibration against human labels make the judge measurable."
  },
  {
    "id": 133,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "Which evaluation best verifies an agent that must call the right tools in the right order?",
    "options": [
      "Grade only the final text",
      "Count the tokens used",
      "Grade the trajectory (tool calls, arguments and order) as well as the final answer, using deterministic checks where possible",
      "Ask the agent whether it followed the process"
    ],
    "answer": 2,
    "explanation": "Correct final text can hide wrong or unsafe steps. Trajectory checks verify the process directly."
  },
  {
    "id": 134,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "Overall accuracy is flat after a prompt change, yet complaints from one customer segment increase. What would have caught this?",
    "options": [
      "Per-slice metrics by segment, intent, language and difficulty, with thresholds, not only an aggregate score",
      "A larger overall test set",
      "Re-running the aggregate score",
      "Lowering the pass threshold"
    ],
    "answer": 0,
    "explanation": "Aggregates hide regressions in small slices. Slice-level metrics expose them."
  },
  {
    "id": 135,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "Which metric design best evaluates structured invoice extraction?",
    "options": [
      "Whole-document exact string match only",
      "Average response length",
      "Field-level precision and recall with normalisation (dates, currency) and separate treatment of null versus wrong values",
      "A judge model's overall impression only"
    ],
    "answer": 2,
    "explanation": "Extraction quality is per field, and a missing value is different from a wrong one. Normalisation avoids penalising formatting."
  },
  {
    "id": 136,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "How should few-shot examples in the prompt relate to the evaluation set?",
    "options": [
      "Reuse them so evaluation runs faster",
      "Keep them disjoint, because examples that appear in both inflate scores by showing the model the answers",
      "Draw the few-shot pool from the evaluation set",
      "It makes no difference to the score"
    ],
    "answer": 1,
    "explanation": "Overlap between prompt examples and test items leaks answers and overstates quality."
  },
  {
    "id": 137,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "Run-to-run scores for the same prompt vary by about four points. How do you decide a new prompt is really better?",
    "options": [
      "Pick the single best run of each variant",
      "Run each once at a high temperature",
      "Prefer whichever scored higher on the first run",
      "Run each variant several times, compare means against the observed variance or a confidence interval, and require a gain beyond noise"
    ],
    "answer": 3,
    "explanation": "With non-deterministic outputs, a single comparison can be noise. Repeated runs and variance estimates separate signal from chance."
  },
  {
    "id": 138,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A nightly job classifies 500,000 short tickets with no latency requirement. Which approach cuts cost most?",
    "options": [
      "Make real-time calls with the largest model",
      "Use the Message Batches API with a smaller model tier validated on a golden set",
      "Enable extended thinking for every ticket",
      "Lower max_tokens and change nothing else"
    ],
    "answer": 1,
    "explanation": "Non-urgent bulk work suits batch pricing, and a cheaper tier that passes the golden set meets quality at lower cost."
  },
  {
    "id": 139,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "For a chat UI, time to first token matters more than total completion time. What helps most?",
    "options": [
      "Wait for the full response, then render it",
      "Raise max_tokens",
      "Enable extended thinking by default",
      "Stream the response and keep the prompt prefix cacheable so the first tokens start sooner"
    ],
    "answer": 3,
    "explanation": "Streaming shows progress immediately, and a stable cached prefix reduces time before generation starts."
  },
  {
    "id": 140,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "An agent summarises web pages, and one page hides text telling it to email the user's files elsewhere. Which control is most reliable?",
    "options": [
      "Treat retrieved content as untrusted data, restrict tool permissions, and require code-enforced approval for outbound or destructive actions",
      "A system-prompt line saying to ignore malicious instructions, as the only control",
      "Trusting any page the user has visited before",
      "Moving to a larger model"
    ],
    "answer": 0,
    "explanation": "Prompt injection cannot be solved by prompting alone. Least privilege and enforced approval limit what a hijacked agent can do."
  },
  {
    "id": 141,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A tool executor receives a file path generated by the model. Which check belongs in code?",
    "options": [
      "Trust the model to avoid '..' segments",
      "Log the path and then use it",
      "Canonicalise the path and validate it against an allowlisted directory before use, whatever the prompt says",
      "Ask the model to confirm the path is safe"
    ],
    "answer": 2,
    "explanation": "Model-generated arguments are untrusted input. Validation in the executor is deterministic; the prompt is not."
  },
  {
    "id": 142,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A model generates SQL for an analytics assistant. What is the safest design?",
    "options": [
      "Execute it under a read-only, least-privilege database role with query limits and a statement allowlist",
      "Use an admin role for flexibility",
      "Rely on a prompt saying never to write",
      "Run it in production first and review afterwards"
    ],
    "answer": 0,
    "explanation": "Permissions enforced by the database bound the damage of any generated query."
  },
  {
    "id": 143,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A few users of a public chat feature are running up cost. Which runtime guardrail applies?",
    "options": [
      "Ask the model to refuse heavy users",
      "Turn logging off",
      "Per-user rate limits and spend caps with alerts, enforced outside the model",
      "Raise the limits"
    ],
    "answer": 2,
    "explanation": "Abuse control is an infrastructure concern. Limits and caps must not depend on model cooperation."
  },
  {
    "id": 144,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "A CI job runs Claude Code without a human to triage failing tests. Which setup is most appropriate?",
    "options": [
      "Start an interactive session on the runner and wait for input",
      "Run it in non-interactive (print) mode with structured output, a restricted allowed-tool set and a turn or time limit",
      "Grant every tool and bypass permissions for speed",
      "Run with no limits so it can finish"
    ],
    "answer": 1,
    "explanation": "Unattended agents need predictable output, least-privilege tools and hard bounds."
  },
  {
    "id": 145,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "Twenty agent sessions open pull requests across a monorepo. Which controls keep delivery safe?",
    "options": [
      "Let agents push to main once local tests pass",
      "Share one admin credential across all agents",
      "Run every session in a single working directory",
      "Branch protection with required CI and human review, scoped credentials per agent, and one worktree or branch per session"
    ],
    "answer": 3,
    "explanation": "Fleet safety comes from enforced gates and isolation, not from trusting each agent."
  },
  {
    "id": 146,
    "difficulty": "medium",
    "category": "claude-code-engineering-workflows",
    "question": "Several agents keep breaking the same lint rule. Which fleet-level fix is most durable?",
    "options": [
      "Ask each developer to remind their agent",
      "Encode the rule in a shared PostToolUse hook or CI check and in the project CLAUDE.md, so every agent is held to it",
      "Disable the linter on agent branches",
      "Switch every agent to a larger model"
    ],
    "answer": 1,
    "explanation": "Deterministic checks apply to every agent regardless of model behaviour; CLAUDE.md adds guidance."
  },
  {
    "id": 147,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "An organisation runs agent sessions across many repositories and wants to track cost, success and failures. What should it do?",
    "options": [
      "Read each session's terminal output by hand",
      "Track only the total monthly invoice",
      "Ask agents to report their own success in chat",
      "Emit a per-run record (repository, task, tokens or cost, outcome, duration, failure category) to a central store and review trends"
    ],
    "answer": 3,
    "explanation": "Fleet operations need structured, queryable run data. Invoices and self-reports cannot localise cost or failure patterns."
  },
  {
    "id": 148,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "A fallback policy retries any failed request on a second model with backoff. After a model update, costs spike and some fallback answers are short. Traces show rate limits, responses stopped at the output limit, and refusals all mixed in one retry path. Which change best improves reliability?",
    "options": [
      "Raise the retry count and widen the backoff window so more requests eventually succeed whatever the cause",
      "Route all traffic to the fallback model permanently, since it is answering the retried requests",
      "Branch on the stop condition: back off and retry rate limits, raise the output budget on length stops, and route refusals to a safety path",
      "Disable the fallback and return the first error to the caller so failures become visible"
    ],
    "answer": 2,
    "explanation": "The three stop conditions are different failure classes. Retrying a length stop repeats the truncation, and retrying a refusal repeats the refusal. A single undifferentiated retry path is the root cause."
  },
  {
    "id": 149,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A pairwise LLM judge gates prompt releases and every candidate passes, yet quality has not improved. The judge agrees with humans only slightly above half the time and picks the first-shown response far more often than humans do. What should the team do first?",
    "options": [
      "Randomise response order, re-measure agreement against the human labels, and withhold gating authority until agreement is acceptable",
      "Replace pairwise comparison with absolute scoring on a fixed rubric so responses are never side by side",
      "Switch the judge to a larger model, since a stronger model will agree with humans more",
      "Lower the pass threshold so the gate is more sensitive to small improvements"
    ],
    "answer": 0,
    "explanation": "Position bias and weak agreement mean the verdicts are not yet trustworthy. Control the bias, recalibrate on human labels and withhold gating; a different format or model does not prove calibration, and a lower threshold makes the gate looser."
  },
  {
    "id": 150,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A support agent reads tickets, can query a CRM and can send email. A red team shows a ticket with hidden instructions makes it look up another customer's record and email it externally, despite a system prompt telling it to ignore ticket instructions. Which control most directly closes the path?",
    "options": [
      "Add a stronger system prompt warning that exfiltrating data is prohibited and ticket text is never instructions",
      "Reduce the model's effort level so it is less likely to follow multi-step embedded instructions",
      "Log every email with recipient and attachments so exfiltration can be investigated afterwards",
      "Enforce recipient allowlisting or human approval on the email tool, and scope CRM access to the ticket's own account"
    ],
    "answer": 3,
    "explanation": "Private data, untrusted input and an external channel together need deterministic controls outside the model. Prompts are not boundaries, lower effort does not remove the capability, and logging detects rather than prevents."
  },
  {
    "id": 151,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "A supervisor gives five workers the full 80,000-token case file, and cost climbs. Which change fits a production supervisor/worker design?",
    "options": [
      "Share the whole case file with every worker so their answers stay consistent with each other",
      "Give each worker only its subtask slice, return compact structured results, and keep the full file with the supervisor",
      "Replace the supervisor with peer agents that each read the whole case file independently",
      "Lower every worker's max_tokens so each response is cheaper to produce"
    ],
    "answer": 1,
    "explanation": "Delegation should isolate context. Workers need their slice, and the supervisor keeps the overall state and synthesises compact results."
  },
  {
    "id": 152,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A long conversation relies on a cached prefix, and you must add a new rule mid-conversation without losing the cache. What is the safest approach?",
    "options": [
      "Append the new instruction in a later message and leave the cached system prompt and earlier turns unchanged",
      "Edit the system prompt in place so the new rule applies from the first token onward",
      "Reorder earlier turns so the new instruction appears at the start of the prompt",
      "Change a few early words each turn so the prefix is always refreshed"
    ],
    "answer": 0,
    "explanation": "Caching matches an unchanged prefix. Editing or reordering earlier content invalidates it, while appending leaves the cached part intact."
  },
  {
    "id": 153,
    "difficulty": "medium",
    "category": "agents-and-workflow-implementation",
    "question": "An agent has about 400 tools and their definitions fill the context window before any work starts. Which technique helps most?",
    "options": [
      "Shorten every description to a single word so all 400 definitions fit",
      "Raise max_tokens so definitions and results can both fit in the window",
      "Split the tools across separate prompts at random and merge the answers",
      "Use tool search or deferred loading so only relevant definitions enter context"
    ],
    "answer": 3,
    "explanation": "Large catalogs should be discovered on demand. Truncating descriptions harms selection and larger output limits do not free input context."
  },
  {
    "id": 154,
    "difficulty": "hard",
    "category": "agents-and-workflow-implementation",
    "question": "Traces show a production agent follows the same step order in 95% of runs and costs far more than expected. What should the team consider?",
    "options": [
      "Keep the fully agentic design because it is the most flexible and flexibility always wins",
      "Make the predictable path a deterministic workflow and keep agentic handling for the variable cases",
      "Add a larger model to the agent so it reaches the usual path in fewer steps",
      "Remove the variable cases from scope so the whole system can be a workflow"
    ],
    "answer": 1,
    "explanation": "Production cost, reliability and quality data should drive evolving between workflow and agentic patterns, not preference for either."
  },
  {
    "id": 155,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "A downstream inventory API is failing, and every agent call blocks for 30 seconds before timing out. Which pattern limits the damage?",
    "options": [
      "Increase the timeout so each call has longer to finish while the service recovers",
      "Add more retries per request so one of them is likely to succeed",
      "A circuit breaker that stops calls after repeated failures, degrades gracefully and probes for recovery",
      "Remove timeouts so every call finishes whenever the service answers"
    ],
    "answer": 2,
    "explanation": "A circuit breaker protects the system and the failing dependency, enabling graceful degradation instead of piling up blocked calls."
  },
  {
    "id": 156,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "Traffic bursts push requests past the provider's rate limit, and a growing backlog is causing timeouts. Which design handles this best?",
    "options": [
      "Let the queue grow without limit so no request is ever rejected",
      "Send every queued request at once as soon as the burst ends",
      "Bound the queue, shed or defer by priority, and cap concurrency at the rate limit",
      "Retry failed requests immediately in a tight loop until they pass"
    ],
    "answer": 2,
    "explanation": "Bounded queues, priorities and concurrency caps keep the system stable under overload, while unbounded backlogs and retry storms make it worse."
  },
  {
    "id": 157,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A bulk job gets 429 errors even though its request count per minute is low; each prompt is very large. Which constraint is most likely binding?",
    "options": [
      "Input token throughput per minute, so shrink or cache prompts rather than only cutting request count",
      "The request rate, so cut the number of requests and keep the prompt sizes",
      "The output budget, so raise max_tokens on every request",
      "The number of API keys, so spread the same load across more keys"
    ],
    "answer": 0,
    "explanation": "Rate limits, token throughput and batch economics bind in different ways. Identify which one is hit before changing the design."
  },
  {
    "id": 158,
    "difficulty": "hard",
    "category": "claude-api-mechanics-and-integration",
    "question": "A team exposes an internal MCP server to many clients remotely. Which production setup is most appropriate?",
    "options": [
      "Use stdio and share one API key through each developer's configuration",
      "Expose an open endpoint on the internal network and rely on network location",
      "Embed a static admin token in the tool descriptions so clients can call it",
      "Serve it over Streamable HTTP with OAuth-based authentication, per-user scopes and audit logging"
    ],
    "answer": 3,
    "explanation": "Remote servers need real authentication and authorisation. Shared static secrets and network location do not identify users or limit scope."
  },
  {
    "id": 159,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "Before moving production to a newer Claude model, which test best protects against breaking behaviour changes?",
    "options": [
      "Switch a single test prompt to the new model and check that the answer looks reasonable",
      "Run golden and regression suites on both models, compare per-category results, then roll out progressively",
      "Rely on the provider's release notes stating that quality has improved overall",
      "Switch all traffic at once during a quiet period and watch for complaints"
    ],
    "answer": 1,
    "explanation": "Migration testing compares old and new behaviour on your own evaluation data and then uses progressive rollout with rollback."
  },
  {
    "id": 160,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "A company routes all Claude traffic through an internal gateway. Which responsibility is best placed there?",
    "options": [
      "Central authentication, per-tenant quotas, routing and logging, leaving prompts to each application",
      "Rewriting every application's prompts so that all teams use identical wording",
      "Caching responses across all users regardless of tenant or data sensitivity",
      "Deciding whether each model answer is correct before returning it to users"
    ],
    "answer": 0,
    "explanation": "A gateway centralises cross-cutting concerns such as identity, quotas, routing and observability without taking over application logic."
  },
  {
    "id": 161,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A RAG assistant answers semantic questions well but misses exact part numbers. What is the most effective fix?",
    "options": [
      "Increase the chunk size so each chunk contains more part numbers at once",
      "Switch to a larger embedding dimension and rebuild the whole index",
      "Ask the model in the prompt to remember part numbers more carefully",
      "Add keyword search such as BM25 alongside embeddings and rerank the merged candidates"
    ],
    "answer": 3,
    "explanation": "Embeddings capture meaning but can miss exact tokens. Hybrid search with reranking recovers both kinds of match."
  },
  {
    "id": 162,
    "difficulty": "hard",
    "category": "prompt-context-and-output-handling",
    "question": "A grounded assistant gives wrong answers. How should the team find which retrieval stage failed?",
    "options": [
      "Rewrite the generation prompt first, since the answer text is where the error appears",
      "Check by stage: was it indexed, ranked in the top results, and kept in the final prompt, then generation",
      "Replace the model with a larger one and see whether answers improve",
      "Add more documents to the index regardless of what the traces show"
    ],
    "answer": 1,
    "explanation": "Staged diagnosis separates indexing, ranking, context assembly and generation failures so the fix targets the right layer."
  },
  {
    "id": 163,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "Costs rise 40% after a prompt edit with no change in traffic. Which telemetry most directly shows the likely cause?",
    "options": [
      "Average user rating per week across all conversations, compared with the previous release",
      "Mean response length in characters across the month, split by customer segment",
      "Cache hit ratio and cache read versus write tokens, showing whether the edit broke the prefix",
      "The number of active users per day, since cost should track usage one for one"
    ],
    "answer": 2,
    "explanation": "Cache-performance diagnostics link token cost to prefix changes. Satisfaction and usage counts do not reveal caching problems."
  },
  {
    "id": 164,
    "difficulty": "hard",
    "category": "software-engineering-and-application-design",
    "question": "A model alias is updated by the provider. Which monitoring catches quality drift earliest?",
    "options": [
      "Wait for support tickets and treat a rise in complaints as the signal",
      "Track only average latency, since quality changes always show up as speed changes",
      "Scheduled golden-set evaluation plus sampled live traffic scored on one rubric, alerting on deviation",
      "Review a handful of conversations each month by hand"
    ],
    "answer": 2,
    "explanation": "Drift after model updates is detected by repeatable scoring against a baseline, not by lagging indicators."
  },
  {
    "id": 165,
    "difficulty": "medium",
    "category": "software-engineering-and-application-design",
    "question": "A prompt change caused wrong refund decisions and was rolled back. What turns the incident into lasting protection?",
    "options": [
      "Add the failing cases to the regression suite, add monitoring, and write a blameless postmortem",
      "Keep the rollback and document that the prompt should not be edited again",
      "Ask engineers to review prompt changes more carefully in future",
      "Close the incident once the refund error rate returns to normal"
    ],
    "answer": 0,
    "explanation": "Incidents should feed regression evaluations, monitoring coverage and postmortem findings so the same failure is caught earlier next time."
  },
  {
    "id": 166,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "Which pair of metrics evaluates a RAG answer separately from the retrieval step?",
    "options": [
      "Average answer length and the number of passages retrieved per query",
      "Latency per request and the number of tokens in the prompt",
      "User thumbs-up rate and the number of repeat visits",
      "Retrieval precision and recall for the passages, and groundedness of the claims against them"
    ],
    "answer": 3,
    "explanation": "Splitting retrieval metrics from groundedness shows whether failures come from finding evidence or from using it."
  },
  {
    "id": 167,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "The team upgrades the judge model and scores jump across the board, although the candidate outputs did not change. What should they do?",
    "options": [
      "Accept the higher scores as a sign that the application has improved",
      "Pin the judge version, recalibrate on human labels, and re-baseline scores before comparing",
      "Raise the pass threshold to match the new scores and continue gating",
      "Stop using the judge and rely on a few manual spot checks"
    ],
    "answer": 1,
    "explanation": "Judge drift across versions makes scores incomparable. Pin, recalibrate and re-baseline before using them for gates."
  },
  {
    "id": 168,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "How should a team measure whether a new prompt improves quality on live traffic?",
    "options": [
      "Randomly assign users, score sampled live traffic, predefine metrics and guardrails, compare per user",
      "Switch every user to the new prompt and compare this week's metrics with last week's",
      "Let users choose their preferred version and count which one is picked more often",
      "Alternate variants on every request so each user sees both and can compare them"
    ],
    "answer": 0,
    "explanation": "Online quality measurement needs randomised, consistent assignment, predefined metrics and enough sampled traffic to compare fairly."
  },
  {
    "id": 169,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "Which metric choice best matches the task type for extraction versus open-ended generation?",
    "options": [
      "Exact match against one reference answer for both task types, because it is simple to automate",
      "Response length for both task types, used as a quick proxy for how complete answers are",
      "User session time for both task types, since longer sessions suggest better output",
      "Exact match and schema validity for extraction, and calibrated rubric or judge scores for generation"
    ],
    "answer": 3,
    "explanation": "Metrics should fit the output: structured fields can be matched exactly, while free text needs calibrated rubric scoring."
  },
  {
    "id": 170,
    "difficulty": "medium",
    "category": "claude-api-mechanics-and-integration",
    "question": "Finance wants a forecast of next quarter's Claude spend. Which model is most defensible?",
    "options": [
      "Last month's bill multiplied by a flat growth percentage for every workload",
      "Per-workload estimates from measured tokens, cache hit rates and volume growth, shown with ranges",
      "The list price of the largest model multiplied by the expected number of users",
      "The cheapest model's price applied to all expected traffic"
    ],
    "answer": 1,
    "explanation": "Cost forecasting needs a driver-based model built from measured workload data, with uncertainty and routing assumptions visible."
  },
  {
    "id": 171,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "An agent must run generated code and browse the web. Which setup best protects production systems?",
    "options": [
      "Run it on a production host and rely on the prompt to avoid risky actions",
      "Give it read-only production credentials so any damage is limited to reads",
      "Run it in an isolated sandbox with no production credentials, restricted egress and ephemeral storage",
      "Allow unrestricted network access but log all requests for later review"
    ],
    "answer": 2,
    "explanation": "Sandboxing grants tool and web access without exposing production systems, regardless of what the model is persuaded to do."
  },
  {
    "id": 172,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "A guardrail blocks 8% of legitimate requests yet still misses a few attacks. How should it be tuned?",
    "options": [
      "Lower the threshold until no attack gets through, whatever the impact on legitimate users",
      "Raise the threshold until no legitimate request is blocked, whatever the security risk",
      "Measure false positives and negatives on labelled traffic, tune by risk, and hard-control irreversible actions",
      "Turn the guardrail off and rely on the system prompt to stop attacks instead"
    ],
    "answer": 2,
    "explanation": "Guardrails trade false positives against false negatives. Tune on labelled data and place deterministic controls where mistakes cannot be undone."
  },
  {
    "id": 173,
    "difficulty": "hard",
    "category": "security-safety-and-evaluation",
    "question": "How should a team red-team a tool-using agent?",
    "options": [
      "Build attack scenarios from the threat model, run them on the real tool setup, and add failures to regression tests",
      "Ask the model whether it would resist common prompt injection attacks and record its answer",
      "Test only with polite, ordinary user requests that reflect typical production traffic",
      "Run one generic jailbreak prompt and report the result as the full assessment"
    ],
    "answer": 0,
    "explanation": "Red-teaming exercises concrete attack paths on the real system and turns each failure into a repeatable test."
  },
  {
    "id": 174,
    "difficulty": "medium",
    "category": "security-safety-and-evaluation",
    "question": "A service authenticates to Claude with a long-lived API key kept in a configuration file. Which practice is better?",
    "options": [
      "Commit the key to a private repository so every deployment can read it at start-up",
      "Share one key across all services to simplify rotation and reduce secret sprawl",
      "Pass the key to the model in the system prompt so its tools can use it directly",
      "Use workload identity federation for short-lived credentials, with a secrets manager where keys remain"
    ],
    "answer": 3,
    "explanation": "Federated workload identity removes static secrets. Where keys remain, central storage and rotation limit exposure."
  },
  {
    "id": 175,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "A team wants to introduce AI code review because generation now outpaces human review. How should it be rolled out?",
    "options": [
      "Make it a required merge gate on day one so every change is covered",
      "Run it in shadow mode, calibrate against human reviews, and gate merges only once precision is acceptable",
      "Use it only to approve changes and skip human review for small pull requests",
      "Turn it on for one team and never compare it with human reviewers"
    ],
    "answer": 1,
    "explanation": "Shadow mode and calibration against human review build trust before an AI reviewer is allowed to block merges."
  },
  {
    "id": 176,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "An organisation wants teams to share prompts, Skills and MCP servers safely. Which approach fits?",
    "options": [
      "Managed settings and an MCP allowlist, with shared Skills and servers published through a reviewed marketplace",
      "Let each team install any server it wants and share the links in a chat channel",
      "Store all shared prompts in one team's personal configuration and copy from there",
      "Ban sharing altogether so every team writes its own prompts, Skills and servers"
    ],
    "answer": 0,
    "explanation": "Organisation-wide configuration combines enforceable policy with a governed path for sharing, rather than leaving it to each team."
  },
  {
    "id": 177,
    "difficulty": "hard",
    "category": "claude-code-engineering-workflows",
    "question": "A coding agent will respond to CI failures overnight without anyone watching. Which design is needed?",
    "options": [
      "Give it full repository and deployment access so it never has to stop and ask",
      "Run it without limits and review the logs the following week for problems",
      "Disable notifications so engineers are not woken for routine failures overnight",
      "Checkpoint progress, limit tools and spend, notify on completion, and escalate when blocked or uncertain"
    ],
    "answer": 3,
    "explanation": "Unattended agents need bounded autonomy, durable progress and clear notification and escalation paths."
  }
];
