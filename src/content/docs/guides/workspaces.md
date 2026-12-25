---
title: Workspaces
description: Keep a design's PDK, libraries, tools, corners and testbenches in one folder that FerroSchem, the command line and your teammates share.
---

A workspace is a folder with a `ferroschem.toml` file in it. The file names what the design needs:
its PDK and corner, its symbol libraries, the tools to run, named corners and testbenches. Commit it
with the design, and everyone who opens the folder gets the same set-up.

A second file beside it, `ferroschem.local.toml`, holds what is true on one computer only, such as
the path to a tool. It stays out of version control. YAML works too: `ferroschem.yaml` and
`ferroschem.local.yaml` (one format per folder).

## Create one

- **In the app:** **File > New Workspace...**, or **Home > Workspace > New Workspace...**. Pick a
  folder, and optionally a sub-folder to create.
- **On the command line:**

  ```sh
  ferroschem-cli new my-chip --pdk sky130A   # a new folder with designs/, a .gitignore and CI checks
  ferroschem-cli new my-block --kind digital  # one for Verilog: rtl/, tb/ and a counter to start from
  ferroschem-cli init                         # a ferroschem.toml in the folder you are in
  ```

In the app, choose **Analog**, **Digital** or **Mixed**; on the command line, `--kind`. A digital workspace also
has `[digital]` settings; see [Verilog and VHDL](/guides/digital/#start-a-digital-workspace).

`new` also makes a git repository; `--no-git`, `--no-ci` and `--no-hooks` leave those parts out.

## The workspace file

```toml
[workspace]
schema = 1

[project]
name = "my-chip"

[pdk]
name = "sky130A"
corner = "tt"

[libraries]
search_paths = ["designs"]

[tools]
# Leave a tool out to have it found automatically.
ngspice = "ngspice"

[corners.tt]
lib = "tt"
temperature = 27

[testbenches.amp]
file = "designs/tb_amp.sch"
analysis = "tran 1n 1u"
corners = ["tt"]
limits = { "v(out)" = { min = 0, max = 1.8 } }
```

Paths are relative to the file and may use `~` and `$VARIABLES`. API keys are never read from a
workspace file.

From the command line, `ferroschem-cli config list`, `config set <key> <value>` and
`pdk use <name>` change it; add `--local` to write to the local file instead.

## Open one

- **File > Open Workspace...**, or the **Open Workspace...** card on **Home > Start**.
- **Home > Workspace** lists recent workspaces, and has **Open the last workspace at start**.

The workspace's name shows in the title bar and on the Start page. Opening a file inside the folder
uses the workspace's settings.

## Trust

A workspace can name programs for FerroSchem to run. The first time you open one that does, and
whenever those paths change, FerroSchem asks **Use This Workspace's Tools?** and lists them. Until
you choose **Use These Tools**, it uses your own tools instead and **Home > Workspace** says so,
with **Review...** to decide later. The web app never runs programs and never asks.

## The Workspace page and the files panel

**Home > Workspace** shows the open workspace:

- **Files** and **Problems** (files the workspace names that are missing, and other mistakes).
- **Check**, **Update Lock**, **Clean Output**, **Reveal Folder** and **Terminal**.
- **All Settings (Advanced)**, which edits the shared or the local file.
- **Add Folder...** shows another folder in the file tree too, and **Close Workspace** closes
  the workspace.

The button at the left end of the top bar, or **View > Workspace Files**, shows and hides a file tree
of the workspace beside the schematic. With no workspace open, it offers to open or make one.
<kbd>Ctrl</kbd>+<kbd>P</kbd> finds a file by name, and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>
searches inside the files. When a workspace file changes on disk, the desktop app reads it again.

## Check and test from the command line

```sh
ferroschem-cli check        # the workspace's files and settings; non-zero exit on errors
ferroschem-cli doctor       # this computer: tools, versions, and whether mixed runs work
ferroschem-cli list         # the testbenches, corners and members
ferroschem-cli test         # simulate every testbench at its corners and check the limits
ferroschem-cli lock         # record the tool versions; `lock --check` compares them later
ferroschem-cli watch test   # run the tests again whenever a file changes
```

`test` exits non-zero when a limit fails, so a build service can run it. A limit passes when every
value of its signal over the run stays between `min` and `max` (for an AC run, its magnitude in dB).
Device currents are saved only when a limit looks at a current, such as `i(r1)`.

To test the cells as they are in their layouts, add `circuit = "layout"` to a testbench, or pass
`--circuit layout`. See [Simulate with the layout's wires](/guides/layout/#simulate-with-the-layouts-wires).

## xschem projects

An xschem project keeps its settings in an `xschemrc` file. FerroSchem reads it as it is; see
[xschemrc and project settings](/guides/xschem/#xschemrc-and-project-settings).
