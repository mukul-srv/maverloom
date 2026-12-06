# Agent guard

`scripts/agent-guard.mjs` + `agents/policy.json`: checks for the pipeline's workers. Part of Maverloom's own workflow: runs after a worker returns, so it adds no tokens to any worker and no latency to its run.

- Schema: every tool call's arguments are checked against `policy.tools` (JSON Schema subset).
- Scope: `policy.agents.<name>.write` = globs (relative to the project) that worker may write with Write/Edit. Anything else, or outside the project, is a violation. Unlisted agents are unscoped.
- Trace: every call is appended to `.maverloom/trace/tool-calls.jsonl` (agent, tool, clipped args, ok/violation, error flag).

Run from the project root, exit 1 = violation:
- `snapshot` before the worker starts, `diff <agent> [--revert]` after it returns: compares file contents (SHA-1; files over 5 MB by size+time), so Bash writes are caught too. `--revert` deletes created files and restores tracked ones with `git checkout`; untracked files it cannot restore are listed as NOT REVERTED.
- `audit <agent> [transcript.jsonl]`: checks each tool call (schema, scope) and traces it. Without a path it takes the newest `agent-*.jsonl` under `~/.claude/projects/<project>/`.
- An agent missing from the policy exits 2 (a typo must not pass as unscoped).
- Trace args are clipped at 500 chars and common key/token shapes are redacted.

Limits: detects after the fact, does not block; `--revert` undoes file damage. `diff` sees project file changes only, not what a Bash command did elsewhere (network, outside the project). Transcript auto-discovery assumes Claude Code's layout and is unverified; pass the path if it finds nothing. Scope globs come from each agent file's stated outputs; edit per project.

Optional, outside the Maverloom workflow: `agent-guard.mjs pre|post` can run as Claude Code PreToolUse/PostToolUse hooks (reads `agent_type` from the payload) to block live. It runs on every tool call, so use it only if blocking matters more than the small per-call cost.
