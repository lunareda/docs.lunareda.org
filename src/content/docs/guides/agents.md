---
title: Use your own AI agent
description: Chat with a model you choose, use a model or coding assistant on your own computer, or connect an agent over MCP, and review every edit before it lands.
---

FerroSchem has no model and no key of its own. You bring the agent. Every AI feature can be
switched off with **Show AI features** in **Preferences > AI** (<kbd>Ctrl</kbd>+<kbd>,</kbd>); when
it is off, no AI control shows, and no key or address is touched.

There are three ways to bring an agent:

1. **The AI Assistant panel**, chatting with a model service you choose.
2. **A model runner or a coding assistant on your own computer**, found by FerroSchem.
3. **Any MCP client**, which uses FerroSchem as a tool.

## The AI Assistant panel

Click the **AI Assistant** icon in the top bar to open the chat. It reads your design, makes edits, runs
the electrical rules check and draws the schematic to look at its own work.

To set up a service, open **Preferences > AI** and, under **Providers**, click **Add endpoint**.
Give it the service's address and your API key. FerroSchem speaks the two widely used API formats:
**Chat completions**, which most services and model servers use, and the **Messages API**. Switch
on the providers the chat should offer; the panel then shows a provider and model picker.

On the desktop your API key is kept in the system keychain, never in a settings file. The web app
keeps it in memory only, until you close the page.

Chats are saved, and the panel's history lists them so you can go back to one.

## Models on your own computer

**Preferences > AI > Detect** looks for AI tools installed on this computer:

- **Local model runners**: programs that serve a model on your own computer at `127.0.0.1` in the
  chat completions format. A runner that answers becomes a provider with no API key, and its
  models show in the picker. Nothing leaves your computer.
- **Coding assistants**: programs that speak the Agent Client Protocol. Picking one in the chat
  starts it. It brings its own models and lists them in the panel's model picker. It reaches the
  schematic only through FerroSchem's commands, and asks before using its own tools on your files.

FerroSchem only looks: it never installs, downloads or starts a model runner. A coding assistant
runs with your rights, and only when you pick it.

## Review or Auto

The chat panel has two modes:

- **Review** (the default): an AI edit waits as a proposal. FerroSchem shows it as a diff on the
  canvas, with what it adds, removes and changes. Approve it to apply it as **one** undo step, or
  reject it and nothing changes. The **AI Assistant** button shows how many proposals wait.
  An edit of a Verilog or VHDL file is shown as its changed lines. Approving it puts the text in the
  file's tab, where you can undo it; nothing is saved until you save.
- **Auto**: AI edits apply straight away, each as one undo step. Auto is off every time FerroSchem
  starts.

The same review works from the command line and over MCP with the `ai.proposal.*` commands. See
[Commands](/reference/commands/#ai-review).

## Model files from the web

The assistant can ask FerroSchem to download a SPICE model file for a part. Every download waits
for you to allow it, and comes only from the sites listed in **Preferences > AI > Model
downloads**. See [Let the AI find a model](/guides/models/#let-the-ai-find-a-model).

## An MCP client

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
read, protected by a fresh random token each time the app starts. Add `--assistant` to hold the
agent to the [assistant's limits](#what-the-assistant-cannot-do); its edits then wait for your
review while Review mode is on.

In your agent's MCP settings, add a server whose command is `ferroschem-cli` with the arguments
above.

## What the assistant cannot do

The AI Assistant panel, a coding assistant, and an MCP client started with `--assistant` all work
under the same limits. They cannot approve or reject their own edits, undo or redo, open or create
documents, change the AI settings, allow model downloads or change the download sites, import or
remove models, install updates, compile Verilog-A and C code models, run layout checks, or make
layouts from Verilog. Those stay with you.

With Verilog and VHDL they can read the open files, propose edits, check the sources and run the
testbenches. They cannot trust a design for you, so code that reaches outside the run stays refused.

An MCP client started without `--assistant` is trusted like you at the command line, and can run
every command.
