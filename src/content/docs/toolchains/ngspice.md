---
title: ngspice
description: Install ngspice, the open-source SPICE simulator FerroSchem runs, on macOS, Windows and Linux.
---

[ngspice](https://ngspice.sourceforge.io/) is the circuit simulator FerroSchem runs when you press
<kbd>F5</kbd>. The web app has its own copy built in; on the desktop, FerroSchem uses the ngspice
installed on your computer.

Every desktop download (the installers and the portable archives) carries ngspice 47. FerroSchem uses that copy only when it finds no other ngspice, so an ngspice you install
yourself always wins.

## Which version

ngspice 47 is the version FerroSchem is tested with. Older ones simulate ordinary schematics too,
but the [Verilog and VHDL blocks](/guides/digital/) need newer ones:

| Feature | Needs |
| --- | --- |
| Verilator blocks inside an analog run | ngspice 42 or newer, with its `vlnggen` script |
| Icarus Verilog blocks inside an analog run | ngspice 43 or newer, with its `ivlng` library |
| VHDL blocks inside an analog run | ngspice 44 or newer, with its `ghnggen` script |
| Verilog-A models through OpenVAF | ngspice built with OSDI support (the default in current releases) |

## macOS

With [Homebrew](https://brew.sh/):

```sh
brew install ngspice
```

This installs ngspice 47 with its scripts and code models, which FerroSchem finds next to the
program in `/opt/homebrew` (Apple silicon) or `/usr/local` (Intel).

## Windows

The ngspice project publishes a 64-bit build for Windows.

1. From the [ngspice download page](https://ngspice.sourceforge.io/download.html), download the
   64-bit Windows archive (`ngspice-47_64.7z` or a newer number). Unpack it with an archive tool
   that reads `.7z` files.
2. Move the `Spice64` folder it holds to `C:\Spice64`.
3. Add `C:\Spice64\bin` to your `Path`: search the Start menu for **Edit environment variables for
   your account**, select **Path**, **Edit**, **New**.
4. Quit and reopen FerroSchem.

The `bin` folder holds two programs: `ngspice.exe`, which opens a window of its own, and
`ngspice_con.exe`, the console version. The copy of ngspice that comes with FerroSchem uses
`ngspice_con.exe`. If a run opens an ngspice window or does not finish, set
**Preferences > Tools > ngspice** to `C:\Spice64\bin\ngspice_con.exe` (not yet verified on
every Windows machine).

With [MSYS2](https://www.msys2.org/), `pacman -S mingw-w64-ucrt-x86_64-ngspice` installs it in the
UCRT64 environment (not yet verified with FerroSchem). Add `C:\msys64\ucrt64\bin` to your `Path`, or
set the path in **Preferences > Tools**.

## Ubuntu and Debian

```sh
sudo apt install ngspice
```

Check the version with `ngspice -v`. Ubuntu 24.04 ships ngspice 42 and Debian 13 ships ngspice 44:
both simulate schematics, but Icarus Verilog blocks need 43 or newer, and ngspice 47 is what
FerroSchem is tested with. For a newer one, [build it from source](#build-from-source).

## Fedora

```sh
sudo dnf install ngspice
```

Current Fedora releases ship ngspice 47.

## Raspberry Pi OS

```sh
sudo apt install ngspice
```

Raspberry Pi OS uses Debian's packages, so the version is Debian's (44 on Raspberry Pi OS based on
Debian 13).

## Build from source

On Linux and macOS you can build ngspice yourself. The steps below follow the ngspice manual, with
the XSPICE and CIDER options FerroSchem's own build of ngspice 47 turns on. The manual lists every
other option, including what the Icarus Verilog blocks need.

```sh
# Debian, Ubuntu and Raspberry Pi OS: build tools
sudo apt install build-essential bison flex autoconf automake libtool libreadline-dev

curl -LO https://downloads.sourceforge.net/project/ngspice/ng-spice-rework/47/ngspice-47.tar.gz
tar -xzf ngspice-47.tar.gz
cd ngspice-47
mkdir release && cd release
../configure --enable-xspice --enable-cider --with-readline=yes
make -j"$(nproc)"
sudo make install
```

On macOS use `sysctl -n hw.ncpu` in place of `nproc`. The program goes to `/usr/local/bin/ngspice`,
which FerroSchem finds.

## Check it

```sh
ngspice -v
ferroschem-cli doctor
```

`doctor` shows ngspice, its scripts folder and its code model folder, and whether Verilog and VHDL
blocks can run inside it. In the app, **Preferences > Tools** shows the same.

If FerroSchem does not find ngspice, set its full path in **Preferences > Tools**, or in the
`NGSPICE_BIN` variable.
