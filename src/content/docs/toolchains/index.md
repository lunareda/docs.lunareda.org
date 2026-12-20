---
title: Toolchains
description: The open-source programs FerroSchem can run, how it finds them, and how to check that it did.
---

:::note
The install steps in this section follow each project's own documentation and are being verified on
each platform. Steps we have not yet run ourselves are marked as such. Package names and versions
change over time; when a step fails, the project's own install page has the last word.
:::

FerroSchem draws, checks and netlists schematics by itself. For simulation and the other flows it
runs open-source programs that you install. None of them is needed to start; install the ones for
the work you do.

## What each tool is for

| Tool | Needed for | Page |
| --- | --- | --- |
| ngspice | Simulating schematics on the desktop | [ngspice](/toolchains/ngspice/) |
| A PDK (SKY130, GF180MCU, IHP SG13G2) | Designing for a real chip process | [PDKs with ciel](/toolchains/pdks/) |
| OpenVAF | Verilog-A models, such as the IHP transistors | [Verilog-A and code models](/toolchains/verilog-a/) |
| A C compiler | ngspice code models written in C | [Verilog-A and code models](/toolchains/verilog-a/#a-c-compiler-for-code-models) |
| Icarus Verilog (`iverilog`, `vvp`) | Verilog testbenches and Verilog blocks in a schematic | [Verilog and VHDL simulators](/toolchains/digital/) |
| Verilator | Large Verilog designs and long runs | [Verilog and VHDL simulators](/toolchains/digital/#verilator) |
| GHDL | VHDL testbenches and VHDL blocks | [Verilog and VHDL simulators](/toolchains/digital/#ghdl) |
| Magic | DRC, LVS and extraction | [Layout tools](/toolchains/layout/#magic) |
| Netgen | LVS | [Layout tools](/toolchains/layout/#netgen) |
| KLayout | DRC and LVS with the PDK's KLayout rule decks | [Layout tools](/toolchains/layout/#klayout) |
| Python 3 | Python scripts and the Python package | [Python and Tcl](/toolchains/scripting/) |
| Tcl (`tclsh`) | Optional: `xschemrc` code the built-in Tcl cannot run | [Python and Tcl](/toolchains/scripting/#tcl) |

Local AI model runners and coding assistants are found the same way, from
**Preferences > AI**; see [Use your own AI agent](/guides/agents/#models-on-your-own-computer).

The web app cannot start programs on your computer. It has ngspice built in; for the others, run
the [Local Bridge](/reference/cli/#sim-bridge) on your computer.

## How FerroSchem finds a tool

For each tool FerroSchem looks in these places, and the **last** one that names the tool wins:

1. **Found automatically:** the program on your `PATH`, then on your login shell's `PATH`, then in
   the usual install folders, such as `/opt/homebrew/bin`, `/usr/local/bin`, `~/.local/bin`,
   `/opt/oss-cad-suite/bin`, or on Windows the ngspice, Icarus Verilog, GHDL and KLayout folders
   under `C:\Program Files`. A copy of ngspice that
   came with FerroSchem is used only when no other is found.
2. **An environment variable**, such as `NGSPICE_BIN` (table below).
3. **Preferences > Tools**, where you can browse to a program.
4. **The workspace file**, `ferroschem.toml`, in its `[tools]` table.
5. **The local workspace file**, `ferroschem.local.toml`, for paths true only on one computer.
6. **The command line:** `--tool ngspice=/path/to/ngspice` for one run.

An app started by double-clicking does not get your terminal's `PATH`. On macOS and Linux,
FerroSchem asks your login shell for its `PATH` and the tool variables once at start, so a tool
your terminal finds is found by the app too.

Paths in a workspace file are used only after you trust that workspace once; see
[Workspaces](/guides/workspaces/#trust).

| Tool | Variable | Key in `[tools]` and `--tool` |
| --- | --- | --- |
| ngspice | `NGSPICE_BIN` | `ngspice` |
| ngspice scripts folder | `FERROSCHEM_NGSPICE_SCRIPTS` | `ngspice_scripts` |
| ngspice code model folder | `FERROSCHEM_NGSPICE_LIBS` | `ngspice_libs` |
| OpenVAF | `OPENVAF_BIN` | `openvaf` |
| C compiler | `CC` | `cc` |
| Icarus Verilog | `IVERILOG_BIN`, `VVP_BIN` | `iverilog`, `vvp` |
| Verilator | `VERILATOR_BIN` | `verilator` |
| GHDL | `GHDL_BIN` | `ghdl` |
| Magic | `MAGIC_BIN` | `magic` |
| Netgen | `NETGEN_BIN` | `netgen` |
| KLayout | `KLAYOUT_BIN` | `klayout` |
| Python | `FERROSCHEM_PYTHON_BIN` | `python` |
| Tcl shell | `TCLSH_BIN` | `tclsh` |
| PDK root folder | `PDK_ROOT` | `pdk_root` |

The two ngspice folders are found next to the ngspice in use. The PDK root is found in
`~/.ciel`, `~/.volare`, `~/pdks`, `~/pdk`, `/usr/local/share/pdk`, `/opt/pdk`, `/opt/pdks` or
`/foss/pdks` when it holds a PDK FerroSchem knows.

## Check what was found

- **In the app:** **Preferences > Tools** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) lists every tool with the
  path in use, where that path came from, and its version. **Detect again** looks once more after
  you install something; **Browse...** sets a path; **Reset to automatic** forgets it.
  **Home > Environment** gives the same picture by area.
- **On the command line:**

  ```sh
  ferroschem-cli tools --versions   # each tool, its path and where it came from
  ferroschem-cli doctor             # the same, plus whether mixed analog and digital runs can work
  ```

  A line reads like `ok  ngspice  /opt/homebrew/bin/ngspice  [found automatically]  ** ngspice-47`.

After you install a tool, quit and reopen FerroSchem, or press **Detect again**.
