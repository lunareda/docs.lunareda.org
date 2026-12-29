---
title: Install LunarSchem
description: Download LunarSchem for macOS (Apple silicon), Windows x64 or Linux x64, use the web app, or build it from source.
---

LunarSchem runs on macOS, Windows and Linux, and as a web app in your browser. LunarWave, the
waveform viewer, and the layout editor come built in. Every download is on the
[releases page](https://github.com/lunareda/lunarschem/releases/latest).

## Pick your system

| System | Page | Files |
| --- | --- | --- |
| macOS 11 or newer, Apple silicon | [macOS](/install/macos/) | `.dmg`, `.tar.gz` |
| Windows 10 or 11, x64 | [Windows](/install/windows/) | `.msi`, `.zip` |
| Linux x64 | [Linux](/install/linux/) | `.deb`, `.AppImage`, `.tar.gz` |
| Any browser, desktop or phone | [Web app](/install/web/) | Nothing to download |
| Intel Mac, Windows on Arm, Raspberry Pi and other arm64 Linux | [Not tested yet](/install/untested/) | None yet; build from source |

## File names

Each file is named `LunarSchem_0.1.1_<platform>.<ext>`:

| Platform | Files |
| --- | --- |
| `macos-arm64` | Apple silicon Macs: `.dmg` and `.tar.gz` |
| `windows-x64` | `.msi` installer and portable `.zip` |
| `linux-x64` | `.deb`, `.AppImage` and `.tar.gz` |

Every download holds two programs: the app, `lunarschem-desktop`, and the command-line tool,
`lunarschem-cli`. The `.tar.gz` and `.zip` archives are portable: unpack them anywhere and run the
app from that folder.

## Check a download

Each release lists the SHA-256 of every file in `SHA256SUMS`. To check a file, compare its hash
with the line in that list:

```sh
# macOS
shasum -a 256 LunarSchem_0.1.1_macos-arm64.dmg
# Linux
sha256sum LunarSchem_0.1.1_linux-x64.AppImage
```

```powershell
# Windows, in PowerShell
Get-FileHash LunarSchem_0.1.1_windows-x64.msi -Algorithm SHA256
```

## The installers are not signed yet

The installers are not signed with a paid code-signing certificate, so macOS and Windows warn the
first time you open LunarSchem. Each system page shows how to open it anyway. Updates from inside
the app are checked with LunarSchem's own signature; see [Updates](/install/updates/).

## After you install

- LunarSchem draws, checks and netlists schematics with nothing else installed.
- To simulate, LunarSchem needs ngspice. The web app has its own copy. On the desktop, see
  [ngspice](/toolchains/).
- For PDKs, Verilog and VHDL, Verilog-A or layout checks, see [Toolchains](/toolchains/).

## Build from source

You need the Rust toolchain, version 1.88 or newer, from [rustup.rs](https://rustup.rs/). On Linux you also need the GTK 3
and xkbcommon development packages (`libgtk-3-dev` and `libxkbcommon-dev` on Debian and Ubuntu).

```sh
git clone https://github.com/lunareda/lunarschem
cd lunarschem
cargo build --release -p lunarschem-desktop -p lunarschem-cli
```

The two programs are then in `target/release/`. To run the app straight away:

```sh
cargo run --release -p lunarschem-desktop
```
