---
tags: [maverloom, connectors]
summary: "MCP connectors, scoped to the research scout"
---
Up: [[00-Index]]

## Connectors (MCP), only while a worker needs them

A connector registered for the whole session costs context in every session, design work or not. So Maverloom never asks for one to be installed globally. `maverloom mcp add <name> <url> [--header "Key: value"]` attaches a remote connector to the research scout alone (`inspiration-scout`): it connects when the scout starts and disconnects when it finishes, and its tools never appear in the main session. `maverloom mcp list`, `maverloom mcp remove <name>`. If the owner asks to use a connector for research, set it up this way; do not add it to the session.
