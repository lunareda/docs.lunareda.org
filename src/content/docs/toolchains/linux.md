---
title: Tools on Linux
description: Install ngspice, a PDK, Verilog and VHDL tools, LibreLane, OpenVAF, Magic, Netgen, KLayout and Python for LunarSchem on Ubuntu.
---

LunarSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

This page is for 64-bit x86 Linux, and its steps were tested on Ubuntu 26.04. Other distributions have the
same tools, but their package names and versions differ. For a Raspberry Pi, see
[Systems we have not tested yet](/install/untested/).

## What you need

| To do this | Install |
| --- | --- |
| Draw, check and simulate | Nothing: ngspice comes with LunarSchem |
| Design for a real chip process | [A PDK](#a-pdk) |
| Run Verilog or VHDL | [Icarus Verilog, Verilator or GHDL](#verilog-and-vhdl) |
| Format or draw Verilog, or test it with Python | [Verible, Yosys or cocotb](#more-tools-for-verilog) |
| Make a layout from Verilog | [LibreLane](#librelane) |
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

LunarSchem comes with ngspice 47 and uses it when it finds no other. **You do not need to install ngspice.**

Ubuntu's own package (`sudo apt install ngspice`) is version 45.2. If you install it, LunarSchem uses it
instead of its own copy. It gives the same results, but SKY130 takes much longer to load: a single inverter
took almost 4 minutes on our computer, and about half a minute with version 47.

### Build ngspice from source

To have version 47 for work outside LunarSchem too, build it:

```sh
sudo apt install build-essential curl bison flex autoconf automake libtool libreadline-dev

curl -LO https://downloads.sourceforge.net/project/ngspice/ng-spice-rework/47/ngspice-47.tar.gz
tar -xzf ngspice-47.tar.gz
cd ngspice-47
mkdir release && cd release
../configure --enable-xspice --enable-cider --with-readline=yes --without-x
make -j"$(nproc)"
sudo make install
```

`--without-x` leaves out ngspice's own plot windows. LunarSchem does not use them.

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

LunarSchem finds the PDKs in `~/.ciel` by itself. [Set up a PDK](/guides/pdks/) shows how to use one.

## Verilog and VHDL

| Simulator | Install |
| --- | --- |
| Icarus Verilog, the default for Verilog | `sudo apt install iverilog` |
| Verilator, for large designs, long runs and Verilog blocks | `sudo apt install verilator build-essential` |
| GHDL, for VHDL | `sudo apt install ghdl ghdl-llvm clang` |

All three run testbenches. For a [block in a schematic](/guides/digital/), install Verilator or GHDL: Ubuntu's
Icarus Verilog lacks the library that ngspice needs for it, so LunarSchem uses Verilator there by itself.

## More tools for Verilog

### Verible

It formats Verilog. From the [Verible releases](https://github.com/chipsalliance/verible/releases), download the file
that ends in `linux-static-x86_64.tar.gz`. Then, in the folder with the download:

```sh
tar -xzf verible-*-linux-static-x86_64.tar.gz
mv verible-*/bin/verible-verilog-format ~/.local/bin/
```

### Yosys

It draws a schematic from Verilog:

```sh
sudo apt install yosys
```

### cocotb

It runs tests written in Python, with Icarus Verilog or Verilator. Ubuntu does not let you add packages to its own Python, so
cocotb gets an environment of its own:

```sh
sudo apt install python3-venv python3-dev
python3 -m venv ~/.local/opt/cocotb
~/.local/opt/cocotb/bin/python -m pip install cocotb
```

Then tell LunarSchem to use it. In the app, open **Preferences > Tools** and set **Python** to
`/home/<you>/.local/opt/cocotb/bin/python`. On the command line, in the folder of your workspace:

```sh
lunarschem-cli config set tools.python "~/.local/opt/cocotb/bin/python" --local
```

### LibreLane

It makes a layout from Verilog, and starts many other programs to do so. It also needs [a PDK](#a-pdk). Choose one way.

**With a container,** when you already use Docker or Podman:

1. For Docker, install [Docker Engine](https://docs.docker.com/engine/install/ubuntu/), and
   [let your account use it](https://docs.docker.com/engine/install/linux-postinstall/). `docker run hello-world`
   must work without `sudo`.
2. Install LibreLane with pipx:

   ```sh
   sudo apt install pipx
   pipx install librelane
   pipx ensurepath
   ```

The first layout downloads the container, so it takes much longer than the next ones. The download has 1.8 GB and
takes about 8 GB on your disk.

**With Nix,** which brings all the programs:

1. Install Nix with the command under **Installing Nix** on
   [LibreLane's page for Linux](https://librelane.readthedocs.io/en/latest/installation/nix_installation/installation_linux.html). Use
   that command and not Ubuntu's package: it also sets where the finished programs come from.
2. Open a new terminal, and install LibreLane:

   ```sh
   nix profile install github:librelane/librelane/3.1.1
   ```

This takes about 6 GB on your disk. The download can take a while.

To try either one, download [my-pwm.zip](/examples/my-pwm.zip), the design of the
[digital tutorial](/start/digital-pwm/), and make its layout again. In the folder with the download:

```sh
unzip my-pwm.zip
cd my-pwm
lunarschem-cli hdl layout
```

[Make a layout](/guides/digital/#make-a-layout) shows the same in the app.

## Verilog-A and C models

**Verilog-A** models need OpenVAF, and OpenVAF needs a library of LLVM 18:

```sh
sudo apt install libllvm18
```

From the [OpenVAF-Reloaded releases](https://github.com/OpenVAF/OpenVAF-Reloaded/releases), download the file
that ends in `linux-x86_64.tar.gz`. Then, in the folder with the download:

```sh
tar -xzf openvaf-r-*-linux-x86_64.tar.gz
mv openvaf-r-*-linux-x86_64/bin/openvaf-r ~/.local/bin/
```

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
| Netgen, for LVS | `sudo apt install netgen-lvs` |

KLayout is the quick way to check a layout; only extraction needs Magic.

Do not use Ubuntu's own package of Magic: it is too old for the PDK files. The Ubuntu package called `netgen` is
another program; the right one is `netgen-lvs`.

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

You only need this for a newer version than Ubuntu's. It needs the same packages as Magic. The `CFLAGS` setting is for Ubuntu's new C compiler, which refuses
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
lunarschem-cli doctor
```

On Ubuntu it lists one problem at the end, about Icarus Verilog inside analog simulations. That is normal, and Verilator does
that job.

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How LunarSchem finds tools](/toolchains/finding-tools/).
