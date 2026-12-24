---
title: Tools on macOS
description: Install ngspice, a PDK, Verilog and VHDL simulators, OpenVAF, Magic, Netgen, KLayout and Python for FerroSchem on a Mac.
---

FerroSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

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

Most tools install with [Homebrew](https://brew.sh/). Run the commands in **Terminal**.

Some steps link a program into `~/.local/bin`. If that folder is not on your `PATH` yet, add
`export PATH="$HOME/.local/bin:$PATH"` to `~/.zprofile` and open a new terminal.

## ngspice

FerroSchem comes with ngspice 47 and uses it when it finds no other. For your own copy:

```sh
brew install ngspice
```

This installs ngspice with its scripts and code models, which FerroSchem finds by itself.

## A PDK

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built PDKs.

1. Install it:

   ```sh
   python3 -m pip install --user --upgrade ciel
   ```

   If the shell then cannot find `ciel`, add Python's user `bin` folder to your `PATH`.
   `python3 -m site --user-base` prints the folder that holds it.

2. List the versions, then download one by the name the list shows:

   ```sh
   ciel ls-remote --pdk-family sky130
   ciel enable --pdk-family sky130 <version>
   ```

For the other PDKs, use `--pdk-family gf180mcu` or `--pdk-family ihp-sg13`. FerroSchem finds the PDKs
in `~/.ciel` by itself. [Set up a PDK](/guides/pdks/) shows how to use one.

## Verilog and VHDL

| Simulator | Install |
| --- | --- |
| Icarus Verilog, the default for Verilog | `brew install icarus-verilog` |
| Verilator, for large designs and long runs | `brew install verilator`, and `xcode-select --install` for the compiler |
| GHDL, for VHDL (macOS 13 or newer) | `brew install --cask ghdl` |

## Verilog-A and C models

**Verilog-A** models need OpenVAF. There is no ready-made program for macOS: build
[OpenVAF-Reloaded](https://github.com/OpenVAF/OpenVAF-Reloaded) from source, following its README, then
copy the program it builds to `~/.local/bin/openvaf`.

**Code models** written in C need the command-line developer tools:

```sh
xcode-select --install
```

## Layout tools

**KLayout:** download the disk image for your macOS version from the
[KLayout download page](https://www.klayout.de/build.html). Then link its program so FerroSchem finds it:

```sh
mkdir -p ~/.local/bin
ln -sf /Applications/klayout.app/Contents/MacOS/klayout ~/.local/bin/klayout
```

**Magic and Netgen** are built from source, against Tcl/Tk and an X11 server. Install Tcl/Tk with
`brew install tcl-tk`, and an X11 server for macOS. Then build each one:

```sh
git clone https://github.com/RTimothyEdwards/magic
cd magic
./configure
make
sudo make install
```

Do the same with `https://github.com/RTimothyEdwards/netgen`. Magic's documentation for macOS says
which Tcl/Tk folders to pass to `./configure`.

## Python and Tcl

Python 3 comes with the command-line developer tools; `brew install python` installs a newer one. Tcl
comes with macOS. FerroSchem finds both.

## Check it

```sh
ferroschem-cli doctor
```

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How FerroSchem finds tools](/toolchains/finding-tools/).
