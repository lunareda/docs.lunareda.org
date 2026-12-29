---
title: How LunarSchem finds tools
description: Where LunarSchem looks for simulators, compilers, layout tools and PDKs, and how to point it at one yourself.
---

LunarSchem looks for each tool by itself. Read this page when it does not find one, or uses the wrong one.

## Set a path yourself

1. Open **Preferences > Tools**.
2. Type the program's full path beside the tool and press <kbd>Enter</kbd>, or use **Browse...**.
3. Click **Detect again**.

**Reset to automatic** forgets the path. Of the command-line tool, only `serve` reads these paths: use an
[environment variable](#environment-variables) for the other commands.

## Where LunarSchem looks

When several of these name a tool, the **last** one wins:

1. **Found automatically:** on your `PATH`, then in the usual install folders. The ngspice that comes with
   LunarSchem is used only when there is no other.
2. **An environment variable**, such as `NGSPICE_BIN`.
3. **Preferences > Tools**, in the app.
4. **The workspace file**, `lunarschem.toml`, in its `[tools]` table.
5. **The local workspace file**, `lunarschem.local.toml`, for paths true only on one computer.
6. **The command line:** `--tool ngspice=/path/to/ngspice`, for one run.

Paths in a workspace file are used only after you trust that workspace once; see
[Workspaces](/guides/workspaces/#trust).

## The usual install folders

| System | Folders |
| --- | --- |
| macOS and Linux | `/opt/homebrew/bin`, `/usr/local/bin`, `~/.local/bin`, `/opt/oss-cad-suite/bin` and similar |
| macOS, also | KLayout in **Applications** |
| Windows | The folders of ngspice, Icarus Verilog, GHDL, KLayout and Python under `C:\Program Files`, `C:\Spice64\bin`, your account's own programs folder, `C:\msys64\ucrt64\bin`, and `C:\Tools` with the folders that [Tools on Windows](/toolchains/windows/) makes in it |

An app you open with a double-click does not get your terminal's `PATH`. On macOS and Linux, LunarSchem asks
your login shell for it once at start, so a tool your terminal finds is found by the app too.

A **PDK** is found in `~/.ciel`, `~/.volare`, `~/pdks` or `~/pdk`. On macOS and Linux also in
`/usr/local/share/pdk`, `/opt/pdk`, `/opt/pdks` and `/foss/pdks`.

## Environment variables

| Tool | Variable | Name in `[tools]` and `--tool` |
| --- | --- | --- |
| ngspice | `NGSPICE_BIN` | `ngspice` |
| ngspice scripts folder | `LUNARSCHEM_NGSPICE_SCRIPTS` | `ngspice_scripts` |
| ngspice code model folder | `LUNARSCHEM_NGSPICE_LIBS` | `ngspice_libs` |
| OpenVAF | `OPENVAF_BIN` | `openvaf` |
| C compiler | `CC` | `cc` |
| Icarus Verilog | `IVERILOG_BIN`, `VVP_BIN` | `iverilog`, `vvp` |
| Verilator | `VERILATOR_BIN` | `verilator` |
| GHDL | `GHDL_BIN` | `ghdl` |
| Magic | `MAGIC_BIN` | `magic` |
| Netgen | `NETGEN_BIN` | `netgen` |
| KLayout | `KLAYOUT_BIN` | `klayout` |
| LibreLane | `LIBRELANE_BIN` | `librelane` |
| OpenROAD | `OPENROAD_BIN` | `openroad` |
| Yosys | `YOSYS_BIN` | `yosys` |
| Docker or Podman | `DOCKER_BIN` | `docker` |
| Verible | `VERIBLE_BIN` | `verible` |
| Python | `LUNARSCHEM_PYTHON_BIN` | `python` |
| Tcl shell | `TCLSH_BIN` | `tclsh` |
| PDK root folder | `PDK_ROOT` | `pdk_root` |

The two ngspice folders are found next to the ngspice in use.

## Check what was found

```sh
lunarschem-cli tools --versions
```

A line reads like `found  ngspice  /opt/homebrew/bin/ngspice  [found automatically]  (** ngspice-47)`. `lunarschem-cli
doctor` also says whether Verilog and VHDL blocks can run inside an analog simulation, and if not, why.
