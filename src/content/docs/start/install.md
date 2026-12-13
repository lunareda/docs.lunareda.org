---
title: Install
description: Download FerroSchem for Windows, macOS or Linux, use it in the browser, or build it from source.
---

FerroSchem's first public release is planned for **29 December 2026**. From that day the
installers are on the [releases page](https://github.com/ferro-eda/ferroschem/releases/latest).
FerroWave, the waveform viewer, comes built into FerroSchem.

## Download

| System | What to download |
| --- | --- |
| Windows | The Windows installer from the releases page |
| macOS | The macOS download from the releases page |
| Linux | The Linux download from the releases page |
| Browser | Open the web app; nothing to install |

:::note
This page gets the exact file names and the web app's address once the release is out.
:::

The web app also works on [phones and tablets](/guides/phone/).

## Install ngspice for simulation

FerroSchem draws, checks and netlists schematics on its own. To **simulate** them on the desktop it
runs [ngspice](https://ngspice.sourceforge.io/), which you install separately:

- **Linux:** install the `ngspice` package from your distribution.
- **macOS:** install it with Homebrew: `brew install ngspice`.
- **Windows:** download ngspice from its website and put its folder on your `PATH`.

FerroSchem looks for a program called `ngspice` on your `PATH`. To use another copy, set the
`NGSPICE_BIN` environment variable to its full path.

Verilog-A models also need OpenVAF, the open-source Verilog-A compiler. See
[Simulate with ngspice](/guides/simulation/).

## Build from source

You need the Rust toolchain, version 1.85 or newer, from [rustup.rs](https://rustup.rs/).

```sh
git clone https://github.com/ferro-eda/ferroschem
cd ferroschem
cargo run --release -p ferroschem-desktop
```

The command-line tool builds the same way:

```sh
cargo run --release -p ferroschem-cli -- --help
```
