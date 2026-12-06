# Agent guard

`scripts/agent-guard.mjs` + `agents/policy.json`: checks for the pipeline's workers. Part of Maverloom's own workflow: runs after a worker returns, so it adds no tokens to any worker and no latency to its run.

- Schema: every tool call's arguments are checked against `policy.tools` (JSON Schema subset).
- Scope: `policy.agents.<name>.write` = globs (relative to the project) that worker may write with Write/Edit. Anything else, or outside the project, is a violation. Unlisted agents are unscoped.
- Trace: every call is appended to `.maverloom/trace/tool-calls.jsonl` (agent, tool, clipped args, ok/violation, error flag).

Run: `node scripts/agent-guard.mjs audit <agent> <transcript.jsonl>` from the project root. Exit 1 = violation.

Limits: detects after the fact, does not block; the conductor reverts. Bash can write anywhere, so scope covers Write/Edit only. Scope globs are defaults; edit per project.

Optional, outside the Maverloom workflow: `agent-guard.mjs pre|post` can run as Claude Code PreToolUse/PostToolUse hooks (reads `agent_type` from the payload) to block live. It runs on every tool call, so use it only if blocking matters more than the small per-call cost.
