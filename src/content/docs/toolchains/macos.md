---
title: Tools on macOS
description: Install ngspice, a PDK, Verilog and VHDL tools, LibreLane, OpenVAF, Magic, Netgen, KLayout and Python for LunarSchem on a Mac.
---

LunarSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

This page is for Macs with Apple silicon, and its steps were tested on a new installation of macOS 27. For a Mac
with an Intel processor, see [Systems we have not tested yet](/install/untested/).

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

Run the commands in **Terminal**.

1. Install [Homebrew](https://brew.sh/) with the command on its page. It also installs Apple's command-line
   developer tools, which have the compilers that several tools need.
2. At its end, Homebrew prints **Next steps** with commands that add it to your `PATH`. Run them, then open a new
   terminal.

### Programs that macOS blocks

Some projects do not pay for Apple's signature. macOS marks what your browser downloads and then refuses to start such
a program. The steps below remove that mark with `xattr`.

Remove it **before** you start the program for the first time. macOS remembers what it has blocked, and the program then hangs
even without the mark. If that happens, remove the mark and restart your Mac.

Do this only for a download from the project's own page.

## ngspice

LunarSchem comes with ngspice 47 and uses it when it finds no other. **You do not need to install ngspice.**

To have it for work outside LunarSchem too:

```sh
brew install ngspice
```

## A PDK

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built PDKs.

1. Install it with pipx:

   ```sh
   brew install pipx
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

| Simulator | How to get it |
| --- | --- |
| Icarus Verilog, the default for Verilog | `brew install icarus-verilog` |
| Verilator, for large designs, long runs and Verilog blocks | `brew install verilator lz4` |
| GHDL, for VHDL | [Install the project's build](#install-ghdl) |

All three run testbenches. For a [block in a schematic](/guides/digital/), use Verilator or GHDL: Homebrew's
Icarus Verilog lacks the library that ngspice needs for it. When both are installed, LunarSchem picks Verilator for such a
block by itself.

### Install GHDL

1. From the [GHDL releases page](https://github.com/ghdl/ghdl/releases), download the file that starts with `ghdl-llvm-6`
   and ends in `macos26-aarch64.tar.gz`. On macOS 15, take the one that ends in `macos15-aarch64.tar.gz`.
2. In the folder with the download, unpack it, remove the mark, and add it to your `PATH`:

   ```sh
   mkdir -p ~/.local/opt/ghdl
   tar -xzf ghdl-llvm-6*-aarch64.tar.gz -C ~/.local/opt/ghdl --strip-components 1
   xattr -dr com.apple.quarantine ~/.local/opt/ghdl
   echo 'export PATH="$HOME/.local/opt/ghdl/bin:$PATH"' >> ~/.zprofile
   ```

3. Open a new terminal.

Do not link `ghdl` into another folder: it looks for its libraries beside itself.

## More tools for Verilog

### Verible

It formats Verilog.

1. From the [Verible releases](https://github.com/chipsalliance/verible/releases), download the file that ends in
   `macOS.tar.gz`.
2. In the folder with the download, unpack it, remove the mark, and add it to your `PATH`:

   ```sh
   mkdir -p ~/.local/opt/verible
   tar -xzf verible-*-macOS.tar.gz -C ~/.local/opt/verible --strip-components 1
   xattr -dr com.apple.quarantine ~/.local/opt/verible
   echo 'export PATH="$HOME/.local/opt/verible/bin:$PATH"' >> ~/.zprofile
   ```

3. Open a new terminal.

### Yosys

It draws a schematic from Verilog:

```sh
brew install yosys
```

### cocotb

It runs tests written in Python, with Icarus Verilog or Verilator. Homebrew's newest Python is too new for cocotb 2.1, so
use version 3.14, in an environment of its own:

```sh
brew install python@3.14
/opt/homebrew/bin/python3.14 -m venv ~/.local/opt/cocotb
~/.local/opt/cocotb/bin/python -m pip install cocotb
```

Then tell LunarSchem to use it. In the app, open **Preferences > Tools** and set **Python** to
`/Users/<you>/.local/opt/cocotb/bin/python`. On the command line, in the folder of your workspace:

```sh
lunarschem-cli config set tools.python "~/.local/opt/cocotb/bin/python" --local
```

### LibreLane

It makes a layout from Verilog, and starts many other programs to do so. It also needs [a PDK](#a-pdk). Choose one way.

**With Nix,** which brings all the programs. This takes about 4 GB:

1. Install Nix with the command under **Installing Nix** on
   [LibreLane's page for macOS](https://librelane.readthedocs.io/en/latest/installation/nix_installation/installation_macos.html). Use
   that command and not another one for Nix: it also sets where the finished programs come from.
2. Open a new terminal, and install LibreLane:

   ```sh
   nix profile install github:librelane/librelane/3.1.1
   ```

**With a container,** when you already use Docker or Podman. The first layout downloads about 3 GB:

```sh
brew install pipx python@3.14
pipx install --python /opt/homebrew/bin/python3.14 librelane
```

To try either one, download [my-pwm.zip](/examples/my-pwm.zip), the design of the
[digital tutorial](/start/digital-pwm/), and make its layout again. In the folder with the download:

```sh
unzip my-pwm.zip
cd my-pwm
lunarschem-cli hdl layout
```

[Make a layout](/guides/digital/#make-a-layout) shows the same in the app.

## Verilog-A and C models

**Verilog-A** models need OpenVAF.

1. From the [OpenVAF-Reloaded releases](https://github.com/OpenVAF/OpenVAF-Reloaded/releases), download the file that ends
   in `macos-aarch64.tar.gz`.
2. In the folder with the download, unpack it and remove the mark:

   ```sh
   mkdir -p ~/.local/opt/openvaf
   tar -xzf openvaf-r-*-macos-aarch64.tar.gz -C ~/.local/opt/openvaf --strip-components 1
   xattr -dr com.apple.quarantine ~/.local/opt/openvaf
   ```

3. Sign its libraries on your Mac, and add it to your `PATH`:

   ```sh
   codesign --force --sign - ~/.local/opt/openvaf/lib/*.dylib
   echo 'export PATH="$HOME/.local/opt/openvaf/bin:$PATH"' >> ~/.zprofile
   ```

   In version `v24.0.2mob`, the signatures of three libraries do not match their content, and macOS ends the program at once.
   This gives them new ones.

4. Open a new terminal.

**Code models** written in C need nothing more than [the developer tools](#before-you-start).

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

KLayout is the quick way to check a layout; extraction needs Magic.

### Install KLayout

1. From the [KLayout download page](https://www.klayout.de/build.html), download the file that starts with `arm64ST` and has
   the name of your macOS version in it: `GoldenGate` for macOS 27, `Tahoe` for macOS 26. The site can be slow.
2. Open the disk image and drag **klayout** into **Applications**.
3. Remove the mark, before you open it:

   ```sh
   xattr -dr com.apple.quarantine /Applications/klayout.app
   ```

LunarSchem finds it in **Applications** by itself. KLayout needs [the developer tools](#before-you-start) to start.

This KLayout runs the DRC and LVS of SKY130 and IHP, and the LVS of GF180MCU. **For the DRC of GF180MCU, use Magic:** its KLayout
rules need a newer Ruby than macOS has.

### Build Magic

```sh
brew install cairo tcl-tk@8 gnu-sed
brew install --cask xquartz

git clone https://github.com/RTimothyEdwards/magic
cd magic
./scripts/configure_mac
make
sudo make install
```

LunarSchem runs Magic without a window. To use Magic's own window as well, log out and in again first, so that XQuartz
can start.

### Build Netgen

It needs `tcl-tk@8` too. The `CFLAGS` setting is for Apple's compiler, which refuses Netgen's older code without it:

```sh
brew install tcl-tk@8

git clone https://github.com/RTimothyEdwards/netgen
cd netgen
TCL="$(brew --prefix tcl-tk@8)/lib"
CFLAGS="-O2 -Wno-error=implicit-function-declaration" ./configure --with-tcl="$TCL" --with-tk="$TCL"
make
sudo make install
```

## Python and Tcl

Python 3 comes with [the developer tools](#before-you-start), and Tcl comes with macOS. LunarSchem finds both. For the
[Python package](/guides/python/), make a virtual environment with `python3 -m venv`.

## Check it

```sh
lunarschem-cli doctor
```

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How LunarSchem finds tools](/toolchains/finding-tools/).
