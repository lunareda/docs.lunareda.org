---
title: Toolchains
description: The open-source programs FerroSchem can run, and where to find the install steps for your system.
---

FerroSchem draws, checks and simulates with nothing else installed. For some kinds of work it runs other
open-source programs. Install only the ones for the work you do.

## Pick your system

Each page installs the same tools, in the same order.

| System | Page |
| --- | --- |
| macOS | [macOS](/toolchains/macos/) |
| Windows | [Windows](/toolchains/windows/) |
| Ubuntu, Debian or Fedora on a PC | [Linux](/toolchains/linux/) |
| A browser | [Web app](/toolchains/web/) |

For an Intel Mac, Windows on Arm or a Raspberry Pi, see [Systems we have not tested yet](/install/untested/).

## What each tool is for

| To do this | You need |
| --- | --- |
| Draw, check and simulate | [ngspice](https://ngspice.sourceforge.io/), which comes with FerroSchem |
| Design for a real chip process | A PDK: SKY130, GF180MCU or IHP SG13G2 |
| Run Verilog | [Icarus Verilog](https://steveicarus.github.io/iverilog/), or [Verilator](https://www.veripool.org/verilator/) for large designs |
| Run VHDL | [GHDL](https://github.com/ghdl/ghdl) |
| Make a layout from Verilog | [LibreLane](https://librelane.readthedocs.io), with its tools or its container; see [What a layout needs](/guides/digital/#what-a-layout-needs) |
| Draw a schematic from Verilog | [Yosys](https://github.com/YosysHQ/yosys) |
| Format Verilog | [Verible](https://github.com/chipsalliance/verible) |
| Use Verilog-A models, such as the IHP transistors | [OpenVAF](https://openvaf.github.io/) |
| Use ngspice code models written in C | A C compiler |
| Look at a layout and edit it | Nothing |
| Run a design rule check (DRC) | [Magic](http://opencircuitdesign.com/magic/) or [KLayout](https://www.klayout.de/) |
| Compare a layout with its schematic (LVS) | Magic and [Netgen](http://opencircuitdesign.com/netgen/), or KLayout |
| Extract parasitics | Magic |
| Run Python scripts | Python 3 |
| Read unusual `xschemrc` files | Tcl, only when the built-in one is not enough |

## Verilog and VHDL blocks in a schematic

A testbench on its own needs only the simulator. A block inside an analog run also needs a recent
ngspice. The one that comes with FerroSchem, ngspice 47, runs all three:

| Block | Needs ngspice | Also needs |
| --- | --- | --- |
| Icarus Verilog | 43 or newer | |
| Verilator | 42 or newer | A C++ compiler |
| GHDL | 44 or newer | GHDL 5 or newer with the LLVM back end, and `clang` |

`ghdl --version` names the back end: `llvm`, `mcode` or `gcc`.

## Check your tools

- **In the app:** open **Preferences > Tools** (<kbd>Ctrl</kbd>+<kbd>,</kbd>). Each tool shows its path and
  version.
- **On the command line:** run `ferroschem-cli doctor`.

If a tool is installed but not listed there, see [How FerroSchem finds tools](/toolchains/finding-tools/).
