---
title: Tools on Linux
description: Install ngspice, a PDK, Verilog and VHDL simulators, OpenVAF, Magic, Netgen, KLayout and Python for FerroSchem on Ubuntu.
---

FerroSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

This page is for 64-bit x86 Linux, and its steps were tested on Ubuntu 26.04. Other distributions have the
same tools, but their package names and versions differ. For a Raspberry Pi, see
[Systems we have not tested yet](/install/untested/).

## What you need

| To do this | Install |
| --- | --- |
| Draw, check and simulate | Nothing: ngspice comes with FerroSchem |
| Design for a real chip process | [A PDK](#a-pdk) |
| Run Verilog or VHDL | [Icarus Verilog, Verilator or GHDL](#verilog-and-vhdl) |
| Use Verilog-A or C models | [OpenVAF or a C compiler](#verilog-a-and-c-models) |
| Check a layout | [KLayout, or Magic and Netgen](#layout-tools) |
| Run Python scripts | [Python 3](#python-and-tcl) |

## Before you start

Some steps put a program into `~/.local/bin`. Create that folder, then log out and in again so it is on
your `PATH`:

```sh
mkdir -p ~/.local/bin
```

To build a tool from source, you also need:

```sh
sudo apt install build-essential git
```

## ngspice

FerroSchem comes with ngspice 47 and uses it when it finds no other. **You do not need to install ngspice.**

Ubuntu's own package (`sudo apt install ngspice`) is version 45.2. If you install it, FerroSchem uses it
instead of its own copy. It gives the same results, but SKY130 takes much longer to load: a single inverter
took almost 4 minutes on our computer, and about half a minute with version 47.

### Build ngspice from source

To have version 47 for work outside FerroSchem too, build it:

```sh
sudo apt install build-essential bison flex autoconf automake libtool libreadline-dev

curl -LO https://downloads.sourceforge.net/project/ngspice/ng-spice-rework/47/ngspice-47.tar.gz
tar -xzf ngspice-47.tar.gz
cd ngspice-47
mkdir release && cd release
../configure --enable-xspice --enable-cider --with-readline=yes --without-x
make -j"$(nproc)"
sudo make install
```

`--without-x` leaves out ngspice's own plot windows. FerroSchem does not use them.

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

For the other PDKs, use `--pdk-family gf180mcu` or `--pdk-family ihp-sg13`. IHP needs
[one more step](#ihp-sg13g2-transistors). All three together take about 7 GB.

FerroSchem finds the PDKs in `~/.ciel` by itself. [Set up a PDK](/guides/pdks/) shows how to use one.

## Verilog and VHDL

| Simulator | Install |
| --- | --- |
| Icarus Verilog, the default for Verilog | `sudo apt install iverilog` |
| Verilator, for large designs, long runs and Verilog blocks | `sudo apt install verilator build-essential` |
| GHDL, for VHDL | `sudo apt install ghdl ghdl-llvm clang` |

All three run testbenches. For a [block in a schematic](/guides/digital/), use Verilator or GHDL: Ubuntu's
Icarus Verilog lacks the library that ngspice needs for it. Choose Verilator in your
[workspace](/guides/workspaces/):

```sh
ferroschem-cli config set digital.simulator verilator
```

## Verilog-A and C models

**Verilog-A** models need OpenVAF, and OpenVAF needs a library of LLVM 18:

```sh
sudo apt install libllvm18
```

From the [OpenVAF-Reloaded releases](https://github.com/OpenVAF/OpenVAF-Reloaded/releases), download the file
that ends in `linux-x86_64.tar.gz`. Then, in the folder with the download:

```sh
tar -xzf openvaf-r-*-linux-x86_64.tar.gz
mv openvaf-r-*-linux-x86_64/bin/openvaf-r ~/.local/bin/openvaf
```

The last line also renames the program: FerroSchem looks for `openvaf`.

**Code models** written in C need a C compiler: `sudo apt install build-essential`.

### IHP SG13G2 transistors

The IHP PDK comes with its transistor models as Verilog-A source. Compile them once, with the script that
the PDK brings along:

```sh
cd ~/.ciel/ihp-sg13g2/libs.tech/verilog-a
bash openvaf-compile-va.sh
```

The folder `~/.ciel/ihp-sg13g2/libs.tech/ngspice/osdi` then holds six `.osdi` files.

## Layout tools

| Tool | How to get it |
| --- | --- |
| KLayout, for DRC and LVS | [Install the project's package](#install-klayout) |
| Magic, for DRC and extraction | [Build it](#build-magic) |
| Netgen, for LVS | [Build it](#build-netgen) |

KLayout is the quick way to check a layout; only extraction needs Magic.

Do not use Ubuntu's own packages of Magic and Netgen. Its Magic is too old for the PDK files, and FerroSchem
does not understand the reports of its Netgen. The Ubuntu package called `netgen` is another program.

### Install KLayout

From the [KLayout download page](https://www.klayout.de/build.html), download the `.deb` for your Ubuntu
version. Then, in the folder with the download:

```sh
sudo apt install ./klayout_*_amd64.deb
```

### Build Magic

```sh
sudo apt install build-essential git m4 tcsh libx11-dev tcl-dev tk-dev \
  libcairo2-dev libglu1-mesa-dev freeglut3-dev libncurses-dev

git clone https://github.com/RTimothyEdwards/magic
cd magic
./configure
make
sudo make install
```

### Build Netgen

It needs the same packages as Magic. The `CFLAGS` setting is for Ubuntu's new C compiler, which refuses
Netgen's older code without it:

```sh
git clone https://github.com/RTimothyEdwards/netgen
cd netgen
CFLAGS="-O2 -std=gnu17" ./configure
make
sudo make install
```

## Python and Tcl

Python 3 is already installed. For the [Python package](/guides/python/), also run
`sudo apt install python3-venv`. For Tcl, use `sudo apt install tcl`.

## Check it

```sh
ferroschem-cli doctor
```

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How FerroSchem finds tools](/toolchains/finding-tools/).
