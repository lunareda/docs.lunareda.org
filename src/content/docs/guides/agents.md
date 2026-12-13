---
title: Use your own AI agent
description: Connect an AI agent to FerroSchem over MCP, or use the built-in Assistant with your own model, and review every edit before it lands.
---

FerroSchem has no model and no key of its own. You bring the agent. Every AI feature can be
switched off with **Show AI features** in Preferences (<kbd>Ctrl</kbd>+<kbd>,</kbd>); when it is off,
no AI panel shows and nothing AI-related starts.

## Two ways to bring an agent

### 1. An MCP client

FerroSchem runs as an [MCP](https://modelcontextprotocol.io/) server, so any MCP-compatible
agent can use it. The agent sees every FerroSchem command as a tool: it can read a design, list
nets, run the electrical rules check, render a picture of the schematic to look at its own work,
and make edits.

Start a server on a file:

```sh
ferroschem-cli mcp --open inverter.fsch --lib ~/pdk/symbols
```

Or let the agent work on the schematic you have open in the desktop app:

```sh
ferroschem-cli mcp --connect
```

`--connect` talks to the running app over a local connection that only your user account can
read, protected by a fresh random token each time the app starts.

In your agent's MCP settings, add a server whose command is `ferroschem-cli` with the arguments
above.

### 2. The Assistant panel

The **Assistant** panel chats with a model you choose. Point it at any service that speaks the
widely used chat-completions format, including a model server running on your own computer. On the
desktop your API key is kept in the system keychain, never in a settings file.

## Review before apply

An AI edit never lands straight away. FerroSchem shows it as a diff on the canvas: what it adds,
removes and changes. Approve it to apply it as **one** undo step, or reject it and nothing changes.

The same works from the command line and over MCP with the `ai.proposal.*` commands. See
[Commands](/reference/commands/#ai-review).

## What the Assistant cannot do

The Assistant cannot approve or reject its own edits, undo or redo, open or create documents,
change its own settings, or compile Verilog-A and C code models. Those stay with you.
