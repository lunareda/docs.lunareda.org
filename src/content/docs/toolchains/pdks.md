---
title: PDKs with ciel
description: Download the SKY130, GF180MCU and IHP SG13G2 open-source PDKs with ciel and point FerroSchem at them.
---

A PDK holds a chip process's symbols, device models and rule files. FerroSchem uses the xschem
symbols and the ngspice models inside it. [Set up a PDK](/guides/pdks/) shows how to use one; this
page shows how to download one.

For a first try with SKY130 you need none of this: **Home > Libraries** downloads the SkyWater 130
nm analog core pack inside the app. See
[The SkyWater 130 nm core pack](/guides/pdks/#the-skywater-130-nm-core-pack).

## ciel

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built versions of the open-source
PDKs, in the layout [open_pdks](https://github.com/RTimothyEdwards/open_pdks) makes, with the xschem
files included. It replaces volare, which is no longer maintained; its option is `--pdk-family`,
not `--pdk`.

| PDK family (`--pdk-family`) | Folders it makes | Use in FerroSchem |
| --- | --- | --- |
| `sky130` | `sky130A`, `sky130B` | `sky130A` |
| `gf180mcu` | `gf180mcuA` to `gf180mcuD` | `gf180mcuD` |
| `ihp-sg13` | `ihp-sg13g2` | `ihp-sg13g2` |

ciel needs Python 3.8 or newer.

### Install ciel

**macOS:**

```sh
python3 -m pip install --user --upgrade ciel
```

If the shell then cannot find `ciel`, add Python's user `bin` folder to your `PATH`; `python3 -m
site --user-base` prints the folder that holds it.

**Ubuntu, Debian and Raspberry Pi OS:** these systems keep pip away from the system's Python, so
use pipx, which installs a Python program in a folder of its own:

```sh
sudo apt install pipx
pipx install ciel
pipx ensurepath     # then open a new terminal
```

**Fedora:**

```sh
sudo dnf install pipx
pipx install ciel
pipx ensurepath
```

**Windows:** install Python 3 (`winget install Python.Python.3.13`), then
`py -m pip install --user --upgrade ciel`. We have not yet verified ciel and the PDKs on Windows;
the layout tools that use most of a PDK run on Linux and macOS.

### Download a PDK

1. Pick a folder for your PDKs and set `PDK_ROOT` to it. Name the folder that **holds** `sky130A`,
   not `sky130A` itself:

   ```sh
   export PDK_ROOT="$HOME/pdks"
   mkdir -p "$PDK_ROOT"
   ```

   Add the `export` line to your shell's start-up file (`~/.zprofile` on macOS, `~/.profile` or
   `~/.bashrc` on Linux) so it is set every time. Without `PDK_ROOT`, ciel uses `~/.ciel`, which
   FerroSchem also finds by itself.

2. List the versions ciel has:

   ```sh
   ciel ls-remote --pdk-family sky130
   ```

3. Download and switch to one, by the version name the list shows:

   ```sh
   ciel enable --pdk-family sky130 <version>
   ```

   For the others, use `--pdk-family gf180mcu` or `--pdk-family ihp-sg13`.

4. Check the files are there:

   ```sh
   ls "$PDK_ROOT/sky130A/libs.tech/xschem"
   ls "$PDK_ROOT/sky130A/libs.tech/ngspice"
   ```

`ciel ls --pdk-family sky130` shows the versions you have, and `ciel enable` with another version
switches between them.

## IHP SG13G2 from its repository

The IHP PDK also works straight from its own repository, which has the xschem files:

```sh
git clone https://github.com/IHP-GmbH/IHP-Open-PDK "$PDK_ROOT/IHP-Open-PDK"
ln -s "$PDK_ROOT/IHP-Open-PDK/ihp-sg13g2" "$PDK_ROOT/ihp-sg13g2"
```

The IHP transistor models are written in Verilog-A and need [OpenVAF](/toolchains/verilog-a/).

## Tell FerroSchem

FerroSchem finds the PDK root by itself when `PDK_ROOT` is set, or when the PDKs sit in `~/.ciel`,
`~/pdks` or `~/pdk`. Set `PDK` to the PDK to use:

```sh
export PDK=sky130A
```

Or set both in the app: **Preferences > Tools > PDK root folder**, and **Home > Libraries**, which
shows the PDKs it found. A [workspace](/guides/workspaces/) can name the PDK for one project.

## Check it

```sh
ferroschem-cli doctor               # the pdk_root line shows the folder in use
ferroschem-cli lib search nfet_01v8 # finds a SKY130 transistor
```

For GF180MCU search for `nfet_03v3`, and for IHP `sg13_lv_nmos`. If nothing is found, check
`PDK_ROOT` and `PDK`, then quit and reopen FerroSchem.
