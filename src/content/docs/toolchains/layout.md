---
title: Layout tools
description: Install Magic, Netgen and KLayout for DRC, LVS and parasitic extraction in FerroSchem.
---

FerroSchem's [layout checks](/guides/layout/) run three open-source tools:

| Check | Tools |
| --- | --- |
| DRC | Magic or KLayout |
| LVS | Magic and Netgen, or KLayout |
| Extraction | Magic, and ngspice to simulate the result |

Each check also needs the PDK's rule files: install the PDK with [ciel](/toolchains/pdks/), which
includes the Magic, Netgen and KLayout files.

These tools run best on Linux and macOS. We have not yet verified the layout checks on Windows.

FerroSchem was tested with Magic 8.3.709, Netgen 1.5.334 and KLayout 0.30.14. Older versions in some
distributions may not read the newest PDK files; when a check stops with a tool error, try a newer
tool first.

## Magic

[Magic](http://opencircuitdesign.com/magic/) does DRC, extracts the circuit for LVS, and extracts
parasitics.

| System | Install |
| --- | --- |
| Fedora | `sudo dnf install magic` |
| Ubuntu | `sudo apt install magic`; Ubuntu 24.04 has an older 8.3.105, so building from source is better |
| Debian 13, Raspberry Pi OS | Build from source |
| macOS | Build from source |
| Windows | Not available as a Windows program |

**Build from source on Linux**, following Magic's own instructions:

```sh
# Debian, Ubuntu and Raspberry Pi OS
sudo apt install build-essential git m4 tcsh libx11-dev tcl-dev tk-dev \
  libcairo2-dev libglu1-mesa-dev freeglut3-dev libncurses-dev

git clone https://github.com/RTimothyEdwards/magic
cd magic
./configure
make
sudo make install     # installs /usr/local/bin/magic
```

**On macOS**, Magic builds against Tcl/Tk and an X11 server. Install them with Homebrew
(`brew install tcl-tk`) and an X11 server for macOS, then build as above, passing the Tcl/Tk
folders to `./configure` as Magic's documentation for macOS describes. We have not yet written out
and verified these steps.

Check: `magic -dnull -noconsole --version` prints the version.

## Netgen

[Netgen](http://opencircuitdesign.com/netgen/) compares the layout's netlist with the schematic's.
Netgen 1.5 is the version the PDKs' set-up files are written for.

| System | Install |
| --- | --- |
| Ubuntu, Debian, Raspberry Pi OS | `sudo apt install netgen-lvs`, then the link below |
| Fedora | Build from source; Fedora's `netgen` package is the older 1.3 |
| macOS | Build from source |
| Windows | Not available as a Windows program |

Debian and Ubuntu name the program `netgen-lvs`, because `netgen` is another program there.
FerroSchem looks for `netgen`, so link it:

```sh
mkdir -p ~/.local/bin
ln -sf /usr/bin/netgen-lvs ~/.local/bin/netgen
```

Or set **Preferences > Tools > Netgen** to `/usr/bin/netgen-lvs`.

**Build from source:**

```sh
# Debian, Ubuntu and Raspberry Pi OS; Magic's build packages cover it
git clone https://github.com/RTimothyEdwards/netgen
cd netgen
./configure
make
sudo make install     # installs /usr/local/bin/netgen
```

## KLayout

[KLayout](https://www.klayout.de/) runs the PDKs' KLayout DRC and LVS rule decks. The GF180MCU
DRC deck needs KLayout 0.30 or newer.

| System | Install |
| --- | --- |
| macOS | The disk image for your macOS version from the [KLayout download page](https://www.klayout.de/build.html), then the link below |
| Ubuntu, Debian | The `.deb` for your release from the KLayout download page (newest), or `sudo apt install klayout` (Ubuntu 24.04 has 0.28; Debian 13 has 0.30) |
| Fedora | The `.rpm` for your release from the KLayout download page |
| Raspberry Pi OS | `sudo apt install klayout` |
| Windows | `winget install KLayout.KLayout`, or the installer from the KLayout download page |

**On macOS**, KLayout installs as an app. Link its program so FerroSchem finds it:

```sh
mkdir -p ~/.local/bin
ln -sf /Applications/klayout.app/Contents/MacOS/klayout ~/.local/bin/klayout
```

**On Windows**, the program is `klayout_app.exe` in KLayout's install folder. If FerroSchem does
not find it, set its path in **Preferences > Tools > KLayout** (not yet verified with FerroSchem).

Check: `klayout -v` prints the version.

## Check them all

```sh
ferroschem-cli doctor
```

The `magic`, `netgen` and `klayout` lines show what was found. In the app, the
**Layout Checks** panel says which tool is missing before you run a check.
