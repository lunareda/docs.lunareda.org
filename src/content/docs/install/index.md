---
title: Install FerroSchem
description: Download FerroSchem for macOS, Windows or Linux, use the web app, or build it from source.
---

FerroSchem runs on macOS, Windows and Linux, and as a web app in your browser. FerroWave, the
waveform viewer, and the layout viewer come built in. Every download is on the
[releases page](https://github.com/ferro-eda/ferroschem/releases/latest).

## Pick your system

| System | Page | Files |
| --- | --- | --- |
| macOS 11 or newer, Apple silicon or Intel | [macOS](/install/macos/) | `.dmg`, `.tar.gz` |
| Windows x64 or Arm | [Windows](/install/windows/) | `.msi`, `.zip` |
| Linux x64 | [Linux](/install/linux/) | `.deb`, `.AppImage`, `.tar.gz` |
| Raspberry Pi and other arm64 Linux | [Raspberry Pi and arm64 Linux](/install/raspberry-pi/) | `.deb`, `.AppImage`, `.tar.gz` |
| Any browser, desktop or phone | [Web app](/install/web/) | Nothing to download |

## File names

Each file is named `FerroSchem_0.1.0_<platform>.<ext>`:

| Platform | Files |
| --- | --- |
| `macos-arm64` | Apple silicon Macs: `.dmg` and `.tar.gz` |
| `macos-x64` | Intel Macs: `.dmg` and `.tar.gz` |
| `windows-x64` | `.msi` installer and portable `.zip` |
| `windows-arm64` | Portable `.zip` only |
| `linux-x64` | `.deb`, `.AppImage` and `.tar.gz` |
| `linux-arm64` | `.deb`, `.AppImage` and `.tar.gz` |

Every download holds two programs: the app, `ferroschem-desktop`, and the command-line tool,
`ferroschem-cli`. The `.tar.gz` and `.zip` archives are portable: unpack them anywhere and run the
app from that folder.

## Check a download

Each release lists the SHA-256 of every file in `SHA256SUMS`. To check a file, compare its hash
with the line in that list:

```sh
# macOS
shasum -a 256 FerroSchem_0.1.0_macos-arm64.dmg
# Linux
sha256sum FerroSchem_0.1.0_linux-x64.AppImage
```

```powershell
# Windows, in PowerShell
Get-FileHash FerroSchem_0.1.0_windows-x64.msi -Algorithm SHA256
```

## The installers are not signed yet

The installers are not signed with a paid code-signing certificate, so macOS and Windows warn the
first time you open FerroSchem. Each system page shows how to open it anyway. Updates from inside
the app are checked with FerroSchem's own signature; see [Updates](/install/updates/).

## After you install

- FerroSchem draws, checks and netlists schematics with nothing else installed.
- To simulate, FerroSchem needs ngspice. The web app has its own copy. On the desktop, see
  [ngspice](/toolchains/ngspice/).
- For PDKs, Verilog and VHDL, Verilog-A or layout checks, see [Toolchains](/toolchains/).

## Build from source

You need the Rust toolchain, version 1.88 or newer, from [rustup.rs](https://rustup.rs/). On Linux you also need the GTK 3
and xkbcommon development packages (`libgtk-3-dev` and `libxkbcommon-dev` on Debian and Ubuntu).

```sh
git clone https://github.com/ferro-eda/ferroschem
cd ferroschem
cargo build --release -p ferroschem-desktop -p ferroschem-cli
```

The two programs are then in `target/release/`. To run the app straight away:

```sh
cargo run --release -p ferroschem-desktop
```
