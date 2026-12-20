---
title: Verilog and VHDL simulators
description: Install Icarus Verilog, Verilator and GHDL for digital and mixed-signal simulation in FerroSchem.
---

FerroSchem runs Verilog and VHDL with open-source simulators. None is bundled; install the ones
you need. [Verilog and VHDL](/guides/digital/) shows how to use them.

| Simulator | Programs | Runs | Inside an analog run, needs |
| --- | --- | --- | --- |
| [Icarus Verilog](https://steveicarus.github.io/iverilog/) | `iverilog`, `vvp` | Verilog; the default | ngspice 43 or newer, with its `ivlng` library |
| [Verilator](https://www.veripool.org/verilator/) | `verilator` | Large Verilog designs and long runs | ngspice 42 or newer, with its `vlnggen` script, and a C++ compiler |
| [GHDL](https://github.com/ghdl/ghdl) | `ghdl` | VHDL | GHDL 5.0 or newer with the LLVM back end, ngspice 44 or newer, and `clang` |

A testbench run on its own needs only the simulator. A Verilog or VHDL block inside a schematic's
analog run also needs a suitable ngspice; see [ngspice](/toolchains/ngspice/#which-version).

## Icarus Verilog

| System | Install |
| --- | --- |
| macOS | `brew install icarus-verilog` |
| Ubuntu, Debian, Raspberry Pi OS | `sudo apt install iverilog` |
| Fedora | `sudo dnf install iverilog` |
| Windows | [MSYS2](https://www.msys2.org/): `pacman -S mingw-w64-ucrt-x86_64-iverilog`, then add `C:\msys64\ucrt64\bin` to your `Path` (not yet verified with FerroSchem) |

Check: `iverilog -V` and `vvp -V`.

## Verilator

Verilator turns Verilog into C++, so it also needs a C++ compiler and `make`.

| System | Install |
| --- | --- |
| macOS | `brew install verilator`; the command-line developer tools (`xcode-select --install`) provide the compiler |
| Ubuntu, Debian, Raspberry Pi OS | `sudo apt install verilator build-essential` |
| Fedora | `sudo dnf install verilator gcc-c++ make` |
| Windows | MSYS2: `pacman -S mingw-w64-ucrt-x86_64-verilator` (not yet verified with FerroSchem) |

Check: `verilator --version`.

## GHDL

| System | Install |
| --- | --- |
| macOS 13 or newer | `brew install --cask ghdl` (GHDL with the LLVM back end) |
| Debian 13, Raspberry Pi OS based on it | `sudo apt install ghdl ghdl-llvm clang` (GHDL 5) |
| Ubuntu | `sudo apt install ghdl ghdl-llvm clang`; Ubuntu 24.04 has GHDL 4, which runs VHDL testbenches but not VHDL blocks inside analog runs |
| Fedora | `sudo dnf install ghdl` (not yet verified which back end it has) |
| Windows | The Windows builds on the [GHDL releases page](https://github.com/ghdl/ghdl/releases), or MSYS2: `pacman -S mingw-w64-ucrt-x86_64-ghdl-llvm` (not yet verified with FerroSchem) |

Check: `ghdl --version`. The output names the back end: `llvm`, `mcode` or `gcc`. Only the LLVM
back end can build VHDL blocks for an analog run; when the `ghdl` in use has another back end,
FerroSchem looks for a `ghdl-llvm` beside it.

## All three at once

The [OSS CAD Suite](https://github.com/YosysHQ/oss-cad-suite-build) is a nightly bundle of
open-source digital design tools for Linux, macOS and Windows, including Icarus Verilog, Verilator
and GHDL. Unpack it to `/opt/oss-cad-suite` on Linux or macOS and FerroSchem finds its programs
there; elsewhere, add its `bin` folder to your `PATH`. Its GHDL back end may not be LLVM; check as
above.

## Check them all

```sh
ferroschem-cli doctor
```

The **digital simulators** part of the report says, for each one, whether it was found and whether
it can run inside an analog simulation, and if not, why. In the app, **Home > Environment** shows
the same under **Digital (Verilog, VHDL)**.
