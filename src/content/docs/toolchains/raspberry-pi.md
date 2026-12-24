---
title: Tools on Raspberry Pi
description: Install ngspice, a PDK, Verilog and VHDL simulators, OpenVAF, Magic, Netgen, KLayout and Python for FerroSchem on Raspberry Pi OS and other arm64 Linux.
---

FerroSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

The commands are for the 64-bit Raspberry Pi OS based on Debian 13.

## What you need

| To do this | Install |
| --- | --- |
| Draw, check and simulate | Nothing: ngspice comes with FerroSchem |
| Design for a real chip process | [A PDK](#a-pdk) |
| Run Verilog or VHDL | [Icarus Verilog, Verilator or GHDL](#verilog-and-vhdl) |
| Use Verilog-A or C models | [OpenVAF or a C compiler](#verilog-a-and-c-models) |
| Check a layout | [Magic, Netgen or KLayout](#layout-tools) |
| Run Python scripts | [Python 3](#python-and-tcl) |

## Before you start

Some steps put a program into `~/.local/bin`. Create that folder, then log out and in again so it is on
your `PATH`:

```sh
mkdir -p ~/.local/bin
```

PDKs and source builds need a few gigabytes. Check the free space on your card with `df -h ~`.

## ngspice

FerroSchem comes with ngspice 47 and uses it when it finds no other. You need nothing else. The one from
`sudo apt install ngspice` is version 44 and would be used in its place.

## A PDK

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built PDKs.

1. Install it with pipx:

   ```sh
   sudo apt install pipx
   pipx install ciel
   pipx ensurepath
   ```

2. Open a new terminal, list the versions, then download one by the name the list shows:

   ```sh
   ciel ls-remote --pdk-family sky130
   ciel enable --pdk-family sky130 <version>
   ```

For the other PDKs, use `--pdk-family gf180mcu` or `--pdk-family ihp-sg13`. FerroSchem finds the PDKs
in `~/.ciel` by itself. [Set up a PDK](/guides/pdks/) shows how to use one.

## Verilog and VHDL

| Simulator | Install |
| --- | --- |
| Icarus Verilog, the default for Verilog | `sudo apt install iverilog` |
| Verilator, for large designs and long runs | `sudo apt install verilator build-essential` |
| GHDL, for VHDL | `sudo apt install ghdl ghdl-llvm clang` |

## Verilog-A and C models

**Verilog-A** models need OpenVAF. There is no ready-made program for Arm: build
[OpenVAF-Reloaded](https://github.com/OpenVAF/OpenVAF-Reloaded) from source, following its README, then
copy the program it builds to `~/.local/bin/openvaf`.

**Code models** written in C need a C compiler: `sudo apt install build-essential`.

## Layout tools

KLayout and Netgen come from apt. Link Netgen to the name FerroSchem looks for:

```sh
sudo apt install klayout netgen-lvs
ln -sf /usr/bin/netgen-lvs ~/.local/bin/netgen
```

Magic is built from source:

```sh
sudo apt install build-essential git m4 tcsh libx11-dev tcl-dev tk-dev \
  libcairo2-dev libglu1-mesa-dev freeglut3-dev libncurses-dev

git clone https://github.com/RTimothyEdwards/magic
cd magic
./configure
make
sudo make install
```

## Python and Tcl

Python 3 is already installed. For the [Python package](/guides/python/), also run
`sudo apt install python3-venv`. For Tcl, run `sudo apt install tcl`.

## Check it

```sh
ferroschem-cli doctor
```

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How FerroSchem finds tools](/toolchains/finding-tools/).
