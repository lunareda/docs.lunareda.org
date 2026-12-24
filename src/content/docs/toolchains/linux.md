---
title: Tools on Linux
description: Install ngspice, a PDK, Verilog and VHDL simulators, OpenVAF, Magic, Netgen, KLayout and Python for FerroSchem on Ubuntu, Debian and Fedora.
---

FerroSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

This page is for 64-bit x86 Linux. For a Raspberry Pi, see [Tools on Raspberry Pi](/toolchains/raspberry-pi/).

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

To build a tool from source on Ubuntu or Debian, you also need:

```sh
sudo apt install build-essential git
```

## ngspice

FerroSchem comes with ngspice 47 and uses it when it finds no other. An ngspice you install wins, also
when it is older:

| System | Install | Version |
| --- | --- | --- |
| Fedora | `sudo dnf install ngspice` | 47 |
| Debian 13 | `sudo apt install ngspice` | 44 |
| Ubuntu 24.04 | `sudo apt install ngspice` | 42 |

On Ubuntu and Debian, the copy in FerroSchem is the better choice:
[Verilog and VHDL blocks](/guides/digital/) need a newer one than those systems have.

### Build ngspice from source

```sh
sudo apt install build-essential bison flex autoconf automake libtool libreadline-dev

curl -LO https://downloads.sourceforge.net/project/ngspice/ng-spice-rework/47/ngspice-47.tar.gz
tar -xzf ngspice-47.tar.gz
cd ngspice-47
mkdir release && cd release
../configure --enable-xspice --enable-cider --with-readline=yes
make -j"$(nproc)"
sudo make install
```

## A PDK

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built PDKs.

1. Install it with pipx. On Fedora, use `sudo dnf install pipx` for the first line:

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

| Simulator | Ubuntu, Debian | Fedora |
| --- | --- | --- |
| Icarus Verilog, the default for Verilog | `sudo apt install iverilog` | `sudo dnf install iverilog` |
| Verilator, for large designs and long runs | `sudo apt install verilator build-essential` | `sudo dnf install verilator gcc-c++ make` |
| GHDL, for VHDL | `sudo apt install ghdl ghdl-llvm clang` | `sudo dnf install ghdl` |

Ubuntu 24.04 has GHDL 4. It runs VHDL testbenches, but a VHDL block in a schematic needs GHDL 5.

## Verilog-A and C models

**Verilog-A** models need OpenVAF. Download the Linux program from the
[OpenVAF download page](https://openvaf.github.io/download), then:

```sh
tar -xzf openvaf_*_linux_amd64.tar.gz
mv openvaf ~/.local/bin/
```

**Code models** written in C need a C compiler: `sudo apt install build-essential`, or
`sudo dnf install gcc` on Fedora.

## Layout tools

| Tool | Ubuntu | Debian 13 | Fedora |
| --- | --- | --- | --- |
| KLayout | The `.deb` from the [KLayout download page](https://www.klayout.de/build.html) | `sudo apt install klayout` | The `.rpm` from the same page |
| Magic | [Build it](#build-magic) | [Build it](#build-magic) | `sudo dnf install magic` |
| Netgen | `sudo apt install netgen-lvs` | `sudo apt install netgen-lvs` | [Build it](#build-netgen) |

Ubuntu's own Magic and KLayout packages are too old for the newest PDK files.

On Ubuntu and Debian the program is called `netgen-lvs`. Link it to the name FerroSchem looks for:

```sh
ln -sf /usr/bin/netgen-lvs ~/.local/bin/netgen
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

It needs the same packages as Magic.

```sh
git clone https://github.com/RTimothyEdwards/netgen
cd netgen
./configure
make
sudo make install
```

## Python and Tcl

Python 3 is already installed. For the [Python package](/guides/python/), also run
`sudo apt install python3-venv` on Ubuntu and Debian. For Tcl, use `sudo apt install tcl` or
`sudo dnf install tcl`.

## Check it

```sh
ferroschem-cli doctor
```

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How FerroSchem finds tools](/toolchains/finding-tools/).
